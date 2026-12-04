# Executor report — slice 4 of the task katalog-przedmiotow

**Status:** done

**Commit:** `f17e4fec` on `task/katalog-przedmiotow` (base `7c0d9e39`), author address `the repository's author address`.

## Files changed

| File | Added | Removed | Note |
|---|---|---|---|
| `tests/sim/loop.test.mjs` | 6 | 3 | `eat` with `berry`; `feedCampfire` and `lightItem` with `stick`; prettier wrapped one line |
| `tests/sim/trip.test.mjs` | 2 | 2 | two `eat` programs with `berry` |
| `tests/sim/run-record.test.mjs` | 1 | 1 | `eat` with `berry` |
| `tests/sim/judging.test.mjs` | 1 | 1 | `eat` with `berry` |
| `tests/sim/judging-record.test.mjs` | 8 | 1 | `ruled` helper gives `eat` the target `berry` (covers three call sites); one literal `eat` rule at the fixture with `berry`; a second edit restored a space lost by an edit |
| `tests/sim/content-revision.test.mjs` | 1 | 1 | `eat` with `berry` |
| `tests/sim/craft-and-tend.test.mjs` | 1 | 1 | the price check `actionPrice("eat", {}, "bandage")` changed to target `"berry"`; expectation `berry × 1` kept unchanged |
| `tests/sim/reference-programs.mjs` | 6 | 2 | constants `lightItem` → `stick`, `feedFire` → `stick`, `eat` → `berry`, with a two-line comment citing D-443; every program built from them (all reference programs) gets the target |

Total: 8 files, 24 insertions, 14 deletions.

No assertion, expected value or test was weakened or removed. Only the programs fed to the game changed.

## Files in *Change* that needed no change

None. All eight files in *Change* needed the target. Files in the balance tests and the five reader tests (`dead-zone-program`, `first-map-balance`, `new-account-first-pass`, `weapon-wear-runs`, `view/maps-record`, plus `acceptance`) needed no edit of their own; they pass because `reference-programs.mjs` now names the targets.

## Checks

Baseline (before edits, run in the background): every listed file exited 1 with `item undefined is not a target of the action kind eat`, which is the expected failure.

After the edits, all run in the foreground, one file per process:

| Check | Exit |
|---|---|
| `npm test -- tests/sim/loop.test.mjs` | 0 (46 pass, 0 fail) |
| `npm test -- tests/sim/trip.test.mjs` | 0 |
| `npm test -- tests/sim/run-record.test.mjs` | 0 |
| `npm test -- tests/sim/judging.test.mjs` | 0 |
| `npm test -- tests/sim/judging-record.test.mjs` | 0 |
| `npm test -- tests/sim/content-revision.test.mjs` | 0 |
| `npm test -- tests/sim/craft-and-tend.test.mjs` | 0 |
| `npm test -- tests/sim/first-map-balance.test.mjs` | 0 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 |
| `npm test -- tests/balance/engine.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (`0 errors`) |
| `npm test -- tests/sim/dead-zone-program.test.mjs` | 0 |
| `npm test -- tests/sim/new-account-first-pass.test.mjs` | 0 |
| `npm test -- tests/sim/weapon-wear-runs.test.mjs` | 0 |
| `npm test -- tests/view/maps-record.test.mjs` | 0 |
| `npm test -- tests/sim/acceptance.test.mjs` | 0 |
| `node_modules/.bin/prettier --check` on the eight files | 0 |

Earlier, the same focused list ran in the background and every file exited 0. The coordinator asked for foreground runs, so those results were re-run in the foreground as listed above.

Not run: the full `npm test` with no file (forbidden by the handoff), and no new tests were written, so there was no failing-first run to record.

**Other tests that still name these verbs without a target** (outside my *Change*, not run by me): `tests/sim/data.test.mjs` (lines 1089–1094, kind names only), `tests/sim/previous-programs.test.mjs` (`FORMER_EAT`, `FORMER_FEED`, `FORMER_LIGHT`, intentionally the former kinds), `tests/sim/repertoire.test.mjs` (lines 252, 370), `tests/sim/saved-game.test.mjs` (line 276), and `tests/view/chronicle*.test.mjs`, `tests/view/scene*.test.mjs` (kind-only action objects). These are not in *Change* and not in this slice's *Checks*; they may fail or pass depending on whether they reach the program checker, and they are left to the cycle.

## Choices made

- Target choice for the reference programs: `eat` → `berry`, `feedCampfire` → `stick`, `lightItem` → `stick`. Alternative: a function taking a target per use. Rejected because the constants already fix one program per verb; cost if wrong: a balance-instrument result shifts only if a program had eaten or lit a different item before, which the slice's section rules out.
- In `judging-record.test.mjs` the `ruled` helper maps `eat` to `berry` instead of adding a target at each call site. Cost if wrong: a future verb with a target would need the helper extended.

## Other places that state what changed

Search for `kind: "eat"`, `"feedCampfire"`, `"lightItem"` in `tests/` and `balance/`. The files in my *Change* are updated; the ones listed under "Other tests" above are outside my *Change* and were not changed. No file outside *Change* was changed.

## Working copies

`.runs/executor-4/` held only test logs (`base-*.log`, `after-*.log`, `fg-*.log`, `baseline-summary.txt`, `after-summary.txt`). No worktree or clone was made. The logs are removed before return, as the method requires for working copies.

## Searches not found or unclear

- The Read of `guidelines/testing.md` was done in four pages because the file is 510 lines and the tool limits each read; all of it was read.
- The handoff's task passage says `tests/sim/reference-programs.mjs` programs keep "their rules, each with the item it acted on before as its target". I took "the item it acted on before" as berry for eating and stick for feeding and lighting, from the program reference comments and the plan; no other item appears in those programs.

## Unread material

None beyond the pages noted above.

## Problems observed

- None in the code. The focused checks show no remaining `item undefined` errors.

## Own-work check

**Requirement judged most likely unmet:** task point 5 and the slice's *Goal*: every program these files build with `eat`, `feedCampfire` or `lightItem` names its target, and the reference programs keep their rules with the item each verb acted on before as its target. The risk is a program built in a form my grep did not catch, such as a helper, a fixture, or a reference program that wraps the verb in a constant.

**Check made:** a script (`.runs/task-cycles/katalog-przedmiotow/reports/executor-4-own-check.mjs`, deleted after the run) imports `REFERENCE_PROGRAMS` from `tests/sim/reference-programs.mjs`, walks every program recursively, and counts each action of kind `eat`, `feedCampfire` or `lightItem`, comparing its `item` with `berry`, `stick` and `stick`. A grep of the eight files in *Change* for a bare `kind: "eat" }` (and the other two verbs) runs alongside it.

**Result:**
- `node` walk: `{"programs":29,"targetedActionsFound":29,"wrongOrMissing":[]}`, exit 0. Every targeted action in the 29 reference programs names the right item, and none is missing a target.
- grep of the eight *Change* files and `reference-programs.mjs` for bare verbs: no match, exit 1.
- Target choice verified against the data (`src/browser/sim/data/items.ts`): `stick` is the only item with `fuel` and `lightable`, and `berry` is the only item with `food`. So the targets are the only items those verbs could act on, and the reference programs act on the same items as before.

**What it shows:** the requirement is met for the reference programs and for the eight files in *Change*. A verb built through a shape the walk does not reach, such as a string built at runtime, would not be caught; none of the target files does that.
