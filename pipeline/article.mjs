// Fetch one article and print its main text.
// Usage: node pipeline/article.mjs <url>
import { JSDOM, VirtualConsole } from "jsdom";
import { Readability } from "@mozilla/readability";
import { get } from "./lib.mjs";

const url = process.argv[2];
if (!url) { console.error("Usage: node pipeline/article.mjs <url>"); process.exit(1); }
let html;
try { html = get(url); }
catch (e) { console.log(`COULD NOT FETCH (${e.message}). Pick another article.`); process.exit(0); }
const dom = new JSDOM(html, { url, virtualConsole: new VirtualConsole() });
const art = new Readability(dom.window.document).parse();
const text = (art?.textContent || "").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n\n").trim();
const short = text.length < 1000;
console.log(`TITLE: ${art?.title || ""}\nSITE: ${art?.siteName || ""}\nPUBLISHED: ${art?.publishedTime || ""}\nLENGTH: ${text.length} characters${short ? " (too short: probably paywalled or not an article; pick another)" : ""}\n\n${text}`);
