# Report - executor of Slice 5 (make-change, a slice)

**Status:** done (after the fix of the review's finding 1, "Fix after the review", and the repair "Repair after Slice 12's report")

## Fix after the review (`reports/review-5-findings.md`, method `fix.md`)

**Finding 1 (Important): fixed.** The agents' copy `.agents/skills/loop2-play/SKILL.md` was not changed with the Claude copy, so `test_both_copies_are_byte_identical` failed. I copied `.claude/skills/loop2-play/SKILL.md` byte for byte to `.agents/skills/loop2-play/SKILL.md` (`cp`, then `cmp` said identical), fix commit `e7b97a11` (by path; `git status` clean after). I hold the finding right: the omission is the plan's, but it is a defect of the slice; I missed it because my own checks did not include the agent-workflow tests (the handoff's *Checks* did not name them) and I did not look for a twin of the skill.

Checks of the fix, command and exit:

| Check | Exit |
|---|---|
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 (8 tests OK; the review saw it exit 1 at `0119bd86`) |
| `npm test -- tests/agent_workflow/test_scene_art_flashes.py` (the other test that names `loop2-play`) | 0 (14 tests OK) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, the same 7 errors in files this slice did not touch (as listed under the checks above); none in the files of the fix |

The focused checks of the slice itself (previous-programs, program-closed-lists, actions, typecheck, eslint, prettier, quality invariants) were not re-run: the fix changes one Markdown file only, which none of them reads. The full `npm test` is the cycle's.

Fix commit added to the list: `e7b97a11` docs: the agents' copy of the loop2-play skill (`.agents/skills/loop2-play/SKILL.md`, +3 -2).

Unread material of the fix: `.the-way/task-cycle/change/fix.md` and `reports/review-5-findings.md` read whole; `reports/review-5-evidence/play-skill.log` not opened (I reproduced the failure's cause by reading the test's name and running it after the fix). Searches not found or unclear of the fix: none; I searched `tests/agent_workflow` for other tests that name `loop2-play` (two files, both run).

## Repair after Slice 12's report

**Status:** done. Fix commit `14e53521`. The defect was mine: `tests/sim/rules.test.mjs`, case "S2: no file of the simulation outside sim/data, of the view or main.ts writes a content id or name" (invariant `content-identifiers`, D-18) failed with `src/browser/sim/previous-programs.ts holds the literal "stick"`, because the one-row table wrote the item identifier. My own checks and the review did not run `rules.test.mjs` or `test_content_identifiers.py`, and the handoff's *Checks* did not name them.

**What changed.** `src/browser/sim/data/items.ts` exports `FORMER_ACTION_ITEMS = { strikeWithStick: "stick" } as const satisfies Record<string, ItemId>` (next to `ITEMS`; the data directory is where content identifiers may stand, as `CREATED_ARCHETYPE` and `WIELDING_SLOT` stand in their data files). The row of the reader's table is now `{ lastVersion: 12, becomes: { kind: "strike", item: FORMER_ACTION_ITEMS.strikeWithStick } }`; `previous-programs.ts` imports the constant from `./data/items.js`. The table is still one table with one row, and its row shape takes the item from the data; task 11 adds an entry to `FORMER_ACTION_ITEMS` and a row to the table for each former kind. The meaning is kept: the former strike reads as the strike with the stick, `{ kind: "strike", item: "stick" }`, so no test of the translation changed (they write the expected action out as a literal).

Choices with the way rejected: (a) a data constant keyed by the former kind, the key being the kind and not an item id, because a key named `stick` would itself be flagged by S2 when read in code (`FORMER_ACTION_ITEMS.stick`); rejected: one constant `STICK` or `FORMER_STRIKE_ITEM` (task 11 needs one such item per former kind, and a record is one place to add to); (b) rejected: choosing the weapon by the data's order or damage ("the first weapon", "the weakest weapon"): it would change the meaning when a weaker or earlier weapon is added to the data. Cost if wrong: one more export in a data file that this slice's handoff did not name; removing it needs the reader's row to name the item some other way.

Checks, command and exit (all on the head after the fix, `14e53521`):

| Check | Exit |
|---|---|
| `npm test -- tests/sim/rules.test.mjs` | red before the repair: exit 1 (`holds the literal "stick"`); after: 0 |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 |
| `npm test -- tests/invariants/test_program_closed_lists.py` | 0 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint src/browser/sim/previous-programs.ts src/browser/sim/data/items.ts` | 0 |
| `npx prettier --check` on the same two files | 0 |
| `npm test --` each of `tests/sim/data.test.mjs`, `tests/sim/actions.test.mjs` | 0, 0 |
| `npm test --` each of the invariants of the simulation part: `test_action_in_progress`, `test_character_team`, `test_copy_save`, `test_cross_part_imports`, `test_exploring_reveal`, `test_map_run_layout`, `test_map_run_repeatability`, `test_map_run_tiles`, `test_minute_span_split`, `test_move_reach`, `test_player_map_run_pace`, `test_program_rule_pick`, `test_program_world_reference`, `test_restart_seed`, `test_saved_program_edit`, `test_simulation_isolation`, `test_simulation_randomness`, `test_simulation_type_check`, `test_streak_program_change`, `test_walk_feasibility`, `test_walk_target` (all `.py` in `tests/invariants/`) | 0 for each of the 21 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, one error, `tests/sim/gear-combat-wear.test.mjs:155` (D-145 quotation), in a file of another slice, not mine |

I chose the simulation-part invariants by their names (the files of `tests/invariants/` that test the simulation, not the account server, deployment, build or view files); I did not run the invariants of the other parts (`test_account_*`, `test_loop2_*`, `test_application_*`, `test_browser_view_*`, `test_design_token_*`, `test_icon_*`, `test_balance_instrument_*`, `test_local_start_access`, `test_terrain_drawing_numbers`), which this repair cannot reach.

Unread material of the repair: `tests/sim/rules.test.mjs` read lines 238-374 (the S2 scan and its control), not the whole file; `tests/invariants/test_content_identifiers.py` read lines 1-60 (the docstring and the entries); `src/browser/sim/data/items.ts` read lines 1-60 and 155-175; `src/browser/sim/data/archetypes.ts` lines 30-40 (the precedent). Searches not found or unclear: no rule in the foundation names where an export for a former action's item belongs; I put it in `data/items.ts` after the precedent of `CREATED_ARCHETYPE` and `WIELDING_SLOT`, and the orchestrator may want it in the part map or a decision if task 11 needs a different place. The working directory `.runs/executor-5/` of the repair (check script and logs) was removed.

## Slice 5 report (as first returned)

**Slice:** 5 - the previous save's "Uderz - patyk" read as "Uderz - Patyk". Base `ad04985d`; branch `task/kamien-i-tluk`.

## Commits

| Commit | What |
|---|---|
| `3064c337` | test: `tests/invariants/test_program_closed_lists.py` and `tests/sim/actions.test.mjs` name the strike with a target |
| `12b25c10` | feat: `src/browser/sim/previous-programs.ts` (the table and the translation) with `tests/sim/previous-programs.test.mjs` |
| `0119bd86` | docs: `.claude/skills/loop2-play/SKILL.md` writes the strike as the game writes it now |

## Files changed (added / removed lines, `git diff ad04985d --numstat`)

| File | + | - |
|---|---|---|
| `src/browser/sim/previous-programs.ts` | 85 | 2 |
| `tests/sim/previous-programs.test.mjs` | 254 | 1 |
| `tests/invariants/test_program_closed_lists.py` | 8 | 6 |
| `tests/sim/actions.test.mjs` | 1 | 1 |
| `.claude/skills/loop2-play/SKILL.md` | 3 | 2 |

## What was made

- `previous-programs.ts`: the table `FORMER_ACTIONS`, a `ReadonlyMap` from a former kind to `{ lastVersion, becomes }`, with one row: `strikeWithStick` -> `lastVersion: 12`, `becomes: { kind: "strike", item: "stick" }` (typed as `ItemAction`, so a later rename of the strike shows in the type check). `translatedProgram` -> `translatedGroup` -> `translatedRule` -> `translatedAction` build a copy of the program along the path program - groups - rules - action and replace the action of a rule whose own `kind` is a string the table names, in a document whose version is not above the row's `lastVersion`; every other value (not a plain object, no list, no own data key) is returned as it is, for the check to refuse. `readItem` passes `translatedProgram(program.value, version)` to `checkProgram`, which still alone accepts the program. Reads go through `isPlainObject` / `ownData`, so nothing inherited and no accessor is read; the translated action is a fresh `{ ...row.becomes }`, so the table is not shared with the result.
- Tests: see the checks below. The case that expected `{ kind: "strikeWithStick" }` is split: the case "every kind of action of today" keeps its exact-content assertion without the former strike (it is no kind of today), and four new cases read the former strike (version 3, 8, 9 to 12, exact content otherwise, appended through `appendPrograms`; extra fields dropped; an action the table does not name still skipped; hostile sweep; frozen document and no shared action).
- `test_program_closed_lists.py`: `ACTION_KINDS` writes `strike` in place of `strikeWithStick`; the valid program holds `{"kind": "strike", "item": "stick"}`; the docstring counts five kinds that take an item; `strikeWithStick` is added to `UNLISTED_ACTION_KINDS`, so `setProgram` and the load must refuse the former kind (only the reader of a previous save translates it).
- `actions.test.mjs`: the combat-actions case names `{ kind: "strike", item: "stick" }`.
- `SKILL.md`: the pick holds the cell "Uderz" (the pick lists one cell per kind), the weapon stands in the field "Cel czynnosci", the row reads "Uderz - Patyk" (read from `src/browser/view/program-editor.ts` `actionCellLabel` / `actionSentence` and confirmed in the running game).

## Checks (command and exit code)

Failing runs first, on the base and before the code:

| Check | Result |
|---|---|
| `npm test -- tests/sim/previous-programs.test.mjs` on the base `ad04985d` | exit 1: 1 failing, "a program holding every kind of action of today ..." (it expected `{ kind: "strikeWithStick" }` kept as it stood; announced by Slice 4) |
| `npm test -- tests/invariants/test_program_closed_lists.py` on the base | exit 1: 2 failing, `test_a_saved_game_state_holding_a_program_with_an_unlisted_kind_is_not_loaded` and `test_programs_with_unlisted_kinds_are_refused` (the tripwire: the data lists `strike`, the check wrote out `strikeWithStick`; announced by Slice 4) |
| `npm test -- tests/sim/actions.test.mjs` on the base | exit 0 (18 pass; the case named a kind the check was not asked about, so it did not fail, but it named a kind the game no longer has) |
| `npm test -- tests/sim/previous-programs.test.mjs` with the new cases, before the code | exit 1: 4 failing for the expected reason (the program with the former strike was skipped where the strike with the stick was expected): "a program of a document of version up to 12 with the former ...", "a field of the former strike beyond its kind is dropped ...", "a program of a version up to 12 holding an action the translation does not name is still skipped ..." (its last item, the program with the former strike, came back skipped), "a document frozen all the way down, holding the former strike ..." |
| invariant `previous-save-programs-reader`, the hostile sweep "no value a document can hold, at any place of a program holding the former strike, throws out of the reading": it passed before the code (the check already refuses), so the behaviour was broken for a moment: `translatedRule` rewritten to read `rule.action` without the plain-object guard. `npm test -- tests/sim/previous-programs.test.mjs` exit 1 (that sweep, the sweep of "Wytworz/Opatrz" and the sweep of the whole document failed); code restored (byte-identical to the committed file, `cmp`), same command exit 0 |
| second mutation: translation written into the document in place (`rule.action = ...`) | exit 1 (the hostile sweep and both "frozen" cases failed); restored |
| third mutation: table read through a plain object (`Object.fromEntries`) so that `constructor` / `toString` kinds reach it | exit 0, no test fails: equivalent mutation, the inherited value has no `lastVersion` so `version <= undefined` is false and nothing is translated; the cases with such kinds stay as the protection of a table read by key |

Passing runs after the code (final state of the branch):

| Check | Result |
|---|---|
| `npm test -- tests/sim/previous-programs.test.mjs` | exit 0, 30 pass, 0 fail |
| `npm test -- tests/invariants/test_program_closed_lists.py` | exit 0, 4 tests OK |
| `npm test -- tests/sim/actions.test.mjs` | exit 0, 18 pass |
| `npm run typecheck` | exit 0 |
| `npx eslint src/browser/sim/previous-programs.ts tests/sim/previous-programs.test.mjs tests/sim/actions.test.mjs` | exit 0 |
| `npx prettier --check` on the same three files | exit 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | exit 0, 8 tests OK (ruff format and ruff lint of the python test included) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 7 errors, none in a file of this slice: `tests/sim/data.test.mjs:469` and `:1160` (D-121), `tests/sim/encounters.test.mjs:373`, `tests/sim/gear-combat-wear.test.mjs:154`, `tests/sim/gear-combat.test.mjs:63, 80, 219` (D-145, "the quotation stands in no binding sentence"). They stand in files this slice did not touch, so they fail on the base too (not re-run on the base). My first run showed an 8th error in my own file (`previous-programs.test.mjs`, a `decision:` quotation of D-401 that did not begin a sentence); I replaced it with the full sentence prefix the other cases use and the second run shows 7. |

Tests that fail after my change: none of the slice's checks. Tests that failed on the base and are repaired by this slice, as the plan announced: the 1 of `previous-programs.test.mjs` and the 2 of `test_program_closed_lists.py` above. Not run: the full `npm test` (the cycle's), `tests/view/*` (no view file changed).

## Own-work check (section 3)

- Requirement most likely not met: "reading the program for the table throws for no value a document can hold, changes nothing of the document and shares nothing with it" (Goal of the slice, D-213, D-401 sentence "throws for no value a document can hold"). The check: the sweep that puts each of the 15 hostile values (and removes the key) at every place of a document of version 12 and of version 8 holding the former strike, asserting no throw and the document unchanged; the frozen-document case; the case that changes the result's actions and reads again. Shown: all pass; two mutations (unguarded read, in-place write) are caught (above).
- Second most likely: the translation applied where it should not be (an action the table does not name, a kind spelled differently, the strike with no or a wrong target): the case "an action the translation does not name is still skipped" holds a case variant, a kind with a space, an unknown weapon kind, a list holding the former kind, `constructor`, `toString`, `__proto__`, the strike with no target, the strike with the bandage, no kind, and the former strike beside an unlisted kind; all skipped and the neighbours read.
- Not protected by any test until Slice 16: the bound `version <= lastVersion`. No document above 12 is readable now (the reader refuses a version above `SAVED_GAME_VERSION`, 12), so removing the bound changes nothing a test can see; Slice 16 adds the case of version 13, as the plan says.

## Walk of the running product (walkthrough.md)

The change alters what the button "Wciagnij programy z poprzedniego zapisu" gives (data the product shows), so the walk was made.

Where: this computer, Windows 11, `npm run local` (HTTPS `127.0.0.1`, a port the system picked), real Chromium through Playwright CLI 0.1.22 (the way of `.claude/skills/loop2-play/SKILL.md`, D-417). Account `walk5@example.test` made through the card; the privilege given with `node dist/server/account-previous-save.js grant` against the database of that start; the previous slot filled through the ordinary routes (`PUT /api/saved-game` of a document of version 12 written by the game's own `savedGame`, then `POST /api/saved-game-reset`), with programs "Program" (empty), "Cios" (rules `strikeWithStick`, `explore`), "Obcy" (rules `strikeWithStick`, `fly`) and "Zwykly" (`explore`).

| Case | By what | Verdict |
|---|---|---|
| The previous slot holds the document of version 12 with the former strike (precondition) | `GET /api/previous-saved-game` from the page | right: version 12, the four programs with the rules above |
| The button stands on Programy for an account with the privilege and a previous save | snapshot of the screen Programy | right: "Wciagnij programy z poprzedniego zapisu" present |
| A press appends the readable programs, the one holding an unlisted action is skipped and named | text of the page after the click | right: "Wciagnieto 3 programy. Pominieto program, ktorego ta wersja gry nie przyjmuje: "Obcy"." and the list "Program, Program (2), Cios, Zwykly" |
| The program with the former strike reads "Uderz - Patyk" on its rule row, the other rule as it stood | opened "Cios" in the browser, text of the page | right: rows "1.1 Zawsze -> Uderz - Patyk" and "1.2 Zawsze -> Eksploruj 20 min" |
| The game saved the translated program | `GET /api/saved-game` from the page | right: `Cios` holds `{"kind":"strike","item":"stick"}` and `{"kind":"explore"}`, version 12 |
| Console | `playwright-cli console error` | no message, no error |
| Side observation | - | none; the page after the first sign-in saved a new game (revision 1) before my `PUT`, which only changed the `basedOn` I sent |

Not checked: the phone layout (no view file changed); a previous save of a version other than 12 in the browser (the versions 3 to 11 are covered by the unit cases only, a document of another version cannot be put into the slot through the game's routes, since the server keeps the document a save of a higher version replaces). Errors outside the task's scope: none seen.

## Choices (with the way rejected)

1. A table row carries its own `lastVersion` (12) instead of one constant for the reader. Rejected: one constant `LAST_VERSION_WITH_FORMER_ACTIONS`. Cost if wrong: if task 11's three rows are all dropped by one raise, a per-row field repeats a number; if they come with a later raise, the per-row field is what lets them carry their own. Small either way.
2. The translated action replaces the former one wholesale, so a field the former strike held beyond its kind (`item`, `resource`, `count`) is dropped, as the program check drops a field it does not read for every other kind. Rejected: translate only a former action whose keys are exactly `kind` and skip the rest (stricter, in the spirit of "no guess"). Cost if wrong: a document with an extra field on the former strike, which no version wrote, is read where the stricter way would skip it; D-401's text does not settle it, and before the change the check dropped such fields too, so no program that was read before is now skipped. A case holds it ("a field of the former strike beyond its kind is dropped ...").
3. The program is copied shallowly along the path to the action, always when the program is a plain object with a list of groups, and not lazily only when a rule needs translating. Rejected: copy only when a rule names a table kind. Cost if wrong: one extra shallow copy per program; the lazy way would leave the program of the document itself in the hands of the check where nothing is translated, which is correct too. The plan says "its own copy".
4. The former strike (`strikeWithStick`) is added to `UNLISTED_ACTION_KINDS` of `test_program_closed_lists.py`, which the handoff did not name: it makes the invariant refuse the former kind in `setProgram` and in the load, so the translation cannot leak out of the reader. Cost if wrong: none seen (the data does not list it).
5. The "every kind of action of today" case keeps its name and loses the former strike, and the former strike gets its own cases; the plan says that case "changes to that". Rejected: put the former strike into that one case and expect the translation there. Reason: the name of that case, and D-443's *Verification* ("a program of every kind of action of today ... and a program with the former Uderz - patyk read ... as Uderz - Patyk"), name two things.

## Changed invariant tests

- `tests/invariants/test_program_closed_lists.py` (program-closed-lists): the tripwire list and the valid program now name `strike`, as the data do; the unlisted kinds gain `strikeWithStick`. The expectation comes from the data of the actions (`src/browser/sim/data/actions.ts` lists `strike`, not `strikeWithStick`) and from D-443, not from the code under test.
- `tests/sim/previous-programs.test.mjs` (previous-save-programs-reader): the "every kind of action of today" case no longer holds the former strike; five cases added, four of them marked `invariant: previous-save-programs-reader`. Cause of the change: the requirement (To do 17, D-401, D-443), not a failing test.

## Reach beyond the dispatch

- `tests/invariants/test_program_closed_lists.py`: `UNLISTED_ACTION_KINDS` and the comment above it, and the docstring line that counts the item kinds (named in the handoff's *Change* only as "the test of program-closed-lists names the new kind").
- `src/browser/sim/action-targets.ts` (type `ItemAction`, imported as a type), `src/browser/view/program-editor.ts` (`actionCellLabel`, `actionSentence`, read to write the skill's sentence), `src/server/account-previous-save.ts` (head comment, usage, read for the walk). No search outside the dispatch found a gap in the selection of decisions: all four decisions and the three invariants named were enough.
- The guidelines `guidelines/testing.md` row of `src/browser/sim/previous-programs.ts` lists the cases of the invariant by name; the five new cases are not in it. It is not in this slice's *Change*, so I did not touch it. The foundation check does not complain of it. Noted for the orchestrator if the row is meant to list every marked case.

## Working copies

Stood in `.runs/executor-5/`: logs of the runs, `make-previous.mjs`, `previous-doc.json`, `send-previous.js` and a copy of the committed reader for the mutations. Removed before return (the full path above). The Playwright files of the walk under `.playwright-cli/` (ignored by git) removed; the local start stopped (`npm run local:stop`: "Local starts stopped: 1"); its database directory under `.runs/local-start/` is the product's own file of that start and was left to its own removal at the next start.

## Unread material

none. (`guidelines/testing.md` was read whole in several reads; `foundations/part_map.md` lines 34-65 and 140-158 and `.runs/task-cycles/kamien-i-tluk/task-frozen.md` were read only through the passages the handoff gives word for word, not opened from the files; `foundations/invariants.md` read by the three ranges given, `previous-save-programs-reader`, `save-version`, `program-closed-lists`; `src/browser/sim/programs.ts` read lines 1-420, which hold checkAction and checkProgram.)

## Searches not found or unclear

- `foundations/part_map.md:34-65` and `:140-158`: not opened (the handoff did not copy them and nothing in the work needed the part names beyond what the guidelines say).
- The plan says the case that expects `{ kind: "strikeWithStick" }` "changes to that"; the handoff's To do 17 says the test and D-443's sentence "receive the former strike as a kind read after the translation". I split the case in two (choice 5); unclear whether one case was meant.
- `tests/sim/previous-programs.test.mjs` and the guidelines row list: the row names the cases of the invariant one by one; unclear whether new cases are to be named there (see Reach).
