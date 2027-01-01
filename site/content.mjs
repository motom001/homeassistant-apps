/**
 * What the page says, in German and English. Which app can be installed and in which version is not written
 * here: build.mjs reads it from the folders with a config.yaml. Only public repositories, nothing from private ones.
 */
const github = "https://github.com/motom001/";
const pages = "https://motom001.github.io/";

export const repository = `${github}homeassistant-apps`;
/** Legal notice and privacy policy hold for every page under basis-app.de, so they lie in one place. */
export const legal = {
  notice: {
    de: "https://basis-app.de/impressum.html",
    en: "https://basis-app.de/en/legal-notice.html",
  },
  privacy: {
    de: "https://basis-app.de/datenschutz.html",
    en: "https://basis-app.de/en/privacy.html",
  },
};
export const support = "https://github.com/sponsors/motom001";
/** Opens the dialog "Add repository" in the visitor's own Home Assistant, with this address filled in. */
export const addLink = `https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=${encodeURIComponent(repository)}`;

/** `id` is the folder of the app once it is here. `next` says what is missing until then. */
export const apps = [
  {
    id: "ablago",
    name: "Ablago",
    what: { de: "Dokumentenablage", en: "Document filing" },
    text: {
      de: "Erkennt und sortiert Briefe, Verträge und Rechnungen und meldet sich, wenn eine Frist naht.",
      en: "Recognises and files letters, contracts and invoices, and speaks up when a deadline is near.",
    },
    next: {
      de: "Kommt als erste. Vorher wird sie in einem echten Home Assistant erprobt.",
      en: "Comes first. Before that it is tried in a real Home Assistant.",
    },
    more: { de: "https://ablago.app/", en: "https://ablago.app/en/" },
  },
  {
    id: "domusvox",
    name: "DomusVox",
    what: { de: "Digitaler Zwilling des Hauses", en: "Digital twin of the home" },
    text: {
      de: "Zeigt auf einem Tablet im Flur, ob im Haus alles in Ordnung ist.",
      en: "Shows on a tablet in the hallway whether everything in the home is fine.",
    },
    next: {
      de: "Kann sich schon selbst mit Home Assistant verbinden. Die Beschreibung für den App-Store fehlt noch.",
      en: "Can already connect to Home Assistant by itself. Its description for the app store is still missing.",
    },
    more: { de: "https://www.domusvox.de/de/", en: "https://www.domusvox.de/" },
  },
  {
    id: "domuspagina",
    name: "DomusPagina",
    what: { de: "Kleine Webseiten für zu Hause", en: "Small web pages for the home" },
    text: {
      de: "Ein Ort für alle kleinen Seiten eines Haushalts. Neue Versionen sind in Sekunden da.",
      en: "One place for all the small pages of a home. New versions are live in seconds.",
    },
    next: {
      de: "Es fehlt noch: die eigene Adresse in Home Assistant einstellen können.",
      en: "Still missing: setting its own address in Home Assistant.",
    },
    more: { de: `${pages}domuspagina/de/`, en: `${pages}domuspagina/en/` },
  },
  {
    id: "domusarca",
    name: "DomusArca",
    what: { de: "Haushaltsbuch", en: "Household budget" },
    text: {
      de: "Ein Haushaltsbuch, das auf dem eigenen Gerät läuft.",
      en: "A household budget that runs on your own device.",
    },
    next: {
      de: "Es fehlen noch: Versionen mit fester Nummer und die eigene Adresse in Home Assistant.",
      en: "Still missing: numbered versions, and setting its own address in Home Assistant.",
    },
    more: { de: `${pages}domusarca/de/handbuch.html`, en: `${pages}domusarca/manual.html` },
  },
  {
    id: "custoshome",
    name: "CustosHome",
    what: { de: "Zugang für KI-Assistenten", en: "Gateway for AI assistants" },
    text: {
      de: "Ein gesicherter Zugang zwischen dem KI-Assistenten und den Systemen im Haus.",
      en: "One secured gateway between the AI assistant and the systems of the home.",
    },
    next: {
      de: "Es fehlen noch: Versionen mit fester Nummer.",
      en: "Still missing: numbered versions.",
    },
    more: { de: `${pages}custoshome-website/de/`, en: `${pages}custoshome-website/en/` },
  },
];

export const texts = {
  de: {
    title: "Apps der Basis-App-Familie für Home Assistant",
    description:
      "Eine Adresse für Home Assistant, und alle Apps der Basis-App-Familie stehen im App-Store.",
    skip: "Zum Inhalt",
    draft: "Entwurf",
    otherLanguage: "English",
    source: "Quellcode",
    heading: "Einmal hinzufügen, alle Apps da",
    lead: "Füge diese eine Adresse in Home Assistant hinzu. Danach stehen die Apps der Basis-App-Familie in deinem App-Store, und jede neue kommt von selbst dazu.",
    add: "Zu Home Assistant hinzufügen",
    none: "Noch lässt sich keine App installieren, die erste wird vorbereitet. Fügst du die Adresse schon jetzt hinzu, erscheint sie bei dir, sobald sie fertig ist.",
    appsHeading: "Die Apps",
    ready: (version) => `Installierbar, Version ${version}`,
    trial: (version) => `Zum Ausprobieren, Version ${version}`,
    soon: "In Vorbereitung",
    more: "Mehr erfahren",
    handHeading: "Von Hand hinzufügen",
    hand: [
      "Öffne in Home Assistant „Einstellungen“, dann „Apps“ und „App installieren“.",
      "Wähle oben rechts im Menü „Repositories“, dann „Hinzufügen“.",
      "Trage diese Adresse ein und bestätige:",
    ],
    needsHeading: "Was du brauchst",
    needs: [
      "Home Assistant OS, denn nur dort gibt es Apps. Läuft dein Home Assistant als Container, installierst du die Apps mit Docker; wie das geht, steht bei jeder App.",
      "Ein Konto mit Administratorrechten in Home Assistant.",
      "Ein Gerät mit 64 Bit, etwa Home Assistant Green, Raspberry Pi 4 oder 5 oder ein Mini-PC.",
    ],
    foot: "Ein eigenes Projekt, nicht von Home Assistant oder der Open Home Foundation.",
    notice: "Impressum",
    privacy: "Datenschutz",
    belongs: "Diese Seite gehört zur",
    family: "Basis-App-Familie",
    licence: "Lizenz: Apache-2.0",
    support: "Projekt unterstützen",
  },
  en: {
    title: "Apps of the basis-app family for Home Assistant",
    description:
      "One address for Home Assistant, and all apps of the basis-app family are in the app store.",
    skip: "Skip to content",
    draft: "Draft",
    otherLanguage: "Deutsch",
    source: "Source",
    heading: "Add once, have every app",
    lead: "Add this one address in Home Assistant. The apps of the basis-app family are then in your app store, and every new one joins by itself.",
    add: "Add to Home Assistant",
    none: "No app can be installed yet, the first one is being prepared. If you add the address now, it appears as soon as it is ready.",
    appsHeading: "The apps",
    ready: (version) => `Ready to install, version ${version}`,
    trial: (version) => `To try out, version ${version}`,
    soon: "In preparation",
    more: "Learn more",
    handHeading: "Add it by hand",
    hand: [
      "In Home Assistant open “Settings”, then “Apps” and “Install app”.",
      "In the menu at the top right choose “Repositories”, then “Add”.",
      "Enter this address and confirm:",
    ],
    needsHeading: "What you need",
    needs: [
      "Home Assistant OS, because only it has apps. If your Home Assistant runs as a container, you install the apps with Docker; every app says how.",
      "An account with administrator rights in Home Assistant.",
      "A 64-bit device, such as Home Assistant Green, Raspberry Pi 4 or 5, or a mini PC.",
    ],
    foot: "An independent project, not by Home Assistant or the Open Home Foundation.",
    notice: "Legal notice",
    privacy: "Privacy policy",
    belongs: "This page belongs to the",
    family: "basis-app family",
    licence: "Licence: Apache-2.0",
    support: "Support the project",
  },
};
