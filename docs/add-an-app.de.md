# Eine App in dieses Repository bringen

[English](add-an-app.md) · **Deutsch**

Für Dana, die eine App der Familie baut und sie in Home Assistant haben möchte. Der Code bleibt im Repository der App; hier liegt nur, was Home Assistant braucht, um das fertige Image zu installieren.

## Was die App mitbringen muss

| Nötig                                                                          | Warum                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ein öffentliches Image auf `ghcr.io/motom001/…` für amd64 und arm64            | Home Assistant lädt es ohne Anmeldung.                                                                                                                                                                                              |
| Ein Tag für jedes Release, etwa `1.2.3`                                        | Home Assistant lädt genau das Tag, das `version` nennt. `next` allein reicht nicht: Niemand bekäme je ein Update angeboten.                                                                                                         |
| Alles, was sie behält, liegt unter `/data`                                     | Nur dieser Ordner übersteht ein Update, und Home Assistant sichert ihn mit.                                                                                                                                                         |
| Sie startet mit einem leeren `/data`, das root gehört, und gibt root selbst ab | So legt Home Assistant den Ordner an.                                                                                                                                                                                               |
| Vor dem ersten Start muss nichts eingestellt werden                            | Was von Haus zu Haus anders ist, muss die App selbst erfragen. Die Optionen von Home Assistant kommen als `/data/options.json` an, und das lesen unsere Apps noch nicht ([#608](https://github.com/motom001/basis-app/issues/608)). |
| Ihre Seite öffnet sich unter einem eigenen Port                                | Ingress, also die Seite innerhalb von Home Assistant, liefert die App unter einem wechselnden Pfad aus. Das kann noch keine unserer Apps.                                                                                           |

## Der Ordner

Ein Ordner ganz oben, benannt wie die App:

```text
example/
  config.yaml          was Home Assistant installiert
  README.md            zwei, drei Sätze für den App-Store
  DOCS.md              die Seite „Dokumentation“: erster Start, Adresse, Sicherung; Englisch, dann Deutsch
  icon.png             128 × 128
  logo.png             etwa 250 × 100
  translations/en.yaml und de.yaml   ein Name für jede Option und jeden Port
```

```yaml
name: Example
version: "1.2.3"
slug: example # der Name des Ordners; später nie ändern, sonst sind die Daten der Leute weg
description: One sentence for the app store
url: https://github.com/motom001/example
image: ghcr.io/motom001/example # ohne Tag
arch: [aarch64, amd64]
stage: experimental # bis sie sich bewährt hat
init: false # wenn das Image ein eigenes init mitbringt (tini)
ports:
  3000/tcp: 8090 # innen: die Nummer, die man öffnet; sie muss neben den anderen Apps frei sein
webui: http://[HOST]:[PORT:3000]
watchdog: http://[HOST]:[PORT:3000]/api/status # antwortet erst mit 200, wenn die App bereit ist, vorher mit 503
```

Alle Schlüssel: [Referenz von Home Assistant](https://developers.home-assistant.io/docs/apps/configuration). Eine Datenbank in `/data` braucht `backup: cold`, damit Home Assistant die App anhält, während es kopiert.

Sobald der Ordner eine `config.yaml` hat, zeigt die [Seite](../site/content.mjs) die App als installierbar.

## Prüfen

1. `npm run check` weist ab, was Home Assistant nicht installieren könnte.
2. `npm run try` startet das Image, wie Home Assistant es tut: mit leerem Ordner und noch einmal mit den Daten des ersten Starts. Das braucht Docker; die CI macht es, sobald der Pull Request bereit ist oder das Label `preview` trägt.
3. **In einem echten Home Assistant,** vom Branch des Pull Requests: `https://github.com/motom001/homeassistant-apps#<Branch>` als Repository hinzufügen. Installieren, einrichten, neu starten, sichern, wiederherstellen. Diese Adresse danach wieder entfernen.

`main` ist live, deshalb kommt Schritt 3 vor dem Merge.
