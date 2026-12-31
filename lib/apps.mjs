/** The apps of this repository: every folder at the top with a config.yaml, as Home Assistant reads them. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

export const root = fileURLToPath(new URL("..", import.meta.url));

export const readYaml = (file) => parse(readFileSync(file, "utf8"));

/** `[{ folder, config }]`, sorted by folder. */
export function readApps(from = root) {
  return readdirSync(from, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(from, entry.name, "config.yaml")))
    .map((entry) => ({
      folder: entry.name,
      config: readYaml(join(from, entry.name, "config.yaml")),
    }))
    .sort((a, b) => a.folder.localeCompare(b.folder));
}
