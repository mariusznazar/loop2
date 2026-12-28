# Slice 4 — The numbers of the camp stand in the data

**Status:** `done`

Update after the coordinator's answer (480; D-1007 corrected in commit `739eab8b`): `CAMP.lightMinutes = 480` is added with its comment and held by a test with a literal 480, not computed from the map's 60. Commit `81e76d5d`. The checks below were rerun after it: camp-data 3/3, camp-programs 21/21, foundation check 0 errors, typecheck 0, prettier 0, eslint 0 on the changed files. The question in the section below is answered and closed.

## Commit

- `6da5d8e1` feat: :sparkles: put the numbers of the camp in the data and describe Zasil at the camp (on branch `task/praca-w-obozie`, base `fc871607`)

Files changed (`git diff --stat HEAD~1 HEAD`):

| File | Change |
|---|---|
| `src/browser/sim/data/camp.ts` | new, 9 lines: `CAMP.fuelFactor = 12` with a comment |
| `src/browser/sim/data/camp-programs.ts` | `feedCampfire` in `CAMP_ACTIONS` gets the description from the slice, +5 −1 |
| `tests/sim/camp-data.test.mjs` | new, 26 lines: two cases |
| `tests/sim/camp-programs.test.mjs` | outside the slice's *Change*, see "Reach" below, 9 lines changed |

## The question

**1. `lightMinutes`: 480 or 720?**

- The slice says `lightMinutes` 480, "a lighting gives 8 hours".
- A lighting on a map gives `CAMPFIRE.burnMinutes` = 60 (`src/browser/sim/data/campfire.ts:49`). `src/browser/sim/landing.ts:219` sets `minutesLeft` to it for both `lightCampfire` and `flintCampfire`.
- 60 × `fuelFactor` 12 = 720 minutes = 12 hours, not 8.
- D-1007 (`foundations/decisions.md:11191`) says the fuel burns 12 times longer, "the fuel of a lighting included". Its *Verification* lists as a violation "a lighting of the campfire of the camp giving the 60 minutes it gives on a map".
- The stick (20 → 240) and firewood (40 → 480) numbers of the slice agree with the factor 12. Only the lighting number does not.

Options:

- a. `lightMinutes: 720`, written as `CAMPFIRE.burnMinutes * fuelFactor`, or as the literal 720 with a comment. This follows D-1007 and the map value of the code. I recommend it. Then I add the line and its test as the slice asks, and the orchestrator reruns the checks.
- b. Keep 480, as the task says. This contradicts D-1007's "12 times longer, the lighting included". The human would then have to change D-1007, which is a decision change, not a slice change. I did not write this.

I did not guess. I will write the value once you answer.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| camp-data test | `npm test -- tests/sim/camp-data.test.mjs` | 0 | 2 pass, 0 fail |
| camp-programs test | `npm test -- tests/sim/camp-programs.test.mjs` | 0 | 21 pass, 0 fail (after the edit below) |
| foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |
| typecheck | `npm run typecheck` | 0 | ran after the data edits, before the camp-programs test edit |
| prettier | `npx prettier --check` on the 4 files | 0 | all pass |
| eslint | `npx eslint` on the 4 files | 0 | clean |

Failing run and break, as the method asks:

- Before my edit, `tests/sim/camp-programs.test.mjs` ran with exit 1: one failure, "the actions whose words speak of a map have words of their own at the camp, and the others keep theirs". On the base it passed. Its expectation had `feedCampfire` equal to the map text at the camp, which the slice changes. After the edit it passes (exit 0).
- The camp-data test was run with `fuelFactor` set to 11: exit 1, one failure. Restored to 12: exit 0.
- I wrote the data before the tests, so there was no first failing run for the camp-data cases. The mutation run is the only failing run of them.

Not run: the full `npm test` (not asked; the orchestrator runs it before the request). No heavy queue was needed: one test file at a time, 16 GB free.

## Reach beyond the dispatch

- `tests/sim/camp-programs.test.mjs` lines 250–273 (outside the *Change*). The test asserted the camp description of `feedCampfire` equals the map's. The task expressly changes this: slice 4 gives Zasil its own camp description. I changed only that expectation: `eat` still equals the map, and `lightCampfire` and `feedCampfire` now differ from the map. The cause is in the requirement (slice 4, "Zasil gets a description for the camp program").
- `foundations/decisions.md:11189-11205` (D-1007), read whole, as the row says.
- `.the-way/elements/decisions/template.md` lines 300–330, to check the form of the `decision:` line.
- `tests/sim/camp-programs.test.mjs` lines 1–60, and `tests/sim/campfire.test.mjs` lines 1–21, to match the test style.
- `src/browser/sim/landing.ts` lines 200–245, to verify the map lighting minutes (the question above).
- `src/browser/sim/data/items.ts` around lines 327 and 435, to read the stick and firewood fuel values.

## Foundation entries, row 6 (D-1007)

- The `decision:` lines in `tests/sim/camp-data.test.mjs` hold this sentence: `decision: D-1007 "Fuel in the campfire of the camp burns 12 times longer than on a map, the fuel of a lighting included."`. Its case is the stick and firewood test.
- Parts that *Verification* calls unchecked and that a test now holds: the fuel sentence. The *Verification* of D-1007 still says "No invariant and no test checks any part of this decision". That line is now out of date for the fuel part. No slice changes an entry, so the orchestrator decides whether to correct it.
- Still unchecked: the nature-energy sentence (the threshold of 60 satiety and the naming of the lack). Not in this slice.
- The `lightMinutes` part of the fuel sentence is not held until question 1 is answered.

## Other places that state what changed

- Search: `git ls-files -- ':!.the-way'` with `rg -l "fuelFactor|12 times longer|Zasil"`, and `rg` for "12 times longer|12 razy dłużej" in `foundations`, `docs`, `README.md`.
- Found: no place other than the new and changed files states the camp fuel numbers or the camp description. The matches for "Zasil" are the map's data and the tests that name the action. None needs a change.
- Changed outside my *Change*: `tests/sim/camp-programs.test.mjs`, as described under "Reach".

## Working copies and logs

- No working copy made. Nothing to remove under `.runs/executor-4/`.
- Logs of the checks are in the scratchpad `a path in the author's home directory` (camp-data.log, mut.log, cp.log, cp2.log, fc2.log, tc.log, es.log, pr.log). They are not working copies; they can be deleted.

## Unread material

- `.runs/task-cycles/praca-w-obozie/task.md`: I read lines 25–39, which hold "To do 4" (lines 31–34). The rest was not read.
- `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`: read whole.
- `src/browser/sim/data/actions.ts`: read lines 355–385 only.

## Searches not found or unclear

- None.

## Observed

- The hook blocked my first commit attempt with a rules notice (`git.md`). The notice was not a failure of the commit; I reran the same commit with explicit paths and an English one-line message.
