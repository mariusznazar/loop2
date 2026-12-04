# Report — fix of the findings of the review of the whole change, task katalog-przedmiotow

**Status:** done with concerns. I1 and 17 Minor findings are fixed; M12, M16 and M17 are contested. The concerns: M12 is open for the human (below), and M20 keeps the pinned values that the task itself grounds.

Base of the fix: `8cce3534ac6b11223b59f8855f813df598dd4ced`. Head after the fix: `9e4b3e1d`.

## Commits

- `62dbc0ce` fix: M4, M8, M9, M10, M11, M13, with the tests that hold them.
- `674b4a4d` test: I1, M1 (test side), M5, M6, M7, M14, M15, M19 (test comment), M20.
- `34b81964` docs: I1, M1, M2, M5, M10, M11, M13, M14, M18, M19, M21 in the decision log and the guidelines.
- `9e4b3e1d` chore: M3, `.git-blame-ignore-revs`, in a commit of its own.

23 files, +295 −124 (`git diff --numstat 8cce3534 HEAD`): `.git-blame-ignore-revs` 3/0; `foundations/decisions.md` 51/52; `guidelines/coding-saved-game.md` 1/1; `guidelines/testing.md` 1/1; `src/browser/sim/data/skills.ts` 1/1; `sim/pieces.ts` 29/15; `sim/program.ts` 14/8; `sim/skills.ts` 6/3; `sim/worn.ts` 2/2; `view/gear-lines.ts` 3/3; `tests/sim/action-targets` 12/0; `campfire` 3/2; `catalog-food-fire` 19/15; `catalog-loot-weapons` 7/7; `loot` 24/0; `pieces` 22/0; `previous-programs` 2/2; `saved-game-pieces` 1/1; `saved-game` 45/3; `skills` 9/4; `tests/view/character-skills` 1/1; `item-verb-panel` 35/2; `program-editor` 4/1.

## Findings

- **I1 — fixed.** D-23 *Verification* now reads "a program rule that lights a campfire and names a stick beside it taken in without the stick". The second half of the case in `tests/sim/campfire.test.mjs` checks that with „Zapal — ognisko”. Check: with the check made to keep the extra field for `lightCampfire`, the case fails (exit 1); restored, `campfire` passes (exit 0).
- **M1 — fixed.** `guidelines/testing.md` names 1 to 16, with 16 current. The case that cell names did not in fact read version 16: its table held the document, its loop ended at 15. The loop and the comment over the case now include 16. Check: with the reader made to refuse the current version, the case fails (exit 1); restored, it passes.
- **M2 — fixed.** The *Verification* of D-401, D-443, D-290, D-128, D-480 and D-363 says what the tests hold. The pairs of the held parts are gone: all of the pair of D-290, D-443 and D-480, and the translation half of that of D-401. The words "a later slice" and "slice 7 of katalog-przedmiotow", and the test path in D-363, are gone. D-128 keeps its pair for what is unheld and gains one example (below, *Choices*). Check: `foundation_check.py` exit 0.
- **M3 — fixed.** `8cce3534` is entered. I confirmed that each of its three files equals Prettier 3.9.10 run on the parent's file.
- **M4 — fixed.** The preview of „Szybki posiłek” counts from 0 in „min skrócenia”, the words „Sprawne ręce” already uses for a time its target gives. Check: `tests/view/character-skills.test.mjs` failed against the former sources (exit 1) and passes (exit 0); screen check below.
- **M5 — fixed.** New drawn case in `tests/view/item-verb-panel.test.mjs`: the cell „Zjedz” shows no time, and each food in the pick of its target shows the minutes of its row. D-293 *Verification* names it. The case passes; I did not see it fail under a mutation.
- **M6 — fixed.** `eat`, `feedCampfire` and `lightItem` join the crafted-place verbs of `tests/sim/saved-game.test.mjs`, and a new case shows each place loading them with a target. Checks: with any target accepted for `eat`, the crafted case fails (exit 1); with `eat` refused, the new positive case fails, with others (exit 1); restored, exit 0.
- **M7 — fixed.** The sweep runs over `documentWithWorn()`, which holds the clubs, clothing and shields. Check: with a throw planted for a hostile `insulation`, the sweep fails (exit 1); restored, exit 0.
- **M8 — fixed.** `PieceNumbers` is `Partial<Record<…>>`, and each reader states the number with `!`. Limit: a template literal would still take an `undefined` without a type error. Check: `npm run typecheck` exit 0.
- **M9 — fixed.** `rowOfKind` requires the draws to name exactly the numbers of the kind, and gives the existing named fault otherwise. The new case in `tests/sim/pieces.test.mjs` failed against the former sources (exit 1) and passes.
- **M10 — fixed.** The case carries `decision: D-144`, and D-144 *Verification* names it.
- **M11 — fixed.** `bindingBlowsOf` gives blows to a marked weapon alone. The laid twig is now a weapon, and the case adds a marked non-weapon; D-379 *Verification* follows. The case failed against the former sources (exit 1) and passes.
- **M12 — contested: it cannot be fixed within the task.** The weapon's line is bound by the base's D-467: "in the form „{Przedmiot} — {n} z {limit} ciosów”" (the same sentence stands in `git show 81bfa931:foundations/decisions.md`). Writing „ze 16” changes a binding sentence of an approved decision that is not among the task's *Decisions in play* (WAY-30). Changing clothing and shields alone would put two prepositions in one list of lines. The reviewer's observation holds as Polish: `withPreposition` in `counted-name.ts` calls itself the game's one rule for this „z”. For the human, the way open is to amend D-467's form to take „ze” as `withPreposition` gives it, then use that function in `wearWords` and `pieceWords` and change the styleguide's examples and the view tests. Left as is, lines such as „610 z 610 min” and „z 16 ciosów” read slightly wrong, with no meaning lost.
- **M13 — fixed.** `actionPrice` prices an item that is no target of the verb as the bare verb, also for „Opatrz” and „Ucisk”, which shared the branch. New case in `tests/sim/action-targets.test.mjs` with `decision: D-443`; it failed against the former sources (exit 1) and passes. D-443 *Verification* names it.
- **M14 — fixed.** New case in `tests/sim/loot.test.mjs` lays three skins with room for one. With `count + kept` it fails (exit 1); restored, it passes.
- **M15 — fixed.** The cell is picked by `value === "splint"`.
- **M16 — contested: already gone at the head.** The far longer line over `DOCUMENT` was the 154-character comment line of `a499b4e5`. Slice 21 (`1af80bd7`) reflowed it; at `8cce3534` the comment over `DOCUMENT` runs 101 to 104 characters, like its neighbours. The lines at `:783`, `:796`, `:952`, `:1163` and `:1287` come from commits before the base.
- **M17 — contested: cannot be fixed within the task.** The message of `6043804a` is that of a commit already made, and this cycle rewrites none. The head is not affected.
- **M18 — fixed** in the places listed: D-121 *Rationale* (two), D-290 *Rationale* and *Rejected* (three), D-318 *Rationale* (one).
- **M19 — fixed.** D-128 no longer gives the reason, and still says that the discovery of a bear beaten in a run is unheld. The same reason in a comment of `tests/sim/catalog-loot-weapons.test.mjs` is removed.
- **M20 — fixed.** Removed from `catalog-food-fire`: mushroom 3 minutes and satiety 15, firewood 40, torch 6 and 0.2, poultice 40, bandage 25 and 10, and the counts of the firewood and poultice recipes (materials still asserted). Removed from `catalog-loot-weapons`: the club's 12 and 20 (D-144 calls the 12 no requirement) and the count of the stone knife's recipe. The run cases read the rows; the comparisons of D-478 stay. Kept: the numbers of D-387; the dried berry's 75 and 3 berries (grounded, as the finding says); and the counts of one in the recipes of the torch, the spear and the fang knife, which the task's words give in the singular. The cause of each removal is the requirement: D-478 and D-82.
- **M21 — fixed.** The sentence of `guidelines/coding-saved-game.md` now states the rule for every slot of the gear.

## Checks

| Command | Result |
|---|---|
| `git stash push -- src`, `npm run build`, then `node scripts/test-node-file.mjs` on `pieces`, `skills`, `action-targets`, `view/character-skills` | build 0; each test file exit 1, on the new or changed assertion; `git stash pop` 0 |
| the mutations named above (`loot.ts`, `programs.ts` twice more, `saved-game.ts`, `previous-programs.ts`), each followed by a build and its test file | build 0, test exit 1 each; sources restored with `git checkout` |
| `node scripts/test-node-file.mjs`, one file at a time, `tests/sim/`: `action-targets`, `campfire`, `catalog-food-fire`, `catalog-loot-weapons`, `loot`, `pieces`, `previous-programs`, `saved-game-pieces`, `saved-game`, `skills`, `craft-and-tend`, `actions`, `combat`, `clothing`, `shield`, `data`, `catalog-wearables`, `tending`, `pressure`, `gear-combat`, `piece-wear`, `rule-signs`, `eating-time` | exit 0 each |
| the same, `tests/view/`: `character-skills`, `item-verb-panel`, `program-editor`, `wearable-words`, `gear-words`, `hand-piece-words`, `gear-lines`, `chest-pieces`, `knowledge-lines`, `knowledge-screen`, `spell-trees`, `rule-editor`, `character-screen` | exit 0 each |
| `saved-game`, `saved-game-pieces`, `previous-programs` again after the restores | exit 0 each |
| `npm test -- tests/invariants/test_simulation_inputs.py`; `npm test -- tests/invariants/test_content_identifiers.py` | exit 0 each |
| `python -B .the-way/elements/common/foundation_check.py` (also after the last commit) | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `npm run build`; `npm run typecheck` | exit 0 each |
| `npx eslint` on the changed sources | first run exit 1 (an unnecessary type assertion in `pieces.ts`, from my edit); removed, exit 0, and exit 0 on the changed sources and tests |
| `node tests/quality/eslint-size-rules.mjs` | 0 functions and files over a threshold |
| `npx prettier --check` on the changed files | warns on the two guideline files only, which are not in that format at `8cce3534` either; every code file passes |

Not run: the full gate (`npm test` with no file), which waits for a signal from outside the cycle; the other test files, the Python quality tests among them; StrykerJS.

## Screen check (M4; M12 changed nothing)

Asked for by the handoff, in the running product (`npm run local`, `https://127.0.0.1:56253`, Chromium through Playwright CLI, session of its own, a made-up account, a composed save with the tree „Jedzenie” known):

- Postać at 1280 × 720: „Szybki posiłek 0/3 — Krótsze jedzenie · teraz 0 min skrócenia → po kupnie 1 min skrócenia · cena 1”; after „Kup”: „1/3 … teraz 1 min skrócenia → po kupnie 2 min skrócenia”. As expected.
- Wiedza at 1280 × 720: „bez gałęzi 0 min skrócenia”, I to III „1/2/3 min skrócenia”. As expected.
- Both at 360 × 740 with touch: the words wrap inside their frames, nothing scrolls to the side. The measure lists the figure's picture on Postać as wider than its box, which is a picture and no text; Wiedza lists nothing.
- Console errors: the 401 before signing in and the favicon 404 only.
- Not checked: the time of eating a mushroom with three ranks. The floor of one minute (D-374) makes the third rank take 2 minutes off the mushroom's 3, as with „Sprawne ręce” at its floor.

Screenshots (Postać and Wiedza at both widths) were looked at and are **not shown**: the place D-418 settles needs a push, which this cycle forbids; they were removed with my directory.

## Choices

- „min skrócenia” from 0 rather than „min krócej”: the words already in the product. Cost if wrong: one word of the data and one test line.
- M8 by optional names with `!` rather than a union type by kind: a union would retype every kind through the simulation, the load and the view. Cost if wrong: a later change of the type.
- M13 filters in `actionPrice` by `itemTargets`, for all five verbs of the shared branch, „Wytwórz” and „Napraw” reading the same filtered target. Rejected: filtering the three named verbs alone.
- D-128's pair gains the example "the fur tunic revealed in the game minute in which the turns of a bear beaten in a map run resolve", for the unheld part its sentence now names; a part added to the pair, which marks the entry "the cycle's" where it was not already.
- M6 gained a positive case, so that a refusal at an activity cannot come from the place itself.
- Changed invariant tests: `tests/sim/saved-game.test.mjs` (more refusals, one new positive case), `tests/sim/saved-game-pieces.test.mjs` (the sweep over more pieces), `tests/sim/previous-programs.test.mjs` (version 16 read). None is loosened.

## Reaches beyond the dispatch

- Decisions D-440, D-461, D-467, D-471, D-475, D-481: the words of wear and the preposition, for M12.
- `.the-way/elements/decisions/template.md`, `skill/read.md`, `skill/decide_entry.md`, `common/rules.md`, `common/way_of_working.md`, `task-cycle/skill/foundation_step.md` (first part), `task-cycle/review/SKILL.md` (grading): how an entry is written and what a departure from one weighs.
- `.the-way/task-cycle/change/ui_check.md` and `.claude/skills/loop2-play/SKILL.md`: the screen check of M4.
- `a private note of the author` and `git.md`, delivered by a hook of this computer.

## Working copies

- `.runs/fix-whole/` (scripts, logs, decision extracts, the composed state, screenshots): removed. No worktree was made.
- `.playwright-cli/`, made by the browser tool: removed. The local start was ended with `npm run local:stop`; its database under `.runs/local-start/` is the product tool's own.
- A `git stash` of `src` for the failing runs was popped; no stash is left by it.
- No remainder.

## Defects left uncorrected

- `foundations/decisions.md`, D-144 *Verification* (about lines 7212 and 7216): "The tests of the slice that adds the three weapons…" and "…the slice that adds the shield…", words of the cycle's history, of the same kind as M2, which does not list this entry.
- `foundations/decisions.md`, D-145 *Verification* (about line 7285): "the slice that adds the spear and the knives", the same.
- `foundations/decisions.md`, D-318 *Verification* (about line 12857): "For the one fuel and the one food of today's data — the stick, the only fuel, and the berry, the only food" is false: the data hold two fuels and three foods.

## Other places that state what changed

Searched, over the tracked files without `.the-way`: „teraz 5 min”, „teraz 3 min → po kupnie”, „Krótsze jedzenie”, `quickMeal`, „naming the berry”, „berry it eats”, `bindingBlowsOf`, `.numbers`, „though the type names”, `drawn:`, „1 do 15”, „15 jest bieżącą”, „broń w ręce ma egzemplarz”, "since no encounter of five", "minutes from beating", "slice" in the decision log, `actionPrice` in the tests, `{n} z {limit}`.

- Changed: the comment over the version case in `tests/sim/previous-programs.test.mjs` and its loop; the comment of the bear case in `tests/sim/catalog-loot-weapons.test.mjs` and the header of that file and of `catalog-food-fire` (what they write out); the doc comments of `actionPrice`, `bindingBlowsOf`, `PieceNumbers` and `rowOfKind`; the headers of `item-verb-panel.test.mjs`, of `VERB_PLACES` and `A_TARGET` in `saved-game.test.mjs`, and of the laid twig in `skills.test.mjs`.
- Found right already: the comment of `binding` in `data/items.ts` and of `strongBinding` in `data/skills.ts`; the player files of `balance/` that name `quickMeal` as a branch only.

## Unread material

- `plan.md`: its head, *Foundation entries* and *Choices*; not its slices.
- Of `task.md`, `coding.md`, `testing.md`, the four coding guidelines named, the styleguide, `src/browser/AGENTS.md`, the review report, its addendum and the fifteen decisions named: read whole.
- Invariants read, after the commits: `save-version`, `previous-save-programs-reader`, `simulation-inputs`, `content-identifiers`, `function-and-file-size`; part map entries `simulation` and `browser-view`. The fix contradicts none; it adds no file.

## Searches not found or unclear

- The handoff asks for a walk where the fix changes what a player sees, while the method says the fix of findings reads nothing of `walkthrough.md` and reports no walk. I did not read `walkthrough.md` and made the screen check of `ui_check.md`.
- The handoff forbids a push, and the place settled for screenshots is a repository reached by a push, so no screenshot can be shown from this stage.
- M20 names "slices 17 and 21 in the same way" without places; in the tests of slice 21 I found no pinned free number of a new item.
