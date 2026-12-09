"""
check_links.py -- Confirm every source URL in the dataset still works.
"""

import urllib.request
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
FILES = [ROOT / "data" / "events" / "cyber.yaml", ROOT / "data" / "events" / "geopolitical.yaml"]

# Some sites refuse requests that don't look like a browser.
HEADERS = {"User-Agent": "Mozilla/5.0 (link checker for ru-cyber-geo-tracker)"}


def check(url):
    """Return (ok, detail). try/except catches errors instead of crashing."""
    try:
        req = urllib.request.Request(url, headers=HEADERS, method="GET")
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status < 400, str(resp.status)
    except Exception as exc:          # any network or HTTP error
        return False, str(exc)[:80]


def main():
    failures = 0
    for path in FILES:
        with open(path, encoding="utf-8") as f:
            events = yaml.safe_load(f) or []   # an empty file gives None
        for e in events:
            url = (e.get("source") or {}).get("url")
            if not url:
                continue
            ok, detail = check(url)
            failures += not ok
            print(f"{'OK  ' if ok else 'FAIL'}  {e['id']:<32} {detail}")
    print(f"\n{failures} link(s) need a manual look." if failures else "\nAll links OK.")


if __name__ == "__main__":
    main()
