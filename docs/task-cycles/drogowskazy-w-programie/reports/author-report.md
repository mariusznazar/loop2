# Author report: drogowskazy-w-programie

**Status:** done with concerns

Concerns: (1) most new tests were written after the code and were not seen failing first; (2) `guidelines/styleguide-browser-view.md` was not read before the view files were changed, and only three of its sections were read afterwards; (3) screenshots and the browser walk were made before `main` was merged.

Saved-game version is 54. `main` held 52 at the start and holds 53 now, which the handoff says changes nothing.

## Commits and files

Branch `task/drogowskazy-w-programie`, pushed, head `ef2ada77f`.

- `6d44ee31f` feat: signposts of a journey program (with the third condition, „Najdalej w tej podróży”)
- `816db6d8f` merge of `main` (PR 336 to 339, saved-game version 53)
- `30ef0e038` test: the three conditions in the closed lists and the pick cells; CI lint and format findings
- `f15fd862d` style: format one test
- `ef2ada77f` merge of `main` (PR 340, the journey in the background)

Added/removed lines against `origin/main` (taken before the second merge, which touched none of these except the skill and the decisions):

- code: `sim/data/conditions.ts` 41/3, new `sim/data/wander-directions.ts` 19/0, new `sim/wander.ts` 37/0, `sim/types.ts` 19/7, `sim/rule-conditions.ts` 31/4, `sim/program.ts` 19/3, `sim/surroundings.ts` 14/1, `sim/carried-elements.ts` 12/3, `sim/journey-tiles.ts` 9/1, `sim/journey-opening.ts` 6/4, `sim/game.ts` 3/8, `sim/journey.ts` 0/2, `sim/program-check.ts` 7/1, `sim/activity-start.ts` 3/4, `sim/new-condition.ts` 6/1, `sim/run.ts` 1/0, `sim/saved-game.ts` 1/1; `view/rule-picks.ts` 46/2, `view/program-editor.ts` 30/0, `view/rule-pick.tsx` 23/7, `view/status-row.ts` 19/1, `view/rule-sentence.ts` 18/4, `view/condition-edits.ts` 13/1, `view/rule-fault-words.ts` 12/4, `view/rule-panel-edits.ts` 7/0
- docs: `foundations/decisions.md` 91/8, `guidelines/coding-saved-game.md` 1/1, `loop2-play/SKILL.md` (`.claude` and `.agents`) 9/5 each
- tests: new `tests/sim/journey-signposts.test.mjs`, `tests/view/journey-signposts.test.mjs`, `tests/sim/carried-document-53.mjs`, `carried-fields-53.test.mjs`; updated saved-game fixtures and version literals, `carried-save`, `carried-versions`, `data`, `former-names`, `journey-opening`, `program-closed-lists`, `rule-pick-data`, `program-editor`, `rule-pick-view`, `rule-picks`. The document of version 52 and its field test came to `main` from the other branch.

## Checks

CI (`gh workflow run tests.yml -R mariusznazar/loop2 --ref task/drogowskazy-w-programie`):

- run 53139272231 on `816db6d8f`: **failure**. Three closed-list tests (`program-closed-lists`, `rule-pick-data` twice), two tests of `rule-pick-view`, three eslint findings and three prettier findings. All fixed in `30ef0e038`. These test files were not among those I ran locally.
- run 53141618220 on `30ef0e038`: cancelled by me, one file was unformatted.
- run 53141753121 on `f15fd862d`: success.
- run 53143325297 on `ef2ada77f` (the head): **success**, parts 1 to 4 and `tests-manual`.

Local, exit 0 unless said:

- `npm run typecheck`, `npm run build`
- `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold. It first failed on my untracked scratch scripts in `.playwright-cli/`, which I removed.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- after the first merge, through the heavy queue, `node --test --test-concurrency=2` over `carried-save`, `carried-versions`, `carried-fields-52`, `-53`, `carried-fields-versions`, `saved-game-dish`, `-fight`, `-pieces`, `-spells`, `saved-game`, `-fed`, `data`, `former-names`, both `journey-signposts`: 497 pass, 0 fail
- condition tests (`program-closed-lists`, `rule-pick-data`, `conditions`, `condition-contradictions`, `condition-directions`, `condition-direction-check`, `rule-conditions`, `attack-possible`, `branch-condition`): 170 pass

Test first: not done for the bulk of the new tests. The older saved-game and version tests were seen failing while the fixtures were being updated. The new signpost tests and the tests under the invariant lines (`saved-game-reader`, `save-version`) for version 53 were not run against the base code.

Not run: whole `tests/sim`, `tests/view` and the gate locally (forbidden; CI ran them). `check_instructions.py` only through CI's one command.

**Long run, stopped unfinished.** `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/carried*.test.mjs tests/sim/camp-programs.test.mjs tests/sim/journey-*.test.mjs tests/sim/understanding*.test.mjs tests/sim/reset*.test.mjs tests/sim/saved-game*.test.mjs`, stopped after about 45 minutes with 271 passes and no failure. Still running then: `carried-version-groups.test.mjs` (23 minutes) and `saved-game.test.mjs`. Three of the four `carried-sweep` files took 7 to 9 minutes each. The run used 2 processes (`--test-concurrency`), with other sessions' tests running on the machine. I do not know whether the time comes from the load or from the files themselves.

## Own-work check

- Acceptance 1 (a program made in the editor reaches at least 10 tiles and returns, no change on the way): browser walk below; also a sim test.
- Acceptance 2 (two rules, twelfth tile and back without circling): sim test „Najdalej w tej podróży” brings a program of two rules home from the twelfth tile. The browser program was larger, with that first rule.
- Acceptance 3 (a game map, „Jestem w”): forest map in the browser; sim test of „Jestem w” on a map.
- Acceptance 4 (old programs give the same runs): every reference program on every map, seeds 1 to 10, up to 900 minutes, 38760 runs, hashed on base `4cd1e2ac5` and on the change: identical. Made before the merges of `main`.

## Walk

Local game from `node scripts/local-start.mjs` on `https://127.0.0.1:<port>`, Chromium through playwright-cli, headless, made-up account, composed saved game (three forest maps solved, one mage). Computer 1280 x 720; phone 360 x 740 with touch.

| Case | Computer | Phone |
| --- | --- | --- |
| Build rules in the editor: „Najdalej w tej podróży co najmniej 12” → „Idź — obóz”; „Jestem w: Las” → „Wędruj — dalej od obozu” | pass | pass |
| Group conditions „Odległość od obozu poniżej 200” and „Jestem w: Martwa strefa” | pass | pass |
| Step 2 „Dokąd wędrować?” with both descriptions | pass (built through it) | pass |
| Journey with that one program, no change: 0 to 12 tiles and back, end window „Postać wróciła do obozu” | pass (forest, dead zone) | pass (forest, wasteland, dead zone) |
| Same program on the forest map, rule „Jestem w: Las” wins | pass, watched 49 minutes of the streak, not to its end | not checked |
| Text over frame, sideways scroll (`phone-measure.js`) | not applicable | pass: programs screen, open condition and action picks, after the journey |
| Side observation | Under a picked „Wędruj — dalej od obozu” the action's description still reads „Przechodzi na sąsiedni kafelek, najchętniej jeszcze nieodkryty.” The task gives new descriptions for step 2 only, so I left it. | same |

Not checked in the browser: function rules and combat rules with the new conditions, the sign at two lands, the discovery window at the solving of „Las — głębiej”, Firefox, Edge, a real phone. The first, second and third of these have tests. Nothing was corrected from the walk. The walk and the screenshots predate both merges of `main`; the second merge (PR 340) changed how a journey runs, and no walk was repeated on it.

Screenshots, `mariusznazar/screenshots`, branch `loop2/drogowskazy-w-programie`:

- https://github.com/mariusznazar/screenshots/blob/46e4f1d557c90f74d9b86ffec74f865ab07e84c7/loop2/drogowskazy-w-programie/computer-editor.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/46e4f1d557c90f74d9b86ffec74f865ab07e84c7/loop2/drogowskazy-w-programie/computer-journey.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/46e4f1d557c90f74d9b86ffec74f865ab07e84c7/loop2/drogowskazy-w-programie/computer-end.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/46e4f1d557c90f74d9b86ffec74f865ab07e84c7/loop2/drogowskazy-w-programie/computer-map.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/46e4f1d557c90f74d9b86ffec74f865ab07e84c7/loop2/drogowskazy-w-programie/phone-editor.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/46e4f1d557c90f74d9b86ffec74f865ab07e84c7/loop2/drogowskazy-w-programie/phone-pick-land.png?raw=true (shows the three new cells and the lands; full page, so the sticky header lies across the middle)
- https://github.com/mariusznazar/screenshots/blob/46e4f1d557c90f74d9b86ffec74f865ab07e84c7/loop2/drogowskazy-w-programie/phone-wander-direction.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/46e4f1d557c90f74d9b86ffec74f865ab07e84c7/loop2/drogowskazy-w-programie/phone-pick-terrain.png?raw=true (top of the pick only, of little use)
- https://github.com/mariusznazar/screenshots/blob/46e4f1d557c90f74d9b86ffec74f865ab07e84c7/loop2/drogowskazy-w-programie/phone-journey.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/46e4f1d557c90f74d9b86ffec74f865ab07e84c7/loop2/drogowskazy-w-programie/phone-end.png?raw=true

## Foundation entries (`foundations/decisions.md`)

| Entry | Mark | English | Polish |
| --- | --- | --- | --- |
| D-443 | row 1 | A „Wędruj” rule says anywhere or farther from the camp, and writes the second in full. | Reguła „Wędruj” mówi, czy gdziekolwiek, czy dalej od obozu, i to drugie wypisuje. |
| D-1576 (new) | row 2 | „Jestem w” has no opposite direction. | „Jestem w” nie ma kierunku przeciwnego. |
| D-1577 (new) | row 3 | Two different lands required at once carry the mark of a rule that will not start. | Dwie różne krainy wymagane naraz dają znak reguły, która nie ruszy. |
| D-118 | rows 4 and 6 | The journey's words are learned with „Idź — obóz” and given to older saves with no announcement. | Słów podróży postać uczy się jak „Idź — obóz”, a starszy zapis dostaje je bez ogłoszenia. |
| D-375 | row 5 | Farther from the camp means a farther neighbour, unrevealed first; on a map, anywhere. | „Dalej od obozu” to dalszy sąsiad, najpierw nieodkryty; na mapie gdziekolwiek. |
| D-548 | row 6 | A load where „Las — głębiej” is solved adds them. | Wczytanie z rozwiązaną „Las — głębiej” je dodaje. |
| D-290 | row 7 | The three conditions close the group „Teren”. | Trzy warunki zamykają grupę „Teren”. |
| D-988 | row 7 | The two distance conditions suggest „Ruch”, „Jestem w” nothing. | Dwa warunki odległości podpowiadają „Ruch”, „Jestem w” nic. |
| D-1578 (new) | row 8 | The distance takes 0 to 200, starts at 10, has no unit and is never met on a map. | Odległość to 0–200, domyślnie 10, bez jednostki, na mapie nigdy niespełniona. |
| D-1579 (new) | row 9 | The farthest distance of the journey under way is compared, so it stays met on the way back. | Porównywana jest największa odległość w trwającej podróży, więc w powrocie warunek trwa. |
| D-1575 (new) | the cycle's (the projected entry, extended with the third condition) | A journey is steered by the map program with the camp target, the direction and the conditions; turning back is no state. | Podróżą steruje program jak na mapie z celem „obóz”, kierunkiem i warunkami; zawracanie nie jest stanem. |

No new invariant, glossary term, part or environment fact.

## Choices, the rejected way, and the cost if wrong

- Row 1 stands only in D-443, although the task names D-306 too: D-306 is at the 600-word limit. Cost: a reader of D-306 does not meet it.
- Rows 3 and 8 are new decisions (D-1577, D-1578) instead of sentences of D-305 (590 words) and D-376 (600). Cost: two more entries than the task names.
- In D-375 I removed the „tests:” clause of its Verification, now `none`.
- Step 2 of „Wędruj” shows when the journeys are open **or** the rule already holds „away”. Rejected: journeys open only, which would leave such a rule uneditable. Cost: small.
- „Odległość od obozu” and „Najdalej w tej podróży” are not checked against each other for a contradiction. Rejected: a cross-check (farthest below N contradicts distance at least N). Cost: such a rule never starts and carries no mark. The task asks for the mark only for two lands; worth a review's eye.
- `farthest` moved from the journey object to the run (`JourneyReach`), counted after each minute in `game.ts`; `RunView` changed with it. Rejected: passing the journey into the condition check.
- The wander data and checks went into new files (`data/wander-directions.ts`, `wander.ts`) because `actions.ts` and `program-check.ts` passed the size limit.
- `carried-document-53.mjs` is `WITH_JOURNEY` of `main`'s fixture at `c194ad0fa`, written out by a script and formatted, not the fixture's source text. Rejected: a copy of the source. Cost: none for the values.
- Changed invariant tests: `program-closed-lists` (three kinds added to its written list and program, its foundation step), `carried-*` and `saved-game*` version lists.

## Reaches beyond the dispatch

- `main` merged into the task branch twice (conflicts in `saved-game.ts`, the saved-game tests, both copies of `loop2-play`, and in D-118's *Rejected*, where both additions are kept).
- A branch pushed to `mariusznazar/screenshots`.
- One CI run cancelled (my own).

## Trust boundary

For the review: `program-check.ts` takes `away` only as `true` and checks `land` against the lands and the values of the two new conditions; `carried-elements.ts` carries `land` and `away` from older documents.

## Working copies

All removed: `.runs/author/` (probe scripts, base and head outputs, the screenshots clone, and the base worktree `.runs/author/base`, whose `node_modules` junction was removed first), `.playwright-cli/`, `.runs/local-start/` (the local game's data). Two stray files `.runs/worktrees/base-2.txt` and `.err` in the main checkout, made by my own wrong working directory, removed. The local server and browser are stopped. `node_modules` installed in the worktree stays.

## Other places that state what changed

Searched the tracked files outside `.the-way` for the neighbours of the change (`attackPossibleWithin`, `walkToCamp`, „Idź — obóz”, `SAVED_GAME_VERSION`, the journey passage of the skills).

- Changed: `guidelines/coding-saved-game.md` (optional keys gain `away`), both copies of `loop2-play/SKILL.md` (the journey example).
- Found and left, still true: `loop2-scene-art/SKILL.md` on the movement of „Idź — obóz”, `loop2-deploy/references/backup_and_restore.md` on `SAVED_GAME_VERSION` in general, `styleguide-browser-view.md` on the movements of actions.

## Unread material

- `guidelines/styleguide-browser-view.md`: only the sections „Program editor and the editing of a rule”, „Nothing scrolls to the side…” and „A change is checked in both layouts”, read after the change.
- `foundations/invariants.md`: of the named invariants, their statements only (up to the first field, some cut at 700 characters), read after the change; I found no conflict with the change.
- `foundations/part_map.md`: the two named parts, read after the change.
- The project definition (private note): not opened.

## Searches not found or unclear

- The handoff names D-306 and D-376 as places for rows that their word limit cannot take.
- Acceptance 3 says „in minutes without stopping”; I watched 49 minutes of the forest run, not a whole run of the map.
