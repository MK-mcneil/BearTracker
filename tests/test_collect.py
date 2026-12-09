"""
test_collect.py -- Automated tests for collect.py and promote.py.
"""

import contextlib
import io
import json
import sys
import unittest
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))   # so we can import collect, promote, common

import collect   # noqa: E402  (import after the sys.path change is intentional)
import promote   # noqa: E402
from common import load_organizations, load_yaml   # noqa: E402

FIX = ROOT / "tests" / "fixtures"
SETTINGS = load_yaml(ROOT / "data" / "feeds.yaml")["settings"]
GALAXY = json.loads((FIX / "galaxy_sample.json").read_text())["values"]
SINCE = date(2026, 1, 1)   # fixed, so the tests give the same result every year

CONFIG = {
    "settings": SETTINGS,
    "feeds": [
        {"name": "Sample vendor", "type": "rss", "url": (FIX / "rss_sample.xml").as_uri(),
         "reliability": "B", "discovery": True},
        {"name": "Sample news", "type": "rss", "url": (FIX / "atom_sample.xml").as_uri(),
         "reliability": "C", "discovery": False},
        {"name": "Sample MISP", "type": "misp", "url": (FIX / "misp").as_uri() + "/",
         "reliability": "C", "discovery": False},
    ],
}


def run_collection():
    """Run collect() on the sample feeds without writing anything.
    redirect_stdout hides its progress messages so the test output stays readable."""
    with contextlib.redirect_stdout(io.StringIO()):
        return collect.collect(CONFIG, dry_run=True, galaxy=GALAXY, since=SINCE)


class TestAliasIndex(unittest.TestCase):
    def setUp(self):
        _orgs, actors = load_organizations()
        attack = json.loads(collect.ATTACK_FILE.read_text())["groups"]
        self.profiled, self.unprofiled = collect.build_alias_index(actors, attack, GALAXY, SETTINGS)

    def test_galaxy_synonyms_map_to_our_actors(self):
        self.assertEqual(self.profiled["Sofacy"], "apt28")
        self.assertEqual(self.profiled["COLDRIVER"], "star_blizzard")

    def test_alias_shared_by_two_actors_is_dropped(self):
        # "Grizzly Steppe" is listed under both APT28 and APT29.
        self.assertNotIn("Grizzly Steppe", self.profiled)

    def test_unprofiled_russian_actor_is_tracked_separately(self):
        self.assertEqual(self.unprofiled["Laundry Bear"], "Void Blizzard")


class TestCollection(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.results = run_collection()
        cls.by_title = {c["title"]: c for c in cls.results}

    def find(self, fragment):
        hits = [c for t, c in self.by_title.items() if fragment in t]
        return hits[0] if hits else None

    def test_profiled_actor_found_and_prefilled(self):
        c = self.find("Seashell Blizzard")
        self.assertEqual(c["actor"], "sandworm")
        self.assertEqual(c["techniques"], ["T1059.001"])        # T9999 isn't real: dropped
        self.assertIn("PL", c["target_countries"])
        self.assertIn("energy", c["target_sectors"])
        self.assertEqual(c["source"]["reliability"], "B")
        self.assertIsNone(c["attribution_confidence"])           # left for the analyst

    def test_ordinary_words_need_russia_context(self):
        self.assertIsNone(self.find("Snake game"))
        self.assertIsNone(self.find("Callisto moon"))

    def test_unprofiled_actor_flagged(self):
        c = self.find("Void Blizzard")
        self.assertIsNone(c["actor"])
        self.assertIn("UNPROFILED", c["review"]["match"])

    def test_keyword_only_respects_discovery_setting(self):
        self.assertIsNotNone(self.find("state-sponsored"))      # discovery: true feed
        self.assertIsNone(self.find("ransomware gang"))         # discovery: false feed

    def test_old_and_duplicate_items_skipped(self):
        self.assertIsNone(self.find("Old APT28"))
        self.assertIsNone(self.find("already in dataset"))

    def test_most_mentioned_actor_wins(self):
        c = self.find("COLDRIVER")
        self.assertEqual(c["actor"], "star_blizzard")
        self.assertIn("apt29", c["review"]["other_actors_mentioned"])

    def test_atom_feed_and_event_type_hint(self):
        c = self.find("NoName057(16)")
        self.assertEqual(c["actor"], "noname05716")
        self.assertEqual(c["event_type"], "ddos")
        self.assertIn("LT", c["target_countries"])

    def test_misp_tag_match_uses_report_link(self):
        c = self.find("Ukrainian ministries")
        self.assertEqual(c["actor"], "apt28")
        self.assertEqual(c["source"]["url"], "https://example.org/reports/sample-apt28-ukraine")
        self.assertEqual(c["techniques"], ["T1566.002"])
        self.assertIn("UA", c["target_countries"])

    def test_misp_tag_skips_context_rule_and_survives_missing_event(self):
        c = self.find("Snake implant")
        self.assertEqual(c["actor"], "turla")          # trusted MISP tag
        self.assertTrue(c["source"]["url"].endswith(".json"))   # fell back to event URL

    def test_misp_old_and_unmatched_events_skipped(self):
        self.assertIsNone(self.find("Old Sofacy"))
        self.assertIsNone(self.find("Commodity botnet"))


class TestPromote(unittest.TestCase):
    def setUp(self):
        self.cand = next(c for c in run_collection() if c["actor"] == "sandworm")
        _orgs, actors = load_organizations()
        self.actor_ids = {a["id"] for a in actors}

    def test_unfinished_candidate_is_not_ready(self):
        issues = promote.problems_with(self.cand, self.actor_ids)
        self.assertTrue(any("attribution_confidence" in i for i in issues))
        self.assertTrue(any("credibility" in i for i in issues))

    def test_finished_candidate_becomes_clean_event(self):
        self.cand.update(attribution_confidence="moderate", event_type="espionage")
        self.cand["source"]["credibility"] = 2
        self.assertEqual(promote.problems_with(self.cand, self.actor_ids), [])
        event = promote.to_event(self.cand, taken_ids=set())
        self.assertTrue(event["id"].startswith("cyb-2026-"))
        self.assertNotIn("review", event)
        self.assertNotIn("decision", event)

    def test_ids_stay_unique(self):
        taken = set()
        a = promote.to_event(self.cand, taken)["id"]
        b = promote.to_event(self.cand, taken)["id"]
        self.assertNotEqual(a, b)


class TestHelpers(unittest.TestCase):
    def test_normalize_url(self):
        self.assertEqual(collect.normalize_url("HTTPS://Example.org/a/?utm_source=x#top"),
                         collect.normalize_url("https://example.org/a"))

    def test_whole_word_matching(self):
        self.assertTrue(collect.word_pattern("APT28").search("APT28 struck again"))
        self.assertFalse(collect.word_pattern("APT28").search("APT288 struck again"))


if __name__ == "__main__":
    unittest.main()
