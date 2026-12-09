"""
build.py -- Combine all the data into one file the dashboard can read.

WHAT IT DOES
    Reads actors.yaml (organizations + their actors), both event files, and
    the ATT&CK import, joins them
    together, calculates a few things, and writes everything
    to docs/data.js.

THE PIPELINE 
    YAML (human-edited source of truth)
      -> validate.py   (quality control)
      -> build.py      (join + enrich)
      -> data.js       (machine-readable output)
      -> dashboard     (presentation)
    Separating "source data" from "presentation" means you can change the
    dashboard without touching the data, and vice versa.
"""

import json
from datetime import date, datetime, timezone
from pathlib import Path

from common import load_organizations, load_yaml

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
OUT = ROOT / "docs" / "data.js"


def to_date(value):
    """Make sure we have a real date object, whatever YAML gave us."""
    return value if isinstance(value, date) else date.fromisoformat(str(value))


def main():
    orgs, actors = load_organizations()
    cyber = load_yaml(DATA / "events" / "cyber.yaml")
    geo = load_yaml(DATA / "events" / "geopolitical.yaml")

    attack_path = DATA / "generated" / "attack_groups.json"
    attack = json.loads(attack_path.read_text()) if attack_path.exists() else {"groups": {}, "techniques": {}}

    # --- Malware: link curated entries to ATT&CK ---------------------------
    # ATT&CK software lookup by every name and alias, e.g. "snake" -> S0022.
    software = attack.get("software", {})
    sw_by_name = {}
    for sid, sw in software.items():
        for n in [sw["name"], *sw.get("aliases", [])]:
            sw_by_name.setdefault(n.lower(), sid)
    sw_url = lambda sid: f"https://attack.mitre.org/software/{sid}/"

    def resolve_malware(m):
        """Copy a curated entry, filling in its ATT&CK ID if we can find one."""
        m = dict(m)
        sid = m.get("attack_id")
        if not sid:
            for n in [m["name"], *(m.get("aliases") or [])]:
                if n.lower() in sw_by_name:
                    sid = sw_by_name[n.lower()]
                    m["attack_id_matched"] = True   # found by name, not set by you
                    break
        m["attack_id"] = sid
        m["attack_url"] = sw_url(sid) if sid else None
        return m

    # --- Enrich actors with ATT&CK data ------------------------------------
    for a in actors:
        att = attack["groups"].get(a["id"], {})
        # Merge our extra aliases with ATT&CK's, removing duplicates
        # while keeping order (dict.fromkeys is a neat trick for that).
        a["aliases"] = list(dict.fromkeys(att.get("aliases", []) + a.get("extra_aliases", [])))
        a["attack_techniques"] = att.get("techniques", [])
        a["malware"] = [resolve_malware(m) for m in a.get("malware") or []]
        curated_ids = {m["attack_id"] for m in a["malware"] if m["attack_id"]}
        # ATT&CK's software for this actor, minus anything already curated.
        a["attack_software"] = [
            {"id": sid, "url": sw_url(sid), **software[sid]}
            for sid in att.get("software", []) if sid in software and sid not in curated_ids
        ]
        a["attack_url"] = att.get("url")

    actor_by_id = {a["id"]: a for a in actors}
    geo_by_id = {g["id"]: g for g in geo}

    # --- Enrich cyber events ------------------------------------------------
    for e in cyber:
        e["date"] = to_date(e["date"])
        e["service"] = actor_by_id[e["actor"]]["service"]
        e["actor_name"] = actor_by_id[e["actor"]]["name"]

        # Technique names, so the dashboard can show "T1485 Data Destruction"
        e["technique_names"] = {t: attack["techniques"].get(t, "") for t in e.get("techniques", [])}

        # Lag analysis: days from each linked geopolitical event to this one.
        # Positive = cyber event came AFTER the trigger.
        e["lags"] = []
        for gid in e.get("related_geo", []) or []:
            g = geo_by_id[gid]
            e["lags"].append({
                "geo_id": gid,
                "geo_title": g["title"],
                "days": (e["date"] - to_date(g["date"])).days,
            })

    for g in geo:
        g["date"] = to_date(g["date"])

    # --- Organizations: keep the profile, swap the nested actors for ids ----
    # The dashboard looks actors up in the flat `actors` list, so each
    # organization only needs to say WHICH actors belong to it.
    org_payload = []
    for o in orgs:
        profile = {k: v for k, v in o.items() if k != "actors"}
        profile["actor_ids"] = [a["id"] for a in o.get("actors") or []]
        org_payload.append(profile)

    # --- Techniques for the TTP pages -----------------------------------------
    # For each actor, techniques seen in YOUR tracked operations (as opposed to
    # ATT&CK's list for the group). Both are shown, and where they overlap.
    for a in actors:
        a["observed_techniques"] = sorted({t for e in cyber if e["actor"] == a["id"]
                                           for t in e.get("techniques", [])})

    # Ship only the techniques some actor or event actually uses (keeps the
    # file small), each with its name and tactic(s).
    used = {t for a in actors for t in a["attack_techniques"] + a["observed_techniques"]}
    tt = attack.get("technique_tactics", {})
    techniques = {t: {"name": attack["techniques"].get(t, ""), "tactics": tt.get(t, [])}
                  for t in sorted(used)}

    # --- Write output -------------------------------------------------------
    payload = {
        "tactics": attack.get("tactics", []),
        "techniques": techniques,
        "organizations": org_payload,
        "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        "attack_version": attack.get("attack_version", "n/a"),
        "actors": actors,
        "cyber": sorted(cyber, key=lambda e: e["date"]),
        "geo": sorted(geo, key=lambda g: g["date"]),
    }
    # `default=str` tells json how to handle date objects: turn them into text.
    js = "window.TRACKER_DATA = " + json.dumps(payload, indent=1, default=str) + ";\n"
    OUT.write_text(js, encoding="utf-8")
    print(f"Wrote {OUT.relative_to(ROOT)}: {len(orgs)} organizations, {len(actors)} actors, "
          f"{len(cyber)} cyber events, {len(geo)} geopolitical events")


if __name__ == "__main__":
    main()
