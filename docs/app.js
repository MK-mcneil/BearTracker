/* =============================================================================
   app.js: the Overview page.

   Pattern: one `state` object holds the filters; render() redraws every
   section from it. Change state -> call render(). Simple to reason about and
   fast enough for hundreds of events.

   Geopolitical context stays optional: the context row, link lines, lag chart
   and "Context" filter only appear when geopolitical.yaml has entries (HAS_GEO)
   or operations link to them (HAS_LINKS).
   ============================================================================= */

renderShell("overview");

const HAS_GEO = DATA.geo.length > 0;
const HAS_LINKS = DATA.cyber.some(e => (e.lags || []).length);
const geoById = Object.fromEntries(DATA.geo.map(g => [g.id, g]));
const years = [...DATA.cyber, ...DATA.geo].map(e => yearOf(e.date));
const MIN_YEAR = Math.min(...years), MAX_YEAR = Math.max(...years);

const blankState = () => ({ service: "", actor: "", type: "", from: MIN_YEAR, to: MAX_YEAR, linked: false, q: "" });
let state = blankState();

// Deep links: index.html#actor=apt28 filters to an actor;
// index.html#op=cyb-2017-notpetya opens that operation.
function readHash() {
  const p = new URLSearchParams(location.hash.slice(1));
  if (p.get("actor") && actorById[p.get("actor")]) { state = blankState(); state.actor = p.get("actor"); }
  return p.get("op");
}

// ---------------------------------------------------------------------------
// Filtering
// ---------------------------------------------------------------------------
function filtered() {
  return DATA.cyber.filter(e =>
    (!state.service || e.service === state.service) &&
    (!state.actor || e.actor === state.actor) &&
    (!state.type || e.event_type === state.type) &&
    yearOf(e.date) >= state.from && yearOf(e.date) <= state.to &&
    (!state.linked || (e.related_geo || []).length));
}

// ---------------------------------------------------------------------------
// Filter bar
// ---------------------------------------------------------------------------
const $ = id => document.getElementById(id);
function setupFilters() {
  const opt = (v, label) => `<option value="${esc(v)}">${esc(label)}</option>`;
  $("f-service").innerHTML = opt("", "All services") + SERVICES.map(s => opt(s, s)).join("");
  $("f-actor").innerHTML = opt("", "All actors") + DATA.organizations.map(o =>
    `<optgroup label="${esc(o.name)}">${o.actor_ids.map(id => opt(id, actorById[id].name)).join("")}</optgroup>`).join("");
  const types = [...new Set(DATA.cyber.map(e => e.event_type))].sort();
  $("f-type").innerHTML = opt("", "All activity") + types.map(t => opt(t, typeLabel(t))).join("");
  const yrs = []; for (let y = MIN_YEAR; y <= MAX_YEAR; y++) yrs.push(opt(y, y));
  $("f-from").innerHTML = yrs.join(""); $("f-to").innerHTML = yrs.join("");
  $("f-linked-seg").hidden = !HAS_LINKS;
  $("f-reset").innerHTML = `${ICON.reset}<span>Reset</span>`;
  $("search-icon").innerHTML = ICON.search;

  $("f-service").onchange = e => { state.service = e.target.value; if (state.actor && actorById[state.actor].service !== state.service) state.actor = ""; render(); };
  $("f-actor").onchange = e => { state.actor = e.target.value; render(); };
  $("f-type").onchange = e => { state.type = e.target.value; render(); };
  $("f-from").onchange = e => { state.from = Math.min(+e.target.value, state.to); render(); };
  $("f-to").onchange = e => { state.to = Math.max(+e.target.value, state.from); render(); };
  $("f-linked").onchange = e => { state.linked = !!e.target.value; render(); };
  $("f-reset").onclick = () => { state = blankState(); history.replaceState(null, "", location.pathname); $("q").value = ""; render(); };
  $("q").oninput = e => { state.q = e.target.value.trim().toLowerCase(); renderTable(filtered()); };
}
function syncFilters() {
  $("f-service").value = state.service; $("f-actor").value = state.actor; $("f-type").value = state.type;
  $("f-from").value = state.from; $("f-to").value = state.to; $("f-linked").value = state.linked ? "1" : "";
}

// ---------------------------------------------------------------------------
// Timeline: hand-drawn SVG on the black band
// ---------------------------------------------------------------------------
function renderTimeline(events) {
  const el = $("timeline");
  const width = Math.max(el.clientWidth, 760);
  const M = { left: 150, right: 12, top: 26, bottom: 30 };
  const GEO = HAS_GEO ? 32 : 0, LANE = 56, ROW = 14;
  const height = M.top + GEO + SERVICES.length * LANE + M.bottom;
  const t0 = Date.UTC(state.from, 0, 1), t1 = Date.UTC(state.to + 1, 0, 1);
  const x = d => M.left + (parseDate(d) - t0) / (t1 - t0) * (width - M.left - M.right);
  const laneTop = s => M.top + GEO + SERVICES.indexOf(s) * LANE;
  const geoY = M.top + GEO / 2 - 4;

  $("timeline-hint").textContent = "Each dot is one operation, placed by date in its service's lane. Hover for the name; select it for sourcing and techniques."
    + (HAS_GEO ? " Diamonds are geopolitical context you added." : "");

  // Stagger dots that would overlap into up to three rows per lane.
  const pos = {};
  SERVICES.forEach(s => {
    const last = [-Infinity, -Infinity, -Infinity];
    events.filter(e => e.service === s).forEach(e => {
      const px = x(e.date);
      let row = last.findIndex(l => px - l >= 13);
      if (row === -1) row = last.indexOf(Math.min(...last));
      last[row] = px;
      pos[e.id] = { x: px, y: laneTop(s) + LANE / 2 + (row - 1) * ROW };
    });
  });

  let svg = `<svg width="${width}" height="${height}" role="group" aria-label="Timeline of operations by service, ${state.from} to ${state.to}">`;
  svg += `<g class="axis" aria-hidden="true">`;
  for (let y = state.from; y <= state.to + 1; y++) {
    const px = x(`${y}-01-01`);
    svg += `<line x1="${px}" x2="${px}" y1="${M.top - 8}" y2="${height - M.bottom}"/>`;
    if (y <= state.to) svg += `<text x="${(px + x(`${y + 1}-01-01`)) / 2}" y="${height - 8}" text-anchor="middle">${y}</text>`;
  }
  svg += `</g><g aria-hidden="true">`;
  if (HAS_GEO) svg += `<text class="lane-label" x="0" y="${geoY + 4}">Context</text>`;
  SERVICES.forEach(s => {
    const top = laneTop(s);
    svg += `<rect class="lane-bg" x="${M.left}" y="${top + 5}" width="${width - M.left - M.right}" height="${LANE - 10}" rx="10"/>`;
    svg += `<circle cx="6" cy="${top + LANE / 2 - 6}" r="5" fill="${svcHex(s, true)}"/>`;
    svg += `<text class="lane-label" x="18" y="${top + LANE / 2 - 2}">${s}</text>`;
    svg += `<text class="lane-note" x="0" y="${top + LANE / 2 + 14}">${SERVICE_NOTE[s]}</text>`;
  });
  svg += `</g>`;

  if (HAS_GEO) {
    events.forEach(e => (e.related_geo || []).forEach(gid => {
      const g = geoById[gid];
      if (!g || yearOf(g.date) < state.from || yearOf(g.date) > state.to) return;
      const p = pos[e.id], gx = x(g.date);
      svg += `<path class="link" aria-hidden="true" d="M${gx},${geoY + 6} C${gx},${(geoY + p.y) / 2} ${p.x},${(geoY + p.y) / 2} ${p.x},${p.y - 7}"/>`;
    }));
    DATA.geo.filter(g => yearOf(g.date) >= state.from && yearOf(g.date) <= state.to).forEach(g => {
      const gx = x(g.date);
      svg += `<rect class="geo-mark" x="${gx - 5}" y="${geoY - 5}" width="10" height="10" transform="rotate(45 ${gx} ${geoY})" aria-hidden="true"/>`;
      svg += `<circle class="hit" cx="${gx}" cy="${geoY}" r="11" tabindex="0" role="button" data-kind="geo" data-id="${esc(g.id)}"
               aria-label="${esc(`${fmtDate(g.date)}: ${g.title}`)}"/>`;
    });
  }

  events.forEach(e => {
    const p = pos[e.id];
    svg += `<circle class="dot-mark" cx="${p.x}" cy="${p.y}" r="6.5" fill="${svcHex(e.service, true)}" aria-hidden="true"/>`;
    svg += `<circle class="hit" cx="${p.x}" cy="${p.y}" r="12" tabindex="0" role="button" data-kind="cyber" data-id="${esc(e.id)}"
             aria-label="${esc(`${fmtDate(e.date)}: ${e.title}, ${e.actor_name}`)}"/>`;
  });
  el.innerHTML = svg + `</svg>`;

  $("legend").innerHTML = SERVICES.map(s => `<span><i class="dot" style="background:${svc(s, true)}"></i>${s}</span>`).join("")
    + (HAS_GEO ? `<span><i class="diamond"></i>Geopolitical context</span>` : "");
}

function wireTimeline() {
  const el = $("timeline"), tip = $("tooltip");
  const item = t => t.dataset.kind === "geo" ? geoById[t.dataset.id] : DATA.cyber.find(e => e.id === t.dataset.id);
  const show = (t, cx, cy) => {
    const it = item(t);
    const who = t.dataset.kind === "geo" ? "Geopolitical context" : `${it.actor_name}, ${typeLabel(it.event_type).toLowerCase()}`;
    tip.innerHTML = `<strong>${esc(it.title)}</strong><span class="muted">${fmtDate(it.date)}. ${esc(who)}</span>`;
    tip.hidden = false;
    const r = tip.getBoundingClientRect();
    tip.style.left = Math.min(cx + 14, innerWidth - r.width - 8) + "px";
    tip.style.top = Math.min(cy + 14, innerHeight - r.height - 8) + "px";
  };
  el.addEventListener("mousemove", ev => { const t = ev.target.closest(".hit"); t ? show(t, ev.clientX, ev.clientY) : (tip.hidden = true); });
  el.addEventListener("mouseleave", () => { tip.hidden = true; });
  el.addEventListener("focusin", ev => { const t = ev.target.closest(".hit"); if (t) { const r = t.getBoundingClientRect(); show(t, r.right, r.bottom); } });
  el.addEventListener("focusout", () => { tip.hidden = true; });
  const open = t => t && (t.dataset.kind === "geo" ? openGeo(t.dataset.id) : openOp(t.dataset.id));
  el.addEventListener("click", ev => open(ev.target.closest(".hit")));
  el.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(ev.target.closest(".hit")); } });
}

// ---------------------------------------------------------------------------
// The operation sheet (a native <dialog>: focus is trapped, Esc closes it)
// ---------------------------------------------------------------------------
const sheet = $("sheet");
sheet.addEventListener("click", ev => { if (ev.target === sheet) sheet.close(); });   // click on the scrim
function openSheet(html) {
  $("tooltip").hidden = true;
  $("sheet-body").innerHTML = html;
  $("sheet-body").querySelector("[data-close]").onclick = () => sheet.close();
  $("sheet-body").querySelectorAll("[data-op]").forEach(a => a.onclick = ev => { ev.preventDefault(); openOp(a.dataset.op); });
  $("sheet-body").querySelectorAll("[data-geo]").forEach(a => a.onclick = ev => { ev.preventDefault(); openGeo(a.dataset.geo); });
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
}
const sheetTop = label => `<div class="sheet-top"><span class="muted small">${label}</span>
  <button class="icon-btn" type="button" data-close aria-label="Close">${ICON.close}</button></div>`;

function openOp(id) {
  const e = DATA.cyber.find(x => x.id === id);
  if (!e) return;
  const a = actorById[e.actor];
  const techs = e.techniques || [];
  openSheet(`${sheetTop(`${fmtDate(e.date)}, ${e.date_type}`)}
    <div class="pill-row">
      <span class="tag"><i class="dot" style="background:${svc(e.service)}"></i>${esc(e.service)}</span>
      <span class="tag">${typeLabel(e.event_type)}</span>
      ${e.verified ? "" : `<span class="unverified">Unverified</span>`}
    </div>
    <h2 id="sheet-title">${esc(e.title)}</h2>
    ${confLabel(e.attribution_confidence)}
    <dl class="facts">
      <div><dt>Actor</dt><dd><a href="actor.html?id=${encodeURIComponent(a.id)}">${esc(a.name)}</a>${a.unit ? `, ${esc(a.unit)}` : ""}</dd></div>
      <div><dt>Targets</dt><dd>${(e.target_countries || []).map(c => esc(countryName(c))).join(", ") || "Not recorded"}
        ${(e.target_sectors || []).length ? `<br><span class="muted">${e.target_sectors.map(esc).join(", ")}</span>` : ""}</dd></div>
      <div><dt>Source</dt><dd><a href="${esc(e.source.url)}" target="_blank" rel="noopener">${esc(e.source.name)}</a><br>
        <span class="muted">Admiralty rating ${esc(e.source.reliability)}${esc(e.source.credibility)}</span></dd></div>
      <div><dt>Techniques</dt><dd>${techs.length ? `<ul>${techs.map(t =>
        `<li><a href="${techUrl(t)}" target="_blank" rel="noopener">${esc(t)}</a> ${esc(e.technique_names?.[t] || DATA.techniques[t]?.name || "")}</li>`).join("")}</ul>` : "None recorded"}</dd></div>
      ${(e.lags || []).length ? `<div><dt>Context</dt><dd><ul>${e.lags.map(l =>
        `<li><a href="#" data-geo="${esc(l.geo_id)}">${esc(l.geo_title)}</a>, ${l.days >= 0 ? "+" : ""}${l.days} days</li>`).join("")}</ul></dd></div>` : ""}
    </dl>
    ${e.analyst_note ? `<div class="note"><strong>Analyst note</strong>${esc(e.analyst_note)}</div>` : ""}
    <p style="margin-top:24px"><a class="btn btn-dark" href="actor.html?id=${encodeURIComponent(a.id)}">View ${esc(a.name)} profile</a></p>`);
}

function openGeo(id) {
  const g = geoById[id];
  if (!g) return;
  const linked = DATA.cyber.filter(e => (e.related_geo || []).includes(id));
  openSheet(`${sheetTop(`${fmtDate(g.date)}, geopolitical context`)}
    <h2 id="sheet-title">${esc(g.title)}</h2>
    <p>${esc(g.summary || "")}</p>
    <dl class="facts">
      <div><dt>Linked operations</dt><dd>${linked.length ? `<ul>${linked.map(e => {
        const l = e.lags.find(x => x.geo_id === id);
        return `<li><a href="#" data-op="${esc(e.id)}">${esc(e.title)}</a>, ${l.days >= 0 ? "+" : ""}${l.days} days</li>`;
      }).join("")}</ul>` : "None linked"}</dd></div>
      ${g.source?.url ? `<div><dt>Source</dt><dd><a href="${esc(g.source.url)}" target="_blank" rel="noopener">${esc(g.source.name)}</a></dd></div>` : ""}
    </dl>`);
}

// ---------------------------------------------------------------------------
// Stats, lists, bars, table
// ---------------------------------------------------------------------------
function renderStats(events) {
  const stats = [
    [events.length, events.length === 1 ? "operation shown" : "operations shown"],
    [new Set(events.map(e => e.actor)).size, "actors active"],
    [new Set(events.flatMap(e => e.target_countries || [])).size, "countries targeted"],
    [events.filter(e => e.event_type === "destructive").length, "destructive operations"],
  ];
  $("stats").innerHTML = stats.map(([n, l]) => `<div class="stat"><div class="num">${n}</div><div class="label">${l}</div></div>`).join("");
}

const opRow = e => `<li><button class="op-row" type="button" data-op="${esc(e.id)}">
  <span class="date">${fmtDate(e.date)}</span>
  <span class="title">${esc(e.title)}</span>
  <span class="who"><i class="dot" style="background:${svc(e.service)}"></i>${esc(e.actor_name)}</span>
  ${confLabel(e.attribution_confidence)}</button></li>`;

function renderLatest(events) {
  const rows = [...events].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  $("latest").innerHTML = rows.length ? rows.map(opRow).join("") : `<li class="empty">No operations match these filters. Reset to see everything.</li>`;
  $("latest").querySelectorAll("[data-op]").forEach(b => b.onclick = () => openOp(b.dataset.op));
}

function bars(elId, events, field, label) {
  const counts = {};
  events.forEach(e => (e[field] || []).forEach(v => { counts[v] = (counts[v] || 0) + 1; }));
  const rows = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10);
  const max = Math.max(1, ...rows.map(r => r[1]));
  $(elId).innerHTML = rows.length ? rows.map(([k, n]) => `
    <div class="bar-row"><span class="name" title="${esc(label(k))}">${esc(label(k))}</span>
      <span class="track"><span class="fill" style="width:${(n / max) * 100}%"></span></span><span class="val">${n}</span></div>`).join("")
    : `<p class="muted">No operations match these filters.</p>`;
}

function renderLags(events) {
  $("lag-band").hidden = !HAS_LINKS;
  if (!HAS_LINKS) return;
  const CAP = 60;
  const rows = events.filter(e => (e.lags || []).length).map(e => ({
    e, l: e.lags.reduce((b, l) => !b || Math.abs(l.days) < Math.abs(b.days) ? l : b, null) })).sort((a, b) => a.l.days - b.l.days);
  if (!rows.length) { $("lags").innerHTML = `<p class="muted">No linked operations match these filters.</p>`; return; }
  const min = Math.min(0, ...rows.map(r => Math.max(r.l.days, -CAP)));
  const pct = d => ((Math.max(Math.min(d, CAP), -CAP) - min) / (CAP - min)) * 100;
  $("lags").innerHTML = rows.map(({ e, l }) => {
    const z = pct(0), v = pct(l.days);
    return `<div class="lag-row"><span>${esc(e.title)}<br><span class="muted small">${esc(l.geo_title)}</span></span>
      <span class="track"><span class="zero" style="left:${z}%"></span><span class="fill" style="left:${Math.min(z, v)}%;width:${Math.max(Math.abs(v - z), 0.8)}%;background:${svc(e.service)}"></span></span>
      <span class="small">${l.days >= 0 ? "+" : ""}${l.days}d</span></div>`;
  }).join("");
}

function renderTable(events) {
  const q = state.q;
  const rows = [...events].filter(e => !q || [e.title, e.actor_name, e.service, e.event_type,
    ...(e.target_countries || []).map(countryName)].join(" ").toLowerCase().includes(q))
    .sort((a, b) => b.date.localeCompare(a.date));
  $("table").innerHTML = `<thead><tr><th scope="col">Date</th><th scope="col">Operation</th><th scope="col">Actor</th>
    <th scope="col">Activity</th><th scope="col">Targets</th><th scope="col">Confidence</th><th scope="col">Rating</th></tr></thead>
    <tbody>${rows.map(e => `<tr data-op="${esc(e.id)}" tabindex="0">
      <td class="nowrap">${esc(e.date)}</td>
      <td>${esc(e.title)} ${e.verified ? "" : `<span class="unverified">Unverified</span>`}</td>
      <td class="nowrap"><i class="dot" style="background:${svc(e.service)}"></i> ${esc(e.actor_name)}</td>
      <td class="nowrap">${typeLabel(e.event_type)}</td>
      <td>${(e.target_countries || []).map(esc).join(", ")}</td>
      <td>${confLabel(e.attribution_confidence)}</td>
      <td class="nowrap">${esc(e.source.reliability)}${esc(e.source.credibility)}</td></tr>`).join("")
      || `<tr><td colspan="7" class="empty">Nothing matches "${esc(q)}".</td></tr>`}</tbody>`;
  $("table").querySelectorAll("tr[data-op]").forEach(r => {
    r.onclick = () => openOp(r.dataset.op);
    r.onkeydown = ev => { if (ev.key === "Enter") openOp(r.dataset.op); };
  });
}

function render() {
  syncFilters();
  const events = filtered();
  renderTimeline(events);
  renderStats(events);
  renderLatest(events);
  bars("countries", events, "target_countries", countryName);
  bars("sectors", events, "target_sectors", s => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, " "));
  renderLags(events);
  renderTable(events);
}

setupFilters();
wireTimeline();
const opFromHash = readHash();
render();
if (opFromHash) openOp(opFromHash);
window.addEventListener("hashchange", () => { const op = readHash(); render(); if (op) openOp(op); });
let resizeTimer;
window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => renderTimeline(filtered()), 150); });
