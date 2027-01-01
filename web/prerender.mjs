// Writes the home page's content into dist/index.html, so crawlers that don't run JavaScript can read it.
import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

import { HomeApp } from "./node_modules/.ssr/home.js";

const file = new URL("dist/index.html", import.meta.url);
const html = await readFile(file, "utf8");
const empty = '<div id="root"></div>';
if (!html.includes(empty)) throw new Error("dist/index.html has no empty root");
await writeFile(
  file,
  html.replace(
    empty,
    () => `<div id="root">${renderToString(createElement(HomeApp))}</div>`,
  ),
);
