# Working rules for homeassistant-apps

**English** · [Deutsch](AGENTS.de.md)

The [rules of the family](https://github.com/motom001/basis-app/blob/main/AGENTS.md) hold here: language, commits and pull requests, issues, personal data, CI, operations. This file adds only what is special to this repository.

- **What it is:** the one address people add in Home Assistant for all apps of the family. It holds the description of each app for Home Assistant, not the app itself: code and images stay in the app's own repository.
- **Words:** Home Assistant calls them **apps** (until early 2026: add-ons). Integrations are something else and are not kept here; they come through Home Assistant's Marketplace.
- **`main` is live.** Every Home Assistant that added this address reads `main`. An app comes to `main` only after it was installed and used in a real Home Assistant.
- **Only public repositories.** Name no private one and nothing from it.
- **Personas** are those of [basis-app](https://github.com/motom001/basis-app/blob/main/docs/personas.md): Sam runs the apps at home, Dana builds one, Mo looks after this repository.
- **No version of its own:** nothing is released from here. Each app has its version in its `config.yaml`, the one of its image.
- **Check before a pull request:** `npm run check`.
