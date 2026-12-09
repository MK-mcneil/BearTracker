"""
validate.py -- Quality-check the dataset before publishing.

WHAT IT CHECKS
    - Every required field is present on every actor and event
    - Dates are real dates in YYYY-MM-DD format
    - Every organization has a valid service and at least one actor
    - Every event's `actor` exists in actors.yaml
    - Every `related_geo` points at a real geopolitical event
    - Every ATT&CK technique ID exists in the current ATT&CK release
    - Every curated malware entry has a name and valid type, and any ATT&CK
      software ID (S####) it gives really exists
    - Confidence levels, event types and Admiralty ratings use allowed values
    - No duplicate IDs

"""

import json
import sys
from datetime import date
from pathlib import Path

from common import load_organizations, load_yaml

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"

# Allowed values. Defined once here so every check uses the same list.
CONFIDENCE = {"low", "moderate", "high"}
SERVICES = {"GRU", "SVR", "FSB", "Hacktivist"}
EVENT_TYPES = {"espionage", "destructive", "disruptive", "ddos", "hack-and-leak",
               "law-enforcement", "advisory"}
GEO_CATEGORIES = {"conflict", "election", "sanctions", "diplomacy", "alliance",
                  "sport", "protest", "other"}
RELIABILITY = set("ABCDEF")         # Admiralty: source reliability
CREDIBILITY = set("123456")         # Admiralty: information credibility

MALWARE_TYPES = {"backdoor", "implant", "wiper", "ics", "loader", "stealer", "ddos",
                 "ransomware", "framework", "tool", "other"}
REQUIRED_ORG = ["id", "service", "name", "kind", "mission", "cyber_role"]
REQUIRED_ACTOR = ["id", "name", "attribution_confidence"]
REQUIRED_CYBER = ["id", "date", "date_type", "title", "actor", "attribution_confidence",
                  "event_type", "target_countries", "source"]
REQUIRED_GEO = ["id", "date", "title", "category", "source"]


def check_date(value):
    """YAML turns 2022-02-24 into a Python date automatically. If it's still a
    string, try to parse it -- if that fails, it's not a valid date."""
    if isinstance(value, date):
        return True
    try:
        date.fromisoformat(str(value))
        return True
    except ValueError:
        return False


def main():
    errors = []     # problems that must be fixed
    warnings = []   # things worth a look, but not fatal

    orgs, actors = load_organizations()
    cyber = load_yaml(DATA / "events" / "cyber.yaml")
    geo = load_yaml(DATA / "events" / "geopolitical.yaml")

    # Load the valid technique list produced by import_attack.py (if present).
    attack_file = DATA / "generated" / "attack_groups.json"
    valid_techniques = valid_software = None
    if attack_file.exists():
        attack = json.loads(attack_file.read_text())
        valid_techniques = set(attack["techniques"])
        valid_software = set(attack.get("software", {}))
    else:
        warnings.append("attack_groups.json not found -- run import_attack.py "
                        "to enable technique ID checks")

    # --- Organizations ----------------------------------------------------
    org_ids, org_services = set(), set()
    for o in orgs:
        label = f"organization '{o.get('id', '?')}'"
        for field in REQUIRED_ORG:
            if not o.get(field):
                errors.append(f"{label}: missing '{field}'")
        if o.get("id") in org_ids:
            errors.append(f"{label}: duplicate id")
        org_ids.add(o.get("id"))
        if o.get("service") not in SERVICES:
            errors.append(f"{label}: service must be one of {sorted(SERVICES)}")
        if o.get("service") in org_services:
            errors.append(f"{label}: another organization already uses service '{o.get('service')}'")
        org_services.add(o.get("service"))
        if o.get("kind") not in {"state", "non-state"}:
            errors.append(f"{label}: kind must be 'state' or 'non-state'")
        if not o.get("actors"):
            warnings.append(f"{label}: has no actors yet")

    # --- Actors -----------------------------------------------------------
    # (service is inherited from the organization, already checked above)
    actor_ids = set()
    for a in actors:
        label = f"actor '{a.get('id', '?')}'"
        for field in REQUIRED_ACTOR:
            if not a.get(field):
                errors.append(f"{label}: missing '{field}'")
        if a.get("id") in actor_ids:
            errors.append(f"{label}: duplicate id")
        actor_ids.add(a.get("id"))
        if a.get("attribution_confidence") not in CONFIDENCE:
            errors.append(f"{label}: attribution_confidence must be low/moderate/high")

        # Curated malware list (optional)
        seen_names = set()
        for m in a.get("malware") or []:
            mlabel = f"{label} malware '{m.get('name', '?')}'"
            if not m.get("name"):
                errors.append(f"{label}: a malware entry is missing 'name'")
            elif m["name"].lower() in seen_names:
                errors.append(f"{mlabel}: listed twice")
            seen_names.add(str(m.get("name", "")).lower())
            if m.get("type") not in MALWARE_TYPES:
                errors.append(f"{mlabel}: type must be one of {', '.join(sorted(MALWARE_TYPES))}")
            fs = m.get("first_seen")
            if fs is not None and not (isinstance(fs, int) and 1990 <= fs <= 2100):
                errors.append(f"{mlabel}: first_seen must be a year like 2022, or null")
            if m.get("attack_id") and valid_software is not None and m["attack_id"] not in valid_software:
                errors.append(f"{mlabel}: attack_id '{m['attack_id']}' is not an ATT&CK software ID")
            src = m.get("source") or {}
            if src and not str(src.get("url", "")).startswith("http"):
                errors.append(f"{mlabel}: source needs a url")
            if not m.get("verified"):
                warnings.append(f"{mlabel}: not yet verified by analyst")

    # --- Geopolitical events ----------------------------------------------
    geo_ids = set()
    for g in geo:
        label = f"geo event '{g.get('id', '?')}'"
        for field in REQUIRED_GEO:
            if not g.get(field):
                errors.append(f"{label}: missing '{field}'")
        if g.get("id") in geo_ids:
            errors.append(f"{label}: duplicate id")
        geo_ids.add(g.get("id"))
        if not check_date(g.get("date")):
            errors.append(f"{label}: bad date '{g.get('date')}'")
        if g.get("category") not in GEO_CATEGORIES:
            errors.append(f"{label}: category '{g.get('category')}' not allowed")

    # --- Cyber events -----------------------------------------------------
    cyber_ids = set()
    for e in cyber:
        label = f"cyber event '{e.get('id', '?')}'"
        for field in REQUIRED_CYBER:
            if not e.get(field):
                errors.append(f"{label}: missing '{field}'")
        if e.get("id") in cyber_ids:
            errors.append(f"{label}: duplicate id")
        cyber_ids.add(e.get("id"))

        if not check_date(e.get("date")):
            errors.append(f"{label}: bad date '{e.get('date')}'")
        if e.get("date_type") not in {"occurred", "disclosed"}:
            errors.append(f"{label}: date_type must be 'occurred' or 'disclosed'")
        if e.get("actor") not in actor_ids:
            errors.append(f"{label}: unknown actor '{e.get('actor')}'")
        if e.get("attribution_confidence") not in CONFIDENCE:
            errors.append(f"{label}: attribution_confidence must be low/moderate/high")
        if e.get("event_type") not in EVENT_TYPES:
            errors.append(f"{label}: event_type '{e.get('event_type')}' not allowed")

        for gid in e.get("related_geo", []) or []:
            if gid not in geo_ids:
                errors.append(f"{label}: related_geo '{gid}' does not exist")

        src = e.get("source") or {}
        if not src.get("url", "").startswith("http"):
            errors.append(f"{label}: source needs a url")
        if str(src.get("reliability")) not in RELIABILITY:
            errors.append(f"{label}: source reliability must be A-F")
        if str(src.get("credibility")) not in CREDIBILITY:
            errors.append(f"{label}: source credibility must be 1-6")

        if valid_techniques is not None:
            for t in e.get("techniques", []) or []:
                if t not in valid_techniques:
                    errors.append(f"{label}: technique '{t}' not in ATT&CK")

        if not e.get("verified"):
            warnings.append(f"{label}: not yet verified by analyst")

    # --- Report -----------------------------------------------------------
    print(f"Checked {len(orgs)} organizations, {len(actors)} actors, {len(geo)} geopolitical events, "
          f"{len(cyber)} cyber events.")
    unverified = [w for w in warnings if "not yet verified" in w and "cyber event" in w]
    unverified_malware = [w for w in warnings if "not yet verified" in w and "malware" in w]
    other_warnings = [w for w in warnings if "not yet verified" not in w]
    for w in other_warnings:
        print(f"  WARNING: {w}")
    if unverified:
        print(f"  NOTE: {len(unverified)} cyber events still marked verified: false")
    if unverified_malware:
        print(f"  NOTE: {len(unverified_malware)} malware entries still marked verified: false")
    for err in errors:
        print(f"  ERROR: {err}")

    if errors:
        print(f"\nFAILED with {len(errors)} error(s).")
        sys.exit(1)
    print("\nAll checks passed.")


if __name__ == "__main__":
    main()
