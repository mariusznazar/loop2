# Executor-20 report — Slice 20: the tests of the pick hold the condition and the dishes

**Status:** done with concerns (one question on the at-least direction of „Zapas” of a dish, see Questions).

**Commit:** `94cedeba9` on `task/potrawy-kucharza` — `test: :white_check_mark: hold the dish condition and the cooking actions in the pick lists`. Only code change: none (tests only, as the slice's Goal says).

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/action-suggestion.test.mjs` | 23 | 1 |
| `tests/view/program-editor.test.mjs` | 14 | 1 |
| `tests/view/rule-pick-view.test.mjs` | 14 | 0 |
| `tests/view/rule-picks.test.mjs` | 3 | 0 |
| `tests/view/thing-pick.test.mjs` | 10 | 1 |

## What the base showed

Base = commit `7106e2470`, before any edit. `node --test` on the five files: exit 1, 118 tests, 109 pass, 9 fail. All nine were hand-written lists that the dish data (Slices 2, 3, 11) had outgrown; no product fault among them:

1. `action-suggestion.test.mjs:76` „Zapas” writes the gathering... — the `answers` table lacked the dishes under `food`.
2. `program-editor.test.mjs:849` every program the editor builds — the condition-kind list lacked `dishBelow`.
3. `program-editor.test.mjs:1161` the seven groups of the action pick — „Żywność” lacked `Ugotuj` and `Ugotuj garnek`.
4. `program-editor.test.mjs:1249` the four condition groups — „Ciało” lacked „Działanie potrawy”.
5. `program-editor.test.mjs:1410` greyed and priced cells — the „Zapas poniżej” list lacked the two dishes.
6. `program-editor.test.mjs:2094` the targets of „Zjedz” — lacked the two dishes.
7. `rule-pick-view.test.mjs:254` the condition row unfolds — „Ciało” cells lacked „Działanie potrawy”.
8. `rule-picks.test.mjs:58` the condition groups — the body list lacked `dishBelow`.
9. `thing-pick.test.mjs:158` the kind „Jedzenie” — lacked the two dishes.

After the first edit round, 2 failed (same causes, in lists I had missed: the action-kind list after `...CAMPFIRE_AND_BACKPACK`, and the second „Zjedz” target list with `item: "berry"` that the same target list answers). Both fixed in the same commit.

## Checks run

| Check | Command | Exit |
|---|---|---|
| Build | `npm run build` | 0 |
| Five view files, base (before edits) | `python the shared test queue script -- node --test --test-concurrency=2 tests/view/program-editor.test.mjs tests/view/rule-picks.test.mjs tests/view/rule-pick-view.test.mjs tests/view/action-suggestion.test.mjs tests/view/thing-pick.test.mjs` | 1 (118 tests, 9 fail) |
| Five view files, after first edit round | same command | 1 (119 tests, 2 fail) |
| Five view files, final | same command | 0 (119 tests, 119 pass, 0 fail) |
| Prettier, changed files | `npx prettier --check <the five files>` | 0 |
| ESLint, changed files | `npx eslint <the five files>` | 0 |
| Foundation check, after commit | `python -B .the-way/elements/common/foundation_check.py` | 0 (`0 errors`) |

Each `node --test` run went through the shared queue; memory was about 13.9 GB free at the start. The run times were under a minute each. Not run: the full `npm test` (forbidden on this computer by the cycle's common rules; the CI is the gate). The pinned `.the-way` is at `bc3ad67ededbeea53e6687c27bc387b96603abf7`, matching the gitlink.

## Own-work check (section 3)

- Requirement: the lists and the new „Działanie potrawy” / „Zapas” suggestions hold what the data gained. Check: run the five files; the new test asserts `dishBelow` below 1 opens `{open: "food"}`, at least 1 gives `null`, and `itemBelow` below 8 on each dish opens `{open: "food"}`. The change of `dishBelow` to `{open: "combat"}` or a wrong group would fail it. Result: pass.
- The four conditions named in the slice's Goal are covered: „Działanie potrawy” in „Ciało” in its place (program-editor 1251, rule-pick-view row, rule-picks 58); the two dishes among „Zjedz” targets (program-editor 2101, thing-pick 158 „Jedzenie”); both cooking actions in „Żywność” (program-editor 1161, rule-picks food group `["eat","cookDish","cookPot"]`); the suggestions (action-suggestion new test and the `answers` tables).
- Mutation in my head: an empty `food` list for dishes would fail the `answers` table; a dish `dishBelow` that opened `combat` fails the new test; dropping `cookPot` from `Żywność` fails both 1161 and rule-picks food. No mutation was run with a tool (the product's testing guidelines adopt none for `tests/view/`).

## Walkthrough (walkthrough.md)

The change alters no behaviour a user sees: it changes test files only, with no product code, data or screen touched, so there is no walk. The slice's own *Checks* are the verdict.

## Requirements left to a later slice

None.

## Questions

1. **At-least direction of „Zapas” of a dish.** The slice's Goal says „at least N suggests nothing” and names both „Działanie potrawy” and „Zapas” of a dish. D-988 (`foundations/decisions.md:12212`) states the at-least rule only for „Działanie potrawy”: „co najmniej” a number suggests nothing. For „Zapas” of a dish it says only that below N opens „Żywność”. The code (probe in `.../reports/executor-20-probe.json`) opens `food` for a dish at least N, the same as for every food item already pinned in `action-suggestion.test.mjs` (berry, driedBerry, mushroom). I did not assert „nothing” for it, because no sentence settles it, and the `answers` table has to place the dishes somewhere, so I put them under `food` in the at-least table, following the existing rule. Recommended answer: keep the code and the table as they are, and record in D-988 that the at-least direction of „Zapas” of a dish opens „Żywność” as for other food, or else decide that it suggests nothing, which would change the code and this table together.

## Other places that state what changed

- `foundations/decisions.md:12217` (D-988, *Verification*): „No invariant and no test checks what „Działanie potrawy” and „Zapas” of a dish suggest.” This is no longer true, since `action-suggestion.test.mjs` now checks both. Named, not changed (outside my *Change*; the foundation is written only through the-way's skills).
- `foundations/decisions.md:9956` (D-376, *Verification*): „Nor does any check that every character has „Działanie potrawy”, or its range, step and first number.” The pick now shows „Działanie potrawy” in „Ciało” in the program-editor, rule-picks and rule-pick-view tests; range, step and first number are still unchecked. Named, not changed.
- Inside the five test files, the lists I changed are the places that state the pick's contents. Searched by the words „Działanie potrawy”, „dishBelow”, „Ugotuj”, „Zjedz” and the two dish names in `tests/view/` (`rg`); the remaining hits (`body-row-dish`, `chronicle-dish`, `camp-programs`, `spells-pick`, `repair-pick`, `pressure-pick`, `item-verb-panel`, `scene-picture`) do not state the pick lists and were not read whole.

## Defects left uncorrected

None found in the product code. The slice found no fault of the code beyond the open at-least question above.

## Unread material

- `foundations/decisions.md:11778-11828` (D-289) and `11830-11860` (D-290): read only the lines the tests quote and those found by search (`11840`); not read whole.
- `foundations/decisions.md` D-363 and D-1023/D-1025: used through the existing tests' quotes, not read whole.
- `.runs/task-cycles/potrawy-kucharza/task.md`: read lines 30-49 (items 5 to 7), not the whole task.
- `.the-way/task-cycle/change/ui_check.md`: not read; the change alters no screen.

## Searches not found or unclear

- Whether „at least N” of „Zapas” of a dish suggests nothing: unclear, see Questions.
- `project-level/technology/reserved_choices.md`: not read; no technology choice was needed for a test-only change.

## Reaches beyond the dispatch

- `scripts.md` (from the user's global rules) — read, because a hook required it before my probe script ran.
- `tests/sim/understanding-fixture.mjs` — read only by its use in the probe; not read whole.

## Working copies

- `.runs/executor-20/` held one probe script and one ordering script; the probe's input and output are kept as `reports/executor-20-probe.mjs` and `reports/executor-20-probe.json`. The directory is removed.
- The shared scratch logs (`base-tests.log`, `after-tests.log`, `after2-tests.log`, `build.log`, `foundation.log`) are in the session scratchpad, not in the worktree.
