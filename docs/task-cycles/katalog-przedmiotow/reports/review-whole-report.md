PASS 8cce3534ac6b11223b59f8855f813df598dd4ced

# Review of the whole change — task katalog-przedmiotow

- Range: `81bfa931451473bd471c0f53380ba04976f41a5a..8cce3534ac6b11223b59f8855f813df598dd4ced`, 62 commits, 141 files; `git rev-parse HEAD` of the reviewed worktree is the head given.
- Method: `.the-way/task-cycle/review/SKILL.md` with `.the-way/task-cycle/review/whole_change.md`, at the pinned `.the-way` (`a1037baf`, equal to the gitlink).
- Read: the frozen task whole; the plan whole; the reports the handoff names (foundation, executors of the slices with no review of their own, the slice reviews and fixes); the guidelines of the touched parts whole (list under *Unread material*); my own selection of the foundation (index written by `decision_index.py`, see *Unread material*).

No finding is Critical or Important. Every finding below is Minor; the ones the handoff carried from the slice reviews are graded here as findings of this review.

## Critical

none

## Important

none

## Minor

Each finding: place, what is wrong, why it matters, evidence, and whether it lies within the task.

**M1. The trust-boundary table of the testing guidelines still says version 15 is the current one.** Within the task (slice 2; carried from the review of slice 2).
- Place: `guidelines/testing.md:177`, the cell of `src/browser/sim/previous-programs.ts`: „(po dokumencie każdej wersji od 1 do 15, a 15 jest bieżącą)”.
- What is wrong: the change raised `SAVED_GAME_VERSION` to 16 (`src/browser/sim/saved-game.ts:123`), and the case named in that cell reads documents up to the current version (`tests/sim/previous-programs.test.mjs:136`, `:264-283`). The same cell was edited by this change (slice 2 added the sentence on the three translations), so the stale bound stands beside new text.
- Why it matters: a reader of the table of trust boundaries is told the wrong bound of the case that holds the reader's version range.
- Evidence: `guidelines/testing.md:177` at the head; `SAVED_GAME_VERSION = 16`.

**M2. Several *Verification* fields the change writes say „which no test holds yet” of parts the change's own tests hold, and two carry words of the cycle's history.** Within the task (foundation entries, slices 2, 7, 17, 18, 25; Q-32 leaves them to the return step).
- Places and what each says against the tests:
  - `foundations/decisions.md`, D-401 *Verification*: „For the translations of „Zjedz — jagoda”, „Zasil — ognisko” and „Zapal — patyk”, which no test holds yet …” — `tests/sim/previous-programs.test.mjs` holds the three translations, the bound of version 15 and the skip of a version-16 program without a target (the cases named in `guidelines/testing.md:177`).
  - D-443 *Verification*: „For a program holding the former „Zjedz — jagoda”, „Zasil — ognisko” or „Zapal — patyk”, which no test holds yet …” — same tests.
  - D-290 *Verification*: „For „Zapal”, „Zasil” and „Zjedz” as one cell each and for the stone knife, the spear and the fang knife among the targets of „Uderz”, which no test holds yet …” — `tests/view/rule-editor.test.mjs:1737` lists the cells exactly, and `tests/view/repair-pick.test.mjs:127` („„Uderz” has no price at its cell, and its targets are the weapons of the data, „Patyk”, „Tłuk”, „Kamienny nóż”, „Włócznia” and „Nóż z kła”…”) holds the targets.
  - D-128 *Verification*: „Unheld: the loot entering the backpack, which a later slice gives, so a skin brought into a full backpack is not tested.” — the loot now enters the backpack (`tests/sim/loot.test.mjs:78-143`); the clause also names „a later slice”, a step of the cycle, in an entry that is to describe the present state; and its sentence „For the simulation reading what reveals a thing from the data, …, hold for the first beaten attack …” has lost its verb's subject („tests hold”), so it reads garbled.
  - D-480 *Verification*: only an agent's comparison, while `tests/sim/loot.test.mjs` and `tests/view/chronicle-loot.test.mjs` hold the loot, its order, the loss at a full backpack and the entry of the chronicle.
  - D-363 *Verification*: „Since slice 7 of katalog-przedmiotow, the tests of `tests/view/program-editor.test.mjs` hold …” — a step of this cycle named inside a product decision.
- Why it matters: the decisions understate their own tests, so a later reader treats held parts as held only by an agent's reading, and the words „a later slice” and „slice 7 of katalog-przedmiotow” mean nothing once the cycle is closed. The binding sentences agree with the code (I checked each against the code and its tests), so no entry forbids or requires what the code does otherwise; the fields are stale, not wrong about behaviour.
- Evidence: the entries at the head and the test cases named.

**M3. The commit that only reformats three test files is not entered in `.git-blame-ignore-revs`.** Within the task (slice 31).
- Place: commit `8cce3534` (the head; „style: :art: the three test files Prettier named keep its layout …”), `.git-blame-ignore-revs`.
- What is wrong: `guidelines/coding.md`, rule `### Reformatting commits`: „Przeformatowanie kodu … idzie osobnym commitem z samym wynikiem formatera, a jego hash trafia do `.git-blame-ignore-revs` w kolejnym commicie”; *Bad*: „commit przeformatowania bez wpisu w `.git-blame-ignore-revs`”. The hash cannot stand in the commit it names, so a later commit of this branch has to add it; none does yet. Slice 31's report says so under *Choices*.
- Why it matters: `git blame` on the 49 reformatted lines of `tests/sim/catalog-food-fire.test.mjs`, `tests/sim/catalog-maps.test.mjs` and `tests/view/chronicle.test.mjs` points at the formatting commit instead of their author.
- Evidence: `grep 8cce3534 .git-blame-ignore-revs` finds nothing; `git show --stat 8cce3534` lists the three files and nothing else.

**M4. The preview of „Szybki posiłek” still counts from the berry's 5 minutes, which is no longer the time of eating every food.** Within the task (slice 12, which gave each food its own minutes; same class as task point 5's correction of two other branches).
- Place: `src/browser/sim/data/skills.ts:327-334`, `quickMeal.preview: { base: 5, step: -1, unit: "min", minimum: 1 }`.
- What is wrong: since slice 12 eating takes `food.minutes` of its target (`src/browser/sim/run.ts:189-191`): the berry and the dried berry 5, the mushroom 3 (`src/browser/sim/data/items.ts`). The screen Postać shows the branch as „teraz 5 min → po kupnie 4 min”, which is untrue for the mushroom (3 → 2). Task point 5 asks the two branches whose previews named the stick's 20 and the bandage's 25 to „mówić prawdę przy szczapach i okładzie”; this change created the same kind of untruth for „Szybki posiłek” by giving foods different times, and Choice C20 did not reach it.
- Why it matters: the step (−1 minute a rank) is right, the absolute number shown is the berry's; a player who eats mushrooms reads a wrong time. The consequence is small, hence Minor: a preview from 0 in „min krócej”, as C20 did for the two other branches, would fix it.
- Evidence: the data and code lines above; `tests/sim/eating-time.test.mjs:65` holds the shortening of the berry only.

**M5. No view test holds that „Zjedz” shows no time at its cell and the time of each food at its target.** Within the task (slice 12).
- Place: `src/browser/view/program-editor.ts:881-882` (`actionTime` gives no time for an action whose `minutes` is an object) and `src/browser/view/item-target-pick.ts:63-75` (`itemTargetTime`); tests: `tests/view/program-editor.test.mjs:1560-1599` hold the time of „Wytwórz” and „Opatrz” only.
- What is wrong: since slice 12 the cell „Zjedz” of the pick of actions, which read „5 min” at the base, shows no time, and each food in the pick of its target shows its own minutes („Grzyb … 3 min”). D-293's general clause covers it („an action whose time its target gives shows that time at each target”), but its binding sentence names „Wytwórz” and „Opatrz” alone and its *Verification* holds them alone; slice 12's own check of the pick (its check 11) was a one-off run, not a test.
- Why it matters: a later change of `actionTime` that drops the time of a food target, or gives „Zjedz” a time at its cell again, passes every test.
- Evidence: `grep -rn "itemTargetTime\|actionTime(" tests/view` finds no case with `eat`.

**M6. No case of the saved-game tests reads the three verbs with a target of another property, or with none, at each place a document holds an action.** Within the task (slice 2; carried from the review of slice 2).
- Place: `tests/sim/saved-game.test.mjs:4629`, `const VERBS = ["craft", "tend", "equip", "pressure", "strike", "repair"]`, the verbs of the crafted-place cases.
- What is wrong: the load refuses such an action, through the program check it uses for rules and for the action of an activity (`src/browser/sim/saved-game.ts:300-328`), and the check's refusal is held in `tests/sim/action-targets.test.mjs`; but no case at the trust boundary of the load puts `{ kind: "eat", item: "stick" }` or `{ kind: "eat" }` at each place. The review of slice 2 showed the refusal by a probe only (`reports/review-2-probes/`).
- Why it matters: coverage at a trust boundary; a later reader of actions apart from the program check would go unseen.
- Evidence: the list above.

**M7. The sweep of hostile values of the load covers the pieces of the club alone.** Within the task (slice 19; carried from its review).
- Place: `tests/sim/saved-game-pieces.test.mjs:730` („no value a document can hold, at any place of its pieces, throws out of the load”) runs over `documentWithPieces` (`:90`), which holds clubs only.
- What is wrong / why it matters: the load reads a piece of clothing and of the shield by the same function, and the crafted cases of `:472` onward refuse their numbers, so nothing is broken; but a later check that reads a number of one kind apart would go unswept.
- Evidence: the file at the lines named.

**M8. The type of the numbers of a piece names all five numbers, though a piece holds two.** Within the task (slice 19; carried from its review).
- Place: `src/browser/sim/pieces.ts:19-24` (`PieceNumbers = Record<PieceNumberName, number>`) and `src/browser/sim/data/items.ts:21-22`.
- What is wrong: reading `damage` of a piece of clothing compiles and gives `undefined` at run time. The comment of the type says so. Slice 24 removed the one reader that did it (`pieceWords` now reads by the kind's row, `src/browser/view/gear-lines.ts:44-52`), so no player sees it today.
- Why it matters: the type checker does not stop the next such reader.

**M9. A row of a kind kept piece by piece whose `drawn` lacks one of its numbers fails with a bare TypeError; an extra draw is ignored.** Within the task (slice 19; carried from its review).
- Place: `src/browser/sim/pieces.ts:66-82` (`rowOfKind` checks that one of `weapon`, `clothing`, `shield` is given and that `drawn` exists, not that `drawn` names exactly the kind's numbers) and `:151` (`drawn[name]!`).
- What is wrong / why it matters: a data mistake surfaces as „Cannot destructure property 'width' of undefined” at the first making instead of the named fault. `tests/sim/data.test.mjs` holds the draws of today's rows, so no current data trips it.

**M10. A case asserts a value with no decision named as its source.** Within the task (slice 19; carried from its review).
- Place: `tests/sim/pieces.test.mjs:513-519`, „a strike aimed at a kind of piece that is no weapon deals no damage, with a piece of it or without”.
- What is wrong: it asserts `null` with no line `decision:`, against `guidelines/testing.md`, *Where the expected value comes from* („skąd ta wartość?”); the source is D-144's sentence on the targets of the strike.

**M11. `bindingBlowsOf` still gives the blows of „Mocne wiązanie” to any marked item, while the making now gives them to weapons alone.** Within the task (fix of slice 19; *Defects left uncorrected* of `fix-19-report.md`).
- Place: `src/browser/sim/skills.ts:133-135`; its case in `tests/sim/skills.test.mjs` (the laid twig) and D-379's *Verification* clause „an item laid in the data getting „Mocne wiązanie” by its mark”.
- What is wrong / why it matters: its one caller, `drawPiece` (`src/browser/sim/pieces.ts:157-158`), asks only for a weapon, so nothing in the product is wrong; a later caller (a repair, a preview) would read the wider rule.

**M12. The words of wear write „z” before every limit, while the styleguide's own rule for the bear's record writes „ze” before numbers spoken from „sze” or „st”.** Within the task (slice 24; Q-36).
- Place: `src/browser/view/gear-lines.ts:44-52` (`pieceWords`: „{Przedmiot} — {n} z {limit} …”) and the new examples of `guidelines/styleguide-browser-view.md:1314` („Tułów: Kaftan z włókna — 610 z 610 min, −17 % chłodu”); against `guidelines/styleguide-browser-view.md:1042-1044` („z „ze” zamiast „z” przed liczbą, której pierwsze wypowiedziane słowo zaczyna się od „sze” albo „st” albo jest zerem („ze 120”, „ze 16”…)”) and `withPreposition` of `src/browser/view/counted-name.ts`.
- What is wrong: the fibre tunic and leggings draw 540-780 minutes (executor-21 report), so „600 z 610 min”, „z 6xx” and „z 16 ciosów” (the spear draws 13-19 blows) are common; the styleguide now holds two rules for the same preposition. The weapon's line had the same form before this change.
- Why it matters: Polish that reads slightly off on the screen Postać and in Siedziba; no meaning is lost.

**M13. The price function prices any target it is given, also one the verb does not take.** Within the task (slice 1; Q-15).
- Place: `src/browser/sim/program.ts:154-160` (`case "lightItem": case "feedCampfire": case "eat": … if (item !== undefined) pieces.push({ item, count: 1 })`).
- What is wrong / why it matters: `actionPriceText(state, "eat", "bandage")` gives „1 opatrunek” (executor-7 report, `reports/executor-7-base-program-editor.log`). The rule panel never passes such a target and the program check refuses the pair, so no player sees it; a later caller would get a price for an action the game refuses.

**M14. A mutant of the count of lost loot survives.** Within the task (slice 18).
- Place: `src/browser/sim/loot.ts:42`, `lost.push({ item, count: count - kept })`; StrykerJS mutant `count + kept` survives.
- What is wrong / why it matters: every row of today's data leaves 1 piece of each item, so `kept` is 0 wherever a piece is lost and the mutant gives the same result; no case lays a row with a count above 1 and room for part of it. The entry of the chronicle writes „{n} × ” before such a count (`src/browser/view/chronicle-entries.ts:427-433`), so a wrong count would reach the player once a row gives 2.
- Evidence: `.runs/review-whole/head/stryker-worn-loot.log` (removed with the working copy; result quoted under *Checks*).

**M15. A case picks an item of the data by its place in the list.** Within the task (slice 33).
- Place: `tests/view/program-editor.test.mjs:1778`, `assert.equal(craft[16].label, "Szyna (3 patyki)")`.
- What is wrong: `guidelines/testing.md`, *Test inputs and expected values*: „Dane gry, których dotyczy test … wybieraj po identyfikatorze, nigdy po miejscu w danych gry”. Each later item with a recipe moves the index (slice 33 moved it from 7 to 16). The full list asserted just above it fails first, so nothing slips through; the cost is churn.

**M16. One comment line of the saved-game test is far longer than its neighbours.** Within the task (fix of slice 2; carried from its review).
- Place: `tests/sim/saved-game.test.mjs` around the comment over `DOCUMENT` (`:1840-1845` at the head; the long lines of the file by `awk` are at `:783`, `:796`, `:952`, `:1163`, `:1287`, of 128-143 characters, not all of this change). Prettier does not wrap comments; polish only.

**M17. The message of commit `6043804a` claims credits that the next commit adds.** Within the task (slice 13; carried from its review).
- Place: commit `6043804a` („… credited with their titles, authors and pages, and listed in the tests of credits”), which holds only the six SVG files; the credits came in `a5de8861`.
- Why it matters: a bisect lands on a commit whose message promises what it lacks; nothing at the head is affected, and a squash would remove it.

## Findings of the slice reviews graded otherwise

- Review of slice 16, Important outside its range: `tests/view/icons.test.mjs:346` not in Prettier's format — fixed by slice 31; `npx prettier --check` on every changed TS/JS/JSON/CSS file passes at the head. Withdrawn as fixed.
- Review of slice 19, Minor 2: the version stays 16 while the type of a piece widens — withdrawn: `guidelines/coding-saved-game.md`, *Wersja podnoszona razem z kształtem*, allows rewriting the document without a raise while no state of the version is on any server, and the comment over the document says so (`tests/sim/saved-game.test.mjs:1840-1846`); Choice C4.
- Review of slice 2, Minor 5 and Q-10: the walk of the pull of previous programs — judged below under *Walks left to this review*; no finding.

## Walks left to this review

- The pull of previous programs in the running product (slice 2, Q-10): not walked by any slice. Judgment: the button, its fetch and its sentence did not change in this range; what changed is the translation inside `src/browser/sim/previous-programs.ts`, which the button calls unchanged and which `tests/sim/previous-programs.test.mjs` holds on the built reader, and the review of slice 2 ran a version-15 document through read, append, save and load (`reports/review-2-probes/`). The request should still name the walk as not made.
- The words of the two branches of slice 27 (Q-41): not walked. Judgment: the words are data, the view test renders the rows at each rank (`tests/view/character-skills.test.mjs`), and the longer description „Dłuższe palenie każdego dorzuconego opału” wraps in the same block as before; a walk would add only the look at 360 px. The request should name it as not made.
- The walks carried to slices 24 and 26 (Q-21, Q-34, Q-38): each requirement carried has a case and a verdict in `executor-24-report.md` (*Walk*: picks of „Wytwórz”, „Zjedz”, „Zasil”, „Zapal”, „Opatrz”, „Uderz”, „Napraw”, the credits, a wolf's bite with the shield 7 → 5, a bear's 20 → 18 with a drawn shield of 2, the skin, the fang and the fur revealed by beaten creatures) and in `executor-26-report.md` (*Walk* cases 9-12: the entry of the loot with room, room for one and a full backpack, its place after the paragraph). WAY-406 is met.

## Declined to judge

- Zbocze solved on 1 seed of 500 after the change (21 on the task's base), from the wolf's loot (slice 30, Q-42, Q-43): it still passes D-438 and D-448, which is all task points 8 and 11 ask the cycle to keep; how far the share may fall is a question of balance left to the human, who has been told, and outside what this review can judge from the task.
- A burning item of a crafted saved game that names an item that cannot be lit (`src/browser/sim/saved-game.ts:1514-1520` reads any item of the data): the same at the base, where the bandage already could not be lit; not this change's.
- The truth of the eighteen icon titles and the fit of each picture (handoff; review of slice 20): facts of the foundation entries written by the foundation agent with archived copies; outside what a code review can check without the pages.
- The free numbers of the new items beyond the comparisons of D-478 (satiety 15 of the mushroom, 40 minutes of firewood, the 70 % cap, recipes): D-478 says they are no requirement, and task point 2 leaves them to the cycle.
- Whether tests should pin the free numbers they assert (`tests/sim/catalog-food-fire.test.mjs:85-118`): `guidelines/testing.md` allows concrete numbers in a test of a parameter of the game; a matter of churn, not of correctness.

## Checks

| Command or method | Where | Result |
|---|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree | exit 0; „0 error, 0 warn, 120 info” — no warning, so no finding |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree | exit 0; „0 errors” |
| `python -B .the-way/task-cycle/change_file_sizes.py 81bfa931… 8cce3534…` | reviewed worktree | exit 0; 141 files, +5727 lines; largest growth `src/browser/sim/data/items.ts` 246 → 515, `src/browser/sim/run.ts` 914 → 936, `src/browser/sim/pieces.ts` 261 → 316, `src/browser/sim/saved-game.ts` 1997 → 2009 |
| `node tests/quality/eslint-size-rules.mjs` (the script the size invariant's test reads; the invariant is not marked violated) | worktree of the base | exit 0; „0 functions and files over a threshold in 431 files” |
| same | worktree of the head | exit 0; „0 functions and files over a threshold in 445 files” — the change pushes nothing over a threshold |
| `npm ci --prefer-offline`, then `npm run build` | worktrees | exit 0 |
| `node scripts/test-node-file.mjs <file>` (what `npm test -- <file>` runs after its build), once each, in the head worktree: `tests/sim/catalog-food-fire`, `catalog-loot-weapons`, `catalog-wearables`, `catalog-maps`, `clothing`, `shield`, `loot`, `eating-time`, `previous-programs`, `saved-game-pieces`, `pieces`, `rule-signs`, `action-targets`, `data`, `discovery`, `gear-state`, `combat`; `tests/view/wearable-words`, `chronicle-loot`, `body-row-clothing`, `program-editor`, `gear-editor`, `repair-pick` (`.test.mjs`) | head worktree | exit 0 each |
| `npx prettier --check` on every TS/TSX/MJS/JS/JSON/CSS file the range adds or changes | head worktree | exit 0; „All matched files use Prettier code style!” |
| `ruff format --check` and `ruff check` (`.runs/quality-venv`, `--config ruff.toml`) on the ten changed Python files | head worktree | exit 0 each |
| `npx eslint` on every changed TS/TSX/MJS file | head worktree | exit 0 |
| StrykerJS, `--mutate src/browser/sim/worn.ts,src/browser/sim/loot.ts` | head worktree | exit 0; 83 mutants, 80 killed, 3 survived: `loot.ts:42` `count - kept` → `count + kept` (real gap under rows with a count above 1, M14); `worn.ts:60` and `worn.ts:74`, the check that the piece of the second hand is a shield replaced by `false` (equivalent under the data and the load: only the hide shield fits the second hand, `src/browser/sim/saved-game.ts:781` refuses any other piece there) |
| StrykerJS, `--mutate` on the changed ranges `src/browser/sim/pieces.ts:37-165`, `combat.ts:148-168`, `run.ts:186-193`, `run.ts:344-386`, `run.ts:877-882`, `program.ts:135-160`, `program.ts:575-600`, `understanding.ts:436-442`, `previous-programs.ts:100-125` | head worktree | exit 0; 248 mutants, 241 killed, 6 survived, 1 without coverage; `combat.ts`, `understanding.ts`, `previous-programs.ts` 100 %. Survivors: `pieces.ts:77` (the message of the fault emptied) and `pieces.ts:76` (`row.drawn === undefined` → `false`) — no test lays a row without draws, part of M9, not worth a case beyond it; `program.ts:137` (`pieces` starting with a bogus entry) and `program.ts:151` (`recipe?.` → `recipe.`, no coverage of the array default) — lines of the base's `actionPrice`; the prices are held by the view tests of the rule panel, which StrykerJS does not run (`guidelines/testing.md`, *Mutation testing*), and the program check gives every target of „Wytwórz” a recipe, so the second is equivalent; `run.ts:361` (`!here || !fuel` mutated twice) — equivalent in every reachable state: the character cannot leave the tile of its campfire during a feeding, and the program check gives „Zasil” only a fuel |
| Scan of the 18 new icon files for elements and for `script`, `href`, `on…=`, `url(`, `style`, `image`, `foreignObject`, `xlink` | reviewed worktree | each file holds `svg` and `path` alone, no match |
| Probe `.runs/review-whole/probe-spear-repair.mjs` (kept as `reports/review-whole-probe-spear-repair.mjs`): „Napraw — Włócznia” on the built head with a spear in the main hand | head build | exit 0: worn 9 with a rope „za małe zużycie: 9 z 10 ciosów”, worn 9 without „za małe zużycie: 9 z 10 ciosów”, worn 10 without „brakuje 1 × sznur”, worn 10 with a rope carried out (null) — task point 6 met |
| Reading of the product diff against the task, the plan, the foundation entries the change writes, the guidelines | — | see the findings; the checklist of task points 1-13 and the ten settlements is met by the commits (point 12 changes nothing, as no hint stands in the data) |

Not run: the full gate (`npm test` with no file), which waits for a signal from outside the cycle (handoff, *Limits*); the typecheck run alone (`npm run typecheck`) — the build of the head (`npm run build`) compiled the browser code without error; the view tests of the whole screen (`run-screen`, `world-area`, `scene`) and the Python invariant tests, which the slices ran and which I did not repeat for memory; a walk of my own in the running game.

Changed invariant tests in the range (named, as the method asks): `tests/invariants/test_content_identifiers.py`, `test_icon_credits.py`, `test_map_run_repeatability.py`, `test_map_run_tiles.py`, `test_minute_span_split.py`, `test_program_closed_lists.py`, `test_program_rule_pick.py`, `test_program_world_reference.py`, `test_simulation_inputs.py` (drops the removed `itemFor` and gives the three verbs their targets), `test_simulation_randomness.py`. Each changes inputs to the verbs with a target or adds the new items and icons; none loosens what its invariant checks, by my reading of the diff. The invariant `icon-credits` changed in its *Rests on* alone (18 facts added).

## Reaches beyond the dispatch

- `foundations/decisions.md`, opened whole beyond the index: D-187 (a map's caps against loot gathered in a run), D-385 (a burning torch in the list of tiles), D-293 (the time of an action whose target gives it; M5), D-364 and D-365 (a gathering of mushrooms and herbs, which have no prop), D-423 (the first item of „Zapas poniżej” with more items in the data).
- `foundations/invariants.md`: `save-version`, `previous-save-programs-reader`, `icon-file-content`, `icon-credits`, `content-identifiers`, `function-and-file-size`, whole.
- `foundations/part_map.md`: the entries of browser-view, simulation, build-tools, balance-tools, agent-workflow, product-foundation and test-helpers, whole.
- `.the-way/elements/common/way_of_working.md`, „Reading the foundation”: the method of my selection.
- Product code read beyond the diff: `src/browser/sim/run.ts` (`minuteBeforePick`, `finishMinute`), `src/browser/sim/combat.ts` (how the fight's character returns to the run), `src/browser/sim/game.ts:905-1000` (discovery of a minute), `src/browser/sim/understanding.ts:495-560` (trees entering with new pairs), `src/browser/sim/saved-game.ts:165-240`, `:300-330`, `:1505-1520`, `src/browser/sim/skills.ts:128-175`, `src/browser/sim/previous-programs.ts:70-175`, `src/browser/view/item-target-pick.ts:40-110`, `src/browser/view/program-editor.ts:860-905`, `src/browser/view/scene-picture.ts:180-200`, `:570-600`, `src/browser/sim/data/maps.ts` (names of the maps) — to follow the reach of the change.
- Tests read beyond the diff: `tests/sim/actions.test.mjs:470-800` (the helper of the repair, for the probe), the lists of cases of the new test files.
- `.runs/task-cycles/katalog-przedmiotow/request-material.md`, its headings and the section on tutorial hints (task point 12).

## Working copies

- `.runs/review-whole/base` — worktree of `81bfa931`, `.the-way` initialized, `npm ci`: removed with `git worktree remove --force`, then `git worktree prune`.
- `.runs/review-whole/head` — worktree of `8cce3534`, `.the-way` initialized, `npm ci`, build, StrykerJS sandboxes and reports: removed the same way.
- `.runs/review-whole/` — the decision index, the section list, the two word diffs and the probe: the probe copied to `reports/review-whole-probe-spear-repair.mjs`, then the directory removed.
- Remainder: none. `git worktree list` names neither worktree, and `.runs/review-whole/` no longer exists. The kept probe imports the built head as `./head/dist/…`; to run it again, place it beside a built worktree of the head named `head`.

## Unread material

- Decisions of the index of my selection read whole: 20 — D-58, D-128, D-144, D-145, D-187, D-293, D-363, D-364, D-365, D-379, D-385, D-423, D-455, D-456, D-469, D-471, D-478, D-479, D-480, D-481. The index (`decision_index.py`, sections „Catalog of items”, „Items kept piece by piece”, „Gear of a character”, „Combat”, „Gathering, campfire and backpack”, „Discovery and the Understanding”, „Character skills and nature energy”, „Chronicle”, „Team, body, death and resurrection”, parts simulation, browser-view, build-tools, agent-workflow, product-foundation, and the decisions of the task's *Decisions in play*) listed 127 decisions in full and 308 by heading; I read the whole index and ran through the 308 headings.
- Decisions that bear on the change and that I read in part only — their binding sentences in the index and the passages the change altered in a word diff, not their whole *Rationale* and *Rejected*: D-401, D-443, D-380, D-310, D-63, D-72, D-121, D-175, D-177, D-183, D-193, D-23, D-290, D-318, D-333, D-337, D-340, D-387, D-450, D-454, D-459.
- Guideline files: read whole — `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`. Not read: `guidelines/coding-balance-instrument.md` (no file of `balance/` changed; `tests/sim/reference-programs.mjs` belongs to simulation).
- Reports: the executor reports of slices 22, 23, 24 and 26 read whole; of the other slices with no review of their own, their *Status*, *Own-work check*, *Walk*, *Problems observed* and *Choices* sections (1, 3-10, 12, 14, 15, 17, 18, 21, 25, 27-33); the foundation reports (`foundation-report.md`, `foundation-report-2.md`) not read beyond what the handoff and Q-7 state; the slice reviews' Minor sections (reviews of slices 2, 13, 16, 19, 20 and the fixes of 2 and 19).
- Glossary of the product and of the-way: not read; the change brings no new term of the glossary (the plan's *Foundation entries* name none), and no finding turns on a term.

## Searches not found or unclear

- A permanent test of the time „Zjedz” shows at each food target: not found (M5).
- An entry of `8cce3534` in `.git-blame-ignore-revs`: not found (M3).
- A case at the load's trust boundary with `eat`, `feedCampfire` or `lightItem` among the crafted verbs: not found (M6).
- A test of „Napraw — Włócznia” at 9 and 10 lost blows: not found; D-145 holds it by an agent's pair, and the probe above shows it met.
