/**
 * Refuses an app that Home Assistant could not install or that breaks a rule of the family.
 *
 *   node lib/check.mjs
 *
 * What Home Assistant itself accepts: https://developers.home-assistant.io/docs/apps/configuration
 */
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readApps, readYaml, root } from "./apps.mjs";
import { readyPath } from "./try.mjs";

const LANGUAGES = ["en", "de"];
const ARCHITECTURES = ["aarch64", "amd64"];
const REQUIRED = ["name", "version", "slug", "description", "url", "image", "arch"];

/** Width and height of a PNG, null for anything else. */
export function pngSize(bytes) {
  const signature = "89504e470d0a1a0a";
  if (bytes.length < 24 || bytes.subarray(0, 8).toString("hex") !== signature) return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

/** What is wrong with a config.yaml, as sentences. */
export function checkConfig(folder, config) {
  const wrong = REQUIRED.filter((key) => !config[key]).map((key) => `"${key}" is missing.`);
  if (config.slug && config.slug !== folder)
    wrong.push(`The slug "${config.slug}" is not the name of the folder.`);
  if (config.version && !/^\d+\.\d+\.\d+$/u.test(String(config.version)))
    wrong.push(`The version "${config.version}" is no release such as 1.2.3.`);
  if (config.image && !/^ghcr\.io\/motom001\/[a-z0-9-]+$/u.test(config.image))
    wrong.push("The image must be one of the family on ghcr.io, without a tag.");
  for (const arch of config.arch ?? [])
    if (!ARCHITECTURES.includes(arch)) wrong.push(`Home Assistant has no architecture "${arch}".`);
  for (const key of ["full_access", "docker_api"])
    if (config[key]) wrong.push(`"${key}" gives the app the whole machine.`);
  if (config.apparmor === false) wrong.push("AppArmor must stay on.");
  if (!config.ingress && !config.webui) wrong.push('Without "webui" or "ingress" no page opens.');
  if (!readyPath(config))
    wrong.push('"watchdog" must name the address that says whether the app is ready.');
  const port = /\[PORT:(\d+)\]/u.exec(config.webui ?? "")?.[1];
  if (port && !(`${port}/tcp` in (config.ports ?? {})))
    wrong.push(`"webui" opens port ${port}, which is not in "ports".`);
  return wrong;
}

/** Every option and every port needs a name in every language. */
export function checkTranslation(language, config, texts) {
  const options = Object.keys(config.schema ?? {}).filter(
    (key) => !texts?.configuration?.[key]?.name,
  );
  const ports = Object.keys(config.ports ?? {}).filter((key) => !texts?.network?.[key]);
  return [...options, ...ports].map((key) => `"${key}" has no text in "${language}".`);
}

export function checkApp({ folder, config }, from = root) {
  const file = (name) => join(from, folder, name);
  const wrong = checkConfig(folder, config);
  for (const name of ["README.md", "DOCS.md", "icon.png", "logo.png"])
    if (!existsSync(file(name))) wrong.push(`${name} is missing.`);
  if (existsSync(file("icon.png"))) {
    const size = pngSize(readFileSync(file("icon.png")));
    if (size?.width !== 128 || size.height !== 128) wrong.push("icon.png must be 128 × 128.");
  }
  if (existsSync(file("logo.png")) && !pngSize(readFileSync(file("logo.png"))))
    wrong.push("logo.png is no PNG.");
  for (const language of LANGUAGES) {
    const name = `translations/${language}.yaml`;
    if (existsSync(file(name)))
      wrong.push(...checkTranslation(language, config, readYaml(file(name))));
    else wrong.push(`${name} is missing.`);
  }
  return wrong;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const repository = readYaml(join(root, "repository.yaml"));
  const problems = repository?.name ? [] : ['repository.yaml: "name" is missing.'];
  const apps = readApps();
  for (const app of apps) problems.push(...checkApp(app).map((line) => `${app.folder}: ${line}`));
  for (const line of problems) console.error(line);
  console.log(
    `${apps.length} app(s) checked: ${apps.map((app) => app.folder).join(", ") || "none"}`,
  );
  process.exitCode = problems.length ? 1 : 0;
}
