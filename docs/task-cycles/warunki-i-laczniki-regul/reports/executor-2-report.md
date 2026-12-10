# Executor report: slice 2 — „Mam co najmniej” in the data and the simulation

**Status:** done with concerns

**Concern in one line:** `tests/view/program-editor.test.mjs` fails in two tests; one is the expected failure the handoff names, the second ("the conditions of the pick stand in four sections with no names, in the order of D-290") is not named by the handoff and is caused by the new cell standing in the pick. See "Checks" and "Choices".

## Commits

- `dace0726` feat: :sparkles: add the condition „Mam co najmniej” to the data and the simulation (base `7dd290d5`). Not pushed.

## Files changed (added / removed lines)

- `src/browser/sim/data/conditions.ts` (+17 / −3): new row `itemAtLeast` (section `world`, place 2, revealed by `ingredientCollected`, unit „szt.”, default 1, `defaultItem` `stick`, range 1–50 step 1, description as the data sentence); `hereBelow` place 2→3, `campfireLeftBelow` 3→4, `awayFromCampfire` 4→5.
- `src/browser/sim/types.ts` (+2): `{ kind: "itemAtLeast"; item; value }` in `Condition`.
- `src/browser/sim/program.ts` (+2): `conditionHolds` case `itemAtLeast` → `backpack[item] >= value`.
- `src/browser/sim/programs.ts` (+8): `checkCondition` case `itemAtLeast` (`checkNumber` with its row's range and step, `checkItem`).
- `src/browser/sim/understanding.ts` (+2 / −1): `conditionInRepertoire` and `undiscoveredPart` take `itemAtLeast` with `itemBelow` (item must be in the repertoire; the name of the item is the reason).
- `tests/sim/item-at-least.test.mjs` (new, +257): see Checks.
- `tests/sim/data.test.mjs` (+7 / −6): section/place table takes the new kind and the shifted places; the hereBelow row expects place 3; the revealing-event row of `ingredientCollected` gets `conditions: ["itemAtLeast"]` (with its D-121 comment).
- `tests/sim/discovery.test.mjs` (+7 / −7): rows of the first gathered stick, berry, fibre, herb and stone take `itemAtLeast` (berry as `["satietyBelow", "itemAtLeast"]`, data order); the two tests whose known Understanding already holds the stick's row (`a known item and its actions, revealed again, reveal nothing`, `a revealing event reveals what of its row is still new …`) list `itemAtLeast` in `known.conditions`. Cause: the requirement (D-121, the first piece of a recipe item brings „Mam co najmniej”), i.e. a behaviour the task expressly changes.
- `tests/invariants/test_program_closed_lists.py` (+3 / −1 net): `CONDITION_KINDS` gets `itemAtLeast`; the valid program gets one `itemAtLeast` rule (berry, 3); the group program gets one `itemAtLeast` group and `nextGroupId` 11 → 12 (eleven groups, as the docstring now says).
- `tests/view/rule-editor.test.mjs` (+12 / −1 net): the arrow-key grid test walks Zapas → Mam co najmniej (greyed-test removed for this cell, see Choices) → Zapas → Tu leży → Zapas → Puste → Zdrowie; the sections test lists „Mam co najmniej” after „Zapas poniżej”; the comment is updated.

Total in the slice commit: 10 files, 318 insertions, 20 deletions.

## Checks (command and exit code)

Failing runs first (TDD):
- `npm test -- tests/sim/item-at-least.test.mjs` before the implementation: exit 1 (the data row test failed on an undefined row; the reveal test failed on `includes`; the check tests failed on an unknown kind).
- `npm test -- tests/invariants/test_program_closed_lists.py` after the kind was added but before the group count was fixed: exit 1 (the group program with eleven groups and `nextGroupId` 11 failed with "an identity is duplicated or reaches its next counter"); rerun after `nextGroupId` 12: exit 0. Both runs are the invariant's test, seen failing once and then passing.
- `npm test -- tests/sim/data.test.mjs` before the row fix: exit 1 (ingredientCollected row; the exactly-one-row test). After: exit 0.
- `npm test -- tests/sim/discovery.test.mjs` before the row fix: exit 1 (five gathered rows and two known-state tests). After: exit 0.
- `npm test -- tests/view/rule-editor.test.mjs` before the walk change: exit 1 (the grid test expected Tu leży after Zapas; the sections test lacked the new cell). After: exit 0.

Passing at the end:
- `npm test -- tests/sim/item-at-least.test.mjs`: exit 0 (after Prettier formatting; first run after the held-helper fix also exit 0).
- `npm test -- tests/sim/conditions.test.mjs`: exit 0.
- `npm test -- tests/sim/data.test.mjs`: exit 0.
- `npm test -- tests/sim/discovery.test.mjs`: exit 0.
- `npm test -- tests/sim/program.test.mjs`: exit 0.
- `npm test -- tests/sim/repertoire.test.mjs`: exit 0.
- `npm test -- tests/invariants/test_program_closed_lists.py`: exit 0.
- `npm test -- tests/invariants/test_content_identifiers.py`: exit 0.
- `npm test -- tests/invariants/test_simulation_inputs.py`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `npm test -- tests/view/rule-editor.test.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `npm run typecheck` (`node scripts/build.mjs --check`): exit 0.
- `npx prettier --check` on the changed TS/JS files: passes (the new test file was formatted with `prettier --write` first).

Failing, not in the handoff's list of expected failures:
- `npm test -- tests/view/program-editor.test.mjs`: exit 1, two failing tests.
  1. "every program the editor builds passes setProgram, before sending and during a run": the expected failure the handoff names (the editor writes out the keys of `CONDITIONS`; Slice 3 makes it pass).
  2. "the conditions of the pick stand in four sections with no names, in the order of D-290": NOT named by the handoff. Its expected list lacks „Mam co najmniej” after „Zapas poniżej”; the actual list has it, as the Goal requires the cell to stand in the pick. This test file is outside the slice's *Change* list, so I did not edit it. Recommendation: the same one-line change as in `tests/view/rule-editor.test.mjs` (insert `"Mam co najmniej"` after `"Zapas poniżej"` in the expected section), made by the orchestrator's choice in this slice or in Slice 3.

Not run:
- `npm test` without a file: not run (forbidden by the handoff; the gate is the cycle's).
- `npm test -- tests/quality/...` Ruff check of `tests/invariants/test_program_closed_lists.py`: Ruff is not on the PATH and the `.runs/quality-venv` of this worktree is absent, so the Ruff format check was NOT run. Own check: the added Python lines are at most 100 characters (the project's `line-length`), and the docstring change keeps the line length. Unchecked by me.
- `python -B .the-way/instruction-files/check_instructions.py`: not part of this slice's checks; not run.
- The full `progression` measurement: not run (not needed for this slice, forbidden by the handoff).

## Own-work check (SKILL.md section 3)

- Requirement: the new condition is in the closed list, holds from the number up and not below it, takes exactly 1–50 by 1, refuses 0, 51, fractions and items the data lack; the reveal comes with the first piece of a recipe item gathered, patrolled or looted; the data row (place, reveal, range, default, default item, description) is as the settled entries say.
- Check: the new test file (`tests/sim/item-at-least.test.mjs`) and the data/discovery tests above. A break the tests would catch: a `>` in place of `>=` (caught by the „holds from the number up” cases at 3); a dropped `checkNumber` (caught by the range refusals); an item not checked (caught by the refusal list); reveal removed or set to another event (caught by the discovery cases and the data row).
- Result: all pass at the end. No failing rerun was hidden: each failing run above is listed with its command and exit code.
- Mutation check in my head: an empty `revealedBy` would fail the row test; a reversed comparison would fail the holds test; a missing `usedByARecipe` case is the existing reveal logic, not changed here.

## The walk (walkthrough.md)

**Does the change alter behaviour a user sees?** Yes: the pick of the rule window shows a new cell.

**Plan of cases and verdicts**

1. A fresh account and character with no ingredient yet: the pick of conditions of its first rule (map Skraj lasu, after „+ reguła”) shows only „Zawsze”; „Mam co najmniej” is absent. Verdict: as expected. Checked in the running game at `https://127.0.0.1:62651` (local start of this worktree), by the accessibility snapshot of the page.
2. A character whose Understanding holds the first piece of an ingredient (the composed state of `.claude/skills/loop2-play/compose-state.mjs`, which runs the stick and berry gathers through `discover`; the state holds `itemAtLeast` in its `understanding.conditions`): the pick of the rule window shows „Zapas poniżej”, then „Mam co najmniej”, then „Tu leży mniej niż”, in the Zapas section; the cell's text under „Opisy” (pressed) is "Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano." Verdict: as expected (order and description as the data). Checked by the page's snapshot, not by a screenshot.
3. Side observation: the state's other cells stand as before („Temperatura poniżej”, „Sytość poniżej”, „Zdrowie poniżej”, „Puste”, „Zapas poniżej”), and the cell for „Mam co najmniej” carries no reason text in the snapshot (the snapshot gives no greyed state, so whether it is greyed was not read). Nothing else on the window changed in the snapshot.

**Left to later slices (named, not walked):** picking the cell and what follows (Slice 3: the number field „5 szt.”, the row sentence „Mam co najmniej 5 szt. · Patyk”, the greyed reason „nie znasz jeszcze celu”, the item start, the first, third and sixth bullets of To do 5). The cell's pick currently changes nothing visible in the rule; in the grid test the pick was therefore left out (see Choices).

**Not checked and why:**
- The reveal by real play in the running game (gathering a stick in a map run until the condition appears): not walked; the composed state is built by the game's own code (the skill's caveat: a late state, agreeing with the game even where both are wrong). Whether the state can be reached by playing is not checked here.
- A screenshot: none taken; the verdicts rest on the page's accessibility snapshot, as `loop2-play` and `ui_check.md` allow for a reading of the state. The screenshot serves the human and nothing is shown to the human, so no screenshot went to the public screenshots repository. `ui_check.md` asks that a screenshot be inspected by the route the foundation settles; that inspection did not happen (the states checked are the default one and the Opisy text).
- Mail and sign-in by mail: not touched (the local start's account was made through the login card with `example.test`).
- Console: one error before the sign-in, `401` on `/api/account` (expected before sign-in). The console log was read and then removed with `.playwright-cli/`.
- The chronicle of the walk was not saved (the skill's "Save the console and the chronicle" section was not read; see Unread material).

**Errors outside the task's scope observed:** none in the product. A note for the cycle: `saved-game.ts` reads programs through `checkProgram`, so a saved game that holds `itemAtLeast` already loads in this build. The version rise in Slice 7 is what keeps an older build from loading it; this slice did not touch `saved-game.ts` or `previous-programs.ts` (trust boundary).

**Working copies:** the local game was started with `npm run local` and stopped with `npm run local:stop` ("Local starts stopped: 1"). The browser was closed with `playwright-cli close`. `.playwright-cli/` (state document, send script, snapshots, console log) was removed with `rm -rf .playwright-cli`. No other working copy; no worktree was made. `dist/` was rebuilt by the build (ignored output).

## Reach beyond the dispatch

- Read `guidelines/testing.md` (whole, in four reads), `guidelines/coding.md` (whole), `guidelines/coding-simulation-module.md` and `guidelines/coding-content-data.md` (whole), as the handoff names them.
- Read `foundations/decisions.md` at 8971–8992 (D-376, whole), 8227–8250 (D-121, the start and the sentence „The same event brings the condition „Mam co najmniej”.”, found by a search of „Mam co najmniej”), 10775–10790 (D-290, the sections sentence) and 10680–10684 (D-423, the start sentence, found by search); `foundations/invariants.md` 364–374 (program-closed-lists).
- Read `.claude/skills/loop2-play/SKILL.md` at its section headers and at lines 1–80, 392–462 and 587–613; `compose-state.mjs` whole.
- Read `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` (all whole).
- Did NOT open `task.md` or `plan.md`; the passages in the handoff were used as given.
- Searched `git grep` for `awayFromCampfire|campfireLeftBelow` outside foundations to find every place that lists the kinds (see below).

## Other places that state what changed

Search: `git grep` for the kinds `awayFromCampfire` and `campfireLeftBelow` (the kinds whose places moved), outside `foundations/` and `.the-way/`, plus the item-kind `itemBelow` in `src/`, `tests/`.

- Changed in my *Change*: the places listed under "Files changed".
- Named, not changed (outside my *Change* or slice 3's work):
  - `src/browser/view/condition-edits.ts:60,72–80` (the view's switch on kinds; `itemBelow` is handled there, `itemAtLeast` is not — Slice 3).
  - `src/browser/view/program-editor.ts:497,504,621,654` (offered items and reasons for `itemBelow`; `itemAtLeast` has none yet — Slice 3).
  - `src/browser/view/rule-sentence.ts:68` and `src/browser/view/combat-line.ts:66` (sentence of `itemBelow`; `itemAtLeast` has no sentence yet — Slice 3).
  - `tests/view/program-editor.test.mjs` (the second failing test named above; the first is the expected one).
  - `tests/invariants/test_simulation_inputs.py:173–174` lists condition kinds for the inputs check; it passes unchanged, but it does not list `itemAtLeast`. A decision for the orchestrator: add it there too (the check still passes without it).
  - `tests/invariants/test_map_run_repeatability.py`, `tests/invariants/test_minute_span_split.py`, `tests/invariants/test_simulation_randomness.py` use `campfireLeftBelow`/`awayFromCampfire` only as values in programs, not as a list; unaffected.
- The text of the foundation (D-376, D-121, D-290, D-423) was not changed by this slice; the foundation check reports 0 errors.

## Searches not found or unclear

- `tests/invariants/test_simulation_inputs.py:173` lists condition kinds without `itemAtLeast`; unclear whether the list is meant to hold every kind. Not changed.
- The walk's composed state reaches „Mam co najmniej” through the game's own discovery code; whether the same state is reachable by real play was not established.

## Unread material

- `.runs/task-cycles/warunki-i-laczniki-regul/task.md` and `plan.md`: not opened; the handoff's copied passages were used.
- `foundations/invariants.md` 226–247 (simulation-inputs, content-identifiers) and `foundations/glossary.md` 123–135: not read.
- `foundations/decisions.md` 10685–10722 (D-423 whole) and 8229–8341 (D-121 whole): read in part, as above.
- `guidelines/coding-saved-game.md`: not read (the slice does not touch `saved-game.ts`).
- `.claude/skills/loop2-play/SKILL.md` lines 80–391 and 463–586: not read (sign-in details beyond what was used, the phone layout, the console and chronicle sections, the MCP fallback).
- `.the-way/task-cycle/change/` other files: none beyond the four named.

## Choices and their costs

1. The grid test (`tests/view/rule-editor.test.mjs`) leaves the pick of the new cell out: the cell is not yet taught to the editor, and Enter on it moved the focus to another cell in the window. Rejected: asserting „nie znasz jeszcze celu” on the cell (the editor gives it no reason in this slice; the assertion would fail until Slice 3). Cost if wrong: Slice 3 must add the pick assertion back; cheap.
2. The sections expectation in `rule-editor.test.mjs` takes „Mam co najmniej” after „Zapas poniżej”, as the Goal says. Rejected: keeping the old list and letting the test fail. Cost: none beyond the test edit.
3. Discovery tests: `itemAtLeast` added to the known Understanding in two tests and to five rows, rather than changing the row expectations to exclude it. Cost if wrong: low; the data is the source.
4. `test_program_closed_lists.py`: the valid program gets a berry rule with value 3 (not 1 and not 50), so that the data's own range is not at the edge in the valid program. Cost: none.
5. The default item `stick` is taken from the handoff's Goal (Patyk); D-423 settles it for a new condition.

## Problems observed (with evidence)

- `tests/view/program-editor.test.mjs` second failing test (see Checks): evidence is the run output of `npm test -- tests/view/program-editor.test.mjs` (exit 1), assertion "the conditions of the pick stand in four sections with no names, in the order of D-290", actual list includes „Mam co najmniej” after „Zapas poniżej”. Cause verified: the new cell is in the pick by the required data row. Recommended fix named above.
- Ruff not available in this worktree: the Python test file was checked by line length only.
