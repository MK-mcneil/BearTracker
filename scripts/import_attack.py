"""
import_attack.py -- Pull actor data from MITRE ATT&CK into this project.

WHAT IT DOES
    1. Downloads MITRE's official ATT&CK Enterprise dataset (a big JSON file in
       STIX 2.1 format) from MITRE's GitHub.
    2. For every actor in data/actors.yaml that has an `attack_id`, finds that
       group in the dataset and extracts:
         - all of its aliases (the vendor names: Fancy Bear, Forest Blizzard...)
         - the techniques ATT&CK says it uses (T-numbers)
         - the malware/tools ATT&CK links to it (with their S-numbers)
    3. Saves the full list of valid technique IDs + names, so validate.py can
       check that every technique you tag on an event actually exists.
    4. Saves every ATT&CK software entry (S-number, name, aliases, type), so
       your curated malware lists in actors.yaml can be checked and linked.
    5. Saves the 14 Enterprise tactics in matrix order, and which tactic(s)
       each technique belongs to, so the website can draw ATT&CK matrices.
    4. Writes everything to data/generated/attack_groups.json
"""

# --- Imports ---------------------------------------------------------------
# `import` loads code someone else wrote so we can use it. These come built
# into Python ("the standard library") except `yaml`, which is installed
# via requirements.txt.
import json                     # read/write JSON files
import urllib.request           # download files from the internet
from pathlib import Path        # work with file paths in a cross-platform way

from common import load_organizations   # our own shared code: scripts/common.py

# --- Settings --------------------------------------------------------------
# Paths are built relative to THIS file, so the script works no matter which
# folder you run it from. `__file__` = this script's path; `.parent` = its
# folder (scripts/); `.parent` again = the project root.
ROOT = Path(__file__).resolve().parent.parent
OUTPUT_FILE = ROOT / "data" / "generated" / "attack_groups.json"
CACHE_FILE = ROOT / "data" / "generated" / "enterprise-attack.json"  # ~55 MB, git-ignored

ATTACK_URL = (
    "https://raw.githubusercontent.com/mitre-attack/attack-stix-data/"
    "master/enterprise-attack/enterprise-attack.json"
)


def download_attack(force=False):
    """Download the ATT&CK dataset, or reuse a cached copy if we have one.

    A function is a named, reusable block of code. `force=False` is a default
    argument: call download_attack(force=True) to re-download anyway.
    """
    if CACHE_FILE.exists() and not force:
        print(f"Using cached ATT&CK data: {CACHE_FILE.name}")
    else:
        print("Downloading ATT&CK data from MITRE (about 55 MB)...")
        CACHE_FILE.parent.mkdir(parents=True, exist_ok=True)
        urllib.request.urlretrieve(ATTACK_URL, CACHE_FILE)
        print("Download complete.")

    # `with open(...) as f:` opens a file and automatically closes it after.
    with open(CACHE_FILE, encoding="utf-8") as f:
        return json.load(f)     # turns JSON text into Python dicts/lists


def get_attack_id(stix_object):
    """Return the human-readable ATT&CK ID (like G0007 or T1566) for an object.

    STIX objects have long machine IDs ("intrusion-set--bef4c620-..."). The
    friendly ID lives in the object's list of external references, in the
    entry whose source_name is 'mitre-attack'.
    """
    for ref in stix_object.get("external_references", []):
        if ref.get("source_name") == "mitre-attack":
            return ref.get("external_id")
    return None


def is_active(stix_object):
    """MITRE marks retired objects as revoked or deprecated. Skip those."""
    return not stix_object.get("revoked") and not stix_object.get("x_mitre_deprecated")


def main():
    # 1. Load our own actor list (flattened out of the organizations).
    _orgs, actors = load_organizations()

    # 2. Load ATT&CK. The file is one big "bundle" with a list of objects.
    bundle = download_attack()
    objects = [o for o in bundle["objects"] if is_active(o)]
    # ^ That's a "list comprehension": build a new list from every `o` in
    #   bundle["objects"] where is_active(o) is True. Very common in Python.

    # 3. Build lookup tables (dictionaries) so we can find things quickly.
    #    A dict maps keys to values, like a phone book: by_stix_id[some_id] -> object
    by_stix_id = {o["id"]: o for o in objects}

    groups_by_attack_id = {
        get_attack_id(o): o for o in objects if o["type"] == "intrusion-set"
    }

    techniques = {}  # T-number -> technique name, for validate.py
    for o in objects:
        if o["type"] == "attack-pattern":
            techniques[get_attack_id(o)] = o["name"]

    # Tactics ("why": Initial Access, Persistence...) in the order the
    # official matrix shows them. The x-mitre-matrix object lists that order.
    tactic_objs = {o["id"]: o for o in objects if o["type"] == "x-mitre-tactic"}
    matrix = next(o for o in objects if o["type"] == "x-mitre-matrix")
    tactics = [{"id": get_attack_id(tactic_objs[ref]),
                "short": tactic_objs[ref]["x_mitre_shortname"],
                "name": tactic_objs[ref]["name"]}
               for ref in matrix["tactic_refs"] if ref in tactic_objs]

    # Which tactic(s) each technique serves. One technique can serve several
    # (e.g. Valid Accounts is used for both Initial Access and Persistence).
    technique_tactics = {}
    for o in objects:
        if o["type"] == "attack-pattern":
            technique_tactics[get_attack_id(o)] = [
                p["phase_name"] for p in o.get("kill_chain_phases", [])
                if p.get("kill_chain_name") == "mitre-attack"]

    # Every piece of software ATT&CK knows: S-number -> details.
    # "malware" = custom malicious code; "tool" = legitimate or public tools
    # that attackers also use (PsExec, Mimikatz...).
    software = {}
    for o in objects:
        if o["type"] in ("malware", "tool"):
            software[get_attack_id(o)] = {
                "name": o["name"],
                "type": o["type"],
                "aliases": [a for a in o.get("x_mitre_aliases", []) if a != o["name"]],
            }

    # 4. Collect every "uses" relationship, grouped by who is doing the using.
    uses = {}  # source stix id -> list of target stix ids
    for o in objects:
        if o["type"] == "relationship" and o["relationship_type"] == "uses":
            uses.setdefault(o["source_ref"], []).append(o["target_ref"])

    # 5. For each of our actors, pull its ATT&CK data.
    results = {}
    for actor in actors:
        attack_id = actor.get("attack_id")
        if not attack_id:
            continue  # hacktivists usually aren't in ATT&CK -- skip them

        group = groups_by_attack_id.get(attack_id)
        if group is None:
            print(f"  WARNING: {attack_id} ({actor['name']}) not found in ATT&CK")
            continue

        actor_techniques = set()
        actor_software = set()
        for target_id in uses.get(group["id"], []):
            target = by_stix_id.get(target_id)
            if target is None:
                continue
            if target["type"] == "attack-pattern":
                actor_techniques.add(get_attack_id(target))
            elif target["type"] in ("malware", "tool"):
                actor_software.add(get_attack_id(target))

        results[actor["id"]] = {
            "attack_id": attack_id,
            "attack_name": group["name"],
            "aliases": group.get("aliases", []),
            "techniques": sorted(actor_techniques),
            "software": sorted(actor_software, key=lambda s: software[s]["name"].lower()),
            "url": f"https://attack.mitre.org/groups/{attack_id}/",
        }
        print(f"  {actor['name']:<14} {len(actor_techniques):>3} techniques, "
              f"{len(actor_software):>3} software, {len(group.get('aliases', []))} aliases")

    # 6. Save. `indent=2` makes the JSON human-readable.
    output = {
        "attack_version": next(
            (o.get("x_mitre_version") for o in objects if o["type"] == "x-mitre-collection"),
            "unknown",
        ),
        "groups": results,
        "techniques": dict(sorted(techniques.items())),
        "software": dict(sorted(software.items())),
        "tactics": tactics,
        "technique_tactics": dict(sorted(technique_tactics.items())),
    }
    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(output, f, indent=2)
    print(f"\nWrote {OUTPUT_FILE.relative_to(ROOT)} "
          f"(ATT&CK v{output['attack_version']}, {len(techniques)} techniques, {len(software)} software)")


# This line means: only run main() when the file is run directly
# (python scripts/import_attack.py), not when another script imports it.
if __name__ == "__main__":
    main()
