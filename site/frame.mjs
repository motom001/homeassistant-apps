/** Head, header and footer, the same as on basis-app.de: this page is a part of it. */
import { website } from "@basis-app/tooling/website";
import { repository, texts } from "./content.mjs";

const DEMO = { de: "Vorführung", en: "Showcase" };

export const site = website({
  app: { id: "homeassistant-apps", name: "basis-app" },
  address: "https://homeassistant.basis-app.de/",
  repository,
  home: { de: "https://basis-app.de/", en: "https://basis-app.de/en/" },
  manual: { de: "https://basis-app.de/handbuch/", en: "https://basis-app.de/en/handbook/" },
  part: { de: texts.de.part, en: texts.en.part },
  navigation: (lang) => [{ id: "demo", href: "https://basis-app.de/showcase/", text: DEMO[lang] }],
});
