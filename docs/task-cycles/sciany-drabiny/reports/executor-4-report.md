# Report — executor of Slice 4 (task cycle `sciany-drabiny`)

**Status:** done with concerns

Concerns in one line: the scene of the browser view does not count „Wyrzuć” among the actions that take pieces out of the backpack, against D-367 (`src/browser/view/scene-picture.ts`, outside my *Change*, not corrected); and I changed four test files beyond the ones Slice 3 wrote.

## Commits

- `aabafbe051602bcf3a3afc6768e36661f0a0b6b4` feat: „Wyrzuć — {rzecz}” in the simulation, with the test updates (branch `task/sciany-drabiny`, base `a3cfe32e`). Nothing pushed on this branch; worktree clean.

## Files changed (added / removed lines)

| File | + | - |
|---|---|---|
| `src/browser/sim/data/actions.ts` | 12 | 0 |
| `src/browser/sim/data/items.ts` | 3 | 1 |
| `src/browser/sim/data/revelations.ts` | 2 | 0 |
| `src/browser/sim/program.ts` | 3 | 1 |
| `src/browser/sim/programs.ts` | 1 | 0 |
| `src/browser/sim/run.ts` | 28 | 1 |
| `src/browser/sim/types.ts` | 2 | 0 |
| `src/browser/sim/understanding.ts` | 9 | 1 |
| `tests/invariants/test_program_closed_lists.py` (changed invariant test) | 3 | 1 |
| `tests/sim/actions.test.mjs` | 1 | 1 |
| `tests/sim/data.test.mjs` | 7 | 1 |
| `tests/sim/fox.test.mjs` | 1 | 1 |
| `tests/sim/tree-entry.test.mjs` | 1 | 1 |

## What was made

- Row `drop` after `patrol`: label „Wyrzuć”, status „Wyrzuca”, group `gather`, 1 minute, targets by `keeping`, revealed by `{ kind: "backpackFull" }`, icon `trash-can` / „Trash can icon”. `TargetProperty` gains `keeping`; `Revelation` gains `backpackFull`; `Action` gains `drop`.
- `programs.ts` builds it from kind and item; `program.ts` refuses it with `shortOfOne` („brakuje 1 × {rzecz}”) and prices it one piece of its target.
- `run.ts` gives it its minutes; the new function `dropped` takes one piece out of the backpack, the first piece of a kind kept piece by piece.
- `understanding.ts`: the new function `backpackIsFull`, read in `happened` after the return for a death, from the map run after the minute (Choice C7).

## Changed tests, and why (the cause lies in the requirement)

- `tests/invariants/test_program_closed_lists.py` (changed invariant test, `program-closed-lists`): `drop` in `ACTION_KINDS`, a rule `drop` with the stick in the valid program, and the sentence of its docstring. Its tripwire fails on any kind added to the data, and the slice's *Checks* hold it. The entry of the invariant is unchanged and I wrote no foundation entry; the tripwire's message says „update ACTION_KINDS through a foundation step”.
- `tests/sim/data.test.mjs`, „the character skills grow the listed pairs…”: `drop` joins the actions no skill grows (D-120, the *Goal*: no skill grows it). Slice 3 did not update this list.
- `tests/sim/actions.test.mjs`, `tests/sim/fox.test.mjs`, `tests/sim/tree-entry.test.mjs`: their made-up map runs, which hold only the fields the revealing events read, gain `traits: { carryingCapacity: 15 }`. The requirement (D-121, C7) makes the reading of a minute take the carrying capacity from the map run. No expected value changed.

## Checks run

All focused; the full gate (`npm test` with no file) was not run, so its Python directories as a whole, `check_instructions.py` and CI are unchecked. Code under `src/` did not change after the first typecheck.

| Command | Exit | Result |
|---|---|---|
| `npm run typecheck` | 0 | |
| `npm test -- tests/sim/drop.test.mjs` | 0 | 8/8 |
| `npm test -- tests/sim/discovery.test.mjs` | 0 | 56/56 |
| `npm test -- tests/sim/data.test.mjs` | 1, then 0 | first 63/64 (the list of free actions), after its update 64/64 |
| `npm test -- tests/sim/actions.test.mjs` | 1, then 0 | first 34/35 (`TypeError … carryingCapacity`), after the fixture 35/35 |
| `npm test -- tests/sim/new-account-first-pass.test.mjs` | 0 | 3/3 |
| `npm test -- tests/sim/first-map-balance.test.mjs` | 0 | 5/5 |
| `npm test -- tests/sim/fox.test.mjs` | 1 with the base's file, 0 with the new | 3/4 with the old fixture (same TypeError), 4/4 |
| `npm test -- tests/sim/tree-entry.test.mjs` | 1 with the base's file, 0 with the new | 0/5 with the old fixture, 5/5 |
| `npm test -- tests/invariants/test_program_closed_lists.py` | 1, then 0 | the tripwire named `drop`; after the update 4/4. This is also the changed check seen failing and passing |
| `npm test -- tests/invariants/test_simulation_type_check.py` | 0 | |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8/8 |
| `npm test -- tests/invariants/<f>` for `test_map_run_repeatability`, `test_simulation_randomness`, `test_action_in_progress`, `test_player_map_run_pace`, `test_simulation_isolation`, `test_content_identifiers`, `test_program_rule_pick`, `test_exploring_reveal`, `test_move_reach`, `test_walk_target`, `test_map_run_tiles`, `test_restart_seed`, `test_walk_feasibility`, `test_program_world_reference`, `test_map_run_layout`, `test_character_team`, `test_minute_span_split`, `test_streak_program_change`, `test_saved_program_edit`, `test_copy_save` | 0 each | |
| `npm run build`, then `node scripts/test-node-file.mjs <file>` for each of `tests/sim/*.test.mjs` (92 files) | 1 for `saved-game.test.mjs` only | announced, below |
| the same for `tests/view/*.test.mjs` and `tests/*.test.mjs` (117 files) | 1 for `icons`, `program-editor`, `rule-editor` | announced, below |
| the same for `tests/balance/*.test.mjs` (13 files) | 0 each | |
| `npm test -- tests/invariants/test_icon_credits.py` | 1 | Slice 1's, below |
| `npx prettier --check src tests/sim` · `npx eslint src/browser/sim tests/sim` | 0 · 0 | |
| `python -B .the-way/elements/common/foundation_check.py` (also after the commit) | 1 | 18 errors, all quotations the handoff gives to other slices (D-456, D-64, D-187, D-188, D-439, D-468, D-438), and the listed line of `trip-transfer`; none is mine |

The runs of every Node test file one by one go beyond my *Checks*; I made them to find what the new action and discovery break. They come close to the Node stage of the gate, which the handoff reserves, so I name it.

Not run: the other files of `tests/invariants/` and `tests/quality/`. No check ran longer than 15 minutes.

### Tests that fail after the slice, measured on the base `a3cfe32e`

| Test | Base | After | Note |
|---|---|---|---|
| `tests/sim/saved-game.test.mjs` | 65/65 pass | 27 fail | announced, Slice 7. Probe: with `drop: 0` added after `patrol: 0` in its two records of minutes (then reverted), 65/65 pass |
| `tests/view/rule-editor.test.mjs` | 82/82 pass | 1 fails („the actions stand in the six groups…”) | announced, Slice 22 |
| `tests/view/program-editor.test.mjs` | 66/66 pass | 2 fail („every program the editor builds passes setProgram…”, „the actions of the pick stand in six named groups…”) | announced, Slice 23 |
| `tests/view/icons.test.mjs` | 12 fail | 12 fail | Slice 1's, until Slice 6 |
| `tests/invariants/test_icon_credits.py` | 1 of 3 fails | 1 of 3 fails, its list naming `knapsack.svg` alone | Slice 1's, until Slice 6 |
| `tests/sim/data.test.mjs` | 60/64 pass | 64/64 | Slice 3's cases now pass |
| `tests/sim/actions.test.mjs`, `fox`, `tree-entry`, `test_program_closed_lists.py` | pass | pass after the changes above | failed after the code alone |

## Own-work check

- **Requirement most likely unmet:** To do 3, „Gracz poznaje ją przy pierwszym pełnym plecaku”, where the backpack fills by a way the tests of Slice 3 do not drive: the loot of a beaten attack (read in the second reading of a minute, after the turns) and the take list of a send. Also „poza walką”.
- **Check:** a probe on the built simulation, kept as `reports/executor-4-probe-discovery.mjs` (its import paths are rewritten for that place; run from the worktree's root with `node .runs/task-cycles/sciany-drabiny/reports/executor-4-probe-discovery.mjs`, exit 0).
- **What it showed:** a wolf beaten with one place free fills the backpack, and „Wyrzuć” is discovered in minute 186, the minute the turns resolve; a send whose take list fills the backpack discovers it in minute 1; a rule with „Wyrzuć” in a turn of combat reads „trwa walka”.
- **One corner, from reading the code, not run:** in the last minute of a fight the first reading runs before the turns, so a state that held a full backpack in mid-fight with „Wyrzuć” still unknown, and died in those turns, would learn it in the minute of death. Under this code a backpack that full has already revealed it in an earlier minute; the chill is read the same way.

## Hints of the tutorial (Choice C24, D-482)

Each of the eight sentences of `src/browser/sim/data/hints.ts` read against the change; none turns untrue, none changed.

| Hint | Verdict |
|---|---|
| `whoGoes` (the program, not direct control) | true |
| `streak` (what zeroes the streak, when a map is solved) | true; „Wyrzuć” touches neither |
| `noRule` (waits with no rule; „+ reguła”) | true |
| `discovery` (the game stops at each discovery; the tab „Teren” shows what lies on revealed tiles) | true; the first full backpack stops the game, and a thrown piece lies on no tile |
| `ruleOrder` (the first rule from the top that holds and can be carried out) | true; „Wyrzuć” with no piece is passed over |
| `chill` (what warms) | true; no new source of warmth |
| `campfire` (make, light, feed; each uses something) | true |
| `copyChange` (the copy of the run) | true |

## Walk through the running product

Windows 11, Chromium through `playwright-cli` 0.1.22, `npm run local` at `https://127.0.0.1:65371`, page area 1280 × 720 (case 8: resized to 360 × 740, no touch), a made-up account at `example.test`. States were composed with the functions of the simulation and sent by the ordinary save request: Skraj lasu with an Understanding holding everything but „Wyrzuć”, a backpack of 12 sticks and 2 clubs (11 damage / 18 blows, then 13 / 22), a third club (10 / 23) in the hand; and Las — głębiej one minute before a wolf attack, with 3 moss.

| Case | By what | Verdict |
|---|---|---|
| 1. Before the first full backpack the pick of a rule holds no „Wyrzuć” | rule window in the map run | pass |
| 2. The first full backpack brings „Wyrzuć” in that minute and stops the game | screen: minute 10, „Plecak 15/15”, „Odkryto: Wyrzuć.” | pass |
| 3. „Wyrzuć” stands in Zbieranie after „Obchód” with the trash-can icon and „1 min”, no price at its cell; every item is a target at „(1 …)”; the row shows no price | „Dodaj regułę z tym” and the rule window | pass (27 targets) |
| 4. „Wyrzuć — Tłuk” takes the club that came first, one a game minute; with none left in the backpack the rule reads „brakuje 1 × tłuk”, a later rule is picked, the club in the hand stays | screen and `GET /api/saved-game` | pass: after the first drop the backpack held the 13 / 22 club alone; after the second „brakuje 1 × tłuk”, „Wędruj” picked, hand club 10 / 23 intact |
| 5. The piece is lost, and „Teraz” and the chronicle name the action | saved document, screen | pass: tile stock and chest unchanged, practice unchanged by the drops, „Wyrzuć — Tłuk” in both |
| 6. A reload with „Wyrzuć — Patyk” in progress loads and goes on | reload, then one minute | pass: same minute and activity, sticks 13 to 12, no console error |
| 7. Not carried out in combat, carried out after it | the composed attack | pass: „trwa walka” at the rule, moss stays 3 through the turns; after the fight moss 3 to 2 |
| 8. The cell fits the phone layout | 360 px, the pick of a rule | pass: cell 48 px high, no side scroll, text inside |
| 9. Side observation | | the target „Nogawice z włókna” reads „(1 nogawice z włókna)”, the name the data give that row, seen now because „Wyrzuć” prices one piece of every item; „Wyrzuć” shows its icon over the mage, who stays where it stands |

- **What I did not check:** a rule with „Wyrzuć” in an earning loop or a judging; the program editor on the screen Programy outside a map run; touch; a bandage in a pocket against „Wyrzuć — Opatrunek” (the drops walked took from the backpack with a club in the hand); the discovery by loot or by a take list in the browser (the probe above); the scene's effect of a gathering in a reading that also ends a drop (the probe below, at the function, not in the browser); a save made before this slice in the running product (until Slice 7 gives the saved game its new version, a document lacking the minutes of `drop` is refused, as `saved-game.test.mjs` shows).
- **Fell wrong in the walk:** nothing in the cases above.
- **Left to later slices:** the tests of the editor's pick and programs (Slices 22 and 23; the pick already shows „Wyrzuć” as case 3 gives); the saved game's version (Slice 7).
- **Screenshots** (pushed to the screenshot repository, commit `e0ed39cbebe3a09de45c47b14dd02672dbc58788`; they show only the made-up character):
  - `![„Wyrzuć” refused at its rule with no club left in the backpack](https://github.com/mariusznazar/screenshots/blob/e0ed39cbebe3a09de45c47b14dd02672dbc58788/loop2/sciany-drabiny/slice4-drop-refused.png?raw=true)
  - `![The discovery of „Wyrzuć” at the first full backpack](https://github.com/mariusznazar/screenshots/blob/e0ed39cbebe3a09de45c47b14dd02672dbc58788/loop2/sciany-drabiny/slice4-drop-discovery.png?raw=true)`
  - `![„Wyrzuć” in the pick of a rule at 360 px](https://github.com/mariusznazar/screenshots/blob/e0ed39cbebe3a09de45c47b14dd02672dbc58788/loop2/sciany-drabiny/slice4-drop-pick-phone.png?raw=true)`

## Defect found outside my *Change*

`src/browser/view/scene-picture.ts`, the set `USES_BACKPACK` (about line 581) and its comment: it lacks `drop`. D-367 gives an effect of a gathering only to a reading in which no action that takes pieces out of the backpack ended. In a reading where a gathering put a stick in and „Wyrzuć — Patyk” took one out (a reading of several minutes, as after a tab left in the background), the scene shows the dust of a miss. Probe: `reports/executor-4-probe-scene.mjs`, `node .runs/task-cycles/sciany-drabiny/reports/executor-4-probe-scene.mjs` prints `effect: dust`, exit 0; the decision gives `none`. Proposed: add `"drop"` and the word in the comment, with a case in the view's tests. I did not change it: it is a part outside this slice.

## Choices (way rejected, cost if wrong)

1. Status text „Wyrzuca”, the third person of the present as the other rows read. Rejected: a longer text such as „Wyrzuca z plecaka”. Cost: one word of data; no screen I walked shows it, „Teraz” reads the row of the rule.
2. `dropped` stands in `run.ts` beside `without`, where the *Goal* puts the taking. Rejected: beside `equipped` in `program.ts`, or beside `putOn` in `pieces.ts` (not in my *Change*). Cost: a move; `run.ts` has less room under 800 lines than `program.ts`.
3. `dropped` finds the first piece by kind and, for a counted kind, finds none and removes none; it raises no fault where a kind kept piece by piece has a count and no piece, a state the game's moves do not make. Rejected: a throw as `putOn` has. Cost: such a broken state would pass unreported here.
4. `backpackIsFull` is a function of `understanding.ts` over `backpackCount` and `backpackCap`. Rejected: a function exported by `character.ts` shared with the refusal „plecak pełny” (not in my *Change*). Cost: two places compare the count with the cap.
5. The test changes above. Rejected for the three made-up runs: code that tolerates a map run without traits, which would be code written for a test's input; returning with `questions`. Cost if wrong: three fixtures to revert.

## Adaptations

None to the plan's shape. The plan's *Change* names no test file, and the five test changes above were needed for the slice's *Checks* and for tests the slice would otherwise leave failing unannounced.

## Other places that state what changed

Searched the repository without `.the-way`, `.runs`, `dist` and `node_modules` for the kinds of action written out (`lightItem`, `feedCampfire`, `patrol`, `equip`), `TargetProperty`, the kinds of revealing event (`tileHolds`, `campfireCrafted`, `treeDiscovered`, „revealing event”), „takes pieces out of / from the backpack”, and „Wyrzuć” in `foundations/decisions.md`.

Changed in my *Change*: the comments of `TargetProperty` (`items.ts`), of `actionPrice` (`program.ts`), of `landUse` (`run.ts`) and of `happened` (`understanding.ts`).

Changed outside my *Change*, not sent back to it (the reasons under „Changed tests”): `tests/invariants/test_program_closed_lists.py`, `tests/sim/data.test.mjs`, `tests/sim/actions.test.mjs`, `tests/sim/fox.test.mjs`, `tests/sim/tree-entry.test.mjs`.

Only named:
- `src/browser/view/scene-picture.ts`, `USES_BACKPACK` and its comment (outside my *Change*; the defect above).
- `foundations/decisions.md`, *Verification* texts that say no test holds „Wyrzuć” yet, where tests of Slice 3 now hold part of it (outside my *Change*): D-121 (line 8232), D-380 (line 8962), D-363 (line 11008, the panel's part still untested), D-290 (lines 10651-10652, the order in the data held, the panel's not), D-474 (lines 13961-13962), D-455 (line 13665, the gear's part; the item's name not). D-318 (line 13002) stays true.
- `tests/sim/saved-game.test.mjs`, its records of minutes (Slice 7); `tests/view/program-editor.test.mjs` and `tests/view/rule-editor.test.mjs`, their lists of the pick (Slices 23 and 22).

## Unread material

- Everything the handoff names: read whole.
- Beyond it, of files I changed: `src/browser/sim/types.ts` read at lines 1-420 of 714 and searched, not whole, before the change. The five test files I changed were read in part (the passages around each change; of `test_program_closed_lists.py` lines 1-330 and a search).

## Searches not found or unclear

- The status text of „Wyrzuć” is named by no entry, the plan or the task (choice 1).
- The slice's *Checks* hold `test_program_closed_lists.py`, whose written list of kinds the plan's *Change* does not name, and whose message asks for „a foundation step”; whether updating the check alone needs more than this report is unclear to me.
- No slice named in my handoff takes `USES_BACKPACK` of the scene; I did not read the plan to learn whether one does.
- `ui_check.md` has a screenshot pushed to the screenshot repository while the handoff says „No push”; I read „No push” as the task's branch, as `ui_check.md` gives.

## Reaches beyond the dispatch

- D-318 and D-367 (`foundations/decisions.md`, around lines 12976-13016 and 13240-13255) and a search for „Wyrzuć” there: what the scene owes the new action.
- `walkthrough.md`, `ui_check.md`: named by the method. `task-cycle/skill/foundation_step.md` and `elements/invariants/skill/SKILL.md`, and the git log of the closed-lists check: whether its update needs an entry.
- Code read to follow the change: `character.ts`, `skills.ts`, `game.ts`, `trip.ts`, `saved-game.ts` (passages), `pieces.ts`, `action-targets.ts`, `scene-picture.ts`, `program-editor.ts` (passages), the tests named above, `compose-state.mjs`, `scripts/test.py`, `scripts/test-node-file.mjs`.
- The author's rule files on scripts and on git, served by a hook at the first script and the first commit.

## Working copies

All removed before returning; nothing remains.
- `.runs/executor-4/` (logs, probes, composed states, the commit message), with the base worktree `.runs/executor-4/base` (detached at `a3cfe32e`, `.the-way` populated at the pin, `npm ci`), removed with `git worktree remove --force` and `git worktree prune`.
- `.playwright-cli/` (walk scripts, screenshots, the tool's files).
- `.runs/screenshots/` (clone of the screenshot repository).
- Kept beside this report: `executor-4-probe-discovery.mjs`, `executor-4-probe-scene.mjs`.
- The local start was ended with `npm run local:stop`; its database under `.runs/local-start/` stays until the next start, as the skill gives.
