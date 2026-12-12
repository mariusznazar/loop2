PASS d91c1b1ead0ecc8831a35045cb5c76a26cfe9689

# Review of the fix of the finding on D-329 (`review-change`, `fix.md`: the fix of a review's findings), task `mapy`

Fix range `1aedc104..d91c1b1e` (one commit, `foundations/decisions.md` +3 −3); `git rev-parse HEAD` = `d91c1b1ead0ecc8831a35045cb5c76a26cfe9689`, as given; the tree is clean. Findings file: `reports/decision-b2-findings.md` (finding 1, Important). The author's report: `reports/decision-b2-report.md`, section „Fix of the review's finding”.

## Finding 1 — fixed

- **D-504 records the precedence.** Its third binding sentence now ends „; here this decision prevails over D-329, which holds the card in the window while the page scrolls.” (`foundations/decisions.md:11808`), the form D-506 uses for D-439, and its *Relations* read `derives from D-329 · narrows D-329`. A reader who follows D-329 to D-504, or reads the index by D-329's relations, meets the bound in time the human decided.
- **D-329's complies example is bounded.** `:11597`: „the card framed in `accent` beside „Cel”, staying in the window while the page scrolls on from the moment the page has scrolled it to the top of the window (D-504)”. The example a later review checks against no longer describes a hold the screen does not give on Skraj lasu, and it points to D-504.
- **The way taken, and why D-329's binding clause stays:** I checked the author's reason. Seven `decision:` lines in `tests/` quote D-329 through „… held in the window while the page scrolls, and …” (`grep` of that prefix: 7), so „(D-504)” inside the clause would break them; the second way the finding gave avoids that. D-329's binding sentences are unchanged and still read the hold unbounded, but the precedence now stands in the entry that narrows it, as the log already does for D-439 through D-506; that is what the finding asked for.
- Nothing else in the diff: D-504's first two sentences, which `send-card.test.mjs` quotes, are unchanged; the foundation check reports 0 errors.

## New findings in the fix

None that blocks.

- **Minor:** D-504's *Relations* name D-329 twice, `derives from D-329 · narrows D-329`, a pair no other entry of the log uses (the author says so too). It is accurate — D-504 serves D-329's card and bounds one of its clauses — and the check accepts it; `narrows D-329` alone would carry the same with one relation. Polish.

The earlier Minor findings of `reports/review-decision-b2-report.md` (2: the two comments of `maps-screen.css` that state the hold without its bound; 3: D-504's first sentence read alone; 4: way c missing from *Rejected*) were not in the findings file and stand as they were; they block nothing.

## Declined to judge

none

## Checks

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 128 info |
| `grep` in `tests/` for the D-329 quotations through „held in the window while the page scrolls, and” | 0 | 7 lines (the author's reason for the way taken) |
| `git diff --stat 1aedc104..HEAD` | 0 | `foundations/decisions.md` alone; no code or test changed, so no test was run |

Not run: the full gate, held back. No command ran longer than 15 minutes. I made no working copy.

## Unread material

- `foundations/decisions.md`: the two changed places (D-329's complies line, D-504's binding paragraph and *Relations*) and the D-506 pattern read in the earlier review; nothing else re-read.
- `reports/decision-b2-report.md`: its section „Fix of the review's finding” and „Working copies”; the rest was read in the earlier review.

## Searches not found or unclear

- Whether the-way's decision template allows two relations of different kinds to one entry: not checked in the template; the foundation check accepts it.
