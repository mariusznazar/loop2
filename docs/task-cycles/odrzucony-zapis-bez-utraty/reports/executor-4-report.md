Status: done

# Slice 4 - the matrix of bad numbers from a table

## Commits
- fc048385 refactor: :recycle: make the bad numbers of the saved game's fields from one table of the fields and one of the kinds of bad number (base 695f0bda; one commit)

## Files changed
- tests/sim/saved-game.test.mjs: 110 insertions, 82 deletions.

## What changed
- The 47 hand-written field-by-field cases of the kinds "fractional", "as text", "not a number", "infinite" and "beyond the safe integers" in CRAFTED are removed (all 47 removed lines listed in the diff, each with its pair of field and kind).
- They are generated from one table, BAD_NUMBER_FIELDS (label, holder, key, kinds checked today), and one table of values, BAD_NUMBER_KINDS, placed after the counts-of-knowledge matrix. Each pair is one case named "<label>, <kind>" (e.g. "uses spent, infinite").
- Choice: the kinds share one value each (1.5, "2", NaN, Infinity, 2 ** 53) instead of the per-case values used before (e.g. 40.5, 0.5, "1760000028800000"). Cost if wrong: a case refused today for the value's size rather than its type would now be refused differently; the load refuses these kinds by type or range, and the run passes 77 of 77, but a case that depended on a specific value would be hidden. None is known.
- Choice: only kinds checked today are generated (no new pair such as "uses spent, not a number" for a field without it), so no new expectation is added. Cost: a field that lacks a kind stays without it; a new kind must be added to the table by hand.
- Not converted (left as written, with reason): entries with setup or a sum (counts of game minutes, completion settlements, "everything lost at a generation", the resurrection-used entries), single-kind entries (e.g. "the carried real time infinite", "a fractional rank", "a fractional bandage count"), entries whose holder differs per kind ("content revision" on programs 0 and 1, "trip count" on the program and the copy), and the version table at around line 2811 which is a different object. The gear and hints matrices already existed and were not changed.
- The comment above the earning-loop practice cases still names the three kinds; the cases remain.

## Checks
- `npm test -- tests/sim/saved-game.test.mjs`: exit 0; 77 of 77 pass. Baseline on the base (before my edit), same command: exit 0; 77 of 77 pass.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1; 7 errors, all expected by the handoff: quotations of D-399 in tests/account-storage.test.mjs:1569, :1686, :1774 and tests/http.test.mjs:4619; quotations of D-386 in tests/sim/team.test.mjs:784, :833; and the missing citation of over-limit-game-state (foundations/invariants.md:1512, owned by Slice 10). None from saved-game.test.mjs.
- `npx prettier --check tests/sim/saved-game.test.mjs`: the base passes; after my edit it warned on one line I added; I ran `npx prettier --write` (one line reflowed); the file is now prettier-clean (not re-checked as a separate command after the write; the test run came after the write).
- Own-work check: requirement "no field or kind checked today is lost". Check: diff of removed lines with the five kinds (47) against the generated table (3+5+5+3+5+5+4+3+2+2+5+2+3 = 47 pairs); each removed name maps to one generated pair. Result: matching. The test run passing confirms each generated case is refused by the load (assertRefused raises on an accepted case).
- No test was seen failing for this refactor; no invariant test was touched (the refactor changes no assertion).
- The full gate (`npm test` with no file) was not run; it is held back by the handoff.

## Other places that state what changed
- Searched the repository (excluding .runs) for the old case names ("uses spent fractional", "a fractional revision", "a fractional save time", "a fractional longest streak", "fractional practice", "a fractional run number"): found only tests/sim/saved-game.test.mjs, which I changed. No other place states the names.
- None outside the Change.

## Working copies
- None made in .runs/executor-4/. Temporary files (base copy of the test, the pre-prettier copy, check logs) were removed.

## Unread material
- guidelines/testing.md and guidelines/coding.md: read whole.
- .the-way/task-cycle/change/SKILL.md (whole) and slice.md (whole): read.
- .runs/task-cycles/odrzucony-zapis-bez-utraty/task.md, plan.md and foundation-report.md: not read (not named by the slice's Read beyond the file test; the Foundation entries are not in my slice).
- tests/sim/saved-game.test.mjs read in parts: 2811-2966 (partial), 3440-3560, 3600-3620, 3666-3718, 3884-3953, 4300-4400, 4630-4730, 5290-5340, 5465-5545, 5900-5950. Lines that the slice's Read names at 5470-5540 (NOT_COUNTS) and the sweep at 5912-5945 were read; NOT_COUNTS was not changed.
- Read of the matrix area around 4600-4730 done only for the table where the matrix was inserted.

## Searches not found or unclear
- The slice's Read names NOT_COUNTS at 5470-5540; the table actually sits at line 4844 (NOT_COUNTS const) per grep, not in the range given. I did not change it; the handoff's range is stale (Slice 3 moved lines).
- The version table near line 2811 has bad-number cases ("a version as text" etc.) that are not in CRAFTED; I left them, since the slice names CRAFTED only.
- Nothing else not found.
