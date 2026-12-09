"""
collect.py -- Pull recent reporting from RSS and MISP feeds into a review queue.

WHAT IT DOES
    1. Builds a list of every name each actor goes by: your actors.yaml, the
       ATT&CK aliases (from import_attack.py), and the MISP "galaxy" (MISP's
       public catalogue of threat actors, used to tag MISP events).
    2. Reads every enabled feed in data/feeds.yaml.
    3. Keeps items that mention a Russian actor, in three tiers:
         profiled    names an actor in your actors.yaml
         unprofiled  names a Russia-attributed actor you DON'T track yet
                     (from the MISP galaxy) -- a prompt to add a new profile
         keyword     no actor named, but a phrase like "Russian
                     state-sponsored" (only for feeds with discovery: true)
    4. Skips anything already in your dataset, already in the queue, or
       already rejected.
    5. Writes pre-filled drafts to data/queue/candidates.yaml.

    It never edits cyber.yaml. Review the queue, then run promote.py.

HOW TO RUN
    python scripts/collect.py                 # all enabled feeds
    python scripts/collect.py --days 30       # look back 30 days
    python scripts/collect.py --only misp     # just the MISP feeds
    python scripts/collect.py --dry-run       # show matches, write nothing

    Needs internet access. Run import_attack.py at least once first.
"""

import argparse
import html
import json
import re
import time
import urllib.parse
import urllib.request
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path

import feedparser   # pip install feedparser -- handles the many quirks of real RSS/Atom
import yaml

from common import DATA, load_organizations, load_yaml

FEEDS_FILE = DATA / "feeds.yaml"
QUEUE_DIR = DATA / "queue"
QUEUE_FILE = QUEUE_DIR / "candidates.yaml"
SEEN_FILE = QUEUE_DIR / "seen.json"
ATTACK_FILE = DATA / "generated" / "attack_groups.json"
GALAXY_FILE = DATA / "generated" / "misp-galaxy-threat-actor.json"   # git-ignored cache
GALAXY_URL = "https://raw.githubusercontent.com/MISP/misp-galaxy/main/clusters/threat-actor.json"

HEADERS = {"User-Agent": "ru-cyber-geo-tracker/1.0 (open-source research collector)"}
TECHNIQUE_RE = re.compile(r"\bT\d{4}(?:\.\d{3})?\b")

# Words that hint at the kind of event. Used only to SUGGEST event_type.
EVENT_TYPE_HINTS = [
    ("law-enforcement", ["indict", "arrest", "sanction", "takedown", "took down", "seized", "charged", "disrupt"]),
    ("destructive", ["wiper", "wiped", "destructive", "sabotage", "power outage", "blackout"]),
    ("ddos", ["ddos", "denial-of-service", "denial of service"]),
    ("hack-and-leak", ["leak", "leaked", "hack-and-leak", "dumped"]),
    ("advisory", ["advisory", "joint guidance", "cybersecurity advisory"]),
    ("espionage", ["espionage", "spear-phishing", "spearphishing", "phishing", "backdoor",
                   "credential", "exfiltrat", "implant", "surveillance"]),
]

# Words that hint at target sectors, mapped to the tags used in cyber.yaml.
SECTOR_HINTS = {
    "government": ["government", "ministry", "ministries", "municipal", "public sector"],
    "military": ["military", "armed forces", "army"],
    "defense": ["defense industry", "defence industry", "defense contractor", "defence contractor"],
    "energy": ["energy", "power grid", "electricity", "oil and gas", "utility", "utilities"],
    "telecoms": ["telecom", "telecommunications", "mobile operator", "isp"],
    "logistics": ["logistics", "shipping", "freight", "supply chain"],
    "transportation": ["transport", "airport", "railway", "rail", "aviation", "port"],
    "financial": ["bank", "banking", "financial", "fintech"],
    "healthcare": ["hospital", "healthcare", "health care"],
    "water": ["water utility", "water utilities", "water treatment", "wastewater"],
    "media": ["media", "journalist", "broadcaster", "news outlet"],
    "diplomatic": ["embassy", "embassies", "diplomat", "foreign ministry", "foreign affairs"],
    "technology": ["technology company", "software", "cloud provider", "it provider", "managed service"],
    "academia": ["university", "universities", "academic", "researchers"],
    "think-tank": ["think tank", "think-tank"],
    "ngo": ["ngo", "non-governmental", "civil society"],
    "political": ["political party", "election", "parliament", "politician"],
}

# Country names and adjectives -> ISO codes. Covers the countries most often
# targeted; add more as you need them. Russia is left out on purpose: it is
# usually mentioned as the attacker, not the target.
COUNTRIES = {
    "UA": ["Ukraine", "Ukrainian"], "US": ["United States", "U.S.", "American"],
    "GB": ["United Kingdom", "U.K.", "Britain", "British"], "DE": ["Germany", "German"],
    "FR": ["France", "French"], "PL": ["Poland", "Polish"], "NL": ["Netherlands", "Dutch"],
    "BE": ["Belgium", "Belgian"], "IT": ["Italy", "Italian"], "ES": ["Spain", "Spanish"],
    "CZ": ["Czech Republic", "Czechia", "Czech"], "SK": ["Slovakia", "Slovak"],
    "LT": ["Lithuania", "Lithuanian"], "LV": ["Latvia", "Latvian"], "EE": ["Estonia", "Estonian"],
    "FI": ["Finland", "Finnish"], "SE": ["Sweden", "Swedish"], "NO": ["Norway", "Norwegian"],
    "DK": ["Denmark", "Danish"], "RO": ["Romania", "Romanian"], "MD": ["Moldova", "Moldovan"],
    "GE": ["Georgia", "Georgian"], "AM": ["Armenia", "Armenian"], "AZ": ["Azerbaijan"],
    "KZ": ["Kazakhstan"], "BY": ["Belarus", "Belarusian"], "HU": ["Hungary", "Hungarian"],
    "BG": ["Bulgaria", "Bulgarian"], "AT": ["Austria", "Austrian"], "CH": ["Switzerland", "Swiss"],
    "CA": ["Canada", "Canadian"], "AU": ["Australia", "Australian"], "JP": ["Japan", "Japanese"],
    "KR": ["South Korea"], "TR": ["Turkey", "Türkiye", "Turkish"], "GR": ["Greece", "Greek"],
    "PT": ["Portugal", "Portuguese"], "IE": ["Ireland", "Irish"], "IL": ["Israel", "Israeli"],
}


# =============================================================================
# Small helpers
# =============================================================================
def fetch(url, timeout=30):
    """Download a URL and return its bytes. Also works with file:// paths,
    which is how the tests feed in sample data without internet access."""
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def strip_html(text):
    """Feed summaries are often HTML. Remove tags, decode &amp; etc., tidy spaces."""
    text = re.sub(r"<[^>]+>", " ", text or "")
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def word_pattern(term):
    """A regex that matches `term` as a whole word, case-insensitively.
    (?<![\\w-]) and (?![\\w-]) mean "no letter, digit or hyphen right
    before/after", so 'APT28' won't match inside 'APT288'."""
    return re.compile(r"(?<![\w-])" + re.escape(term) + r"(?![\w-])", re.IGNORECASE)


def normalize_url(url):
    """Make two spellings of the same link compare equal: lowercase host,
    drop #fragments, tracking parameters and a trailing slash."""
    if not url:
        return ""
    p = urllib.parse.urlsplit(url.strip())
    query = urllib.parse.urlencode([(k, v) for k, v in urllib.parse.parse_qsl(p.query)
                                    if not k.lower().startswith("utm_")])
    path = p.path.rstrip("/")
    return urllib.parse.urlunsplit((p.scheme.lower(), p.netloc.lower(), path, query, ""))


def clean_url(url):
    """The link as it should be stored: same as the original, minus
    tracking parameters (utm_...) and #fragments."""
    p = urllib.parse.urlsplit((url or "").strip())
    query = urllib.parse.urlencode([(k, v) for k, v in urllib.parse.parse_qsl(p.query)
                                    if not k.lower().startswith("utm_")])
    return urllib.parse.urlunsplit((p.scheme, p.netloc, p.path, query, ""))


def slugify(text, limit=40):
    """'SAMPLE: Seashell Blizzard targets...' -> 'sample-seashell-blizzard-targets'.
    Cuts at a whole word so ids don't end mid-word."""
    s = re.sub(r"[^a-z0-9]+", "-", (text or "").lower()).strip("-")
    if len(s) > limit:
        s = s[:limit + 1].rsplit("-", 1)[0]
    return s or "item"


# =============================================================================
# 1. Who are we looking for? Build the alias index.
# =============================================================================
def load_galaxy(refresh=False, path=GALAXY_FILE):
    """MISP's threat-actor galaxy, cached locally and refreshed monthly."""
    stale = not path.exists() or (time.time() - path.stat().st_mtime) > 30 * 86400
    if refresh or stale:
        try:
            print("Downloading MISP threat-actor galaxy...")
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(fetch(GALAXY_URL))
        except Exception as exc:
            if not path.exists():
                print(f"  WARNING: couldn't download the MISP galaxy ({exc}); continuing without it.")
                return []
            print(f"  WARNING: couldn't refresh the MISP galaxy ({exc}); using the cached copy.")
    return json.loads(path.read_text(encoding="utf-8")).get("values", [])


def build_alias_index(actors, attack_groups, galaxy, settings):
    """Return (profiled, unprofiled):
         profiled    alias -> actor id          (actors in your actors.yaml)
         unprofiled  alias -> galaxy actor name (Russia-attributed, not tracked yet)
    """
    min_len = settings.get("min_alias_length", 4)
    ignore = {a.lower() for a in settings.get("ignore_aliases") or []}

    # Start with what we already know about each actor.
    names = {}
    for a in actors:
        att = attack_groups.get(a["id"], {})
        names[a["id"]] = {a["name"], *att.get("aliases", []), *(a.get("extra_aliases") or [])}
    base_lower = {aid: {n.lower() for n in ns} for aid, ns in names.items()}

    # Expand with the MISP galaxy. A galaxy entry belongs to one of our actors
    # if it shares at least one name with it.
    unprofiled = {}
    for cluster in galaxy:
        cluster_names = {cluster["value"], *cluster.get("meta", {}).get("synonyms", [])}
        lower = {n.lower() for n in cluster_names}
        owners = [aid for aid, ns in base_lower.items() if lower & ns]
        if len(owners) == 1:
            names[owners[0]] |= cluster_names
        elif not owners and cluster.get("meta", {}).get("country") == "RU":
            for n in cluster_names:
                unprofiled[n] = cluster["value"]

    # Invert to alias -> actor. If one alias points at two different actors
    # (e.g. "Grizzly Steppe" covers both APT28 and APT29), it can't tell us
    # who did it, so drop it.
    owners_of = defaultdict(set)
    for aid, ns in names.items():
        for n in ns:
            owners_of[n.lower()].add(aid)
    profiled = {}
    for aid, ns in names.items():
        for n in ns:
            if len(n) >= min_len and n.lower() not in ignore and len(owners_of[n.lower()]) == 1:
                profiled[n] = aid
    unprofiled = {n: g for n, g in unprofiled.items()
                  if len(n) >= min_len and n.lower() not in ignore and n.lower() not in owners_of}
    return profiled, unprofiled


class Matcher:
    """Finds actor names, techniques, countries and sectors in a piece of text.
    Regexes are compiled once here and reused for every item (much faster)."""

    def __init__(self, profiled, unprofiled, settings, valid_techniques):
        self.needs_ctx = {a.lower() for a in settings.get("aliases_need_russia_context") or []}
        self.profiled = [(word_pattern(n), n, aid) for n, aid in profiled.items()]
        self.unprofiled = [(word_pattern(n), n, g) for n, g in unprofiled.items()]
        self.context = [word_pattern(t) for t in settings.get("russia_context_terms") or []]
        self.discovery = [(word_pattern(t), t) for t in settings.get("discovery_terms") or []]
        self.techniques = valid_techniques
        self.countries = [(word_pattern(n), code) for code, ns in COUNTRIES.items() for n in ns]
        self.sectors = [(word_pattern(k), tag) for tag, ks in SECTOR_HINTS.items() for k in ks]

    def match(self, text, trusted_names=()):
        """trusted_names: exact actor names from MISP tags. Tags are applied
        by people on purpose, so they skip the 'needs Russia context' rule."""
        has_context = any(p.search(text) for p in self.context)
        trusted = {t.lower() for t in trusted_names}
        haystack = text + " " + " ".join(trusted_names)

        found = defaultdict(set)          # actor id -> aliases matched
        for pat, name, aid in self.profiled:
            if pat.search(haystack):
                if name.lower() in self.needs_ctx and not has_context and name.lower() not in trusted:
                    continue
                found[aid].add(name)

        new_actors = defaultdict(set)     # galaxy name -> aliases matched
        if not found:
            for pat, name, gname in self.unprofiled:
                # Unprofiled names always need Russia context (or a MISP tag),
                # because the galaxy includes plenty of ordinary words.
                if pat.search(haystack) and (has_context or name.lower() in trusted):
                    new_actors[gname].add(name)

        keywords = sorted({t for p, t in self.discovery if p.search(text)})
        return found, new_actors, keywords

    def techniques_in(self, text):
        return sorted({t for t in TECHNIQUE_RE.findall(text) if t in self.techniques})

    def countries_in(self, text):
        return sorted({code for p, code in self.countries if p.search(text)})

    def sectors_in(self, text):
        return sorted({tag for p, tag in self.sectors if p.search(text)})


def guess_event_type(text, feed_name):
    low = text.lower()
    for etype, words in EVENT_TYPE_HINTS:
        if any(w in low for w in words):
            return etype
    return "advisory" if "advis" in feed_name.lower() else None


# =============================================================================
# 2. Read the feeds
# =============================================================================
def entry_date(entry):
    """RSS dates come in many formats; feedparser converts them to a
    time.struct_time, which we turn into a date."""
    for key in ("published_parsed", "updated_parsed", "created_parsed"):
        t = entry.get(key)
        if t:
            return date(t.tm_year, t.tm_mon, t.tm_mday)
    return None


def read_rss(feed):
    """Yield one dict per feed item: title, url, date, text."""
    parsed = feedparser.parse(fetch(feed["url"]))
    if parsed.bozo and not parsed.entries:
        raise ValueError(f"not a readable RSS/Atom feed ({parsed.bozo_exception})")
    for e in parsed.entries:
        body = e.get("summary", "")
        if e.get("content"):
            body += " " + e["content"][0].get("value", "")
        yield {
            "title": strip_html(e.get("title", "")),
            "url": e.get("link", ""),
            "date": entry_date(e),
            "text": strip_html(body),
            "tags": [t.get("term", "") for t in e.get("tags", [])],
        }


def misp_actor_tags(tags):
    """Pull actor names out of MISP tags like misp-galaxy:threat-actor="Sofacy"."""
    return re.findall(r'misp-galaxy:threat-actor="([^"]+)"', " ".join(tags))


def read_misp(feed, since, matcher, max_events):
    """A MISP feed is a folder: manifest.json lists every event (title, date,
    tags), and each event has its own <uuid>.json with the full details.
    We scan the manifest first and only download events that match."""
    base = feed["url"].rstrip("/") + "/"
    manifest = json.loads(fetch(base + "manifest.json"))

    hits = []
    for uuid, ev in manifest.items():
        try:
            ev_date = date.fromisoformat(str(ev.get("date", ""))[:10])
        except ValueError:
            continue
        if ev_date < since:
            continue
        tags = [t.get("name", "") for t in ev.get("Tag", []) or []]
        found, new_actors, _ = matcher.match(ev.get("info", ""), misp_actor_tags(tags))
        if found or new_actors:
            hits.append((ev_date, uuid, ev, tags))

    hits.sort(reverse=True)                     # newest first
    for ev_date, uuid, ev, tags in hits[:max_events]:
        url, text = base + uuid + ".json", ev.get("info", "")
        try:
            event = json.loads(fetch(base + uuid + ".json")).get("Event", {})
            attrs = list(event.get("Attribute", []))
            for obj in event.get("Object", []) or []:
                attrs += obj.get("Attribute", [])
            links = [a["value"] for a in attrs if a.get("type") == "link" and a.get("value")]
            if links:
                url = links[0]                  # the original report, if MISP recorded it
            tags += [t.get("name", "") for t in event.get("Tag", []) or []]
            comments = " ".join(a.get("comment", "") for a in attrs if a.get("comment"))
            text = f"{text} {comments}"
        except Exception as exc:
            print(f"    (couldn't fetch MISP event {uuid[:8]}: {exc})")
        yield {"title": ev.get("info", "").strip(), "url": url, "date": ev_date,
               "text": text, "tags": tags, "misp_uuid": uuid}


# =============================================================================
# 3. Turn a matching item into a draft
# =============================================================================
def make_candidate(item, feed, matcher, found, new_actors, keywords, existing):
    tags_text = " ".join(item.get("tags", []))
    full_text = f"{item['title']} {item['text']} {tags_text}"

    if found:
        # The actor named most often is the best first guess.
        actor = max(found, key=lambda aid: (len(found[aid]), aid))
        match_type = "profiled actor"
        matched = sorted(found[actor])
        others = sorted(a for a in found if a != actor)
    elif new_actors:
        actor, others = None, []
        match_type = "UNPROFILED Russian actor -- consider adding a profile"
        matched = [f"{g} (aka {', '.join(sorted(ns))})" for g, ns in sorted(new_actors.items())]
    else:
        actor, others = None, []
        match_type = "keyword only -- check whether a Russian actor is involved"
        matched = keywords

    # Flag existing events for the same actor within 30 days: possible duplicate.
    possible_dupes = [e["id"] for e in existing
                      if actor and e.get("actor") == actor and item["date"]
                      and abs((item["date"] - e["date"]).days) <= 30]

    excerpt = item["text"][:500] + ("..." if len(item["text"]) > 500 else "")
    return {
        "id": f"cand-{item['date']}-{slugify(item['title'])}",
        "decision": "pending",             # change to: accept  or  reject
        "date": item["date"],
        "date_type": "disclosed",          # change to 'occurred' if the report gives the attack date
        "title": item["title"],
        "actor": actor,
        "attribution_confidence": None,    # YOUR judgment: low / moderate / high
        "event_type": guess_event_type(full_text, feed["name"]),
        "target_countries": matcher.countries_in(full_text),
        "target_sectors": matcher.sectors_in(full_text),
        "techniques": matcher.techniques_in(full_text),
        "source": {
            "name": feed["name"],
            "url": clean_url(item["url"]),
            "reliability": feed.get("reliability"),
            "credibility": None,           # YOUR judgment: 1-6
        },
        "analyst_note": None,
        "verified": False,
        "review": {
            "match": match_type,
            "matched_names": matched,
            "other_actors_mentioned": others,
            "possible_duplicates": possible_dupes,
            "feed": feed["name"],
            "misp_event": item.get("misp_uuid"),
            "excerpt": excerpt,
            "collected": date.today(),
        },
    }


# =============================================================================
# 4. Main
# =============================================================================
def load_queue():
    return load_yaml(QUEUE_FILE) if QUEUE_FILE.exists() else []


def load_seen():
    return json.loads(SEEN_FILE.read_text()) if SEEN_FILE.exists() else {}


QUEUE_HEADER = """\
# =============================================================================
# REVIEW QUEUE -- generated by scripts/collect.py. You edit this file.
# =============================================================================
# For each candidate:
#   1. Open source.url and read the original report.
#   2. Set decision: accept  (add to the dataset)  or  reject  (never show again).
#   3. If accepting, fill in or correct:
#        actor, attribution_confidence, event_type, target_countries,
#        source.reliability, source.credibility, and ideally analyst_note.
#      Pre-filled countries, sectors and techniques are keyword GUESSES.
#   4. Run: python scripts/promote.py
# Leave decision: pending to decide later. The `review:` block is only there
# to help you; promote.py removes it.
# =============================================================================

"""


def save_queue(queue):
    QUEUE_DIR.mkdir(parents=True, exist_ok=True)
    body = yaml.safe_dump(queue, sort_keys=False, allow_unicode=True, width=88) if queue else "[]\n"
    QUEUE_FILE.write_text(QUEUE_HEADER + body, encoding="utf-8")


def collect(config, days=None, only=None, dry_run=False, refresh_galaxy=False, galaxy=None, since=None):
    """Run a collection. `galaxy` and `since` let the tests supply sample data."""
    settings = config.get("settings") or {}
    since = since or date.today() - timedelta(days=days or settings.get("lookback_days", 120))

    _orgs, actors = load_organizations()
    attack = json.loads(ATTACK_FILE.read_text()) if ATTACK_FILE.exists() else {"groups": {}, "techniques": {}}
    if galaxy is None:
        galaxy = load_galaxy(refresh_galaxy)
    profiled, unprofiled = build_alias_index(actors, attack["groups"], galaxy, settings)
    matcher = Matcher(profiled, unprofiled, settings, set(attack["techniques"]))
    print(f"Watching {len(profiled)} names for {len(actors)} profiled actors, "
          f"plus {len(unprofiled)} names of unprofiled Russian actors. Looking back to {since}.\n")

    # Everything we've already seen, so nothing is suggested twice.
    existing = load_yaml(DATA / "events" / "cyber.yaml")
    queue = load_queue()
    seen = load_seen()
    known = {normalize_url((e.get("source") or {}).get("url")) for e in existing}
    known |= {normalize_url((c.get("source") or {}).get("url")) for c in queue}
    known |= set(seen)
    known.discard("")

    new, summary = [], []
    for feed in config.get("feeds") or []:
        if not feed.get("enabled", True) or (only and feed["type"] != only):
            continue
        kept = scanned = 0
        try:
            if feed["type"] == "rss":
                items = read_rss(feed)
            elif feed["type"] == "misp":
                items = read_misp(feed, since, matcher, settings.get("max_misp_events", 40))
            else:
                raise ValueError(f"unknown feed type '{feed['type']}'")

            for item in items:
                scanned += 1
                if not item["date"] or item["date"] < since:
                    continue
                key = normalize_url(item["url"])
                if key in known or item.get("misp_uuid") in known:
                    continue
                text = f"{item['title']} {item['text']}"
                found, new_actors, keywords = matcher.match(text, misp_actor_tags(item.get("tags", [])))
                if not (found or new_actors or (keywords and feed.get("discovery", True))):
                    continue
                new.append(make_candidate(item, feed, matcher, found, new_actors, keywords, existing))
                known.add(key)
                kept += 1
            summary.append(f"  {feed['name']:<32} {scanned:>4} scanned, {kept:>3} new candidates")
        except Exception as exc:
            # One broken feed shouldn't stop the others.
            summary.append(f"  {feed['name']:<32} FAILED: {str(exc)[:90]}")

    print("\n".join(summary))
    if not new:
        print("\nNo new candidates.")
        return []

    print(f"\n{len(new)} new candidate(s):")
    for c in new:
        who = c["actor"] or c["review"]["match"].split(" --")[0]
        print(f"  {c['date']}  [{who}]  {c['title'][:80]}")

    if dry_run:
        print("\n(dry run: nothing written)")
    else:
        save_queue(queue + sorted(new, key=lambda c: c["date"], reverse=True))
        print(f"\nAdded to {QUEUE_FILE.relative_to(DATA.parent)}. Review it, then run promote.py.")
    return new


def main():
    ap = argparse.ArgumentParser(description="Collect candidate events from RSS and MISP feeds.")
    ap.add_argument("--days", type=int, help="how many days back to look")
    ap.add_argument("--only", choices=["rss", "misp"], help="only this type of feed")
    ap.add_argument("--dry-run", action="store_true", help="show matches without writing the queue")
    ap.add_argument("--refresh-galaxy", action="store_true", help="re-download the MISP galaxy now")
    ap.add_argument("--config", type=Path, default=FEEDS_FILE, help="feeds file to use")
    args = ap.parse_args()
    collect(load_yaml(args.config), args.days, args.only, args.dry_run, args.refresh_galaxy)


if __name__ == "__main__":
    main()
