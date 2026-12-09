# BearTracker

**An open-source tracker of Russian state and hacktivist cyber operations, organized by actor, intelligence service, target and technique.**

🔗 **Live dashboard:** `https://github.com/MK-mcneil/BearTracker`

This project tracks Russian cyber operations with the sourcing discipline of an intelligence product: **who did it, which service they answer to, what they targeted, how they did it, and how confident we can be in each of those judgments.**

Each operation in the dataset is:
- attributed to an actor and an intelligence service (GRU / SVR / FSB / hacktivist front), with a stated **confidence level**
- sourced, with an **Admiralty rating** (source reliability A–F, information credibility 1–6)
- mapped to **MITRE ATT&CK** techniques, which are checked against the current ATT&CK release
- optionally given **geopolitical context**, added by hand only where the analyst judges there's a real link. Nothing is linked automatically, because most operations aren't a response to a specific event.

## What the site shows

| Page | Question it answers |
|---|---|
| **Overview** | When did each service act? A filterable timeline (one lane per service), the latest operations, where and what they hit, and a searchable table with full sourcing. Optional geopolitical context appears only when the analyst adds it. |
| **Actors** | Which groups belong to which service, and how confidently are they attributed? Each card shows the group's ATT&CK "fingerprint": how its known techniques spread across the 15 tactics. |
| **Actor profile** (one per actor) | What is the group for strategically, what malware does it use, which ATT&CK techniques by tactic (distinguishing those seen in tracked operations from ATT&CK's profile), and which operations are tracked? |
| **Techniques** | Which techniques do the actors share? A technique-by-actor grid for each tactic, sorted by how widely each technique is shared. |

The visual design is documented in [DESIGN.md](DESIGN.md).

## Selected findings from the seed dataset

- **The GRU does the destructive work.** Every destructive operation in the dataset is attributed to a GRU unit (Sandworm or Unit 29155). SVR and FSB operations are espionage and hack-and-leak.
- **Access comes long before impact.** Destructive operations such as the 2015 grid attack and Kyivstar followed months of quiet presence in the victim's network.
- **Hacktivist fronts blur attribution.** Mandiant links CARR and Solntsepyok to Sandworm, which shows "grassroots" personas being used for deniable state operations.

## How it works

```
data/actors.yaml                 ← organizations (GRU, SVR, FSB, hacktivist) with their actors nested underneath
data/feeds.yaml                  ← RSS + MISP sources to monitor
        │
        ▼
scripts/collect.py               ← reads the feeds, matches actor names, drafts candidates
data/queue/candidates.yaml       ← REVIEW QUEUE: the analyst accepts, rejects, and rates each one
scripts/promote.py               ← moves accepted candidates into cyber.yaml
        │
        ▼
data/events/cyber.yaml           ← cyber operations (analyst-approved)
data/events/geopolitical.yaml    ← OPTIONAL geopolitical context (empty by default)
        │
        ▼
scripts/common.py                ← shared loader: reads the nested actor file for all scripts
scripts/import_attack.py         ← pulls aliases + techniques from MITRE ATT&CK (STIX 2.1)
scripts/validate.py              ← quality control: IDs, dates, techniques, ratings
scripts/build.py                 ← joins everything → docs/data.js
        │
        ▼
docs/index.html + app.js         ← overview: timeline, latest operations, targets, table
docs/actors.html + actors.js     ← actor directory, grouped by organization
docs/actor.html + actor.js       ← one profile page per actor (actor.html?id=apt28)
docs/techniques.html + .js       ← cross-actor ATT&CK technique explorer
docs/common.js + style.css       ← shared navigation, helpers and design system
docs/fonts/                      ← self-hosted Wix Madefor fonts (SIL OFL)
                                   (all static, served by GitHub Pages)
```

There is no server and no database, and the dashboard uses no external libraries. A GitHub Action runs the test suite and re-validates the data on every push.

### Collection

`collect.py` watches government advisories (CISA, UK NCSC), vendor research (Microsoft, Google, ESET, Unit 42), news (The Record) and the CIRCL OSINT MISP feed. It recognizes each actor under every vendor name it has, combining ATT&CK aliases with MISP's threat-actor galaxy, and drafts candidate events. **Nothing is published automatically**: every candidate is read, rated and accepted or rejected by the analyst. The collector also flags reporting on Russian actors that aren't profiled yet, which is how the actor list grows.

## Run it locally

```bash
pip install -r requirements.txt
python scripts/import_attack.py    # first run downloads ATT&CK (~55 MB)
python scripts/validate.py
python scripts/build.py

# collecting new events
python scripts/collect.py          # drafts candidates into data/queue/candidates.yaml
#   ...review the queue...
python scripts/promote.py          # moves accepted candidates into cyber.yaml

python -m unittest discover tests  # run the test suite
```

## Methodology

See [METHODOLOGY.md](METHODOLOGY.md) for sourcing standards, confidence definitions, and the limits of this analysis.

## Roadmap

- [ ] Verify every seed entry against its primary source (`verified: true`)
- [ ] Expand coverage of FSB (Gamaredon) and hacktivist (KillNet, NoName057(16)) activity
- [x] Collection pipeline: RSS + MISP feeds into an analyst review queue
- [ ] Schedule collection weekly with GitHub Actions (opens a pull request with new candidates)
- [ ] STIX 2.1 export so the dataset can be loaded into MISP or OpenCTI
- [ ] Hacktivist claim tracker (claimed / corroborated / debunked)
- [ ] Monthly analytic notes

## About

Built by **MK McNeil**, a geopolitical intelligence analyst specializing in Russia and Eastern Europe. [LinkedIn](https://www.linkedin.com/in/marykate-mcneil-151117150/)

*All data is from open sources. Where geopolitical context is shown, it was added manually and is an analytic judgment, not a claim that one event caused another. ATT&CK® is a registered trademark of The MITRE Corporation.*
