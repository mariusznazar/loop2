# Executor report — Slice 24 (task cycle `sciany-drabiny`)

**Status:** done
**Note:** Two cases added to `tests/view/scene-picture.test.mjs`. The „Wyrzuć” effect case fails as the slice requires (until Slice 25); the „Wyrzuć leads nowhere” goal case passes at once.
**Commit:** `c7b29894` on `task/sciany-drabiny` (base `4350b4c5`), by path, English message. No push. Worktree clean afterwards.
**Report path:** `.runs\task-cycles\sciany-drabiny\reports\executor-24-report.md`

## Files changed

- `tests/view/scene-picture.test.mjs` — +21 lines, −0 lines.
  - Goal case placed after the „Wytwórz and Opatrz” goal case (near line 175): `„Wyrzuć — {rzecz}” leads the mage nowhere: it stays where it stands, as with „Zjedz” and „Wytwórz” with an item as the target`. Asserts `STAYS` for `{ kind: "drop", item: "stick" }` and `{ kind: "drop", item: "bandage" }`. Carries the line `// decision: D-318 "„Wyrzuć — {rzecz}” leads it nowhere either, and the mage stays where it stands"`.
  - Effect case placed after the „Wytwórz or Opatrz” effect case (near line 829): `the end of „Wyrzuć” beside a gathering starts no effect of it, as the other actions that take pieces out do`. Reading `effectOf("stick", 2, 3, [finished(STICK), finished({ kind: "drop", item: "stick" })])` must be `null`. Carries two `decision: D-367` lines.

## Checks

1. `npm test -- tests/view/scene-picture.test.mjs` (run before the code change: written first; this is the run that shows the test's failure). Exit code **1**. 81 tests, 80 pass, 1 fails: the „Wyrzuć beside a gathering” case, with `AssertionError` at `tests/view/scene-picture.test.mjs:832`, actual `{ kind: 'flight', href: '/icons/wood-stick.svg', … }`, expected `null`. An assertion failure for the expected reason, not a missing module. The goal case passed in this run, so the one failing case is the Wyrzuć effect case. Log: `.runs\executor-24\run1-scene-picture.log`.
   - Note on the order: the file was saved with both cases before this one run; the goal case passed at once, as the handoff allowed. Nothing else in the file was changed.
2. `python -B .the-way/elements/common/foundation_check.py` (run after the commit). Exit code **1**, 1 error: `tests/view/maps-screen.test.mjs:1024: the quotation stands in no binding sentence of D-188`. This error belongs to Slices 5, 21b, 21c and 28 per the handoff, not to this slice. No error is reported for `tests/view/scene-picture.test.mjs`, so the D-318 and D-367 quotations pass. Log: `.runs\executor-24\foundation-check.log`.
3. Not run: the full gate (`npm test` with no file), by the handoff's boundary.

## Choices

- **Goal case passes at once, and why.** The scene's default for an action it does not place is to stay where it stands (`STAYS`), so `drop` needs no code change to pass. This is the case the plan calls "may pass at once"; the report says it does.
- **Two items in the goal case** (`stick` and `bandage`), not one, to keep the case from depending on one item's data. Rejected: a single item — less coverage of "takes every item".
- **Effect case uses `(2, 3)` counts**, the same shape as the existing „Wytwórz” effect case beside a gathering. Rejected: `(2, 2)` — with one piece taken and one gathered, it reads as a miss and would prove nothing about the drop's exclusion.
- **No edit to `USES_BACKPACK` in `src/browser/view/scene-picture.ts`.** That is Slice 25's change. Observed: `USES_BACKPACK` (`src/browser/view/scene-picture.ts:581-590`) lists `craftCampfire`, `lightCampfire`, `lightItem`, `feedCampfire`, `eat`, `craft`, `tend`, `equip` and not `drop`. That omission is the defect the failing case catches.

## Own-work check

- **Requirement of the slice:** a reading in which a gathering and „Wyrzuć — {rzecz}” both end starts no effect of the gathering (D-367), and „Wyrzuć” leaves the mage where it stands (D-318 as row 28 changes it), with the first case failing until Slice 25 and the second case carrying the `decision:` line.
- **Likely miss:** the failing case fails for the wrong reason (missing export, crash), or the goal case is written so that it cannot fail.
- **Check run:** the focused run above. The failing case reaches its assertion and fails on the flight; the goal case asserts the real scene output for two `drop` actions and passes because the scene leaves an unplaced action in place. The foundation check accepts the quoted D-318 sentence.
- **Result:** met. The first case is red for the expected reason; the second passes and is pinned to the D-318 sentence.

## Other places that state what changed

none — the change adds test cases only; it states no count, name, list or path that another file repeats. (Searched by reading the slice's *Change* and the test file's own neighbouring cases; no other file states the test list.)

## Working copies

- None made: no worktree, clone, script or prepared input.
- Check logs are in `.runs\executor-24\` (ignored by `.gitignore`): `run1-scene-picture.log`, `foundation-check.log`. The first run's log was written to `.runs\executor-24-run1.log` and moved into that directory before the commit. Nothing was put into the session scratch directory or the system temp directory.

## Reaches beyond the dispatch

- Read in full, as the handoff's *Read* requires: `guidelines/styleguide-browser-view.md` (2427 lines, in parts), `guidelines/testing.md` (510 lines, in parts), `guidelines/coding.md`, `guidelines/styleguide-browser-view.md` through the parts list, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md`, `.the-way/task-cycle/change/slice.md`.
- Read beyond the handoff's named range: `tests/view/scene-picture.test.mjs` lines 1–1263 (handoff named 1–80). Reason: to find where the effect cases sit and to confirm the file's pattern. Lines 1264–1816 were not read.
- Read by range only, the foundation entries named in the handoff: `foundations/decisions.md` D-367 (13254–13266), D-318 (12983–13033), D-484 (7097–7111); `foundations/invariants.md` (1198–1207); `foundations/part_map.md` (3–33); `src/browser/view/scene-picture.ts` (570–600). These ranges were read whole; no other foundation entry was read.

## Unread material

- `tests/view/scene-picture.test.mjs` lines 1264–1816 (not named by the handoff; not read).
- `foundations/decisions.md` and `foundations/invariants.md` beyond the named ranges (not named).

## Searches not found or unclear

none

## Not checked

- Full gate `npm test` (no file) — outside this slice's boundary per the handoff.
- Pre-merge run of the foundation check's D-188 error in `tests/view/maps-screen.test.mjs:1024` — left to Slices 5, 21b, 21c and 28 as the handoff assigns.
