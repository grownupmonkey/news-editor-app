// Check a drafted story and add it to data/stories. Removes stories older than 28 days.
// Usage: node pipeline/save.mjs <draft.json>
import fs from "node:fs";
import path from "node:path";
import { OUT, INDEX, readJSON, writeJSON } from "./lib.mjs";

const KEEP_DAYS = 28;
const file = process.argv[2];
const d = readJSON(file, null);
if (!d) { console.error(`Could not read JSON from ${file}`); process.exit(1); }

const problems = [];
const need = ["lang", "topic", "url", "source", "published", "title", "kicker", "blurb", "levels"];
need.forEach((k) => { if (!d[k]) problems.push(`missing "${k}"`); });
if (d.lang && !["fr", "es"].includes(d.lang)) problems.push('lang must be "fr" or "es"');
if (d.url && !/^https?:\/\//.test(d.url)) problems.push("url must be the article's full URL");
for (const k of ["low", "mid", "high"]) {
  const L = d.levels?.[k];
  if (!L) { problems.push(`levels.${k} is missing`); continue; }
  if (!Number.isInteger(L.lexile)) problems.push(`levels.${k}.lexile must be a whole number`);
  const s = L.s || [];
  if (s.length < 6 || s.length > 12) problems.push(`levels.${k} has ${s.length} sentences, needs 6-12`);
  if (s[0]?.err) problems.push(`levels.${k}: the first sentence must not carry an error`);
  const errs = s.filter((x) => x.err);
  if (errs.length !== 3) problems.push(`levels.${k} has ${errs.length} planted errors, needs exactly 3`);
  s.forEach((x, i) => {
    if (typeof x.t !== "string" || !x.t.trim()) problems.push(`levels.${k}.s[${i}] has no "t"`);
    if (x.err) {
      if (x.err.trim() === x.t.trim()) problems.push(`levels.${k}.s[${i}]: err is the same as t`);
      if (!Array.isArray(x.accept) || !x.accept.length) problems.push(`levels.${k}.s[${i}]: needs "accept" phrases`);
      if (!Array.isArray(x.bad) || !x.bad.length) problems.push(`levels.${k}.s[${i}]: needs "bad" phrases`);
      if (!x.why) problems.push(`levels.${k}.s[${i}]: needs "why"`);
    }
  });
}
const index = readJSON(INDEX, []);
if (index.some((s) => s.url === d.url)) problems.push("this article has already been used");
if (problems.length) { console.error("NOT SAVED. Fix these:\n- " + problems.join("\n- ")); process.exit(1); }

const today = new Date().toISOString().slice(0, 10);
const slug = d.title.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50);
const id = `${today}-${d.lang}-${d.topic}-${slug}`;
const rec = { id, date: today, ...d };
writeJSON(path.join(OUT, id + ".json"), rec);
index.unshift({ id, lang: d.lang, topic: d.topic, date: today, url: d.url, source: d.source, title: d.title, kicker: d.kicker, blurb: d.blurb });

const cutoff = new Date(Date.now() - KEEP_DAYS * 864e5).toISOString().slice(0, 10);
for (const s of index.filter((s) => s.date < cutoff)) fs.rmSync(path.join(OUT, s.id + ".json"), { force: true });
writeJSON(INDEX, index.filter((s) => s.date >= cutoff));
console.log(`Saved ${id}`);
