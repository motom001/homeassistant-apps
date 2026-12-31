# Ablago

[Deutsche Fassung weiter unten](#deutsch)

**On trial.** This app is new in Home Assistant. Keep the originals of your documents until you trust it.

## First start

1. Select **Start**. The first start takes a little longer, because Ablago creates its database.
2. Select **Open web UI**. The setup guide leads you through everything else and makes your account.

There is nothing to set in Home Assistant. If port `8091` is taken, change it on the tab **Configuration** under **Network**.

## Address and access from outside

Ablago opens in a tab of its own, at the address of your Home Assistant with port `8091`, without encryption. Whoever is in your home network reaches the sign-in page. For access from outside put a reverse proxy with https in front, and never forward the port in the router.

## Backup

Home Assistant's backups contain Ablago completely: documents, database and keys. Ablago pauses while the backup runs. Backups of Home Assistant are encrypted; keep their key in a safe place.

## Help

[Manual](https://help.ablago.app/) · [Report a problem](https://github.com/motom001/dms/issues) · Licence: [Apache-2.0](https://github.com/motom001/dms/blob/main/LICENSE)

---

## Deutsch

**Auf Probe.** Diese App ist neu in Home Assistant. Behalte die Originale deiner Unterlagen, bis du ihr vertraust.

### Erster Start

1. Wähle **Starten**. Der erste Start dauert etwas länger, weil Ablago seine Datenbank anlegt.
2. Wähle **Benutzeroberfläche öffnen**. Der Einrichtungsassistent führt dich durch alles Weitere und legt dein Konto an.

In Home Assistant musst du nichts einstellen. Ist Port `8091` belegt, ändere ihn im Reiter **Konfiguration** unter **Netzwerk**.

### Adresse und Zugriff von außen

Ablago öffnet sich in einem eigenen Tab, unter der Adresse deines Home Assistant mit Port `8091`, ohne Verschlüsselung. Wer in deinem Heimnetz ist, erreicht die Anmeldeseite. Für den Zugriff von außen setze einen Reverse-Proxy mit https davor und gib den Port nie im Router frei.

### Sicherung

Die Sicherungen von Home Assistant enthalten Ablago vollständig: Dokumente, Datenbank und Schlüssel. Während der Sicherung pausiert Ablago. Sicherungen von Home Assistant sind verschlüsselt; bewahre den Schlüssel dazu sicher auf.

### Hilfe

[Handbuch](https://help.ablago.app/) · [Ein Problem melden](https://github.com/motom001/dms/issues) · Lizenz: [Apache-2.0](https://github.com/motom001/dms/blob/main/LICENSE)
