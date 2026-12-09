# Methodology

## Scope

The tracker covers cyber operations attributed, publicly and with stated confidence, to:
- **Russian state actors:** GRU, SVR and FSB units, and the groups vendors track for each
- **Pro-Russian hacktivist personas**, including fronts that researchers have linked to state units

An operation is included when at least one reputable public source describes it: a government advisory, an indictment, an official attribution statement, or published vendor research.

## Sourcing: the Admiralty code

Every operation records the source it came from and a two-part rating:

| Reliability (source) | Meaning | Credibility (information) | Meaning |
|---|---|---|---|
| A | Completely reliable | 1 | Confirmed by other sources |
| B | Usually reliable | 2 | Probably true |
| C | Fairly reliable | 3 | Possibly true |
| D | Not usually reliable | 4 | Doubtful |
| E | Unreliable | 5 | Improbable |
| F | Cannot be judged | 6 | Cannot be judged |

Default ratings used in this dataset:
- **A1:** government indictments and joint advisories (DOJ, CISA, NCSC) that make formal attributions
- **B2:** established vendor research (Mandiant, Microsoft, ESET) on activity they observed directly
- **B3:** vendor assessments of hacktivist claims, or links between a persona and a state actor

## Attribution confidence

Confidence is recorded separately for each **actor** (how solid the link to the service is) and each **event** (how solid the link to the actor is).

| Level | Standard |
|---|---|
| **High** | Formal government attribution (indictment, sanctions, official statement) or consistent multi-vendor attribution |
| **Moderate** | A single government's attribution, or vendor attribution based on strong technical overlap |
| **Low** | Attribution based on code similarity or circumstantial timing, or contested by credible sources |

The language follows ICD 203 estimative practice: "likely" and "almost certainly" are used deliberately, and a correlation in time is never presented as a coordination that has been shown.

## Malware and tools

Each actor profile has an analyst-curated list of the malware families most associated with the actor, each typed (wiper, backdoor, ICS, etc.), sourced, and verified like an event. Families are linked to MITRE ATT&CK software entries where one exists. Below the curated list, the profile also shows all other software ATT&CK associates with the group, split into custom malware and commonly abused tools, without further curation. Shared tools such as Cobalt Strike or Mimikatz say little about attribution on their own.

## Geopolitical context (optional)

Operations are **not** linked to geopolitical events by default. Many operations are long-running collection, opportunistic, or driven by intelligence requirements unrelated to any single event, so automatically tying each one to a "trigger" would overstate causation.

Context is added by hand, in `data/events/geopolitical.yaml`, only when it helps a reader understand a specific operation. An operation is linked (`related_geo`) only when the analyst judges there is a substantive connection, such as explicit messaging, targeting tied to the event, or official reporting that draws the connection. A link is an analytic judgment, not a claim of causation. When links exist, the dashboard shows the lag in days (negative means the operation came first).

## Collection and review

New events are found by `scripts/collect.py`, which monitors government advisories, vendor research blogs, news, and MISP-format OSINT feeds (sources listed in `data/feeds.yaml`). The collector:

- recognizes actors under all their vendor names (MITRE ATT&CK aliases plus the MISP threat-actor galaxy), ignoring names shared by two different actors;
- only counts names that are also ordinary words (e.g. "Snake", "Callisto") when the item also mentions Russia;
- skips anything already in the dataset or previously rejected.

**Every candidate is reviewed by the analyst before entering the dataset.** Review means reading the original report, not the feed summary; confirming or correcting the actor, targets and techniques (which the collector only guesses from keywords); and setting attribution confidence and the Admiralty credibility rating. News items and MISP events are traced back to the underlying government or vendor report wherever possible, and rated on that report.

Because the collector watches English-language Western sources, it inherits their coverage biases (see Known limitations).

## Dates

`date_type` records whether a date is when the activity **occurred** or when it was **disclosed**. For espionage these can be years apart, so lag figures for disclosed-date events should be read with care.

## Verification

Each entry carries a `verified` flag. It is set to `true` only once the analyst has personally checked the date, attribution and details against the cited primary source. Unverified entries are labeled in the dashboard.

## Known limitations

- **Selection bias:** public reporting over-represents operations that were detected, disclosed and attributed, and under-represents quiet espionage.
- **Western-source bias:** most sources are US, UK and EU governments or Western vendors.
- **Small sample:** findings are illustrative and not statistically significant.
- **ATT&CK coverage:** ICS and operational-technology techniques are not yet mapped. Only ATT&CK Enterprise is used.
