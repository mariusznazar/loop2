# Planner report — katalog-przedmiotow

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/katalog-przedmiotow/plan.md`
- **Size report:** `.runs/task-cycles/katalog-przedmiotow/plan-size.md` — 33 slices, every one `fits` or `fits by ranges of <file>`; the script ended with 0.
- **Check result:** slice_size passes for all 33 slices; nothing run of the product's tests (no slice made); the size probe of D-425 ran on the base (0 over a threshold).

## What the plan does

The change is divided into 33 slices, made in order:

1. Slice 1 — the eighteen icon titles as environment facts.
2. Slices 2–14 — „Zjedz”, „Zasil” and „Zapal” become verbs with a target (kinds `eat`, `feedCampfire`, `lightItem` kept, Choice C1): the core in Slice 2, the saved game of version 16 and the reader's translations in Slice 3, the tests of the simulation, the invariants and the view in Slices 4–11, the decisions that name the old actions with the tests that quote them in Slices 12–14. Slice 13 also writes the two new decisions of the trees and of the gains before any code needs them.
3. Slices 15–24 — eating time from the food row, then icons and rows in three groups (food/fire/healing, loot/weapons, clothing/shield), each icon slice right before the rows that name its icons; mushrooms and herbs on three maps; the loot; the shape of a piece by kind (Slice 22, trust boundary).
4. Slices 25–26 — the effects and wear of clothing and the shield.
5. Slices 27–31 — the view: the screen Postać and the chest list, the chronicle's loot entry, the explanation of temperature, the branch words, the view tests that list items.
6. Slice 32 — the guidelines of the simulation and of the saved game.
7. Slice 33 — the measurement of every map with `progression`, tuning where needed, and the material for the request.

Slices with a trust-boundary risk: 3 (`saved-game.ts`, `previous-programs.ts`), 16, 19, 23 (`assets/icons/**`), 22 (`saved-game.ts`). No operation that cannot be undone.

## Concerns

1. **A decision beyond the rows of *Settlements to record* — the gains of task point 2 (Foundation entries row 9, Choice C19).** Task point 2 requires that "testy symulacji sprawdzają ten skutek" — that the tests check each item's gain over the game without it. `guidelines/testing.md`, *Where the expected value comes from*, says an expected value comes from the foundation, and "Wymaganie, którego test potrzebuje, a którego fundament jeszcze nie niesie, trafia najpierw do fundamentu". No row of *Settlements to record* and no current decision states the gains. So the plan has Slice 13 write a new decision whose content is task point 2's list, item by item ("Zysk mierzy się cechą, którą nazywa linia przedmiotu w punkcie 1 … suszone jagody — sytość na miejsce w plecaku wobec jagody; …"), with the numbers left free. I judged this a record of behaviour the task settles, not an open design choice (WAY-135): nothing in it is chosen by the cycle. The method of the plan reads "an entry the change needs beyond the rows of *Settlements to record* … is an open design choice", so the orchestrator may judge otherwise. **Question:** is that decision recorded in the cycle (proposed answer: yes, as Slice 13 has it), or do you return it for a spec? If it is not recorded, the tests of the gains in Slices 17, 20, 24, 25 and 26 have no source in the foundation.
2. **Ten slices touch the part browser-view, and the view's guidelines nearly fill a slice's reading.** The styleguide (194 143 characters), `testing.md` (92 900), `coding.md` (17 370), `coding-browser-module.md` (26 736) and `src/browser/AGENTS.md` (1 706) add up to 332 855 characters, about 133 000 of the 150 000 estimated tokens a slice may read. A view slice therefore holds about 40 000 characters of code and tests. That is why the rewrite's view tests take five slices (7–11) and the icons three (16, 19, 23). For the slices that change only files under `tests/view/` (7–11, 14, 31) and Slice 30, I left out `coding-browser-module.md` and `src/browser/AGENTS.md`: the kind row of that guideline reads "Przed dodaniem lub zmianą modułu widoku w `src/browser/view/`", and AGENTS.md reads "When working in `src/browser/`". A test file is neither. If the orchestrator reads them as applying, those slices no longer fit.
3. **The view tests that the item rows break cannot be named in advance.** Slices 17, 20 and 24 add rows that change what picks, the targets of „Wytwórz”, „Załóż”, „Ucisk”, „Napraw” and „Uderz” and the places of „Puste — {miejsce}” list. A sim slice cannot afford the view's guidelines, so it cannot fix a view test. Slice 31 names the three likeliest files. Its Goal asks the orchestrator to set its *Change* from the view tests those slices report failing. A second such slice may be needed.
4. **Long windows of failing tests.** Slice 2 leaves about 45 test files failing. Each is named in its Goal with the slice that makes it pass (3 to 14), and no slice between holds them in its Checks. After each icon slice (16, 19, 23), the cases of `tests/invariants/test_icon_credits.py` and `tests/view/icons.test.mjs` that want a credit line for every icon file fail until the next slice (17, 20, 24) names those icons.
5. **The icons were chosen by me from the tree of game-icons/icons at the source commit** (listed with `gh api …/git/trees/82d948812bfe…?recursive=1`, kept as `reports/planner-game-icons-tree.txt`). I did not read their pages. Slice 1 reads each page and reports a missing or unsuitable icon with a replacement. The file names in Slices 16, 19, 23 and the rows then need the orchestrator's edit.
6. **Between Slice 24 and Slice 27, the chest list and the pick name a piece of clothing or the shield with the weapon's words.** Their numbers are undefined there. No test reads that, and Slice 27 makes the words per kind. Slice 22 is bound to keep the view compiling with no view file changed.
7. **Files near the threshold of D-425.** The probe (`reports/planner-near-size.mjs`, a copy of `tests/quality/eslint-size-rules.mjs` with limits 150/650, output in `reports/planner-near-size.txt`) shows `src/browser/sim/run.ts` at 766 lines of code. It also shows `src/browser/sim/game.ts` at 785, with `advanceMinutes` at 162 and `minuteBeforePick` at 156. That is why the loot and the effects of worn gear go into the new modules `loot.ts` and `worn.ts` (Choice C21). No file stands over a threshold at the base, so the plan holds no move slice.
8. **Decision quotations.** I mapped which test files quote a sentence that a decision slice changes with a search on one line (`decision: D-n` plus an old label). A quotation on a line the search missed shows up as a failure of the foundation check in that slice. Slices 2, 12, 13 and 14 are told to keep the quoted prefixes that stay true.

## Guidelines found missing or uncertain

- `guidelines/coding-simulation-module.md`, *Files of this kind*, has no row for `gear.ts`, `wear.ts`, `judging.ts` and `judging-record.ts`, which task point 13 names. It also has none for `spells.ts`, `combat-spells.ts` and `solving.ts`, which I found missing as well. Slice 32 adds them, with `loot.ts` and `worn.ts`.
- `guidelines/coding-saved-game.md` speaks of the numbers of a piece as damage and blows only ("Liczb egzemplarza, obrażeń i ciosów…") and of its wear as blows. Slice 32 extends it to the numbers of each kind.
- `guidelines/testing.md`: the table of trust boundaries grows with every rise of the version. Its cell for `saved-game.ts` is already one paragraph of several thousand characters. This is no defect, but it is part of why every slice reads 93 000 characters of testing guidelines.
- Uncertain: whether a slice that changes only files under `tests/view/` needs `coding-browser-module.md` and `src/browser/AGENTS.md` (concern 2).
- The styleguide's example "Plan of a user-interface change" (environment and library, values, one screen, its states) is followed where it applies: the view slices 27–29 come after the data and effects they show, and none of them brings a token or a control. Choice C22 states the departure, that the data and the rewrite come first.

## Reaches beyond the dispatch

- I selected decisions by their headings in `foundations/decisions.md`, computing the line range of each, after `decision_index.py --sections`. I did not use `--section` per section. Reached for the slices' *Read*, each because a slice changes or rests on it: D-122 and D-249 (a discovery in a map run and in an earning loop, for the kind `beaten`), D-293 and D-374 (the time of an action and its floor, for eating time), D-199 (the preview of a branch), D-213 and D-386 (the load of a saved game), D-141 and D-146 (the minute of the turns and a beaten attack, for the loot), D-179 and D-460 (loot that finds no room), D-333 and D-337 (minutes without fire with clothing), D-427 and D-428 (reference programs and thing programs), D-464 (rungs inherit resources), D-22 (randomness of a draw), D-425 (read whole: thresholds).
- Code read to cut slices: `src/browser/sim/data/{items,actions,gear,creatures,resources,revelations}.ts`, `run.ts` (lines 120–480, 800–914), `pieces.ts`, `wear.ts`, `body.ts` (75–239), `understanding.ts` (370–570), `program.ts` (115–160, 225–240, 380–400), `saved-game.ts` (690–780), `view/gear-lines.ts`, `view/credit-lines.ts` (1–80), `view/credits.ts` (1–60), `view/scene-picture.ts` (180–215), `tests/quality/eslint-size-rules.mjs`, `tests/quality/test_function_and_file_size.py` (1–80), `tests/invariants/test_content_identifiers.py` (1–60). Also greps over `src/`, `tests/`, `balance/`, `.claude/`, `.agents/`.
- External: the tree of `github.com/game-icons/icons` at the commit `ICON_SOURCE_COMMIT` names, through `gh api`, to choose icon files.
- The history of task 9's merge (PR 188 commits) to see how a rewrite of a verb was cut there.

## Working copies

- `.runs/planner/` held the list of sections, the line ranges of decisions, an extract of invariants, the size probes, the game-icons tree and the slice-size drafts. It was removed with `rm -rf` on its full path. Kept in `reports/`, because this report's findings rest on them: `planner-near-size.mjs` (the probe's input; command `node .runs/planner/near-size.mjs` from the worktree root), `planner-near-size.txt` (its output) and `planner-game-icons-tree.txt`.
- **Departure:** the method asks for the size rule's run on the base in a worktree in my directory. I ran `node tests/quality/eslint-size-rules.mjs`, which reads only, in the task's worktree itself, which stood clean at the base commit. It wrote nothing (0 functions and files over a threshold in 431 files).

## Unread material

- `guidelines/styleguide-browser-view.md` — read in part: the header and *Roles* (1–66), „The screen Postać” (1203–1352), „The section „Skrzynka” of Siedziba” through *Where in code* (2009–2260, the order-of-work example among them), and searched lines of „The body row of a map run”. The rest is unread, about 1 600 lines of rules on other screens and controls.
- Decisions under *Decisions in play* and the others the index lists in full: read as the orchestrator's index gives them (the statement paragraphs), not their *Verification*, *Rationale* and *Rejected*, except D-425, read whole, and D-339 and D-348, read in their first lines.
- `.claude/skills/loop2-balance/SKILL.md` — searched only (the mode `progression`, its flags and command). `.claude/skills/loop2-scene-art/SKILL.md` — unread; no slice changes a picture of the scene.
- `foundations/invariants.md` — each invariant the handoff names read whole. The others are unread.
- `foundations/environment_facts.md` — the game-icons facts read in part (309–318 and the entry of wood-club), and their line headings listed.
- Read whole: the task, the method, the orchestrator's index, `coding.md`, `testing.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `coding-balance-instrument.md`, `src/browser/AGENTS.md`, the part map and the glossary.

## Searches not found or unclear

- Tutorial hints (task point 12): searching `src/` for `samouczek|podpowied|tutorial|hint` and the two hints quoted in the task found none in the game's data, only the field `hint` of the kitchen-sink's form samples. Point 12 changes nothing at the base, and Slice 33 searches again.
- `tests/invariants/test_first_exploration_discovery.py` does not exist. The invariant `first-exploration-discovery` is tested in `tests/sim/discovery.test.mjs`, which the plan's checks use.
- Which view and sim tests the item rows break: unclear before the rows exist (concern 3).
- Whether a test of `tests/sim/saved-game-pieces.test.mjs` or `saved-game-spells.test.mjs` builds one of the three rewritten actions: no construction found by search. Slice 3 still runs both.

## Open questions

1. Concern 1 — is the decision of the gains recorded in this cycle? Proposed answer: yes, by Slice 13, since its content is task point 2 word for word in meaning and nothing in it is chosen.
2. Concern 2 — may the slices that change only view tests skip `coding-browser-module.md` and `src/browser/AGENTS.md`? Proposed answer: yes, by the *When to read* of each. If not, Slices 7–11, 14, 30 and 31 must be split again.
