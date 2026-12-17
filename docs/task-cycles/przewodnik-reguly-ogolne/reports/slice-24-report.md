# Slice 24 report — the header: `run-header` and `condition-window`

**Status:** done

**Commit:** `bd80b55e` (base `115cbb2a`), files `tests/view/run-header.test.mjs` (+5 −4 lines, comments only) and `tests/view/condition-window.test.mjs` (+1 −1, comment only). No test removed or weakened; only `// decision:` comment lines changed.

## Changes

- `tests/view/run-header.test.mjs:208` — was `decision: D-44` quoting the first sentence of D-44 up to „are destructive buttons”. Now `decision: D-507`, quoting the sentence of D-507 (`### D-507 — Which buttons of the browser view are destructive?`, first paragraph) as it stands there, with the list of buttons as D-507 holds it.
- `tests/view/run-header.test.mjs:209` — `decision: D-311` kept; the quoted sentence now reads „…a destructive one (D-507).” (the sentence's pointer moved to D-507 in D-311).
- `tests/view/run-header.test.mjs:626-627` (two lines) — `decision: D-40` and `decision: D-39` replaced by one `decision: D-133` quoting the bar sentence of D-133 (`The bar of a requirement has its track in highlight; …`), where those sentences now stand. The existing `decision: D-133` line below it is unchanged.
- `tests/view/run-header.test.mjs:679` — `decision: D-39` replaced by `decision: D-133` with the same D-133 sentence.
- `tests/view/condition-window.test.mjs:757` — `decision: D-44` „So are „Usuń warunek” and „Usuń nawias” (D-288).” changed to `decision: D-507` with the same quote.

Line 756 of `condition-window.test.mjs` (D-44's kinds sentence) stays unchanged, since D-44 keeps that sentence.

## Checks

- `node --check tests/view/run-header.test.mjs` — exit 0
- `node --check tests/view/condition-window.test.mjs` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 1. Errors in the two files of this slice: none. Remaining errors, both of later slices (not this slice's files):
  - `tests/view/menu-bar.test.mjs:471` — quotation stands in no binding sentence of `D-44`
  - `tests/view/previous-save.test.mjs:1041` — quotation stands in no binding sentence of `D-44`
  (Before my edit the check also listed `run-header.test.mjs:208` against D-507; fixed by quoting the sentence exactly.)
- No `npm ci`, no `npm test`, no full gate run (held back as the handoff says).

## Own-work check

- Requirement: each moved quote must be the binding sentence's exact text at its new place, with the identifier of the decision that now holds it.
- Check: foundation check, and reading the two `decision:` lines of each changed test. The foundation check reports nothing for the changed lines, so each quote matches a binding sentence.

## Other places that state what changed

- Searched for `decision:` lines in the two files quoting D-39/D-40/D-44 sentences that moved: covered by this slice's five lines and one line in condition-window. No other place in these two files.
- Not changed (outside this slice): none of the other lines in these files quote moved sentences.

## Defects left uncorrected

- none (only the two later-slice errors above, which belong to slices of `menu-bar.test.mjs` and `previous-save.test.mjs`).

## Unread material

- `guidelines/styleguide-browser-view.md` (153 937 bytes) — not read whole. This slice changes comments only; I read the sections needed for a comment and no style rule applies to a decision comment line. Searched no further.
- `guidelines/coding.md` (17 861 bytes) — not read; the change is test comments only, no product code.
- `guidelines/testing.md` — read in part: the heading list and „Changing an existing test” (lines 129-141), which governs comment-only edits. The rest not read.
- `foundations/decisions.md` — read by range only: D-133 (6166-6212 region sentence), D-44 (5230-5252), D-507 (5769-5783), D-311 (12149-12170 for its header sentence).
- `.runs/task-cycles/przewodnik-reguly-ogolne/plan.md` — read by search only (grep for „Foundation entries” and the slice lines) and the slice section copied in the handoff; `task-frozen.md` lines 50-55 read; the rest not read.

## Searches not found or unclear

- The sentence of D-39 „`positive` also stands as the fill of the bar of a met requirement of the solving condition in the header” is no longer in `foundations/decisions.md`; it is the same content as the binding sentence of D-133 („The bar of a requirement has its track in `highlight`; the fill of a met requirement stands in `positive` …”). I took D-133 as its new place, per the plan's row for this slice. A text search for its full wording found no other hit.

## Working copies

- None made. The temporary foundation-check output file was removed.
