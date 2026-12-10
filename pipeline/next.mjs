// Print the topic and language pairs for this run, and move the rotation on.
// Usage: node pipeline/next.mjs [count=15]
import path from "node:path";
import { ROOT, OUT, readJSON, writeJSON } from "./lib.mjs";

const n = parseInt(process.argv[2] || "15", 10);
const topics = Object.keys(readJSON(path.join(ROOT, "pipeline", "feeds.json"), {})).filter((k) => k[0] !== "_");
const pairs = topics.flatMap((t) => ["fr", "es"].map((l) => `${t} ${l}`));
const statePath = path.join(OUT, "state.json");
const state = readJSON(statePath, { cursor: 0 });
const out = Array.from({ length: Math.min(n, pairs.length) }, (_, i) => pairs[(state.cursor + i) % pairs.length]);
state.cursor = (state.cursor + out.length) % pairs.length;
writeJSON(statePath, state);
console.log(out.join("\n"));
