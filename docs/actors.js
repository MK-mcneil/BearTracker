/* =============================================================================
   actors.js: the Actors directory.

   One section per organization (GRU, SVR, FSB, hacktivists): its profile,
   then a grid of listing cards, one per actor. Each card links to that
   actor's own page (actor.html?id=...). The pills at the top show one
   service at a time; actors.html#gru opens with GRU selected.
   ============================================================================= */

renderShell("actors");

const opCount = {};
DATA.cyber.forEach(e => { opCount[e.actor] = (opCount[e.actor] || 0) + 1; });

let selected = "";   // "" = all services, or a service name

document.getElementById("intro").textContent =
  `${DATA.actors.length} groups across Russia's three intelligence services and the hacktivist ecosystem. ` +
  `Each card's image is the group's technique fingerprint: one bar per ATT&CK tactic, from reconnaissance on the left to impact on the right.`;

function card(a) {
  const n = opCount[a.id] || 0;
  const techCount = actorTechniques(a).size;
  return `<a class="card" href="actor.html?id=${encodeURIComponent(a.id)}">
    <div class="plate">${fingerprintSVG(a)}<span class="badge">${confLabel(a.attribution_confidence)}</span></div>
    <div class="card-body">
      <div class="card-title"><span>${esc(a.name)}</span></div>
      <div class="card-sub">${a.unit ? esc(a.unit) : "No unit publicly attributed"}</div>
      <div class="card-meta">${plural(n, "operation")}, ${plural(techCount, "technique")}</div>
    </div>
  </a>`;
}

function orgSection(o) {
  const actors = o.actor_ids.map(id => actorById[id]);
  return `<section class="org" id="${esc(o.id)}" aria-labelledby="h-${esc(o.id)}">
    <div class="org-head">
      <div>
        <h2 id="h-${esc(o.id)}"><i class="dot" style="background:${svc(o.service)}"></i>${esc(o.name)}</h2>
        <p class="full">${esc(o.full_name)}</p>
        ${o.reports_to ? `<p class="reports">Reports to the ${esc(o.reports_to.replace(/^the /i, ""))}</p>` : ""}
      </div>
      <div>
        <p class="role">${esc(o.cyber_role)}</p>
        <p class="reports">${esc(o.mission)}</p>
      </div>
    </div>
    <div class="cards">${actors.map(card).join("")}</div>
  </section>`;
}

function render() {
  const pills = [["", "All", DATA.actors.length],
    ...DATA.organizations.map(o => [o.service, o.service === "Hacktivist" ? "Hacktivists" : o.service, o.actor_ids.length])];
  document.getElementById("service-pills").innerHTML = pills.map(([v, label, n]) =>
    `<button class="pill" type="button" data-svc="${esc(v)}" aria-pressed="${v === selected}">
      ${v ? `<i class="dot" style="background:${svc(v)}"></i>` : ""}${esc(label)} <span class="count">${n}</span></button>`).join("");
  document.querySelectorAll("[data-svc]").forEach(b => b.onclick = () => {
    selected = b.dataset.svc;
    history.replaceState(null, "", selected ? `#${selected.toLowerCase()}` : location.pathname);
    render();
  });

  const orgs = DATA.organizations.filter(o => !selected || o.service === selected);
  document.getElementById("orgs").innerHTML = orgs.map(orgSection).join("");
}

// actors.html#gru (or #svr, #fsb, #hacktivist) opens with that service selected.
const fromHash = location.hash.slice(1).toLowerCase();
selected = SERVICES.find(s => s.toLowerCase() === fromHash) || "";
render();
