const ORCID = "0000-0002-2710-0816";
const GITHUB = "dyoweroig";
const THESIS_YEAR = "2025"; // ORCID entry has no date
const THESIS_URL = "https://www.tdx.cat/handle/10803/694636"; // nor a link
const THESIS_SCHOOL = "Universitat Autònoma de Barcelona";
// Web3Forms access key: forwards messages to my inbox without putting the address in the page
const FORM_KEY = "5ed3c825-fcf5-4d3d-a3f7-8f273c7f1b82";

const TEXT = {
  en: {
    bio: "My research is mostly about the dentition: its morphology and how it wears down. What does it tell us about humans and other primates in the past? I also build open-source tools for this work, so anyone can repeat it. I'm a firm believer in open science.",
    now: "Postdoctoral researcher at Jilin University (吉林大学) · Changchun, China",
    toolsTitle: "Tools",
    toolsNote: 'Free and open source, and all of them are still in active development. If you find a bug, open an issue on GitHub or <a href="#contact">get in touch</a>.',
    papersTitle: "Papers",
    papersNote: "Pulled straight from my ORCID, so this list keeps itself up to date.",
    thesis: "PhD thesis",
    loading: "Loading…",
    failed: "Couldn't reach ORCID right now. The full list is on my ORCID page.",
    repo: "Repository",
    zenodo: "Zenodo",
    howCite: "How to cite",
    copy: "Copy",
    copied: "Copied",
    close: "Close",
    citeLoading: "Formatting…",
    citeFail: "Couldn't load this format right now. The DOI link has everything:",
    wip: "In progress",
    fields: { type: "Type", lang: "Language", runs: "Runs on", year: "Year" },
    footer: "Made by hand, no trackers.",
    contactTitle: "Write to me",
    contactNote: "Questions about a tool, a paper or a collaboration. It lands straight in my inbox.",
    to: "To", from: "From", subject: "Subject",
    fromPh: "your@email.com", subjectPh: "What's it about?", bodyPh: "Dear Albert,",
    send: "Send", sending: "Sending…", sent: "Sent. I'll get back to you soon.",
    sendFail: "Something went wrong and it wasn't sent. Try again in a while, or reach me on Bluesky.",
  },
  ca: {
    bio: "La meva recerca gira sobretot al voltant de la dentició: la seva morfologia i com es desgasta. Què ens explica dels humans i altres primats del passat? També creo eines de codi obert per fer aquesta feina, perquè qualsevol la pugui repetir. Crec en la ciència oberta.",
    now: "Investigador postdoctoral a la Universitat de Jilin (吉林大学) · Changchun, Xina",
    toolsTitle: "Eines",
    toolsNote: 'Gratuïtes, de codi obert i totes en desenvolupament continu. Si hi trobes algun bug, obre un issue a GitHub o <a href="#contact">no dubtis a escriure\'m</a>.',
    papersTitle: "Publicacions",
    papersNote: "Surten directament del meu ORCID, així que la llista s'actualitza sola.",
    thesis: "Tesi doctoral",
    loading: "Carregant…",
    failed: "Ara mateix no es pot connectar amb ORCID. La llista completa és a la meva pàgina d'ORCID.",
    repo: "Repositori",
    zenodo: "Zenodo",
    howCite: "Com citar-ho",
    copy: "Copia",
    copied: "Copiat",
    close: "Tanca",
    citeLoading: "Preparant la cita…",
    citeFail: "Ara mateix no es pot carregar aquest format. Al DOI hi ha totes les dades:",
    wip: "En curs",
    fields: { type: "Tipus", lang: "Llenguatge", runs: "Funciona a", year: "Any" },
    footer: "Fet a mà, sense rastrejadors.",
    contactTitle: "Escriu-me",
    contactNote: "Dubtes sobre una eina, un article o una col·laboració. M'arriba directament al correu.",
    to: "Per a", from: "De", subject: "Assumpte",
    fromPh: "el-teu@correu.com", subjectPh: "De què es tracta?", bodyPh: "Benvolgut Albert,",
    send: "Enviar", sending: "Enviant…", sent: "Enviat. Et respondré aviat.",
    sendFail: "Alguna cosa ha fallat i no s'ha enviat. Torna-ho a provar d'aquí a una estona o escriu-me a Bluesky.",
  },
};

// Hand-written labels, oldest first (by creation date of the GitHub repo). Software that is on ORCID but not here gets an automatic one (see findNewTools).
const TOOLS = [
  {
    name: "PolyTrim",
    repo: "PolyTrim",
    doi: "10.5281/zenodo.18802322",
    tint: "var(--sky)",
    lang: "Python",
    year: "2026",
    type: { en: "3D Slicer module", ca: "Mòdul de 3D Slicer" },
    runs: { en: "3D Slicer 5.x", ca: "3D Slicer 5.x" },
    blurb: {
      en: "A 3D Slicer module that brings every mesh in a folder down to the same polygon count.",
      ca: "Mòdul de 3D Slicer que deixa totes les malles d'una carpeta amb el mateix nombre de polígons.",
    },
  },
  {
    name: "AutoPlaneCut",
    repo: "AutoPlaneCut",
    doi: "10.5281/zenodo.18937287",
    tint: "var(--lilac)",
    lang: "Python",
    year: "2026",
    type: { en: "Batch script", ca: "Script per lots" },
    runs: { en: "Python", ca: "Python" },
    blurb: {
      en: "Finds the occlusal plane and crops a whole folder of tooth meshes in one go.",
      ca: "Troba el pla oclusal i retalla de cop totes les malles de dents d'una carpeta.",
    },
  },
  {
    name: "DAMOS",
    repo: "DAMOS",
    doi: "10.5281/zenodo.20490500",
    tint: "var(--sage)",
    lang: "Python",
    year: "2026",
    type: { en: "Desktop suite", ca: "Suite d'escriptori" },
    runs: { en: "Windows · Python 3.9+", ca: "Windows · Python 3.9+" },
    blurb: {
      en: "Desktop app for 3D tooth meshes. Orient them, trim them, place landmarks and measure surface topography without switching programs.",
      ca: "App d'escriptori per a malles 3D de dents. Les orientes, les retalles, hi poses landmarks i en mesures la topografia sense canviar de programa.",
    },
  },
  {
    name: "WearMap",
    repo: "WearMap",
    doi: "10.5281/zenodo.20487522",
    tint: "var(--blush)",
    lang: "Python",
    year: "2026",
    type: { en: "Desktop app", ca: "App d'escriptori" },
    runs: { en: "Windows · Python 3.10+", ca: "Windows · Python 3.10+" },
    blurb: {
      en: "Measures and classifies wear marks on SEM and macroscopic dental images, with automatic Puech (1983) classification.",
      ca: "Mesura i classifica les marques de desgast en imatges dentals de SEM i macroscòpiques, amb la classificació de Puech (1983) automàtica.",
    },
  },
  {
    name: "Bone Data Manager",
    repo: "BoneDataManager",
    doi: "10.5281/zenodo.23806069",
    tint: "var(--butter)",
    lang: "Dart",
    year: "2026",
    type: { en: "Desktop & mobile app", ca: "App d'escriptori i mòbil" },
    runs: { en: "Windows · Android", ca: "Windows · Android" },
    blurb: {
      en: "Record bones and teeth one row at a time and get an Excel sheet out of it. Your team can sync through its own server if you want.",
      ca: "Registres ossos i dents, una fila per element, i en surt un full d'Excel. Si vols, l'equip pot sincronitzar-se amb el seu propi servidor.",
    },
  },
  {
    name: "Dental Trait Recorder",
    repo: "DentalTraitRecorder",
    doi: "10.5281/zenodo.25219451",
    tint: "var(--peach)",
    lang: "Dart",
    year: "2026",
    type: { en: "Desktop & mobile app", ca: "App d'escriptori i mòbil" },
    runs: { en: "Windows · Android", ca: "Windows · Android" },
    blurb: {
      en: "Score dental morphology with ASUDAS. Pick a tooth, tap the drawing that matches each trait and get an Excel file ready to analyse.",
      ca: "Registra la morfologia dental amb l'ASUDAS. Tries una dent, toques el dibuix que correspon a cada tret i en surt un Excel a punt per analitzar.",
    },
  },
];

let lang = "en";
let pubs = null; // null = loading, [] = failed/empty
let newTools = []; // filled from ORCID + GitHub

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k === "style") n.style.cssText = v;
    else n.setAttribute(k, v);
  }
  for (const k of kids) if (k != null) n.append(k);
  return n;
}

// Each letter sits a hair off, like a real typewriter strike.
function inked(text) {
  return [...text].map((ch, i) => {
    const r = Math.sin((i + 1) * 12.9898 + text.length) * 43758.5453;
    const f = r - Math.floor(r); // stable pseudo-random 0..1
    const s = el("span", {}, ch);
    s.style.transform = `translateY(${((f - 0.5) * 1.4).toFixed(2)}px)`;
    s.style.opacity = (0.82 + f * 0.18).toFixed(2);
    return s;
  });
}

const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Keep each word's letters together, so titles only break between words.
function inkedWords(text) {
  const letters = inked(text);
  const nodes = [];
  let word = null;
  for (const l of letters) {
    if (l.textContent === " ") { nodes.push(" "); word = null; continue; }
    if (!word) nodes.push(word = el("span", { class: "word" }));
    word.append(l);
  }
  return { nodes, letters: letters.filter((l) => l.textContent !== " ") };
}

function typewriterTitle(text, live) {
  const typed = el("span", { class: "typed", "aria-hidden": "true" }, ...inkedWords(text).nodes);
  const h = el("h3", { "aria-label": text }, el("span", { class: "ghost", "aria-hidden": "true" }, text), typed);
  if (!live) return h;
  let timer = null;
  const play = () => {
    if (calm.matches || timer) return;
    const { nodes, letters } = inkedWords(text);
    const caret = el("span", { class: "caret" });
    letters.forEach((l) => { l.style.visibility = "hidden"; });
    typed.replaceChildren(...nodes);
    letters[0].before(caret);
    let i = 0;
    const strike = () => {
      if (i < letters.length) {
        letters[i].style.visibility = "";
        letters[i++].after(caret);
        timer = setTimeout(strike, 45 + Math.random() * 70); // uneven, like a hand on the keys
      } else {
        timer = setTimeout(() => { caret.remove(); timer = null; }, 900);
      }
    };
    strike();
  };
  // start from the card, not just the title
  queueMicrotask(() => h.closest(".label")?.addEventListener("mouseenter", play));
  return h;
}

function renderTools() {
  const t = TEXT[lang];
  const drawer = document.getElementById("drawer");
  drawer.replaceChildren(
    ...[...TOOLS, ...newTools].map((tool, i) => {
      const dl = el("dl");
      for (const [key, val] of [
        ["type", tool.type[lang]],
        ["lang", tool.lang],
        ["runs", tool.runs[lang]],
        ["year", tool.year],
      ]) if (val) dl.append(el("dt", {}, t.fields[key]), el("dd", {}, val));
      return el("article", { class: tool.wip ? "label wip" : "label", style: `--tint:${tool.tint}` },
        el("span", { class: "hole", "aria-hidden": "true" }),
        tool.wip ? el("span", { class: "wip-stamp" }, t.wip) : null,
        el("div", { class: "cat" }, `CAT. Nº AE·${String(i + 1).padStart(3, "0")}`),
        typewriterTitle(tool.name, !tool.wip),
        el("p", {}, tool.blurb[lang]),
        dl,
        tool.wip ? null : el("div", { class: "actions" },
          tool.repo ? el("a", { href: `https://github.com/${GITHUB}/${tool.repo}` }, `${t.repo} →`) : null,
          el("a", { href: `https://doi.org/${tool.doi}` }, `${t.zenodo} →`),
          citeButton({ doi: tool.doi, title: tool.name }),
        ),
      );
    }),
  );
}

// ORCID software without a hand-written label -> automatic label.
// Name, year and DOI come from ORCID; description and language from the matching GitHub repo.
const TINTS = ["--sage", "--blush", "--butter", "--lilac", "--sky", "--peach"];
const squash = (x) => x.toLowerCase().replace(/[^a-z0-9]/g, "");

async function findNewTools(data) {
  const known = new Set(TOOLS.map((x) => x.doi.toLowerCase()));
  const names = TOOLS.map((x) => squash(x.name));
  const found = (data.group || [])
    .map((g) => g["work-summary"][0])
    .filter((s) => s.type === "software")
    .map((s) => {
      const ids = s["external-ids"]?.["external-id"] || [];
      const doi = (ids.find((x) => x["external-id-type"] === "doi")?.["external-id-value"] || "").toLowerCase();
      const name = (s.title?.title?.value || "").split(":")[0].replace(/\s*\(?\b(version|v)\s*\.?\d[\d.]*\)?/i, "").trim();
      return { doi, name, year: s["publication-date"]?.year?.value || "" };
    })
    // same DOI, or a new version of a tool that already has its label
    .filter((x) => x.doi && x.name && !known.has(x.doi) && !names.includes(squash(x.name)));
  if (!found.length) return [];
  let repos = [];
  try {
    const r = await fetch(`https://api.github.com/users/${GITHUB}/repos?per_page=100`);
    if (r.ok) repos = await r.json();
  } catch (_) { /* the label still works without GitHub */ }
  const repoOf = (x) => repos.find((r) => squash(r.name) === squash(x.name));
  const born = (x) => repoOf(x)?.created_at || "9999"; // no repo: goes last
  return found.reverse().sort((a, b) => born(a).localeCompare(born(b))).map((x, i) => {
    const repo = repoOf(x);
    const about = repo?.description || "";
    return {
      ...x,
      repo: repo?.name,
      lang: repo?.language || "",
      tint: `var(${TINTS[(TOOLS.length + i) % TINTS.length]})`,
      type: { en: "Software", ca: "Programari" },
      runs: { en: "", ca: "" },
      blurb: { en: about, ca: about },
    };
  });
}

// ORCID works -> papers only (software goes to "Tools")
const KEEP = new Set(["journal-article", "dissertation-thesis", "book", "book-chapter", "conference-paper", "preprint", "review"]);

function parseWorks(data) {
  return (data.group || [])
    .map((g) => g["work-summary"][0])
    .filter((s) => KEEP.has(s.type))
    .map((s) => {
      const ids = s["external-ids"]?.["external-id"] || [];
      const doi = ids.find((x) => x["external-id-type"] === "doi")?.["external-id-value"];
      return {
        doi: doi || "",
        title: s.title?.title?.value || "",
        journal: s["journal-title"]?.value || "",
        year: s["publication-date"]?.year?.value || (s.type === "dissertation-thesis" ? THESIS_YEAR : ""),
        type: s.type,
        url: doi ? `https://doi.org/${doi}` : s.url?.value || (s.type === "dissertation-thesis" ? THESIS_URL : ""),
      };
    })
    .sort((a, b) => (b.year || "0").localeCompare(a.year || "0"));
}

async function loadPubs() {
  const sources = [
    [`https://pub.orcid.org/v3.0/${ORCID}/works`, { headers: { Accept: "application/json" } }],
    ["data/orcid-works.json", {}], // snapshot, used if ORCID is down
  ];
  for (const [url, opts] of sources) {
    try {
      const r = await fetch(url, opts);
      if (!r.ok) continue;
      const data = await r.json();
      pubs = parseWorks(data);
      if (!pubs.length) continue;
      findNewTools(data).then((list) => {
        if (!list.length) return;
        newTools = list;
        renderTools();
        if (location.hash) goTo(location.hash, false);
      }).catch(() => {});
      break;
    } catch (_) { /* try next */ }
  }
  if (!pubs) pubs = [];
  renderPubs();
  if (location.hash) goTo(location.hash, false);
}

function renderPubs() {
  const t = TEXT[lang];
  const list = document.getElementById("pubs");
  if (pubs === null) return list.replaceChildren(el("li", {}, el("span", { class: "empty" }, t.loading)));
  if (!pubs.length) {
    return list.replaceChildren(el("li", {}, el("span", { class: "empty" },
      t.failed + " ", el("a", { href: `https://orcid.org/${ORCID}` }, "ORCID →"))));
  }
  list.replaceChildren(
    ...pubs.map((p) => {
      const title = p.url ? el("a", { href: p.url }, p.title) : p.title;
      const venue = p.type === "dissertation-thesis" ? t.thesis : p.journal;
      return el("li", {},
        el("span", { class: "yr" }, p.year || "—"),
        el("div", {},
          el("div", { class: "t" }, title),
          venue ? el("div", { class: "j" }, venue) : null,
          citeButton(p.doi ? { doi: p.doi, title: p.title } : p.type === "dissertation-thesis" ? { thesis: true, title: p.title } : null),
        ),
      );
    }),
  );
}

function setLang(next) {
  lang = TEXT[next] ? next : "en";
  document.documentElement.lang = lang;
  try { localStorage.setItem("lang", lang); } catch (_) {}
  document.querySelectorAll("[data-i18n]").forEach((n) => { n.textContent = TEXT[lang][n.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-ph]").forEach((n) => { n.placeholder = TEXT[lang][n.dataset.i18nPh]; });
  document.querySelectorAll("[data-i18n-html]").forEach((n) => { n.innerHTML = TEXT[lang][n.dataset.i18nHtml]; }); // own static strings only
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  renderTools();
  renderPubs();
}

document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
document.getElementById("year").textContent = new Date().getFullYear();

let saved = null;
try { saved = localStorage.getItem("lang"); } catch (_) {}
setLang(saved || "en");
loadPubs();

// contact letter (hidden until the form key is set)
if (FORM_KEY.startsWith("PASTE")) document.getElementById("contact").hidden = true;
const form = document.getElementById("letter");
const status = document.getElementById("letter-status");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const t = TEXT[lang];
  const btn = form.querySelector("button[type=submit]");
  const data = Object.fromEntries(new FormData(form));
  if (data.botcheck) return; // honeypot
  btn.disabled = true;
  btn.textContent = t.sending;
  status.textContent = "";
  try {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: FORM_KEY,
        email: data.email,
        replyto: data.email,
        subject: `[web] ${data.subject || "(no subject)"}`,
        message: data.message,
        from_name: "dyoweroig.github.io",
      }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.success) throw new Error(j.message || r.status);
    form.reset();
    form.classList.add("sent");
    status.textContent = t.sent;
  } catch (_) {
    status.textContent = t.sendFail;
  } finally {
    btn.disabled = false;
    btn.textContent = t.send;
  }
});

// ---------- how to cite ----------
const STYLES = [
  ["APA", "apa"],
  ["MLA", "modern-language-association"],
  ["Chicago", "chicago-author-date"],
  ["Harvard", "harvard-cite-them-right"],
  ["BibTeX", "bibtex"],
];
const citeCache = new Map();

function thesisCitation(style, title) {
  const y = THESIS_YEAR, sc = THESIS_SCHOOL, u = THESIS_URL;
  return {
    apa: `Dyowe Roig, A. E. (${y}). ${title} [Doctoral dissertation, ${sc}]. TDX. ${u}`,
    "modern-language-association": `Dyowe Roig, Albert Epitíe. ${title}. ${y}. ${sc}, PhD dissertation. TDX, ${u.replace("https://", "")}.`,
    "chicago-author-date": `Dyowe Roig, Albert Epitíe. ${y}. “${title}.” PhD diss., ${sc}. ${u}.`,
    "harvard-cite-them-right": `Dyowe Roig, A.E. (${y}) ${title}. PhD thesis. ${sc}. Available at: ${u}.`,
    bibtex: `@phdthesis{DyoweRoig${y},\n  title  = {${title}},\n  author = {Dyowe Roig, Albert Epitíe},\n  school = {${sc}},\n  year   = {${y}},\n  url    = {${u}}\n}`,
  }[style];
}

async function getCitation(work, style) {
  if (work.thesis) return thesisCitation(style, work.title);
  const key = `${work.doi}|${style}`;
  if (citeCache.has(key)) return citeCache.get(key);
  const url = `https://citation.doi.org/format?doi=${encodeURIComponent(work.doi)}&style=${style}&lang=en-US`;
  const ask = () => {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 8000); // don't leave people staring at "Formatting…"
    return fetch(url, { signal: stop.signal }).finally(() => clearTimeout(timer));
  };
  let r = await ask().catch(() => null);
  if (!r?.ok) r = await ask(); // the service hiccups now and then: one retry
  if (!r.ok) throw new Error(r.status);
  let text = (await r.text()).trim();
  if (style === "bibtex") {
    text = text
      .replace(/^(@\w+\{)([^,]+)/, (_, a, key) => a + key.normalize("NFD").replace(/[^\w:-]/g, "")) // keys can't have spaces or accents
      .replace(/,\s*(?=\w+\s*=)/g, ",\n  ")
      .replace(/^\s*abstractNote=\{[\s\S]*?\},\n(?=\s*\w+\s*=)/m, "") // nobody wants the abstract in there
      .replace(/\s*}\s*$/, "\n}");
  }
  citeCache.set(key, text);
  return text;
}

function citeButton(work) {
  if (!work) return null;
  const b = el("button", { type: "button", class: "cite-btn" }, `${TEXT[lang].howCite} →`);
  b.addEventListener("click", () => openCite(work));
  return b;
}

const dlg = document.getElementById("cite");
let current = null;
let currentStyle = "apa";

function openCite(work) {
  current = work;
  renderCite();
  dlg.showModal();
}

async function renderCite() {
  const t = TEXT[lang];
  const tabs = el("div", { class: "cite-tabs", role: "tablist" },
    ...STYLES.map(([label, id]) => {
      const b = el("button", { type: "button", role: "tab", "aria-selected": String(id === currentStyle) }, label);
      b.addEventListener("click", () => { currentStyle = id; renderCite(); });
      return b;
    }));
  const out = el("pre", { class: "cite-out", tabindex: "0" }, t.citeLoading);
  const copy = el("button", { type: "button", class: "cite-copy" }, t.copy);
  const close = el("button", { type: "button", class: "cite-close", "aria-label": t.close }, "×");
  close.addEventListener("click", () => dlg.close());
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(out.textContent); copy.textContent = t.copied; }
    catch (_) { getSelection().selectAllChildren(out); }
    setTimeout(() => { copy.textContent = t.copy; }, 1500);
  });
  dlg.replaceChildren(
    close,
    el("p", { class: "cite-kicker" }, t.howCite),
    el("h3", { class: "cite-title" }, current.title),
    tabs, out,
    el("div", { class: "cite-foot" }, copy),
  );
  const asked = `${current.doi || "thesis"}|${currentStyle}`;
  try {
    const text = await getCitation(current, currentStyle);
    if (asked === `${current.doi || "thesis"}|${currentStyle}`) out.textContent = text;
  } catch (_) {
    out.replaceChildren(t.citeFail + " ", el("a", { href: `https://doi.org/${current.doi}` }, `doi.org/${current.doi}`));
  }
}

dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // click outside the card

// In-page links (e.g. "get in touch" -> #contact). Content is rendered by JS,
// so we scroll ourselves instead of relying on the browser's anchor jump.
function goTo(hash, smooth) {
  const target = hash && document.getElementById(hash.slice(1));
  if (!target || target.hidden) return false;
  const y = target.getBoundingClientRect().top + scrollY - 16;
  const glide = smooth && !calm.matches;
  scrollTo({ top: y, behavior: glide ? "smooth" : "auto" });
  // fallback: if the smooth scroll didn't get there, just jump
  if (glide) setTimeout(() => { if (Math.abs(scrollY - y) > 40) scrollTo({ top: y, behavior: "auto" }); }, 1100);
  return true;
}
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
  if (goTo(a.getAttribute("href"), true)) {
    e.preventDefault();
    history.pushState(null, "", a.getAttribute("href"));
  }
});
// arriving with #contact in the URL: jump once everything has been laid out
addEventListener("load", () => goTo(location.hash, false));
