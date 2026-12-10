import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const OUT = path.join(ROOT, "data", "stories");
export const INDEX = path.join(OUT, "index.json");
export const readJSON = (p, d) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return d; } };
export const writeJSON = (p, v) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(v, null, 1) + "\n"); };

// Downloads with curl, using curl's own identity.
export function get(url) {
  try {
    return execFileSync("curl", ["-sS", "-L", "--compressed", "--fail", "--max-time", "20", url], { encoding: "utf8", maxBuffer: 20 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
  } catch (e) {
    throw new Error(String(e.stderr || e.message).trim().split("\n").pop());
  }
}
