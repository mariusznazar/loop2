# Author report: porzadek-po-mapach-kucharza

**Status:** done

## Commits and files

Base c194ad0fa.

- 67be1e070 refactor(view): take both numbers of the explanation of health from the rules of the game
- 6e27682cd feat: let the condition of the working dish reach the 480 minutes of pemmican
- 3d8546e0c fix(balance): ask the rules of the game who dresses a carcass on the map
- 3e50c8be0 docs(foundation): record the range of the condition of the working dish
- 3d52b1402 docs(skills): set the clock of the browser on an empty page before the game opens

| File | + | - |
|---|---|---|
| src/browser/sim/body.ts | 11 | 0 |
| src/browser/view/body-row.ts | 17 | 13 |
| src/browser/sim/data/conditions.ts | 1 | 1 |
| balance/craftwork.mjs | 4 | 5 |
| foundations/decisions.md | 4 | 6 |
| .claude/skills/loop2-play/SKILL.md | 16 | 8 |
| .agents/skills/loop2-play/SKILL.md | 16 | 8 |
| tests/view/broth-and-pemmican.test.mjs | 48 | 0 |
| tests/balance/meat-stock.test.mjs | 16 | 0 |
| tests/sim/dish-condition.test.mjs | 19 | 8 |
| tests/sim/mushrooms-with-berries.test.mjs | 1 | 1 |
| tests/view/action-suggestion.test.mjs | 1 | 1 |
| tests/view/program-editor.test.mjs | 1 | 1 |

The two copies of the skill are byte-identical (`cmp`). The save version stays 53. No file of a trust boundary changed.

## Foundation entries

- **D-376** (`row 1`). EN: every character has "Działanie potrawy" from 0 to 480 game minutes. PL: każda postać ma „Działanie potrawy” od 0 do 480 minut gry. Edited in place: the binding sentence, one Rationale sentence (the range reaches the whole time of "Pemikan", D-1023), and in *Rejected* the way not chosen (left at 240: the player cannot ask about the first half of the time of pemmican).
- **D-1027** (no mark: only *Verification* changed, to `none`). EN: the number in the sentence of the herb broth follows the game's data; a test now holds it. PL: liczba w zdaniu o polewce ziołowej idzie za danymi gry; pilnuje tego teraz test. Its pair of examples for the unchecked part went with that part. The binding sentences are unchanged.
- **D-1352** and **D-242**: unchanged. D-1352 keeps its rule (the cook dresses); the instrument now also leaves out skills a map suppresses (D-120).

## Checks

Failing runs first:

- Old view code with the return rule broken on purpose (`healthRegainOf` hastening base plus ranks), `node --test tests/view/broth-and-pemmican.test.mjs`: exit 1, the new test failed (first form of the test). The same break on the new view: exit 1, but the new test passed and only the literal "Szybkie gojenie" test failed, that is, the screen followed the rule.
- Final form of the new test (it also puts another base rate into the data), view with `0.2` written as a number: exit 1, the new test failed.
- Before the code of points 2 and 3, `node --test --test-concurrency=2 tests/sim/dish-condition.test.mjs tests/balance/meat-stock.test.mjs tests/view/broth-and-pemmican.test.mjs`: exit 1, 4 failed (range test 240 !== 480, no dish longer than the range: "pemikan", program check 481, suppressed-dressing test).

Passing runs, on the final code:

- `heavy.py -- node --test --test-concurrency=2 <31 files>`: exit 0, 568 tests, 0 failed, 0 skipped. The files: every `tests/*.test.mjs` that names the condition, the body explanation, `craftwork.mjs` or the skill, the changed test files and `tests/sim/dish-effect.test.mjs`, without the browser test. `broth-and-pemmican.test.mjs` was edited after this run (the quotation of one citation line) and run again alone: exit 0, 6 tests.
- `npm run typecheck`: exit 0.
- `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_quality_invariants.py"`: exit 0, 8 tests.
- `npx eslint` and `npx prettier` on the changed code and test files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.

Not run, and why:

- The whole test set, whole `tests/sim` and `tests/view`: forbidden by the handoff; CI on the request.
- `tests/browser/screen-layout.test.mjs`: matched the file search by a name only; no layout or text of a screen changed. CI runs it.
- The other files of `tests/quality`: they test the gate's own scripts, which did not change.
- `sweep` of the reference programs: `guidelines/coding-simulation-module.md` asks for it for code of the simulation moved or rebuilt. No function the simulation runs changed or moved: `body.ts` only gains a function that the view calls, and `conditions.ts` widens the range of the program check (the intended change). If the orchestrator wants it anyway, the command is in `.claude/skills/loop2-balance/SKILL.md`, "A rebuild of the simulation".
- A full stock measurement with the balance instrument: replaced by the comparison of `winsCarcass` below.

No check ran longer than 15 minutes. No long measurement is left to the orchestrator.

## Own-work check

| Requirement | Check | Result |
|---|---|---|
| Health explanation: same words and numbers | existing literal tests; walk cases 1-3 | same |
| A changed return rule changes game and explanation | new test and the deliberate breaks above | holds |
| 480 taken, 481 refused, editor and program check | `dish-condition.test.mjs`; walk case 4 | holds |
| Game otherwise identical | diff read: no function of a run changed | holds by reading, no sweep |
| Instrument gives the same stocks | script printing `winsCarcass` for every carcass, map and archetype, before and after, `cmp` | 318 rows equal, 39 true |
| No carcass counted where the map suppresses dressing | new test on a substituted map | holds |
| Save version 53 | not in the diff | holds |
| "Hold the clock" script on a running game | walk case 6 | holds |

## Walk

Windows 11, `npm run local` at https://127.0.0.1:60799, Playwright CLI 0.1.22 headless, the GPU settings of "Check the look of the scene" (renderer: NVIDIA GeForce RTX 3070 Ti through D3D11, `still` false). A made-up account at `example.test`; states composed with the game's own functions and sent by the save request.

The change alters what a user sees: the range of one condition. The explanation of health must look as before.

| Case | By what | Verdict |
|---|---|---|
| 1. Health with herb broth, no ranks: "wraca o 0,05", broth "dodaje 0,2" | screen of a map run | ok |
| 2. The same with "Szybkie gojenie" x2: "wraca o 0,15", broth still 0,2 | screen | ok |
| 3. No dish: no sentence of a dish | screen | ok |
| 4. The number field of "Działanie potrawy": max 480, 480 taken, 481 not taken (the rule stays at 480) | rule editor | ok |
| 5. Instrument: same answers about carcasses | terminal | ok |
| 6. The script of "Hold the clock", taken word for word from the changed skill, run twice: the two pictures equal by `cmp` and the two `performance.now` readings equal each time; camp with one character feeding the fire from a chest of 40 sticks: sticks stayed 40, campfire minutes went 196, 195, 194 | screen and saved game on the server | ok |
| 7. Side observation | console | no `uncaught` or `scene-not-drawn` line; two `saved-game-rescue` lines come from two states I composed wrongly and replaced |

What I did not check:

- The prose step of point 4 about the border of two lands on a journey (empty page, clock, journey): not run.
- The old order of the script was not run, so the jump was not reproduced here.
- The camp form of the condition ("Obóz") on screen: its row takes the range from `CONDITIONS`, so it is 480 too, by reading.
- Phone layout: no layout changed.

Noticed beside the task: the script of "Hold the clock" works from the screen of the map run only. From a character's screen its first step finds two links "Siedziba" and stops; that step is unchanged by this task, and the skill's text ("With a map run going") does not say which screen to start from.

## Reaches beyond the dispatch

Read only: the-way's decision skill, template and rules files (needed to write the entry); the section "A rebuild of the simulation" of the balance skill; `tests/quality` and `scripts/test.py` (to run the checks); source files around the three points (`understanding.ts`, `cooking.ts`, camp programs, `saved-game.ts` while composing the walk's states). Nothing outside the worktree was changed.

## Working copies

`.runs/author/` (logs, scripts, one picture) and `.playwright-cli/` (the browser tool's files and the walk's scripts) in the worktree: both removed. No clone or extra worktree. The browser is closed and the local start ended with `npm run local:stop`; its database stays under `.runs/local-start/` until the next start, as the skill gives. `node_modules/`, `dist/` and the quality environment stay in the worktree.

**Other places that state what changed:** searched tracked files (without `.the-way` and `assets`) for "0 to 240", "0 do 240", "Działanie potrawy" and `dishBelow` near 240, the sentence of the broth, `hastenedReturn`, `healthRegain`, `winsCarcass`, "the cook (D-1352)", `clock.install`, and entries naming D-376. Changed: D-376; the test titles and quotations of D-376 in the four test files named above; the doc comments of `HASTENS_WORDS`, `dishSentence` and `winsCarcass`; both places of the skill that set the clock, in both copies. Only named: the "Meat" bullet of `.claude/skills/loop2-balance/SKILL.md` (both copies), which says the cook's runs bring out carcasses and stays true on the maps of the data; the other entries that name D-376 carry no number of this range.

**Unread material:** `guidelines` and decisions named by the handoff were read. Of the skill `loop2-play` the sections on the phone layout, the stream of frames and Playwright MCP were not read; of `loop2-balance` only "A rebuild of the simulation" and the "Meat" bullet; the example entry that `elements/decisions/examples.md` names in the-way's own log was not opened.

**Searches not found or unclear:** none

## Choices

- The dish's part of the return is `healthRegainOfDish`, the difference of `healthRegainOf` with and without the dish. Rejected: a second formula beside the rule, which a change of the rule would miss.
- The instrument asks `couldEverDo`, the question `balance/fed.ts` already asks. Rejected: filtering the suppressed skills in `craftwork.mjs`. Cost if wrong: `couldEverDo` also answers true for a pair no skill grows; no dressing is such a pair today.
- The journey step of the skill describes the order in prose and points to "Hold the clock". Rejected: a second script. Cost if wrong: the next reader writes the calls himself.
- No `sweep` (reason under "Checks"). Cost if wrong: a change of play goes unnoticed until the next measurement.

## Problems observed

- A first form of the camp program in my composed state lacked fields the saved game needs; the server accepted the document (200) and the page then dropped the program with "Zapis był uszkodzony". This is the existing loading behaviour, not touched here.
