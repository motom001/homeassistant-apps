/**
 * Builds the page of this repository into site/dist: German at /, English at /en/.
 *
 *   node site/build.mjs [folder]
 *
 * Static HTML without scripts. The look comes from tokens.css and web.css of @basis-app/ui, the words from
 * content.mjs, and which app can be installed from the folders with a config.yaml.
 */
import { copyFileSync, cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { readApps } from "../lib/apps.mjs";
import { addLink, apps, repository, texts } from "./content.mjs";
import { site } from "./frame.mjs";

const PATHS = { de: "", en: "en/" };
const STYLES = ["tokens.css", "web.css", "manual.css", "style.css"];

const at = (path) => fileURLToPath(new URL(path, import.meta.url));

const escape = (text) =>
  String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const each = (list, make) => list.map(make).join("\n");

function card(app, config, lang, root) {
  const t = texts[lang];
  const stable = (config?.stage ?? "stable") === "stable";
  const state = config ? (stable ? t.ready : t.trial)(config.version) : t.soon;
  return `<li class="app">
  <img src="${root}logos/${app.id}.svg" alt="" width="56" height="56">
  <div>
    <h3 class="ba-site-h3">${escape(app.name)}</h3>
    <p class="app__what">${escape(app.what[lang])}</p>
    <p>${escape(app.text[lang])}</p>
    <p class="app__state${config ? " app__state--ready" : ""}">${escape(state)}</p>
    ${config ? "" : `<p class="app__next">${escape(app.next[lang])}</p>`}
    <p><a href="${app.more[lang]}">${escape(t.more)}<span class="unseen">: ${escape(app.name)}</span></a></p>
  </div>
</li>`;
}

/** One page. `here` are the apps of this repository, as readApps() gives them. */
export function page(lang, here) {
  const t = texts[lang];
  const root = lang === "de" ? "" : "../";
  const configs = new Map(here.map(({ folder, config }) => [folder, config]));
  return site.page({
    lang,
    path: PATHS[lang],
    languages: PATHS,
    title: t.title,
    description: t.description,
    sections: Object.entries(t.sections).map(([id, text]) => ({ id, text })),
    styles: STYLES,
    head: '<meta name="robots" content="noindex">\n',
    extra: escape(t.foot),
    main: `<section class="ba-site-band ba-site-band--surface"><div class="ba-site-wrap ba-site-stack">
  <h1 class="ba-site-title">${escape(t.heading)}</h1>
  <p class="ba-site-lead">${escape(t.lead)}</p>
  <div class="ba-site-buttons"><a class="ba-site-button ba-site-button--primary" href="${escape(addLink)}">${escape(t.add)}</a></div>
  ${here.length ? "" : `<p class="note">${escape(t.none)}</p>`}
</div></section>

<section class="ba-site-band" id="apps"><div class="ba-site-wrap ba-site-stack">
  <h2 class="ba-site-h2">${escape(t.appsHeading)}</h2>
  <ul class="apps">
  ${each(apps, (app) => card(app, configs.get(app.id), lang, root))}
  </ul>
</div></section>

<section class="ba-site-band ba-site-band--surface"><div class="ba-site-wrap ba-site-split ba-site-split--top">
  <div class="ba-site-stack" id="hand">
    <h2 class="ba-site-h2">${escape(t.handHeading)}</h2>
    <ol class="steps">${each(t.hand, (line) => `<li>${escape(line)}</li>`)}</ol>
    <p class="address"><code>${repository}</code></p>
  </div>
  <div class="ba-site-stack" id="needs">
    <h2 class="ba-site-h2">${escape(t.needsHeading)}</h2>
    <ul class="ba-site-checks">${each(t.needs, (line) => `<li>${escape(line)}</li>`)}</ul>
  </div>
</div></section>`,
  });
}

export function build(folder) {
  const here = readApps();
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(join(folder, "en"), { recursive: true });
  writeFileSync(join(folder, "index.html"), page("de", here));
  writeFileSync(join(folder, "en/index.html"), page("en", here));
  const from = (path) => fileURLToPath(import.meta.resolve(`@basis-app/${path}`));
  copyFileSync(from("ui/tokens.css"), join(folder, "tokens.css"));
  copyFileSync(from("ui/web.css"), join(folder, "web.css"));
  copyFileSync(from("tooling/website/manual.css"), join(folder, "manual.css"));
  copyFileSync(at("style.css"), join(folder, "style.css"));
  copyFileSync(at("logo.svg"), join(folder, "logo.svg"));
  cpSync(at("logos"), join(folder, "logos"), { recursive: true });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const folder = resolve(process.argv[2] ?? at("dist"));
  build(folder);
  console.log(`Page written to ${folder}`);
}
