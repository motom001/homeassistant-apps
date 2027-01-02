import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { LEGAL } from "@basis-app/tooling/website";
import { readApps } from "../lib/apps.mjs";
import { build, page } from "./build.mjs";
import { apps, texts } from "./content.mjs";
import { site } from "./frame.mjs";

const languages = ["de", "en"];

test("both languages are complete", () => {
  assert.deepEqual(Object.keys(texts.de), Object.keys(texts.en));
  for (const app of apps)
    for (const key of ["what", "text", "next", "more"])
      for (const lang of languages) assert.ok(app[key][lang], `${app.id}: ${key}, ${lang}`);
});

test("every app of the repository is on the page", () => {
  const known = apps.map((app) => app.id);
  for (const { folder } of readApps()) assert.ok(known.includes(folder), folder);
});

test("only an app with a config.yaml is offered", () => {
  for (const lang of languages) {
    assert.ok(!page(lang, []).includes("app__state--ready"));
    assert.ok(page(lang, []).includes(texts[lang].none));
    const one = page(lang, [{ folder: "ablago", config: { version: "1.2.3" } }]);
    assert.equal(one.split("app__state--ready").length, 2);
    assert.ok(one.includes(texts[lang].ready("1.2.3")));
    assert.ok(!one.includes(texts[lang].none));
  }
});

test("the footer leads to legal notice and privacy policy in the language of the page", () => {
  for (const lang of languages) {
    const footer = page(lang, []).split("<footer")[1];
    for (const { [lang]: address } of Object.values(LEGAL))
      assert.ok(footer.includes(`href="${address}"`), address);
  }
});

test("no link inside the page leads nowhere", () => {
  const folder = mkdtempSync(join(tmpdir(), "site-"));
  try {
    build(folder);
    for (const file of ["index.html", "en/index.html"]) {
      const html = readFileSync(join(folder, file), "utf8");
      for (const [, target] of html.matchAll(/(?:href|src)="([^":#]+)"/gu)) {
        const path = join(folder, dirname(file), target);
        assert.ok(existsSync(target.endsWith("/") ? join(path, "index.html") : path), target);
      }
    }
  } finally {
    rmSync(folder, { recursive: true });
  }
});

test("the header is that of the family, in its order, and the language switch stays on the page", () => {
  const order = {
    de: ["Webseite", "Handbuch", "Vorführung", "Quellcode"],
    en: ["Website", "Manual", "Showcase", "Source code"],
  };
  for (const lang of ["de", "en"]) {
    const header = site.header({ lang, path: "", languages: { de: "", en: "en/" } });
    const nav = header.slice(header.indexOf("<nav"), header.indexOf("</nav>"));
    assert.deepEqual(
      [...nav.matchAll(/>([^<>]+)<\/a>/gu)].map(([, text]) => text),
      order[lang],
    );
    assert.match(header, /ba-site-brand__part/u);
  }
});
