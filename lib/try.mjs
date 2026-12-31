/**
 * Starts every app the way the Supervisor of Home Assistant does, waits until it is ready and opens its page, twice: with an empty data
 * folder, and again in a new container with the data of the first.
 *
 *   node lib/try.mjs [folder …]
 *
 * As there: one data folder that belongs to root, the options in it as options.json, no seccomp profile, the
 * variables of config.yaml. Not covered: AppArmor, backups, the app store. That takes a real Home Assistant.
 */
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readApps } from "./apps.mjs";

const PORT = 18099;
const MINUTES = 5;
const PLATFORMS = { aarch64: "arm64", amd64: "amd64" };

const docker = (...args) =>
  execFileSync("docker", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

/** The port inside the container and the path of the page, from `webui`. */
export function pageOf(config) {
  const found = /^\S+?:\/\/\[HOST\]:\[PORT:(\d+)\](.*)$/u.exec(config.webui ?? "");
  if (found) return { port: Number(found[1]), path: found[2] || "/" };
  return { port: config.ingress_port ?? 8099, path: config.ingress_entry ?? "/" };
}

/**
 * What says that the app is ready: `watchdog`, the address Home Assistant watches. The page itself is no proof,
 * because "… is starting" may answer with 200 too.
 */
export function readyPath(config) {
  return /^\S+?:\/\/\[HOST\]:(?:\[PORT:\d+\]|\d+)(\/.*)$/u.exec(config.watchdog ?? "")?.[1] ?? null;
}

/** The arguments of `docker run`, after supervisor/docker/app.py of Home Assistant. */
export function runArgs(config, { name, volume }) {
  const { port } = pageOf(config);
  const environment = { ...config.environment, TZ: "Europe/Berlin" };
  return [
    ["run", "--detach", "--name", name],
    config.init === false ? [] : ["--init"],
    ["--security-opt", "seccomp=unconfined"],
    ["--tmpfs", "/dev/shm"],
    config.tmpfs ? ["--tmpfs", "/tmp"] : [],
    ["--volume", `${volume}:/data`],
    ["--publish", `127.0.0.1:${PORT}:${port}`],
    Object.entries(environment).flatMap(([key, value]) => ["--env", `${key}=${value}`]),
    (config.privileged ?? []).flatMap((capability) => ["--cap-add", capability]),
    [`${config.image}:${config.version}`],
  ].flat();
}

/** The architectures of config.yaml that the image does not have. */
export function missingArchitectures(config, index) {
  const there = (index.manifests ?? []).map((entry) => entry.platform?.architecture);
  return config.arch.filter((arch) => !there.includes(PLATFORMS[arch]));
}

/** Waits until the app says it is ready, then opens its page. */
async function open(config, name) {
  await answers(readyPath(config), name);
  return await answers(pageOf(config).path, name);
}

async function answers(path, name) {
  const address = `http://127.0.0.1:${PORT}${path}`;
  let last = "no answer";
  for (const end = Date.now() + MINUTES * 60_000; Date.now() < end; await wait(2000)) {
    if (docker("inspect", "--format", "{{.State.Running}}", name) !== "true")
      throw new Error("The container stopped by itself.");
    try {
      const answer = await fetch(address, { signal: AbortSignal.timeout(10_000) });
      last = `${path} ${answer.status} ${(await answer.text()).slice(0, 200)}`;
      if (answer.ok) return last;
    } catch (e) {
      last = String(e);
    }
  }
  throw new Error(`${path} did not answer within ${MINUTES} minutes: ${last}`);
}

async function tryApp({ folder, config }) {
  const name = `try-${folder}`;
  const image = `${config.image}:${config.version}`;
  const missing = missingArchitectures(
    config,
    JSON.parse(docker("buildx", "imagetools", "inspect", "--raw", image)),
  );
  if (missing.length) throw new Error(`${image} has no build for ${missing.join(", ")}.`);
  docker("pull", "--quiet", image);
  docker("volume", "create", name);
  try {
    // A folder of root with nothing but the options. Without :nocopy Docker would hand over the image's folder.
    docker(
      ...["run", "--rm", "--user", "0", "--entrypoint", "sh", "--volume", `${name}:/data:nocopy`],
      ...["--env", `OPTIONS=${JSON.stringify(config.options ?? {})}`, image],
      ...["-c", 'chown 0:0 /data && chmod 755 /data && printf %s "$OPTIONS" > /data/options.json'],
    );
    for (const round of ["first start", "again with its data"]) {
      docker(...runArgs(config, { name, volume: name }));
      try {
        console.log(`${folder} ${config.version}, ${round}: ready. ${await open(config, name)}`);
        docker("stop", "--time", String(config.timeout ?? 10), name);
        const code = docker("inspect", "--format", "{{.State.ExitCode}}", name);
        if (code === "137") throw new Error("The app did not stop in time (timeout).");
      } catch (e) {
        console.error(docker("logs", "--tail", "60", name));
        throw e;
      } finally {
        docker("rm", "--force", name);
      }
    }
  } finally {
    docker("volume", "rm", "--force", name);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const wanted = process.argv.slice(2);
  const apps = readApps().filter((app) => !wanted.length || wanted.includes(app.folder));
  if (!apps.length) console.log("No app to try.");
  for (const app of apps) {
    try {
      await tryApp(app);
    } catch (e) {
      console.error(`${app.folder}: ${e.message}`);
      process.exitCode = 1;
    }
  }
}
