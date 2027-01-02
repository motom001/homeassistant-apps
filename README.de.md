# Home-Assistant-Apps der Basis-App-Familie

[English](README.md) · **Deutsch**

[![Lizenz](https://img.shields.io/badge/Lizenz-Apache--2.0-blue)](LICENSE)
[![Projekt unterstützen](https://img.shields.io/badge/Unterst%C3%BCtzen-GitHub_Sponsors-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/motom001)

Eine Adresse für Home Assistant, die alle Apps der [basis-app](https://github.com/motom001/basis-app)-Familie mitbringt.

Die Apps, und wie du sie hinzufügst: **[homeassistant.basis-app.de](https://homeassistant.basis-app.de/)**. Hier ist der technische Teil.

**Stand:** gerade begonnen. Noch gibt es keine App zum Installieren; welche als nächste kommt und was fehlt, steht auf der [Seite dieses Repositories](https://homeassistant.basis-app.de/).

## Hinzufügen

[![Dieses Repository zu deinem Home Assistant hinzufügen](https://my.home-assistant.io/badges/supervisor_add_addon_repository.svg)](https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fmotom001%2Fhomeassistant-apps)

Von Hand: **Einstellungen → Apps → App installieren → ⋮ → Repositories → Hinzufügen**, dann `https://github.com/motom001/homeassistant-apps` eintragen. Du brauchst Home Assistant OS.

![Die Seite: ein Knopf, und zu jeder App, was noch fehlt](docs/screenshots/page-de.png)

## Was liegt wo

| Ordner            | Inhalt                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------- |
| `repository.yaml` | Was Home Assistant über dieses Repository zeigt                                         |
| `<app>/`          | Ein Ordner je App, siehe [Eine App in dieses Repository bringen](docs/add-an-app.de.md) |
| `site/`           | Die Seite für Menschen, Deutsch und Englisch: `npm run site`                            |
| `lib/`            | Die Prüfungen: `npm run check`, `npm run try`                                           |

## Regeln

So arbeiten wir: [AGENTS.de.md](AGENTS.de.md). Eine Sicherheitslücke melden: [SECURITY.de.md](SECURITY.de.md).

## Lizenz

[Apache-2.0](LICENSE)
