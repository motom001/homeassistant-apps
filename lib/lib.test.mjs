import assert from "node:assert/strict";
import { test } from "node:test";
import { checkConfig, checkTranslation, pngSize } from "./check.mjs";
import { missingArchitectures, pageOf, readyPath, runArgs } from "./try.mjs";

const good = {
  name: "Example",
  version: "1.2.3",
  slug: "example",
  description: "An example",
  url: "https://example.org",
  image: "ghcr.io/motom001/example",
  arch: ["aarch64", "amd64"],
  webui: "http://[HOST]:[PORT:3000]",
  watchdog: "http://[HOST]:[PORT:3000]/api/status",
  ports: { "3000/tcp": 8099 },
};

test("a complete app passes", () => assert.deepEqual(checkConfig("example", good), []));

test("what Home Assistant could not install or the family does not want is refused", () => {
  const refused = (change) => checkConfig("example", { ...good, ...change }).length > 0;
  assert.ok(refused({ version: "next" }));
  assert.ok(refused({ image: "ghcr.io/motom001/example:1.2.3" }));
  assert.ok(refused({ image: undefined }));
  assert.ok(refused({ slug: "other" }));
  assert.ok(refused({ arch: ["armv7"] }));
  assert.ok(refused({ full_access: true }));
  assert.ok(refused({ docker_api: true }));
  assert.ok(refused({ apparmor: false }));
  assert.ok(refused({ ports: {} }));
  assert.ok(refused({ webui: undefined }));
  assert.ok(refused({ watchdog: undefined }));
  assert.ok(refused({ watchdog: "tcp://[HOST]:[PORT:3000]" }));
});

test("every option and port needs a text", () => {
  const config = { ...good, schema: { public_url: "url?" } };
  assert.equal(checkTranslation("de", config, null).length, 2);
  const texts = {
    configuration: { public_url: { name: "Adresse" } },
    network: { "3000/tcp": "Seite" },
  };
  assert.deepEqual(checkTranslation("de", config, texts), []);
});

test("the size of a PNG, nothing for other files", () => {
  const png = Buffer.alloc(24);
  png.write("89504e470d0a1a0a", "hex");
  png.writeUInt32BE(128, 16);
  png.writeUInt32BE(64, 20);
  assert.deepEqual(pngSize(png), { width: 128, height: 64 });
  assert.equal(pngSize(Buffer.from("<svg></svg>")), null);
});

test("the page comes from webui", () => {
  assert.deepEqual(pageOf(good), { port: 3000, path: "/" });
  assert.deepEqual(pageOf({ webui: "http://[HOST]:[PORT:80]/start" }), {
    port: 80,
    path: "/start",
  });
  assert.deepEqual(pageOf({ ingress: true }), { port: 8099, path: "/" });
});

test("watchdog says when the app is ready", () => {
  assert.equal(readyPath(good), "/api/status");
  assert.equal(readyPath({ watchdog: "http://[HOST]:3000/healthz" }), "/healthz");
  assert.equal(readyPath({}), null);
});

test("the container starts as Home Assistant starts it", () => {
  const names = { name: "a", volume: "b" };
  const args = runArgs({ ...good, environment: { EXAMPLE_KEY: "1" } }, names).join(" ");
  assert.match(args, / --init /u);
  assert.match(args, /--volume b:\/data /u);
  assert.match(args, /--env EXAMPLE_KEY=1 /u);
  assert.match(args, / ghcr\.io\/motom001\/example:1\.2\.3$/u);
  assert.doesNotMatch(runArgs({ ...good, init: false }, names).join(" "), /--init/u);
});

test("an image without one of the architectures is found", () => {
  const index = { manifests: [{ platform: { architecture: "amd64" } }] };
  assert.deepEqual(missingArchitectures(good, index), ["aarch64"]);
});
