# Report of the author — „Idź” with several things

- **Status:** `done`

Commits on `task/idz-z-kilkoma-rzeczami`, base `691d0f6f6`:

1. `9d352b7c4` refactor: the elements of a carried program get a file of their own (`carried-programs.ts` stood at 789 of the 800 lines D-425 allows, and the reader of the things of „Idź” goes there).
2. `e0ba81a89` feat: simulation, reader, balance tools, foundation entries, tests.
3. `3902590d8` feat: the fields of the pick, sentences, badge, styles, styleguide, tests.
4. `a1c6febdd` style: formatting of `variable-edits.ts`.

## Files

| File | Lines |
|---|---|
| `balance/describe.mjs` | +5 −3 |
| `balance/trace.mjs` | +5 −2 |
| `foundations/decisions.md` | +59 −3 |
| `foundations/invariants.md` | +6 −6 |
| `foundations/part_map.md` | +1 −0 |
| `guidelines/coding-saved-game.md` | +3 −1 |
| `guidelines/coding-simulation-module.md` | +2 −0 |
| `guidelines/styleguide-browser-view.md` | +3 −1 |
| `guidelines/testing.md` | +1 −0 |
| `src/browser/program-panel.css` | +53 −0 |
| `src/browser/sim/activity-start.ts` | +2 −1 |
| `src/browser/sim/branch-actions.ts` | +1 −1 |
| `src/browser/sim/carried-elements.ts` | +211 −0 |
| `src/browser/sim/carried-programs.ts` | +60 −191 |
| `src/browser/sim/character.ts` | +16 −3 |
| `src/browser/sim/data/actions.ts` | +1 −1 |
| `src/browser/sim/element-words.ts` | +11 −0 |
| `src/browser/sim/function-variables.ts` | +38 −8 |
| `src/browser/sim/program-check.ts` | +16 −12 |
| `src/browser/sim/program.ts` | +7 −5 |
| `src/browser/sim/saved-game.ts` | +1 −1 |
| `src/browser/sim/types.ts` | +5 −1 |
| `src/browser/sim/understanding.ts` | +16 −5 |
| `src/browser/sim/variable-check.ts` | +49 −1 |
| `src/browser/sim/variable-edits.ts` | +108 −27 |
| `src/browser/sim/walk-targets.ts` | +5 −3 |
| `src/browser/sim/walk-things.ts` | +56 −0 |
| `src/browser/view/program-editor.ts` | +28 −0 |
| `src/browser/view/rule-panel-edits.ts` | +20 −3 |
| `src/browser/view/rule-panel.tsx` | +1 −0 |
| `src/browser/view/rule-pick.tsx` | +68 −21 |
| `src/browser/view/rule-picks.ts` | +22 −6 |
| `src/browser/view/rule-sentence.ts` | +50 −2 |
| `src/browser/view/scene-picture.ts` | +9 −3 |
| `src/browser/view/variable-choice.tsx` | +3 −3 |
| `src/browser/view/variable-picks.ts` | +40 −21 |
| `src/browser/view/walk-fields.tsx` | +144 −0 |
| `tests/balance/cli.test.mjs` | +13 −0 |
| `tests/balance/trace.test.mjs` | +24 −0 |
| `tests/sim/carried-document-45.mjs` | +2272 −0 |
| `tests/sim/carried-fields-45.test.mjs` | +8 −0 |
| `tests/sim/carried-fields-versions.test.mjs` | +13 −2 |
| `tests/sim/carried-versions.test.mjs` | +34 −4 |
| `tests/sim/saved-game-dish.test.mjs` | +1 −1 |
| `tests/sim/saved-game-documents.mjs` | +30 −2 |
| `tests/sim/saved-game-fixture.mjs` | +7 −3 |
| `tests/sim/saved-game-functions.test.mjs` | +3 −3 |
| `tests/sim/saved-game-pieces.test.mjs` | +2 −2 |
| `tests/sim/saved-game-spells.test.mjs` | +3 −3 |
| `tests/sim/saved-game.test.mjs` | +11 −3 |
| `tests/sim/walk-feasibility.test.mjs` | +92 −65 |
| `tests/sim/walk-target.test.mjs` | +66 −40 |
| `tests/sim/walk-things.test.mjs` | +531 −0 |
| `tests/view/scene-badge-words.test.mjs` | +8 −0 |
| `tests/view/variable-choice.test.mjs` | +17 −0 |
| `tests/view/walk-fields.test.mjs` | +446 −0 |

`tests/sim/carried-document-45.mjs` is the full document of version 45, copied whole from the fixture at `86f05b280`.

## Foundation entries

| Entry | Mark | Meaning |
|---|---|---|
| D-1230 (new) | row 1; its paragraph on the saved game state: the cycle's | „Idź” takes one to three things and leads to the nearest known tile holding a piece of each; a save holds them all. / „Idź” bierze od jednej do trzech rzeczy i prowadzi na najbliższy znany kafelek, gdzie leżą wszystkie; zapis trzyma je wszystkie. |
| D-1231 (new) | row 2 | Only „Idź” takes several things. / Tylko „Idź” bierze kilka rzeczy. |
| D-1232 (new) | row 6; the paragraphs on the empty field and on „już na liście”: the cycle's, from the task | The things are picked in fields over the list, a click changes the marked field. / Rzeczy wybiera się w polach nad listą, a kliknięcie zmienia zaznaczone pole. |
| D-26 (changed) | the cycle's | The place „Idź” with several things points at is a tile where they all lie. / Miejsce, na które wskazuje „Idź” z kilkoma rzeczami, to kafelek, gdzie leżą wszystkie. |
| D-310 (changed) | row 4 | The reason names all the things. / Powód wymienia wszystkie rzeczy. |
| D-1141 (changed) | row 5; the sentence on a variable in each field: the cycle's, from the task | A thing that comes out twice counts once. / Rzecz, która wyszła dwa razy, liczy się raz. |
| `walk-target`, `walk-feasibility` (changed) | row 3 | A rule goes one move toward the nearest tile holding all its things, and starts only where such a tile is known and the character does not stand on one. / Reguła prowadzi o jeden ruch ku najbliższemu kafelkowi ze wszystkimi rzeczami i rusza tylko, gdy taki jest znany, a postać na nim nie stoi. |

**Put before the human at the merge:** one row went to another place than the task names. Row 6 names D-306, which stood at 596 of the 600 binding words, and the reason „już na liście” was meant for D-289, at 598 of 600. Neither takes a sentence more, so, as the decision template says, both stand in the new D-1232 (`derives from D-306`, `narrows D-289`). Rows 1 to 5 are answers given in Mariusz's name and not confirmed by him; the entries say so.

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test tests/sim/walk-target.test.mjs`, with `every` turned into `some` in `walk-targets.ts` | 1 | the invariant test seen failing |
| `node --test tests/sim/walk-feasibility.test.mjs`, same break | 1 | 2 tests failing |
| `node --test tests/sim/walk-things.test.mjs`, same break | 1 | Mariusz's example and the reasons failing |
| the three again on the restored source | 0 | pass |
| heavy: sim tests of carried saves, saved games, functions, variables, programs, walks, data, with `tests/balance/cli.test.mjs` | 1 | 1243 tests, 1241 pass, 2 fail (below) |
| `node --test` on `walk-things`, `carried-programs`, `carried-functions`, `carried-versions`, `balance/cli` after the fix | 0 | 196 pass |
| heavy: `node --test tests/view/*.test.mjs` | 0 | 4772 pass |
| `node --test tests/sim/variable-edits.test.mjs tests/sim/walk-things.test.mjs` on the last commit | 0 | 27 pass |
| heavy, one by one: `test_function_and_file_size`, `test_guideline_tables`, `test_styleguide_length`, `test_gate_parts` | 0 | pass |
| `npm run -s typecheck`, `npx eslint <changed files>` | 0 | clean |
| `npx prettier --check <changed files>` | 1, then fixed in `a1c6febdd` | `variable-edits.ts` was unformatted |
| `foundation_check.py`, `check_instructions.py` | 0 | 0 errors each |

The two failures of the large batch: (1) `carried-programs.test.mjs`, "a program that cannot be kept is lost by its name": a real fault of mine. I had let an action name over 100 characters be cut, against D-547; the cut is taken back. (2) My new test in `balance/cli.test.mjs` built its program wrongly; the test is corrected. The other tests of the batch were not run again after these two fixes, apart from the ones listed.

The view tests of `walk-fields.test.mjs` were written after the code, not before it; none was seen failing against a deliberate break.

**Not run:** the whole `npm test`, `tests/browser/`, `tests/invariants/` and the other Python quality tests: the handoff leaves the full run to CI. No map measurement, as `AGENTS.md` says for a change that adds no map.

**Longer than 15 minutes:** the batch of the sim tests, 22 minutes in 2 processes. Most of it is `carried-fields-26` to `-45`, about 55 s for each version, each a file of its own, so they run in parallel with `--test-concurrency`.

## Acceptance criteria

| Criterion | Check | Result |
|---|---|---|
| Mariusz's example | `walk-things.test.mjs` | holds |
| A function with two variables and plain rules give one course at the same seed | `walk-things.test.mjs` | holds |
| Programs with one thing in every „Idź” play as before | traces of all 69 reference programs on `forestEdge`, `forest`, `forestDeep`, seeds 1–20, on a build of the base and on this one | 4140 runs with 1057 started „Idź” to a thing, digests identical |
| 48 × 48 px at 360 × 740 | browser: size and `elementFromPoint` at the edges of each button, and `phone-measure.js` | every button at least 48 × 48; no control on the list of the too small ones |

## Walk

Windows 11, headless Chromium through Playwright CLI, `npm run local` at `https://127.0.0.1:61612`, a made-up account and a composed save.

| Case | By what | Verdict |
|---|---|---|
| One thing: a field, no „✕”, the button | Programy, 1280 × 720 | right |
| „+ jeszcze jedna rzecz”: an empty marked field, focus on it, the button gone, the rule unchanged | the same | right |
| Three things: button disabled, „Najwyżej trzy rzeczy.”, „już na liście” at the others | the same | right |
| „✕” by the keyboard: thing gone, mark and focus on the neighbour | the same | right |
| Variables in both fields, a variable of another field greyed „już na liście” | the editing of a function | right |
| Rows of the rule and of the use, folded and unfolded | Programy and the map run | right: „Idź — Patyk i Jagoda”, „Miejsce — Patyk · Jagoda” |
| Both reasons | a map run on „Las” | right, word for word |
| Badge, „teraz” and the chronicle | the same | right: „Idź · patyk i jagoda”, „Idź — Patyk i Jagoda” |
| Touch, no scroll to the side | 360 × 740 with touch | right |
| Side observation | all of the above | nothing; no error in the console |

Not checked in the browser: a real phone; „Nie ma już czego dodać.” and „Rozwiń na reguły” (tests hold both); the end-of-run window; an old save sent through the page (tests hold the reader).

Screenshots, pushed by the route of D-418 and D-419 to the branch `loop2/idz-z-kilkoma-rzeczami` of `mariusznazar/screenshots`:

![The fields with three things, computer layout](https://github.com/mariusznazar/screenshots/blob/cd554203c126b95ec74f1cb7e592477f7a00162f/loop2/idz-z-kilkoma-rzeczami/pola-komputer.png?raw=true)
![The fields with three things, phone layout](https://github.com/mariusznazar/screenshots/blob/cd554203c126b95ec74f1cb7e592477f7a00162f/loop2/idz-z-kilkoma-rzeczami/pola-telefon.png?raw=true)
![Variables in the fields, in a function](https://github.com/mariusznazar/screenshots/blob/cd554203c126b95ec74f1cb7e592477f7a00162f/loop2/idz-z-kilkoma-rzeczami/pola-w-funkcji.png?raw=true)

## What rests on version 45 being the previous one

The parallel task takes version 46; this change takes 47 and invents nothing about 46.

- `src/browser/sim/saved-game.ts`: `SAVED_GAME_VERSION = 47`.
- `tests/sim/carried-fields-versions.test.mjs`: `WRITTEN_BY_NONE = [46]`. The change that writes 46 takes the number out.
- `tests/sim/carried-document-45.mjs`, `carried-fields-45.test.mjs` and the test of document 45 in `carried-versions.test.mjs`: the other change most likely adds the same files. Where this one merges second, a document of version 46 is needed too.
- The lists of versions and their comments in `saved-game.test.mjs`, `saved-game-dish`, `-functions`, `-pieces`, `-spells`, and the version in `saved-game-fixture.mjs`.

## Trust boundary

The strict load refuses, and the reader of older saves turns into a gone action or keeps once: an empty list, too many things, a repeated thing, an unknown identifier, a wrong type, a list with holes. The cases stand in `walk-things.test.mjs`.

## Choices

- An action whose former name is over 100 characters costs its program, as D-547 says. Rejected: cutting the name for „Idź” with several things. Cost if wrong: a save with three very long former names loses that program; no name in the game is that long.
- The first thing stays in `resource` and the others go to `besides`. Rejected: one list. Cost: two places to read, behind `walkThings`; in return a one-thing „Idź” of an older save is unchanged.
- A variable put into an empty field has the first thing of that „Idź” under its mark. No screen shows it and each written value replaces it.
- „✕” and „+ jeszcze jedna rzecz” move the focus to the marked field. Rejected: leaving it, where it would fall to the page.

„Lista pokazuje grupę jego rzeczy”: the list of „Idź” has 8 things, and D-1018 shows groups only above 8, so no group stands there today, as on the mockup. The list is drawn anew for each marked field, so a longer one opens on the group of its thing; no test holds that.

## Working copies

`.runs/local-start/`, the database of the local start; `.runs/author/` of the worktree: scripts, logs, screenshots, a clone of the screenshots repository; `.runs/author/base`, a worktree of the base commit, removed with `git worktree remove --force` and `git worktree prune`; `.playwright-cli/`, the files of the browser tool. All removed. The local start is stopped and the browser closed.

## Reaches beyond the dispatch

None.

**Other places that state what changed:** searched the files git tracks, without `.the-way`, for `walkTo`, `.resource`, „Idź”, the description, the two reasons, `SAVED_GAME_VERSION` and version 45. Changed: `balance/describe.mjs`, `balance/trace.mjs`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`, `guidelines/styleguide-browser-view.md`. Only named: `.claude/skills/loop2-deploy/references/backup_and_restore.md` and its copy in `.agents/` speak of the constant and no number, so they stay true; D-289 and D-306 do not name D-1232, for want of room.

**Unread material:** none known; the guidelines and entries the handoff names were read at the start of the work, before my context was summarised.

**Searches not found or unclear:** none.

## Own-work check (section 3 of make-change)

Added after the first return, at the orchestrator's request. Commit `773dc485a` ("fix: end the empty field of „Idź” with the pick made in it"): `src/browser/view/walk-fields.tsx` +2, `tests/view/walk-fields.test.mjs` +16.

**The requirement most likely not met:** „„+ jeszcze jedna rzecz” dodaje puste, zaznaczone pole i na ten czas znika. […] puste pole przepada, gdy gracz przejdzie do czego innego.” The component kept the place of the empty field after the pick made in it, and showed the field whenever the rule held that many things again.

**The check:** a new test in `tests/view/walk-fields.test.mjs`, "a thing picked in the empty field ends it, also where the rule then goes back to the things it held": in a map run, „+ jeszcze jedna rzecz”, a click on „Jagoda”, then the program put back to what it was, which is what „Porzuć zmiany” does. The fields are to read „Patyk” alone, marked, with the button standing.

| Command | Exit | Result |
|---|---|---|
| `npm run -s build && node --test tests/view/walk-fields.test.mjs`, before the fix | 1 | 12 pass, 1 fail: expected `["[Patyk]"]`, got `["Patyk","[]"]` |
| the same, after the fix | 0 | 13 pass |
| `node --test tests/view/rule-pick-view.test.mjs tests/view/variable-picks.test.mjs` | 0 | 23 pass |
| `npx eslint` and `npx prettier --check` on both files, `npm run -s typecheck`, `foundation_check.py` | 0 | clean, 0 errors |

**What it showed:** a real defect. An empty, marked field the player had not asked for came back, and the next click on the list would have added a thing in place of changing one. The field now ends as soon as the number of things changes. Not repeated in the browser: the fix changes no look, and the test goes through the wired panel.

**A mismatch with section 3, found on reading it again:** the check `node --test tests/view/*.test.mjs` in the table above took a whole directory, and the batch of the simulation took patterns; section 3 allows files by name alone. Their results stand, but they were more than was allowed. The batch of the simulation was waited for in stretches of up to 10 minutes, not under 4.
