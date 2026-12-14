import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const indexPath = resolve(root, "dist/index.html");
const ssrEntry = resolve(root, "dist-ssr/entry-server.js");

const { render } = await import(pathToFileURL(ssrEntry).href);
const html = await readFile(indexPath, "utf8");

const marker = '<div id="root"></div>';
if (!html.includes(marker)) {
  throw new Error(`prerender: marker ${marker} not found in dist/index.html`);
}

const markup = render();
const out = html.replace(marker, `<div id="root">${markup}</div>`);
await writeFile(indexPath, out, "utf8");

console.log(`prerender: injected ${markup.length.toLocaleString()} chars into dist/index.html`);
