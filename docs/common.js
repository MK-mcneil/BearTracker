/* =============================================================================
   common.js: shared by every page (loaded after data.js, before the page's
   own script). Holds the data helpers, the site navigation and footer, and
   the "fingerprint" image drawn on actor cards.
   ============================================================================= */

const DATA = window.TRACKER_DATA;
const SERVICES = ["GRU", "SVR", "FSB", "Hacktivist"];
const SERVICE_VAR = { GRU: "gru", SVR: "svr", FSB: "fsb", Hacktivist: "hack" };
const SERVICE_NOTE = { GRU: "Military intelligence", SVR: "Foreign intelligence", FSB: "Security service", Hacktivist: "Personas and fronts" };

const actorById = Object.fromEntries(DATA.actors.map(a => [a.id, a]));
const orgById = Object.fromEntries(DATA.organizations.map(o => [o.id, o]));

// Service colors are CSS variables (see style.css). `dark` picks the variant
// tuned for the black bands. svc() is for inline styles, svcHex() for SVG.
const svc = (service, dark = false) => `var(--${SERVICE_VAR[service]}${dark ? "-d" : ""})`;
const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const svcHex = (service, dark = false) => cssVar(`--${SERVICE_VAR[service]}${dark ? "-d" : ""}`);

// SECURITY: escape every piece of data before putting it into HTML, so text
// in a data file can never run as code (prevents cross-site scripting).
const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const parseDate = s => new Date(s + "T00:00:00Z");
const fmtDate = s => parseDate(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const yearOf = s => Number(String(s).slice(0, 4));

let regionNames = null;
try { regionNames = new Intl.DisplayNames(["en"], { type: "region" }); } catch { /* older browser */ }
const countryName = c => { try { return regionNames?.of(c) || c; } catch { return c; } };

const plural = (n, word, many) => `${n} ${n === 1 ? word : (many || word + "s")}`;
const confLabel = c => `<span class="conf ${esc(c)}">${esc(c[0].toUpperCase() + c.slice(1))} confidence</span>`;
const TYPE_NAMES = { ics: "ICS", ddos: "DDoS" };
const typeLabel = t => esc(TYPE_NAMES[t] || t.charAt(0).toUpperCase() + t.slice(1).replace(/-/g, " "));
const techUrl = t => `https://attack.mitre.org/techniques/${t.replace(".", "/")}/`;

// --- Icons (simple line drawings, inherit the text color) -------------------
const ICON = {
  overview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>`,
  actors: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.9c1.6.8 2.6 2.5 3 5.1"/></svg>`,
  techniques: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
  reset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>`,
  bug: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="13" rx="5"/><path d="M12 7V4M9 4.5l1.5 2.5M15 4.5L13.5 7M7 11H3M7 16H3.5M17 11h4M17 16h3.5"/></svg>`,
};

// The wordmark glyph: a black low-poly bear head, snarling, with eyeballs.
// Drawn on a 64x64 grid; white shapes are the eyes, muzzle and fangs.
// docs/favicon.svg is the same bear, simplified for the browser tab.
const GLYPH = `<svg viewBox="0 0 64 64" fill="#000" aria-hidden="true">
  <defs><clipPath id="bt-head"><polygon points="12,20 22,15.5 32,14.5 42,15.5 52,20 58,30 59.5,40 54,50 44,58 32,61.5 20,58 10,50 4.5,40 6,30"/></clipPath></defs>
  <!-- ears and head -->
  <polygon points="22.6,16.3 18.6,21.5 12.3,22.9 6.5,20.0 4.0,14.0 5.9,7.8 11.4,4.2 17.8,5.0 22.3,9.8"/>
  <polygon points="60.0,14.0 57.5,20.0 51.7,22.9 45.3,21.5 41.4,16.3 41.7,9.8 46.2,5.0 52.6,4.2 58.1,7.8"/>
  <polygon points="12,20 22,15.5 32,14.5 42,15.5 52,20 58,30 59.5,40 54,50 44,58 32,61.5 20,58 10,50 4.5,40 6,30"/>
  <!-- low-poly mesh: faint facet lines, only visible at larger sizes -->
  <g clip-path="url(#bt-head)" stroke="#3a3a3a" stroke-width=".7">
    <line x1="12" y1="20" x2="32" y2="30"/>
    <line x1="32" y1="14.5" x2="32" y2="30"/>
    <line x1="52" y1="20" x2="32" y2="30"/>
    <line x1="6" y1="30" x2="22" y2="39"/>
    <line x1="58" y1="30" x2="42" y2="39"/>
    <line x1="32" y1="30" x2="22" y2="39"/>
    <line x1="32" y1="30" x2="42" y2="39"/>
    <line x1="4.5" y1="40" x2="16.5" y2="49"/>
    <line x1="59.5" y1="40" x2="47.5" y2="49"/>
    <line x1="10" y1="50" x2="24" y2="57.5"/>
    <line x1="54" y1="50" x2="40" y2="57.5"/>
    <line x1="22" y1="15.5" x2="32" y2="30"/>
    <line x1="42" y1="15.5" x2="32" y2="30"/>
    <line x1="4.5" y1="40" x2="22" y2="39"/>
    <line x1="59.5" y1="40" x2="42" y2="39"/>
  </g>
  <!-- angry eyes, muzzle, nose, snarling mouth and fangs -->
  <polygon points="15,27.6 28,32.8 26.6,37.2 16,33.4" fill="#fff"/>
  <polygon points="49,27.6 36,32.8 37.4,37.2 48,33.4" fill="#fff"/>
  <circle cx="23.2" cy="33.6" r="2"/><circle cx="40.8" cy="33.6" r="2"/>
  <polygon points="22,39 42,39 47.5,49 40,57.5 24,57.5 16.5,49" fill="#fff"/>
  <polygon points="25.5,40.4 38.5,40.4 35.5,45.4 28.5,45.4"/>
  <polygon points="20,50 26,47.6 32,49.6 38,47.6 44,50 38.5,55.6 25.5,55.6"/>
  <polygon points="24.8,48.4 28.8,49.2 26.8,53.8" fill="#fff"/>
  <polygon points="35.2,49.2 39.2,48.4 37.2,53.8" fill="#fff"/>
</svg>`;

const REPO_URL = "https://github.com/MK-mcneil/BearTracker";
const AUTHOR = { name: "MK McNeil", url: "https://www.linkedin.com/in/marykate-mcneil-151117150/" };

// --- Site navigation and footer, injected into every page -------------------
function renderShell(active) {
  const tabs = [
    ["index.html", "overview", "Overview"],
    ["actors.html", "actors", "Actors"],
    ["techniques.html", "techniques", "Techniques"],
  ];
  document.getElementById("site-nav").innerHTML = `
    <a class="visually-hidden" href="#main">Skip to content</a>
    <div class="wrap nav-inner">
      <a class="wordmark" href="index.html">${GLYPH}<span>BearTracker</span></a>
      <nav class="tabs" aria-label="Pages">
        ${tabs.map(([href, key, label]) =>
          `<a class="tab" href="${href}"${key === active ? ' aria-current="page"' : ""}>${ICON[key]}${label}</a>`).join("")}
      </nav>
      <div class="nav-end">
        <a class="nav-link optional" href="${REPO_URL}/blob/main/METHODOLOGY.md">Methodology</a>
        <a class="btn btn-dark btn-sm" href="${REPO_URL}">Source</a>
      </div>
    </div>`;

  document.getElementById("site-footer").innerHTML = `
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <h3>BearTracker</h3>
          <p>An open-source dataset of Russian state and hacktivist cyber operations. Every entry is sourced,
            rated with the Admiralty code, and given an attribution confidence. Entries marked unverified
            have not yet been checked against their primary source.</p>
          <p>Built by <a href="${AUTHOR.url}">${esc(AUTHOR.name)}</a>.</p>
        </div>
        <div>
          <h3>Pages</h3>
          <ul><li><a href="index.html">Overview</a></li><li><a href="actors.html">Actors</a></li>
            <li><a href="techniques.html">Techniques</a></li>
            <li><a href="${REPO_URL}/blob/main/METHODOLOGY.md">Methodology</a></li></ul>
        </div>
        <div>
          <h3>Data</h3>
          <ul><li><a href="https://attack.mitre.org/">MITRE ATT&amp;CK v${esc(DATA.attack_version)}</a></li>
            <li><a href="https://github.com/MISP/misp-galaxy">MISP threat-actor galaxy</a></li>
            <li>Data built ${esc(DATA.generated)}</li></ul>
        </div>
      </div>
      <p class="legal">ATT&amp;CK® is a registered trademark of The MITRE Corporation. Typeset in Wix Madefor, used under the SIL Open Font License.</p>
    </div>`;
}

// --- Techniques ----------------------------------------------------------------
// Every technique an actor is linked to: ATT&CK's list plus your operations.
// Returns Map(techniqueId -> {attack: bool, observed: bool}).
function actorTechniques(a) {
  const m = new Map();
  (a.attack_techniques || []).forEach(t => m.set(t, { attack: true, observed: false }));
  (a.observed_techniques || []).forEach(t => m.set(t, { attack: m.has(t), observed: true }));
  return m;
}

// Count an actor's techniques per tactic, in matrix order.
function tacticCounts(a) {
  const counts = Object.fromEntries(DATA.tactics.map(t => [t.short, 0]));
  actorTechniques(a).forEach((_, t) => (DATA.techniques[t]?.tactics || []).forEach(s => { if (s in counts) counts[s]++; }));
  return DATA.tactics.map(t => counts[t.short]);
}
const MAX_TACTIC_COUNT = Math.max(1, ...DATA.actors.flatMap(tacticCounts));

// --- The fingerprint: an actor card's "photo" ----------------------------------
// One bar per ATT&CK tactic, left to right in kill-chain order; bar height =
// how many techniques the actor is linked to in that tactic. All cards share
// one scale, so a taller fingerprint means a broader known toolkit.
function fingerprintSVG(a, { label = true } = {}) {
  const counts = tacticCounts(a);
  const W = 400, H = 300, padX = 28, top = 64, base = 252;
  const n = counts.length, slot = (W - padX * 2) / n, bw = slot * 0.62;
  const color = svcHex(a.service);
  const bars = counts.map((c, i) => {
    const h = c ? Math.max(6, (c / MAX_TACTIC_COUNT) * (base - top)) : 3;
    const x = padX + i * slot + (slot - bw) / 2;
    return `<rect x="${x.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(4, bw / 2).toFixed(1)}" fill="${color}" opacity="${c ? 1 : 0.28}"/>`;
  }).join("");
  const total = counts.reduce((s, c) => s + c, 0);
  const desc = total
    ? `Technique fingerprint for ${a.name}: ${DATA.tactics.map((t, i) => `${t.name} ${counts[i]}`).join(", ")}.`
    : `${a.name} has no mapped techniques yet.`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(desc)}">
    <rect width="${W}" height="${H}" fill="${color}" opacity="0.09"/>
    <line x1="${padX}" x2="${W - padX}" y1="${base + 0.5}" y2="${base + 0.5}" stroke="${color}" stroke-opacity="0.35"/>
    ${bars}
    ${label ? `<text x="${padX}" y="${base + 30}" font-family="Madefor Text, Arial" font-size="19" fill="#6a6a6a">Reconnaissance</text>
      <text x="${W - padX}" y="${base + 30}" text-anchor="end" font-family="Madefor Text, Arial" font-size="19" fill="#6a6a6a">Impact</text>` : ""}
  </svg>`;
}
