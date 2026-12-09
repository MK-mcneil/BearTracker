"""
common.py -- Code shared by several scripts.

WHY A SHARED MODULE?
    import_attack.py, validate.py and build.py all need to read actors.yaml.
    If each had its own copy of that logic and the file format changed again,
    you'd have to fix it in three places (and would probably miss one). Putting
    it here means one fix covers everything. 

HOW THE OTHER SCRIPTS USE IT
    from common import load_yaml, load_organizations

    This works because when you run `python scripts/build.py`, Python
    automatically looks for imports in the same folder as the script.
"""

from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
ACTORS_FILE = DATA / "actors.yaml"


def load_yaml(path):
    """Read a YAML file. An empty file (or one with only comments) gives []."""
    with open(path, encoding="utf-8") as f:
        return yaml.safe_load(f) or []


def load_organizations(path=ACTORS_FILE):
    """Read actors.yaml and return two things:

    orgs    list of organization dicts (each still contains its `actors` list)
    actors  ONE flat list of every actor, each copied with three extra fields
            from its parent organization:
              org_id   e.g. "gru"
              service  e.g. "GRU"  (drives the dashboard lanes and colors)
              type     "state" or "hacktivist"

    WHY FLATTEN?
        The YAML is nested because that's how YOU think about it
        (organization -> its actors). But most code just wants "give me
        actor X", which is easier with one flat list. So we keep the nested
        structure for editing and hand a flat copy to everything else.
    """
    data = load_yaml(path)
    # Guard against an old-format file (a plain list of actors).
    if isinstance(data, list):
        raise SystemExit(
            "actors.yaml is in the old flat format. It now needs a top-level "
            "'organizations:' key -- see the field guide at the top of the file."
        )
    orgs = data.get("organizations") or []

    actors = []
    for org in orgs:
        for actor in org.get("actors") or []:
            # {**actor, ...} makes a COPY of the actor dict with extra keys
            # added, so we don't change the original.
            actors.append({
                **actor,
                "org_id": org.get("id"),
                "service": org.get("service"),
                "type": "state" if org.get("kind") == "state" else "hacktivist",
            })
    return orgs, actors
