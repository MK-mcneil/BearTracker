"""
promote.py -- Move reviewed candidates from the queue into the dataset.

WHAT IT DOES
    Reads data/queue/candidates.yaml and, for each candidate:
      decision: accept   -> checks your analyst fields are filled in, gives it
                            a permanent id, and APPENDS it to cyber.yaml
      decision: reject   -> removes it and remembers its URL in seen.json,
                            so collect.py never suggests it again
      decision: pending  -> leaves it in the queue for later

HOW TO RUN
    python scripts/promote.py            # apply your decisions
    python scripts/promote.py --dry-run  # show what would happen
    Then run validate.py and build.py as usual.
"""

import argparse
import json
import re
from datetime import date

import yaml

from collect import QUEUE_FILE, SEEN_FILE, load_queue, load_seen, normalize_url, save_queue, slugify
from common import DATA, load_organizations, load_yaml

CYBER_FILE = DATA / "events" / "cyber.yaml"
CONFIDENCE = {"low", "moderate", "high"}
EVENT_TYPES = {"espionage", "destructive", "disruptive", "ddos", "hack-and-leak",
               "law-enforcement", "advisory"}


def problems_with(c, actor_ids):
    """Return a list of what's missing or wrong. Empty list = ready."""
    src = c.get("source") or {}
    issues = []
    if c.get("actor") not in actor_ids:
        issues.append("actor must be an id from actors.yaml (add a profile first if it's a new actor)")
    if c.get("attribution_confidence") not in CONFIDENCE:
        issues.append("attribution_confidence: low / moderate / high")
    if c.get("event_type") not in EVENT_TYPES:
        issues.append(f"event_type: one of {', '.join(sorted(EVENT_TYPES))}")
    if not c.get("target_countries"):
        issues.append("target_countries: at least one country code")
    if str(src.get("reliability")) not in set("ABCDEF"):
        issues.append("source.reliability: A-F")
    if str(src.get("credibility")) not in set("123456"):
        issues.append("source.credibility: 1-6")
    if not isinstance(c.get("date"), date):
        issues.append("date: YYYY-MM-DD")
    return issues


def to_event(c, taken_ids):
    """Turn a candidate into a cyber.yaml entry: permanent id, no review block."""
    base = f"cyb-{c['date'].year}-{slugify(c['title'], 30)}"
    new_id, n = base, 2
    while new_id in taken_ids:            # make sure the id is unique
        new_id, n = f"{base}-{n}", n + 1
    taken_ids.add(new_id)
    keep = ["date", "date_type", "title", "actor", "attribution_confidence", "event_type",
            "target_countries", "target_sectors", "techniques", "source", "analyst_note", "verified"]
    event = {"id": new_id, **{k: c.get(k) for k in keep}}
    if not event["analyst_note"]:
        del event["analyst_note"]
    return event


def main():
    ap = argparse.ArgumentParser(description="Promote reviewed candidates into cyber.yaml.")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    queue = load_queue()
    if not queue:
        print("The queue is empty. Run collect.py first.")
        return
    _orgs, actors = load_organizations()
    actor_ids = {a["id"] for a in actors}
    taken = {e["id"] for e in load_yaml(CYBER_FILE)}
    seen = load_seen()

    keep, accepted, rejected = [], [], []
    for c in queue:
        decision = str(c.get("decision", "pending")).strip().lower()
        if decision == "reject":
            rejected.append(c)
        elif decision == "accept":
            issues = problems_with(c, actor_ids)
            if issues:
                print(f"NOT READY: {c['title'][:70]}")
                for i in issues:
                    print(f"    - {i}")
                keep.append(c)
            else:
                accepted.append(to_event(c, taken))
        else:
            keep.append(c)

    for e in accepted:
        print(f"ACCEPT  {e['id']}")
    for c in rejected:
        print(f"REJECT  {c['title'][:70]}")
    print(f"\n{len(accepted)} accepted, {len(rejected)} rejected, {len(keep)} left in the queue.")

    if args.dry_run or not (accepted or rejected):
        if args.dry_run:
            print("(dry run: nothing changed)")
        return

    # 1. Append accepted events to cyber.yaml as text (keeps your comments).
    if accepted:
        block = yaml.safe_dump(accepted, sort_keys=False, allow_unicode=True, width=88)
        block = re.sub(r"^- id:", "\n- id:", block, flags=re.M)   # blank line between entries
        text = CYBER_FILE.read_text(encoding="utf-8").rstrip("\n") + "\n" + block
        CYBER_FILE.write_text(text, encoding="utf-8")

    # 2. Remember everything decided, so collect.py won't suggest it again.
    for c in rejected + [c for c in queue if c.get("decision") == "accept" and c not in keep]:
        key = normalize_url((c.get("source") or {}).get("url"))
        uuid = (c.get("review") or {}).get("misp_event")
        for k in filter(None, [key, uuid]):
            seen[k] = {"decision": c["decision"], "on": str(date.today()), "title": c["title"]}
    SEEN_FILE.write_text(json.dumps(seen, indent=1, sort_keys=True), encoding="utf-8")

    # 3. Rewrite the queue with only the undecided items.
    save_queue(keep)
    print(f"\nUpdated {CYBER_FILE.relative_to(DATA.parent)}. Next: python scripts/validate.py && python scripts/build.py")


if __name__ == "__main__":
    main()
