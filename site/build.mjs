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
import { addLink, apps, legal, repository, support, texts } from "./content.mjs";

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
  const other = lang === "de" ? "en" : "de";
  const configs = new Map(here.map(({ folder, config }) => [folder, config]));
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escape(t.title)}</title>
<meta name="description" content="${escape(t.description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(t.title)}">
<meta property="og:description" content="${escape(t.description)}">
<meta property="og:image" content="https://basis-app.de/social/homeassistant-apps-${lang}.png">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="640">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}tokens.css">
<link rel="stylesheet" href="${root}web.css">
<link rel="stylesheet" href="${root}style.css">
</head>
<body class="ba-site">
<a class="ba-site-skip" href="#content">${escape(t.skip)}</a>
<header class="ba-site-header"><div class="ba-site-wrap ba-site-header__bar">
  <a class="ba-site-brand" href="./"><img src="${root}logo.svg" alt="" width="32" height="32">basis-app <span class="ba-site-brand__part">${escape(t.draft)}</span></a>
  <div class="ba-site-header__end"><a href="${lang === "de" ? "en/" : "../"}" lang="${other}" hreflang="${other}">${escape(t.otherLanguage)}</a><a href="${repository}">${escape(t.source)}</a></div>
</div></header>
<main id="content">
<section class="ba-site-band ba-site-band--surface"><div class="ba-site-wrap ba-site-stack">
  <h1 class="ba-site-title">${escape(t.heading)}</h1>
  <p class="ba-site-lead">${escape(t.lead)}</p>
  <div class="ba-site-buttons"><a class="ba-site-button ba-site-button--primary" href="${escape(addLink)}">${escape(t.add)}</a></div>
  ${here.length ? "" : `<p class="note">${escape(t.none)}</p>`}
</div></section>

<section class="ba-site-band"><div class="ba-site-wrap ba-site-stack">
  <h2 class="ba-site-h2">${escape(t.appsHeading)}</h2>
  <ul class="apps">
  ${each(apps, (app) => card(app, configs.get(app.id), lang, root))}
  </ul>
</div></section>

<section class="ba-site-band ba-site-band--surface"><div class="ba-site-wrap ba-site-split ba-site-split--top">
  <div class="ba-site-stack">
    <h2 class="ba-site-h2">${escape(t.handHeading)}</h2>
    <ol class="steps">${each(t.hand, (line) => `<li>${escape(line)}</li>`)}</ol>
    <p class="address"><code>${repository}</code></p>
  </div>
  <div class="ba-site-stack">
    <h2 class="ba-site-h2">${escape(t.needsHeading)}</h2>
    <ul class="ba-site-checks">${each(t.needs, (line) => `<li>${escape(line)}</li>`)}</ul>
  </div>
</div></section>
</main>
<footer class="ba-site-footer"><div class="ba-site-wrap">
  <p>${escape(t.foot)}</p>
  <p class="family">${escape(t.belongs)} <a href="https://basis-app.de/${lang === "de" ? "" : "en/"}">${escape(t.family)}</a>.</p>
  <ul>
    <li><a href="${repository}/blob/main/LICENSE">${escape(t.licence)}</a></li>
    <li><a href="${support}">${escape(t.support)}</a></li>
    <li><a href="${legal.notice[lang]}">${escape(t.notice)}</a></li>
    <li><a href="${legal.privacy[lang]}">${escape(t.privacy)}</a></li>
  </ul>
</div></footer>
</body>
</html>
`;
}

export function build(folder) {
  const here = readApps();
  rmSync(folder, { recursive: true, force: true });
  mkdirSync(join(folder, "en"), { recursive: true });
  writeFileSync(join(folder, "index.html"), page("de", here));
  writeFileSync(join(folder, "en/index.html"), page("en", here));
  const ui = (path) => fileURLToPath(import.meta.resolve(`@basis-app/ui/${path}`));
  copyFileSync(ui("tokens.css"), join(folder, "tokens.css"));
  copyFileSync(ui("web.css"), join(folder, "web.css"));
  copyFileSync(at("style.css"), join(folder, "style.css"));
  copyFileSync(at("logo.svg"), join(folder, "logo.svg"));
  cpSync(at("logos"), join(folder, "logos"), { recursive: true });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const folder = resolve(process.argv[2] ?? at("dist"));
  build(folder);
  console.log(`Page written to ${folder}`);
}
