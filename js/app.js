{
const STORIES = window.STORIES || [];
const KEY = "correction-desk-v1";

const LANGS = {
  fr: { name: "Français", short: "FR", hello: "Bienvenue à la rédaction", accents: ["é","è","ê","à","â","ç","ù","û","ô","î","ï","œ","«","»"] },
  es: { name: "Español", short: "ES", hello: "Bienvenidos a la redacción", accents: ["á","é","í","ó","ú","ñ","ü","¿","¡","«","»"] }
};
const TOPICS = window.TOPICS || [];
const LEVELS = [
  { id: "low", name: "Beginner", fr: "Débutant", es: "Principiante", lx: "600–750L", note: "Short sentences, everyday words" },
  { id: "mid", name: "Intermediate", fr: "Intermédiaire", es: "Intermedio", lx: "750–950L", note: "Longer sentences, some new vocabulary" },
  { id: "high", name: "Advanced", fr: "Avancé", es: "Avanzado", lx: "950–1150L", note: "Complex sentences, topic vocabulary" }
];
const STEPS = [["setup","Topics"],["stories","Stories"],["read","Corrections"],["results","Score"]];

/* ---------- state ---------- */
let st = { lang: null, interests: [], level: null, story: null, flags: {}, done: false };
try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && typeof s === "object") st = Object.assign(st, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

const $ = (id) => document.getElementById(id);
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
/* ---------- real stories made by the story pipeline (data/stories) ---------- */
let LIB = [];            // index entries
const CACHE = {};        // id -> full story record
const PIC = { sports: "ball", environment: "bees", animals: "bees", science: "robot", tech: "robot", gaming: "robot", music: "music", film: "music", food: "market", travel: "market" };
const LX = { low: 680, mid: 850, high: 1050 };
const isReal = (id) => LIB.some((x) => x.id === id);
const card = (e) => ({ id: e.id, lang: e.lang, tags: [e.topic], kicker: e.kicker, title: e.title, blurb: e.blurb, pic: PIC[e.topic] || "paper", level: st.level, lexile: LX[st.level], real: true });
function shapeReal(r) {
  const L = r.levels[st.level] || r.levels.mid;
  return { id: r.id, lang: r.lang, tags: [r.topic], kicker: r.kicker, title: r.title, blurb: r.blurb, source: r.source, url: r.url, pic: PIC[r.topic] || "paper", level: st.level, lexile: L.lexile,
    s: L.s.map((x) => x.err ? { t: x.t, err: x.err, keys: [x.accept], bad: x.bad, why: x.why, p: x.p } : { t: x.t, p: x.p }) };
}
const story = () => CACHE[st.story] ? shapeReal(CACHE[st.story]) : STORIES.find((x) => x.id === st.story);
const shown = (s) => s.err || s.t;

/* ---------- pictures: grayscale editorial illustrations ---------- */
function pic(kind) {
  const g = '<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d9d9"/><stop offset="1" stop-color="#7a7a7a"/></linearGradient></defs><rect width="200" height="200" fill="url(#bg)"/>';
  const art = {
    ball: '<rect y="150" width="200" height="50" fill="#5a5a5a"/><ellipse cx="100" cy="158" rx="46" ry="8" fill="#3a3a3a"/><circle cx="100" cy="110" r="44" fill="#f2f2f2"/><path d="M100 66v88M56 110h88M70 78q30 32 0 64M130 78q-30 32 0 64" stroke="#333" stroke-width="4" fill="none"/><circle cx="86" cy="94" r="10" fill="#fff" opacity=".7"/>',
    bees: '<g fill="#efefef" stroke="#555" stroke-width="3">' + [[60,60],[100,60],[140,60],[80,95],[120,95],[160,95],[60,130],[100,130],[140,130]].map(([x,y]) => `<path d="M${x} ${y-20}l17 10v20l-17 10l-17-10v-20z"/>`).join("") + '</g><g transform="translate(128 126) rotate(-20)"><ellipse rx="22" ry="14" fill="#2b2b2b"/><path d="M-8-13v26M4-14v28" stroke="#d9462c" stroke-width="5"/><ellipse cx="-4" cy="-18" rx="12" ry="8" fill="#fff" opacity=".85"/></g>',
    music: '<rect y="140" width="200" height="60" fill="#3d3d3d"/><path d="M20 140l30-60h100l30 60z" fill="#575757"/><circle cx="70" cy="70" r="40" fill="#fff" opacity=".35"/><circle cx="135" cy="62" r="30" fill="#fff" opacity=".25"/><g fill="#1e1e1e">' + [30,52,74,96,118,140,162].map((x,i) => `<circle cx="${x+4}" cy="${158+(i%2)*8}" r="9"/><rect x="${x-4}" y="${166+(i%2)*8}" width="16" height="30"/>`).join("") + '</g><path d="M92 40v36a9 9 0 1 1-6-8V44l34-8v30a9 9 0 1 1-6-8V44z" fill="#d9462c"/>',
    robot: '<rect y="150" width="200" height="50" fill="#bdbdbd"/><path d="M0 150q50-14 100 0t100 0v8H0z" fill="#8f8f8f"/><rect x="62" y="84" width="76" height="56" rx="10" fill="#2f2f2f"/><rect x="74" y="60" width="52" height="30" rx="6" fill="#4a4a4a"/><circle cx="90" cy="75" r="6" fill="#fff"/><circle cx="110" cy="75" r="6" fill="#fff"/><rect x="78" y="44" width="44" height="12" fill="#d9462c"/><circle cx="76" cy="146" r="12" fill="#1a1a1a"/><circle cx="124" cy="146" r="12" fill="#1a1a1a"/><path d="M138 110l26 22" stroke="#2f2f2f" stroke-width="7"/><rect x="156" y="132" width="18" height="10" fill="#efefef"/>',
    paper: '<rect x="40" y="36" width="120" height="140" fill="#f4f4f4" transform="rotate(-4 100 106)"/><g transform="rotate(-4 100 106)" fill="#9a9a9a"><rect x="54" y="52" width="92" height="12" fill="#2a2a2a"/>' + [76,88,100,112,124,136,148,160].map((y) => `<rect x="54" y="${y}" width="${y % 24 ? 92 : 60}" height="5"/>`).join("") + '</g><path d="M60 118h70" stroke="#d9462c" stroke-width="4"/>',
    market: '<rect y="150" width="200" height="50" fill="#5d5d5d"/><path d="M20 70h160l-10 26H30z" fill="#efefef"/>' + [20,52,84,116,148].map((x,i) => `<path d="M${x} 70h32l-4 26h-24z" fill="${i%2?"#d9462c":"#3a3a3a"}"/>`).join("") + '<rect x="32" y="96" width="8" height="56" fill="#2a2a2a"/><rect x="160" y="96" width="8" height="56" fill="#2a2a2a"/><rect x="30" y="118" width="140" height="10" fill="#2a2a2a"/>' + [52,78,104,130].map((x) => `<circle cx="${x}" cy="112" r="9" fill="#f3f3f3"/>`).join("")
  };
  return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}${art[kind] || ""}</svg>`;
}

/* ---------- routing ---------- */
const VIEWS = ["home","setup","stories","read","results","teacher"];
function route() {
  if (st.story && isReal(st.story) && !CACHE[st.story]) {
    fetch(`data/stories/${encodeURIComponent(st.story)}.json`).then((r) => r.ok ? r.json() : Promise.reject(r.status))
      .then((d) => { CACHE[st.story] = d; route(); })
      .catch(() => { st.story = null; save(); route(); });
    return;
  }
  let v = (location.hash || "#home").slice(1);
  if (!VIEWS.includes(v)) v = "home";
  if (v !== "home" && v !== "teacher" && !st.lang) v = "home";
  if ((v === "stories" || v === "read" || v === "results") && (!st.interests.length || !st.level)) v = "setup";
  if ((v === "read" || v === "results") && !story()) v = "stories";
  if (v === "results" && !st.done) v = "read";
  if ("#" + v !== (location.hash || "#home")) history.replaceState(null, "", "#" + v);
  VIEWS.forEach((n) => { $("v-" + n).hidden = n !== v; });
  ({ home: () => {}, setup: drawSetup, stories: drawStories, read: drawRead, results: drawResults, teacher: drawTeacher })[v]();
  drawTop(v);
  window.scrollTo(0, 0);
}
const go = (v) => { if (location.hash === "#" + v) route(); else location.hash = v; };

function drawTop(v) {
  const pill = $("langpill");
  pill.hidden = !st.lang || v === "home";
  if (st.lang) pill.textContent = LANGS[st.lang].name + " · change";
  const at = STEPS.findIndex(([id]) => id === v);
  $("crumbs").innerHTML = v === "home" || v === "teacher" ? "" : STEPS.map(([id, l], i) => `<span class="${i === at ? "on" : i < at ? "done" : ""}">${l}</span>`).join("");
}

/* ---------- teacher: manual story update ---------- */
// The site is static and public, so it cannot start a run itself without exposing a key.
// This opens Claude Code with the request filled in; only someone with write access to the repo can publish.
const UPDATE_PROMPT = "Make a new batch of stories for The Correction Desk. Follow pipeline/WEEKLY_TASK.md from start to finish. I approve publishing without a pull request: commit the new files in data/stories directly to main and push. Change nothing outside data/stories.";
const UPDATE_URL = "https://claude.ai/code?prompt=" + encodeURIComponent(UPDATE_PROMPT) + "&repositories=grownupmonkey/news-editor-app&environment=Default";
function drawTeacher() {
  const last = LIB.map((e) => e.date).sort().pop();
  const day = last && new Date(last + "T12:00:00").toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });
  $("teacher-status").textContent = last ? `Last updated ${day}. There are ${LIB.length} stories on the site.` : "There are no news stories on the site yet, so students see the samples.";
  $("update-stories").href = UPDATE_URL;
}

/* ---------- setup ---------- */
function drawSetup() {
  const L = LANGS[st.lang];
  $("setup-kick").textContent = L.name;
  $("setup-title").textContent = L.hello;
  $("topics").innerHTML = TOPICS.map((t) => `<button type="button" class="topic" data-int="${t.id}" aria-pressed="${st.interests.includes(t.id)}"><span class="tick" aria-hidden="true"></span><b>${esc(t.label)}</b><span class="tl" lang="${st.lang}">${esc(t[st.lang])}</span><span class="td">${esc(t.desc)}</span><span class="ts">From ${t.src[st.lang].map((x) => esc(x.n)).join(", ")}</span></button>`).join("");
  countTopics();
  $("levels").innerHTML = LEVELS.map((l) => `<button type="button" class="lvl" data-lvl="${l.id}" aria-pressed="${st.level === l.id}"><span class="rad"></span><b>${l[st.lang]}</b><small>${l.name} · ${l.note}</small><span class="lx">${l.lx}</span></button>`).join("");
  $("setup-hint").textContent = "";
}

function countTopics() {
  const n = st.interests.length;
  $("tcount").textContent = n ? `${n} topic${n > 1 ? "s" : ""} chosen` : "None chosen yet";
}

/* ---------- stories ---------- */
function drawStories() {
  const L = LANGS[st.lang], lv = LEVELS.find((l) => l.id === st.level);
  $("stories-kick").textContent = `${L.name} · ${lv[st.lang]} (${lv.lx})`;
  const real = LIB.filter((e) => e.lang === st.lang).map(card);
  const pool = real.length ? real : STORIES.filter((s) => s.lang === st.lang);
  const mine = pool.filter((s) => s.tags.some((t) => st.interests.includes(t)));
  const rest = pool.filter((s) => !mine.includes(s));
  mine.sort((a, b) => (b.level === st.level) - (a.level === st.level));
  const names = st.interests.map((id) => (TOPICS.find((i) => i.id === id) || { label: id }).label.toLowerCase());
  $("stories-sub").textContent = mine.length ? `Picked for you from ${names.join(", ")}. Each one hides three false facts.` : `The prototype has no sample stories for ${names.join(", ")} yet, so here is everything in ${L.name}.`;
  const list = mine.length ? mine : rest;
  const fit = (s) => s.real || s.level === st.level ? `<span class="fit yes">At your level · ${s.lexile}L</span>` : `<span class="fit">${s.level === "high" || (s.level === "mid" && st.level === "low") ? "Stretch" : "Easier"} · ${s.lexile}L</span>`;
  const lead = list[0];
  const item = (s) => `<button type="button" class="item" data-story="${s.id}"><span class="pic">${pic(s.pic)}</span><span><span class="meta">${esc(s.kicker)}</span><h3>${esc(s.title)}</h3><p>${esc(s.blurb)}</p>${fit(s)}</span></button>`;
  $("feed").innerHTML =
    `<button type="button" class="lead" data-story="${lead.id}"><span class="pic">${pic(lead.pic)}</span><span class="meta">Top story · ${esc(lead.kicker)}</span><h3>${esc(lead.title)}</h3><p>${esc(lead.blurb)}</p>${fit(lead)}</button>` +
    `<div class="list">${list.slice(1).map(item).join("") || '<p class="muted">More stories in your topics are on the way.</p>'}</div>` +
    (mine.length && rest.length ? `<h2 class="sub-h">More in ${L.name}</h2><div class="list">${rest.map(item).join("")}</div>` : "");
}

/* ---------- reading desk ---------- */
function drawRead() {
  const s = story(), L = LANGS[s.lang];
  let paras = [[]];
  s.s.forEach((x, i) => { paras[paras.length - 1].push(`<span class="s${st.flags[i] !== undefined ? " flag" : ""}" data-i="${i}" role="button" tabindex="0">${esc(shown(x))}</span>`); if (x.p) paras.push([]); });
  $("article").innerHTML =
    `<span class="meta">${esc(s.kicker)} · ${s.lexile}L</span><h1>${esc(s.title)}</h1>
     <div class="byline"><span>${esc(s.source)}</span>${s.url ? `<a class="srcbtn" href="${esc(s.url)}" target="_blank" rel="noopener">Open the original article ↗</a>` : '<button type="button" class="srcbtn" id="open-src">Open the original article</button>'}</div>
     <p class="tip">Click any sentence you think is false. Then rewrite it in ${s.lang === "fr" ? "French" : "Spanish"} in the Corrections panel.</p>
     <div class="body">${paras.filter((p) => p.length).map((p) => `<p>${p.join(" ")}</p>`).join("")}</div>`;
  drawDesk();
}
function drawDesk() {
  const s = story(), L = LANGS[s.lang];
  const total = s.s.filter((x) => x.err).length;
  const ids = Object.keys(st.flags).map(Number).sort((a, b) => a - b);
  const fixes = ids.map((i) => `<div class="fix" data-i="${i}"><q>${esc(shown(s.s[i]))}</q><label for="fx-${i}">Your correction</label><textarea id="fx-${i}" data-i="${i}" lang="${s.lang}" spellcheck="false">${esc(st.flags[i])}</textarea><div class="row"><div class="accents">${L.accents.map((a) => `<button type="button" data-acc="${a}" data-i="${i}" aria-label="Insert ${a}">${a}</button>`).join("")}</div><button type="button" class="mini" data-unflag="${i}">Remove</button></div></div>`).join("");
  $("desk").innerHTML =
    `<div class="desk-h"><h2>Corrections</h2><p>${total} false facts are hidden in this story. You have flagged ${ids.length}.</p><div class="count">${Array.from({ length: total }, (_, k) => `<i class="${k < ids.length ? "on" : ""}"></i>`).join("")}</div></div>
     ${fixes || '<div class="empty">Nothing flagged yet. Click a sentence in the story to start a correction.</div>'}
     <div class="submit"><button type="button" class="btn red" id="submit" ${ids.length ? "" : "disabled"}>Submit corrections</button><button type="button" class="mini" id="reset">Start this story over</button></div>`;
}
function openSource() {
  const s = story(), paras = [[]];
  s.s.forEach((x) => { paras[paras.length - 1].push(esc(x.t)); if (x.p) paras.push([]); });
  $("sheet-body").innerHTML = `<span class="meta">${esc(s.source)} · original</span><h2 id="sheet-title">${esc(s.title)}</h2>${paras.filter((p) => p.length).map((p) => `<p>${p.join(" ")}</p>`).join("")}<p class="note">Prototype: this window stands in for the link to the real article on the news site.</p>`;
  $("sheet").hidden = false;
  $("sheet-x").focus();
}
const closeSheet = () => { $("sheet").hidden = true; };

/* ---------- scoring (prototype heuristics) ---------- */
const norm = (t) => String(t).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’`]/g, "'").replace(/[  ]/g, " ").replace(/\s+/g, " ").trim();
const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function has(text, phrase) {
  const p = norm(phrase);
  const end = /\d$/.test(p) ? "(?![\\d])" : "";
  return new RegExp("(^|[^a-z0-9])" + reEsc(p) + end).test(norm(text));
}
const words = (t) => (String(t).match(/[\p{L}\d]+/gu) || []);
function lcs(a, b) {
  const d = Array(b.length + 1).fill(0);
  for (const x of a) { let prev = 0; for (let j = 1; j <= b.length; j++) { const tmp = d[j]; d[j] = x === b[j - 1] ? prev + 1 : Math.max(d[j], d[j - 1]); prev = tmp; } }
  return d[b.length];
}
function grade(x, answer) {
  const out = { truth: 0, lang: 0, tNotes: [], lNotes: [] };
  const a = answer.trim();
  if (!a || norm(a) === norm(x.err)) { out.tNotes.push("The sentence was not changed."); out.lNotes.push("Nothing to check yet."); return out; }
  const hit = x.keys.filter((g) => g.some((k) => has(a, k))).length / x.keys.length;
  const bad = x.bad.filter((b) => has(a, b));
  out.truth = Math.round(100 * (0.75 * hit + 0.25 * (bad.length ? 0 : 1)));
  if (hit === 1 && !bad.length) out.tNotes.push("The fact now matches the original article.");
  else {
    if (hit < 1) out.tNotes.push("The correct fact from the original is missing.");
    if (bad.length) out.tNotes.push(`The false detail is still there: “${bad[0]}”.`);
  }
  const rw = words(x.t), ra = rw.map((w) => w.toLowerCase()), ua = words(a).map((w) => w.toLowerCase());
  let ls = Math.min(1, (2 * lcs(ra, ua) / (ra.length + ua.length)) * 1.15) * 100;
  const missingAcc = [...new Set(rw.filter((w, k) => ra[k] !== norm(ra[k]) && ua.some((u) => u !== ra[k] && norm(u) === norm(ra[k]))))];
  missingAcc.slice(0, 3).forEach((w) => out.lNotes.push(`Check the accent: “${w}”.`));
  ls -= 10 * Math.min(missingAcc.length, 3);
  if (!/^[«¿¡"]?\s*\p{Lu}/u.test(a)) { ls -= 8; out.lNotes.push("Start the sentence with a capital letter."); }
  if (!/[.!?»"]$/.test(a)) { ls -= 8; out.lNotes.push("End the sentence with punctuation."); }
  out.lang = Math.max(0, Math.round(ls));
  if (!out.lNotes.length) out.lNotes.push(out.lang >= 85 ? "Clear, well-formed sentence." : "Understandable, but the wording strays from the article. Compare with the model sentence.");
  return out;
}

/* ---------- results ---------- */
function drawResults() {
  const s = story();
  const planted = s.s.map((x, i) => [x, i]).filter(([x]) => x.err);
  const graded = planted.map(([x, i]) => ({ x, i, found: st.flags[i] !== undefined, g: st.flags[i] !== undefined ? grade(x, st.flags[i]) : null }));
  const extra = Object.keys(st.flags).map(Number).filter((i) => !s.s[i].err);
  const found = graded.filter((r) => r.found).length;
  const avg = (k) => found ? Math.round(graded.filter((r) => r.found).reduce((n, r) => n + r.g[k], 0) / found) : 0;
  const total = Math.max(0, Math.round(graded.reduce((n, r) => n + (r.found ? 0.6 * r.g.truth + 0.4 * r.g.lang : 0), 0) / planted.length) - 5 * extra.length);
  const verdict = total >= 85 ? "Front-page ready." : total >= 60 ? "Nearly there. A few facts slipped through." : "Back to the newsroom for another look.";
  $("res-head").innerHTML =
    `<div class="score">${total}<small>/100</small></div>
     <div><span class="kick">${esc(s.title)}</span><h1>${verdict}</h1>
     <div class="sum"><span><b>${found}/${planted.length}</b> errors found</span><span><b>${avg("truth")}%</b> truthfulness</span><span><b>${avg("lang")}%</b> language</span>${extra.length ? `<span><b>${extra.length}</b> true sentence${extra.length > 1 ? "s" : ""} flagged</span>` : ""}</div>
     <div class="acts"><button type="button" class="btn red" id="retry">Revise my corrections</button><button type="button" class="btn ghost" id="another">Read another story</button></div></div>`;
  const bar = (label, v, notes) => `<div class="bar"><div class="lbl"><span>${label}</span><span>${v}%</span></div><div class="trk"><div class="val" data-w="${v}"></div></div><ul>${notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>`;
  $("res-list").innerHTML = `<div class="rgrid">` + graded.map((r, k) => r.found
    ? `<div class="r"><h3 class="${r.g.truth === 100 ? "ok" : ""}">Error ${k + 1} · found</h3><dl><div><dt>In the story</dt><dd class="was">${esc(r.x.err)}</dd></div><div><dt>Your correction</dt><dd>${esc(st.flags[r.i])}</dd></div><div><dt>Model sentence</dt><dd>${esc(r.x.t)}</dd></div>${r.x.why && r.g.truth < 100 ? `<div><dt>Why</dt><dd>${esc(r.x.why)}</dd></div>` : ""}</dl><div class="bars">${bar("Truthfulness", r.g.truth, r.g.tNotes)}${bar("Language", r.g.lang, r.g.lNotes)}</div></div>`
    : `<div class="r"><h3>Error ${k + 1} · missed</h3><dl><div><dt>In the story</dt><dd class="was">${esc(r.x.err)}</dd></div><div><dt>The original says</dt><dd>${esc(r.x.t)}</dd></div>${r.x.why ? `<div><dt>Why</dt><dd>${esc(r.x.why)}</dd></div>` : ""}</dl><div class="bars">${bar("Truthfulness", 0, ["Not flagged."])}</div></div>`
  ).join("") + (extra.length ? `<div class="miss"><h3>These sentences were already true (−5 each)</h3>${extra.map((i) => `<p>${esc(s.s[i].t)}</p>`).join("")}</div>` : "") + `</div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => document.querySelectorAll(".val").forEach((el) => { el.style.width = el.dataset.w + "%"; })));
}

/* ---------- events ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button,[data-i].s");
  if (!t) { if (e.target.id === "sheet") closeSheet(); return; }
  if (t.dataset.lang) {
    if (st.lang !== t.dataset.lang) { st.story = null; st.flags = {}; st.done = false; }
    st.lang = t.dataset.lang; save(); go("setup");
  } else if (t.id === "langpill") go("home");
  else if (t.dataset.int) {
    const id = t.dataset.int;
    st.interests = st.interests.includes(id) ? st.interests.filter((x) => x !== id) : st.interests.concat(id);
    t.setAttribute("aria-pressed", st.interests.includes(id)); save(); countTopics(); $("setup-hint").textContent = "";
  } else if (t.dataset.lvl) {
    st.level = t.dataset.lvl; save();
    document.querySelectorAll(".lvl").forEach((b) => b.setAttribute("aria-pressed", b === t));
  } else if (t.id === "t-all" || t.id === "t-none") {
    st.interests = t.id === "t-all" ? TOPICS.map((x) => x.id) : []; save(); drawSetup();
  } else if (t.id === "to-stories") {
    if (!st.interests.length || !st.level) { $("setup-hint").textContent = !st.interests.length ? "Pick at least one topic." : "Choose a reading level."; return; }
    go("stories");
  } else if (t.dataset.story) {
    if (st.story !== t.dataset.story) { st.story = t.dataset.story; st.flags = {}; }
    st.done = false; save(); go("read");
  } else if (t.classList.contains("s")) toggleFlag(+t.dataset.i);
  else if (t.dataset.unflag) toggleFlag(+t.dataset.unflag);
  else if (t.dataset.acc) {
    const ta = $("fx-" + t.dataset.i), a = ta.selectionStart, b = ta.selectionEnd;
    ta.value = ta.value.slice(0, a) + t.dataset.acc + ta.value.slice(b);
    ta.focus(); ta.selectionStart = ta.selectionEnd = a + t.dataset.acc.length;
    st.flags[t.dataset.i] = ta.value; save();
  } else if (t.id === "open-src") openSource();
  else if (t.id === "sheet-x") closeSheet();
  else if (t.id === "submit") { st.done = true; save(); go("results"); }
  else if (t.id === "reset") { st.flags = {}; save(); drawRead(); }
  else if (t.id === "retry") { st.done = false; save(); go("read"); }
  else if (t.id === "another") { st.story = null; st.flags = {}; st.done = false; save(); go("stories"); }
});
function toggleFlag(i) {
  if (st.flags[i] !== undefined) delete st.flags[i]; else st.flags[i] = shown(story().s[i]);
  save();
  const el = document.querySelector(`.s[data-i="${i}"]`);
  if (el) el.classList.toggle("flag", st.flags[i] !== undefined);
  drawDesk();
  const ta = $("fx-" + i);
  if (ta && window.matchMedia("(min-width: 901px)").matches) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
}
document.addEventListener("input", (e) => { if (e.target.matches(".fix textarea")) { st.flags[e.target.dataset.i] = e.target.value; save(); } });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("sheet").hidden) closeSheet();
  if ((e.key === "Enter" || e.key === " ") && e.target.matches(".s")) { e.preventDefault(); toggleFlag(+e.target.dataset.i); }
});
window.addEventListener("hashchange", route);
fetch("data/stories/index.json").then((r) => r.ok ? r.json() : []).catch(() => []).then((d) => { LIB = Array.isArray(d) ? d : []; route(); });
}
