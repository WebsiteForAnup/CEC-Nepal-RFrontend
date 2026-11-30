import { cp, mkdir, readFile, readdir, stat } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const source = new URL("./src/", import.meta.url);
const output = new URL("./.assets/", import.meta.url);
const prototype = new URL("../home/", import.meta.url);
const publicAssets = new URL("../v2/public/", import.meta.url);
const data = new URL("../v2/src/data/", import.meta.url);

async function copy(from, name) {
  const destination = new URL(name, output);
  await mkdir(dirname(fileURLToPath(destination)), { recursive: true });
  await cp(new URL(name, from), destination, { recursive: true });
}

const assetPaths = new Set();
function addAsset(value) {
  const relative = value.split(/[?#]/, 1)[0].replace(/^\//, "");
  if (
    /^(images|imports|downloads|documents)\/[\w./% -]+$/.test(relative) &&
    !relative.split("/").includes("..")
  ) {
    const asset = new URL(relative, publicAssets);
    if (asset.href.startsWith(publicAssets.href)) assetPaths.add(relative);
  }
}

function collectAssets(value) {
  if (typeof value === "string") addAsset(value);
  else if (value && typeof value === "object")
    Object.values(value).forEach(collectAssets);
}

for (const file of await readdir(source)) {
  if (!file.endsWith(".html")) continue;
  const html = await readFile(new URL(file, source), "utf8");
  for (const [, asset] of html.matchAll(/(?:src|href)="(\/?images\/[^"]+)"/g))
    addAsset(asset);
}

const collections = [
  "collections/services.json",
  "collections/projects.json",
  "collections/news-events/feed.json",
  "collections/team/registry.json",
  "collections/gallery.json",
  "collections/downloads.json",
  "global/site-config.json",
  ...(await readdir(new URL("collections/services/", data))).map(
    (file) => "collections/services/" + file,
  ),
];
for (const file of collections)
  collectAssets(JSON.parse(await readFile(new URL(file, data), "utf8")));

await Promise.all(
  ["style.css", "styles", "fonts", "icons"].map((name) =>
    copy(prototype, name),
  ),
);
await copy(new URL("../public/", import.meta.url), "terms.html");

for (const asset of assetPaths) {
  const exists = await stat(new URL(asset, publicAssets)).catch((error) => {
    if (error.code === "ENOENT") return null;
    throw error;
  });
  if (exists?.isFile()) await copy(publicAssets, asset);
}
