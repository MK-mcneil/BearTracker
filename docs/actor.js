/* =============================================================================
   actor.js: one page per actor, chosen by the address: actor.html?id=apt28
   ============================================================================= */

renderShell("actors");

const id = new URLSearchParams(location.search).get("id");
const a = actorById[id];
const main = document.getElementById("main");

if (!a) {
  main.innerHTML = `<section class="page-head"><div class="wrap">
    <h1 class="display-md">We couldn't find that actor</h1>
    <p class="lede">The address doesn't match any actor in the dataset. Choose one from the directory instead.</p>
    <p style="margin-top:24px"><a class="btn btn-dark" href="actors.html">Browse actors</a></p></div></section>`;
} else {
  document.title = `${a.name} | BearTracker`;
  const org = orgById[a.org_id];
  const ops = DATA.cyber.filter(e => e.actor === a.id).sort((x, y) => y.date.localeCompare(x.date));
  const techs = actorTechniques(a);
  const aliases = (a.aliases || []).filter(x => x !== a.name);
  const SHOW_ALIASES = 8;

  main.innerHTML = `
    <section class="band-dark profile-hero">
      <div class="wrap">
        <a class="back" href="actors.html#${esc(a.service.toLowerCase())}">${ICON.back}All actors</a>
        <div class="kicker">
          <span class="tag"><i class="dot" style="background:${svc(a.service, true)}"></i>${esc(org.name)}</span>
          <span class="tag">${a.unit ? esc(a.unit) : "No unit publicly attributed"}</span>
        </div>
        <h1 class="display-xl">${esc(a.name)}</h1>
        ${aliases.length ? `<p class="aliases" id="aliases">Also known as ${esc(aliases.slice(0, SHOW_ALIASES).join(", "))}${aliases.length > SHOW_ALIASES
          ? ` <button class="linkish" type="button" id="more-aliases">and ${aliases.length - SHOW_ALIASES} more</button>` : ""}</p>` : ""}
      </div>
    </section>

    <div class="wrap detail">
      <div class="main-col">
        <section class="block"><h2>Strategic purpose</h2><p class="purpose">${esc(a.strategic_purpose)}</p></section>
        <section class="block" id="malware"></section>
        <section class="block" id="ttps"></section>
        <section class="block" id="operations"></section>
      </div>
      <aside class="rail" aria-label="Profile summary">
        <div class="rail-card">
          <div class="big">${ops.length}</div>
          <div class="big-label">${ops.length === 1 ? "tracked operation" : "tracked operations"} in this dataset</div>
          <dl class="facts">
            <div><dt>Attribution</dt><dd>${confLabel(a.attribution_confidence)}<br>${esc(a.attribution_basis)}</dd></div>
            <div><dt>Organization</dt><dd><a href="actors.html#${esc(a.service.toLowerCase())}">${esc(org.full_name)}</a></dd></div>
            <div><dt>Priority targets</dt><dd>${(a.priority_targets || []).map(c => esc(countryName(c))).join(", ") || "Not recorded"}</dd></div>
            <div><dt>Priority sectors</dt><dd>${(a.priority_sectors || []).map(esc).join(", ") || "Not recorded"}</dd></div>
          </dl>
          <div class="rail-actions">
            <a class="btn btn-dark" href="index.html#actor=${encodeURIComponent(a.id)}">Show on the overview timeline</a>
            ${a.attack_id ? `<a class="btn btn-outline" href="${esc(a.attack_url)}" target="_blank" rel="noopener">Open ${esc(a.attack_id)} in ATT&amp;CK</a>` : ""}
          </div>
        </div>
      </aside>
    </div>`;

  // Aliases: show the first few, reveal the rest on request.
  const more = document.getElementById("more-aliases");
  if (more) more.onclick = () => { document.getElementById("aliases").textContent = `Also known as ${aliases.join(", ")}`; };

  // --- Malware and tools ------------------------------------------------------
  const curated = a.malware || [];
  const extra = a.attack_software || [];
  const extraMalware = extra.filter(s => s.type === "malware"), extraTools = extra.filter(s => s.type === "tool");
  const swLink = s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`;
  document.getElementById("malware").innerHTML = `
    <h2>Malware and tools</h2>
    ${curated.length ? `<ul class="mw">${curated.map(m => `<li>
      <span class="mw-icon">${ICON.bug}</span>
      <div>
        <div class="mw-head"><strong>${esc(m.name)}</strong><span class="tag">${typeLabel(m.type)}</span>
          ${m.first_seen ? `<span class="muted small">First seen ${esc(m.first_seen)}</span>` : ""}
          ${m.verified ? "" : `<span class="unverified">Unverified</span>`}</div>
        ${(m.aliases || []).length ? `<div class="muted small">Also called ${m.aliases.map(esc).join(", ")}</div>` : ""}
        ${m.description ? `<p>${esc(m.description)}</p>` : ""}
        <div class="small">${[
          m.source?.url ? `<a class="src" href="${esc(m.source.url)}" target="_blank" rel="noopener">${esc(m.source.name || "Source")}</a>` : "",
          m.attack_id ? `<a class="src" href="${esc(m.attack_url)}" target="_blank" rel="noopener">ATT&amp;CK ${esc(m.attack_id)}</a>` : "",
        ].filter(Boolean).join(", ")}</div>
      </div></li>`).join("")}</ul>`
    : `<p class="muted">No malware families curated yet. Add them under <code>malware:</code> in actors.yaml.</p>`}
    ${extra.length ? `<details class="more"><summary>Also linked by MITRE ATT&amp;CK: ${plural(extraMalware.length, "malware family", "malware families")}${extraTools.length ? ` and ${plural(extraTools.length, "tool")}` : ""}</summary>
      ${extraMalware.length ? `<p><strong>Malware</strong><br>${extraMalware.map(swLink).join(", ")}</p>` : ""}
      ${extraTools.length ? `<p><strong>Tools</strong><br>${extraTools.map(swLink).join(", ")}</p>` : ""}</details>` : ""}`;

  // --- Techniques, grouped by tactic in matrix order -------------------------
  const byTactic = Object.fromEntries(DATA.tactics.map(t => [t.short, []]));
  techs.forEach((how, t) => (DATA.techniques[t]?.tactics || []).forEach(s => byTactic[s]?.push([t, how])));
  const used = DATA.tactics.filter(t => byTactic[t.short].length);
  const observedCount = [...techs.values()].filter(h => h.observed).length;
  document.getElementById("ttps").innerHTML = `
    <h2>Techniques</h2>
    <p class="intro">${plural(techs.size, "technique")} across ${plural(used.length, "tactic")}.
      ${observedCount ? `${observedCount} appear in operations in this dataset.` : "None are recorded in this dataset's operations yet."}
      <a href="techniques.html">Compare with other actors</a></p>
    ${techs.size ? `<div class="matrix-legend" style="--svc:${svc(a.service)}">
        <span><i class="key" style="background:color-mix(in srgb, var(--svc) 70%, #000)"></i>Seen in tracked operations</span>
        <span><i class="key" style="background:var(--surface-strong)"></i>From MITRE ATT&amp;CK's profile only</span></div>
      <div style="--svc:${svc(a.service)}">${used.map(tac => {
        const list = byTactic[tac.short].sort((x, y) => (y[1].observed - x[1].observed) || x[0].localeCompare(y[0]));
        return `<div class="tactic-row"><div class="tname">${esc(tac.name)}<span>${list.length}</span></div>
          <div class="chips">${list.map(([t, how]) =>
            `<a class="chip${how.observed ? " observed" : ""}${how.attack ? " attack" : ""}" href="${techUrl(t)}" target="_blank" rel="noopener"
                title="${esc(t)} ${esc(DATA.techniques[t]?.name)}"><span class="tid">${esc(t)}</span>${esc(DATA.techniques[t]?.name || "")}</a>`).join("")}</div></div>`;
      }).join("")}</div>`
    : `<p class="muted">MITRE ATT&amp;CK doesn't track this group, and no techniques are recorded on its operations yet. Add technique IDs to its events in cyber.yaml.</p>`}`;

  // --- Tracked operations --------------------------------------------------------
  document.getElementById("operations").innerHTML = `
    <h2>Tracked operations</h2>
    ${ops.length ? `<ul class="op-list">${ops.map(e => `<li><a class="op-row" href="index.html#op=${encodeURIComponent(e.id)}">
      <span class="date">${fmtDate(e.date)}</span><span class="title">${esc(e.title)}</span>
      <span class="small">${typeLabel(e.event_type)}</span>${confLabel(e.attribution_confidence)}</a></li>`).join("")}</ul>`
    : `<p class="muted">No operations tracked yet. New reporting on ${esc(a.name)} will appear in the review queue when you run collect.py.</p>`}`;
}
