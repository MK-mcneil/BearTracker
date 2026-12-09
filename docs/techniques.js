/* =============================================================================
   techniques.js: the cross-actor technique explorer.

   Rows are ATT&CK techniques; columns are actors, grouped by service. Each
   cell says whether, and on what evidence, an actor uses the technique:
     filled dot   MITRE ATT&CK's profile of the group lists it
     ring         it appears in an operation in this dataset
     both         filled dot with an outer ring
   Rows are sorted so the most widely shared techniques come first: the
   overlap between actors is often the most interesting finding.
   ============================================================================= */

renderShell("techniques");

const $ = id => document.getElementById(id);
const actors = DATA.organizations.flatMap(o => o.actor_ids.map(id => actorById[id]));
const evidence = Object.fromEntries(actors.map(a => [a.id, actorTechniques(a)]));
const state = { tactic: "", q: "", source: "all" };
// Long names (e.g. "Cyber Army of Russia Reborn") use their short alias in column headers.
const shortName = a => a.name.length > 16 && (a.extra_aliases || [])[0] ? a.extra_aliases[0] : a.name;

// techniques.html#tactic=initial-access opens on that tactic.
const fromHash = new URLSearchParams(location.hash.slice(1)).get("tactic");
if (DATA.tactics.some(t => t.short === fromHash)) state.tactic = fromHash;

function usedBy(t) {
  // Which actors use technique t under the current evidence setting.
  return actors.filter(a => {
    const how = evidence[a.id].get(t);
    return how && (state.source === "all" || how.observed);
  });
}

function rowsFor() {
  const q = state.q;
  return Object.entries(DATA.techniques)
    .filter(([t, info]) => !state.tactic || info.tactics.includes(state.tactic))
    .filter(([t, info]) => !q || t.toLowerCase().includes(q) || info.name.toLowerCase().includes(q))
    .map(([t, info]) => ({ t, info, users: usedBy(t) }))
    .filter(r => r.users.length)
    .sort((a, b) => b.users.length - a.users.length || a.t.localeCompare(b.t));
}

function renderStrip() {
  const countFor = short => Object.entries(DATA.techniques)
    .filter(([t, info]) => (!short || info.tactics.includes(short)) && usedBy(t).length).length;
  const tabs = [["", "All tactics"], ...DATA.tactics.map(t => [t.short, t.name])];
  $("strip").innerHTML = tabs.map(([short, name]) =>
    `<button role="tab" type="button" data-tactic="${esc(short)}" aria-selected="${short === state.tactic}"
       tabindex="${short === state.tactic ? 0 : -1}">${esc(name)}<span>${countFor(short)}</span></button>`).join("");
  const buttons = [...$("strip").querySelectorAll("[data-tactic]")];
  buttons.forEach((b, i) => {
    b.onclick = () => select(b.dataset.tactic);
    // Arrow keys move between tabs, as screen-reader users expect from a tablist.
    b.onkeydown = ev => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
      if (!step) return;
      const next = buttons[(i + step + buttons.length) % buttons.length];
      select(next.dataset.tactic); $("strip").querySelector(`[data-tactic="${next.dataset.tactic}"]`).focus();
    };
  });
  $("strip").querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function select(short) {
  state.tactic = short;
  history.replaceState(null, "", short ? `#tactic=${short}` : location.pathname);
  render();
}

function renderGrid() {
  const rows = rowsFor();
  const tacName = DATA.tactics.find(t => t.short === state.tactic)?.name;
  const shared = rows.filter(r => r.users.length >= 3).length;
  $("summary").textContent = rows.length
    ? `${plural(rows.length, "technique")}${tacName ? ` in ${tacName}` : ""}. ${shared ? `${shared} ${shared === 1 ? "is" : "are"} used by three or more actors.` : ""}`
    : "";

  if (!rows.length) {
    $("grid").innerHTML = `<p class="empty">No techniques match${state.q ? ` "${esc(state.q)}"` : ""}${tacName ? ` in ${esc(tacName)}` : ""}.
      ${state.source === "observed" ? "Switch to ATT&amp;CK and operations to see more." : "Try another tactic or search."}</p>`;
    return;
  }

  const cell = (a, t) => {
    const how = evidence[a.id].get(t);
    if (!how || (state.source === "observed" && !how.observed)) return `<td class="cell"></td>`;
    const kind = how.attack && how.observed ? "both" : how.observed ? "observed" : "attack";
    const label = { both: "ATT&CK profile and tracked operations", observed: "Tracked operations", attack: "ATT&CK profile" }[kind];
    return `<td class="cell" style="--svc:${svc(a.service)}"><span class="mark ${kind}" role="img" aria-label="${esc(a.name)}: ${label}" title="${esc(a.name)}: ${label}"></span></td>`;
  };

  $("grid").innerHTML = `<table>
    <thead><tr><th scope="col">Technique</th>${actors.map(a =>
      `<th scope="col" class="actor-col"><a href="actor.html?id=${encodeURIComponent(a.id)}" title="${esc(a.name)}"><i class="dot" style="background:${svc(a.service)}"></i>${esc(shortName(a))}</a></th>`).join("")}
      <th scope="col" class="actor-col">Actors</th></tr></thead>
    <tbody>${rows.map(({ t, info, users }) => `<tr>
      <th scope="row"><a href="${techUrl(t)}" target="_blank" rel="noopener" style="text-decoration:none">${esc(info.name)}<span class="tid">${esc(t)}</span></a></th>
      ${actors.map(a => cell(a, t)).join("")}
      <td class="total">${users.length}</td></tr>`).join("")}</tbody></table>`;
}

function renderLegend() {
  $("legend").innerHTML = `<span style="--svc:var(--ink)"><i class="mark attack"></i>MITRE ATT&amp;CK profile</span>
    <span style="--svc:var(--ink)"><i class="mark observed"></i>Seen in tracked operations</span>
    <span style="--svc:var(--ink)"><i class="mark both"></i>Both</span>
    <span>Column color shows the actor's service</span>`;
}

function render() { renderStrip(); renderGrid(); }

$("search-icon").innerHTML = ICON.search;
$("q").oninput = e => { state.q = e.target.value.trim().toLowerCase(); renderGrid(); };
document.querySelectorAll("[data-src]").forEach(b => b.onclick = () => {
  state.source = b.dataset.src;
  document.querySelectorAll("[data-src]").forEach(x => x.setAttribute("aria-pressed", x === b));
  render();
});
renderLegend();
render();
