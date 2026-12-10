// List recent articles for one topic and language from the feeds in feeds.json.
// Usage: node pipeline/candidates.mjs <topic> <fr|es> [days=7]
import { JSDOM } from "jsdom";
import { ROOT, INDEX, readJSON, get } from "./lib.mjs";
import path from "node:path";

const [topic, lang, daysArg] = process.argv.slice(2);
const feeds = readJSON(path.join(ROOT, "pipeline", "feeds.json"), {})[topic]?.[lang];
if (!feeds) { console.error(`No feeds for ${topic}:${lang}. Topics: ${Object.keys(readJSON(path.join(ROOT, "pipeline", "feeds.json"), {})).filter((k) => k[0] !== "_").join(", ")}`); process.exit(1); }
const since = Date.now() - (parseInt(daysArg || "7", 10)) * 864e5;
const used = new Set(readJSON(INDEX, []).map((s) => s.url));
const clean = (t) => (t || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const out = [];
for (const [source, url] of feeds) {
  try {
    const doc = new JSDOM(get(url), { contentType: "text/xml" }).window.document;
    const items = [...doc.querySelectorAll("item, entry")];
    for (const it of items) {
      const q = (sel) => it.getElementsByTagName(sel)[0]?.textContent || "";
      const link = (q("link") || it.querySelector("link")?.getAttribute("href") || "").trim().replace(/#.*$/, "").replace(/[?&](utm_|at_)[^#]*$/, "");
      const date = new Date(q("pubDate") || q("dc:date") || q("published") || q("updated") || 0);
      if (!link || used.has(link) || (date.getTime() && date.getTime() < since)) continue;
      out.push({ source, title: clean(q("title")), link, date: date.getTime() ? date.toISOString().slice(0, 10) : "", summary: clean(q("description") || q("summary")).slice(0, 280) });
    }
  } catch (e) { console.error(`! ${source}: ${e.message}`); }
}
console.log(JSON.stringify(out.slice(0, 40), null, 1));
console.error(`${out.length} recent articles found.`);
