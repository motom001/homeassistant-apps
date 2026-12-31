# Bring an app into this repository

**English** · [Deutsch](add-an-app.de.md)

For Dana, who builds an app of the family and wants it in Home Assistant. The code stays in the app's own repository; here lies only what Home Assistant needs to install the finished image.

## What the app has to bring

| Needed                                                                            | Why                                                                                                                                                                                                                        |
| --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A public image on `ghcr.io/motom001/…` for amd64 and arm64                        | Home Assistant pulls it without signing in.                                                                                                                                                                                |
| A tag for every release, such as `1.2.3`                                          | Home Assistant pulls exactly the tag that `version` names. `next` alone is not enough: nobody would ever be offered an update.                                                                                             |
| Everything it keeps lies below `/data`                                            | It is the only folder that outlives an update, and Home Assistant backs it up.                                                                                                                                             |
| It starts with an empty `/data` that belongs to root, and gives root up by itself | Home Assistant makes the folder this way.                                                                                                                                                                                  |
| Nothing has to be set before the first start                                      | What differs from home to home has to be asked in the app itself. The options of Home Assistant arrive as `/data/options.json`, which our apps do not read yet ([#608](https://github.com/motom001/basis-app/issues/608)). |
| Its page opens under a port of its own                                            | Ingress, the page inside Home Assistant, serves the app below a changing path. None of our apps can do that yet.                                                                                                           |

## The folder

One folder at the top, named like the app:

```text
example/
  config.yaml          what Home Assistant installs
  README.md            two or three sentences, shown in the app store
  DOCS.md              the page "Documentation": first start, address, backup; English, then German
  icon.png             128 × 128
  logo.png             about 250 × 100
  translations/en.yaml and de.yaml   a name for every option and every port
```

```yaml
name: Example
version: "1.2.3"
slug: example # the name of the folder; never change it later, or people lose their data
description: One sentence for the app store
url: https://github.com/motom001/example
image: ghcr.io/motom001/example # without a tag
arch: [aarch64, amd64]
stage: experimental # until it has proven itself
init: false # when the image brings its own init (tini)
ports:
  3000/tcp: 8090 # inside: the number people open; it must be free next to the other apps
webui: http://[HOST]:[PORT:3000]
watchdog: http://[HOST]:[PORT:3000]/api/status # answers 200 only once the app is ready, before that 503
```

All keys: [Home Assistant's reference](https://developers.home-assistant.io/docs/apps/configuration). A database in `/data` needs `backup: cold`, so Home Assistant stops the app while it copies.

As soon as the folder has a `config.yaml`, the [page](../site/content.mjs) shows the app as ready.

## Check it

1. `npm run check` refuses what Home Assistant could not install.
2. `npm run try` starts the image as Home Assistant does, with an empty folder and again with the data of the first start. It needs Docker; CI runs it when the pull request is ready or carries the label `preview`.
3. **In a real Home Assistant,** from the branch of the pull request: add `https://github.com/motom001/homeassistant-apps#<branch>` as a repository. Install, set up, restart, make a backup, restore it. Remove this address afterwards.

`main` is live, so step 3 comes before the merge.
