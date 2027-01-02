# Home Assistant apps of the basis-app family

**English** · [Deutsch](README.de.md)

[![Licence](https://img.shields.io/badge/Licence-Apache--2.0-blue)](LICENSE)
[![Support the project](https://img.shields.io/badge/Support-GitHub_Sponsors-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/motom001)

One address for Home Assistant that brings all apps of the [basis-app](https://github.com/motom001/basis-app) family.

The apps, and how to add them: **[homeassistant.basis-app.de](https://homeassistant.basis-app.de/en/)**. This page is the technical part.

**Status:** just started. There is no app to install yet; which one comes next and what is missing is on the [page of this repository](https://homeassistant.basis-app.de/en/).

## Add it

[![Add this repository to your Home Assistant](https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fmotom001%2Fhomeassistant-apps)

By hand: **Settings → Apps → Install app → ⋮ → Repositories → Add**, then enter `https://github.com/motom001/homeassistant-apps`. You need Home Assistant OS.

![The page: one button, and every app with what is still missing](docs/screenshots/page-en.png)

## Where is what

| Folder            | Content                                                                          |
| ----------------- | -------------------------------------------------------------------------------- |
| `repository.yaml` | What Home Assistant shows about this repository                                  |
| `<app>/`          | One folder per app, from [Bring an app into this repository](docs/add-an-app.md) |
| `site/`           | The page for people, German and English: `npm run site`                          |
| `lib/`            | The checks: `npm run check`, `npm run try`                                       |

## Rules

How we work: [AGENTS.md](AGENTS.md). Report a vulnerability: [SECURITY.md](SECURITY.md).

## Licence

[Apache-2.0](LICENSE)
