# Arbeitsregeln für homeassistant-apps

[English](AGENTS.md) · **Deutsch**

Hier gelten die [Regeln der Familie](https://github.com/motom001/basis-app/blob/main/AGENTS.de.md): Sprache, Commits und Pull Requests, Issues, persönliche Daten, CI, Betrieb. Diese Datei ergänzt nur, was in diesem Repository besonders ist.

- **Was es ist:** die eine Adresse, die man in Home Assistant für alle Apps der Familie hinzufügt. Hier liegt die Beschreibung jeder App für Home Assistant, nicht die App selbst: Code und Images bleiben im Repository der App.
- **Wörter:** Home Assistant nennt sie **Apps** (bis Anfang 2026: Add-ons). Integrationen sind etwas anderes und liegen nicht hier; sie kommen über den Marktplatz von Home Assistant.
- **`main` ist live.** Jedes Home Assistant, das diese Adresse hinzugefügt hat, liest `main`. Eine App kommt erst nach `main`, wenn sie in einem echten Home Assistant installiert und benutzt wurde.
- **Nur öffentliche Repositories.** Kein privates nennen und nichts daraus.
- **Personas** sind die von [basis-app](https://github.com/motom001/basis-app/blob/main/docs/personas.de.md): Sam betreibt die Apps zu Hause, Dana baut eine, Mo pflegt dieses Repository.
- **Keine eigene Version:** Von hier wird nichts veröffentlicht. Jede App hat ihre Version in ihrer `config.yaml`, die ihres Images.
- **Prüfung vor einem Pull Request:** `npm run check`.
