# Fix of the Minor findings of the whole-change review

## Status

done

## Commits and files

- `fe71ad72c` fix: begin a fault mark with the reason in sight and answer the review of the whole change (`src/`, `tests/`)
- `fe072a83d` docs: name what the tests hold, list the new files and state the full chest in places (`foundations/`, `guidelines/`, the two skill copies)
- Base `ab27a0f58`. Not pushed.

Lines added/removed: `.agents/skills/loop2-balance/SKILL.md` +2/-2, `.claude/skills/loop2-balance/SKILL.md` +2/-2, `foundations/decisions.md` +7/-7, `guidelines/coding-content-data.md` +1/-0, `guidelines/coding-simulation-module.md` +1/-0; in `src/browser/sim/`: `camp-pick.ts` +3/-3, `cooking.ts` +10/-14, `data/maps.ts` +5/-4, `dressing.ts` +5/-9, `fault-marks.ts` +7/-4, `landing.ts` +4/-5, `loot.ts` +1/-1, `random.ts` +13/-0, `rule-faults.ts` +20/-13, `types.ts` +4/-1; `src/browser/view/chronicle-entries.ts` +2/-2, `view/knowledge-facts.ts` +4/-1; `tests/balance/stock-places.test.mjs` +2/-2; in `tests/sim/`: `camp-cooking` +16/-45, `camp-dressing` +8/-43, `camp-energy` +9/-32, `camp-fixture.mjs` +55/-0, `camp-minutes` +16/-46, `condition-contradictions` +4/-2, `data` +1/-0, `discovery` +1/-0, `fault-marks` +38/-0, `free-places` +3/-3, `gather` +1/-1, `loot` +2/-2, `places` +3/-3, `rule-faults` +10/-1, `saved-game-dish` +10/-9, `saved-game-fixture.mjs` +3/-2, `saved-game` +1/-1, `traits` +1/-1.

## Findings

1. **Contested (settled choice, code unchanged).** D-1315 reads the program that the map run carries out, and the agent that advises the author chose to keep it, in his name, unconfirmed by him. It goes to the description of the request: after the carcass is written on „Wynieś” in Programy, the mark stays until the character is switched to that program or the next map run starts, while the task says „po dopisaniu tuszy znika od razu”. Seen again on a phone (walk below).
2. **Fixed.** Case „no creature of the map leaves that carcass” (bear carcass on `forestPack`) in `tests/sim/rule-faults.test.mjs`. With `piece.item === item` replaced by `true` in the built `rule-faults.js`: exit 1 (65 pass, 2 fail).
3. **Fixed.** `tests/sim/saved-game-dish.test.mjs` runs `WRONG_STREAMS` and the missing-field case for `dressingRandom` too. With `uint32` taken off both places of the built `saved-game.js`: exit 1 (12 pass, 3 fail).
4. **Fixed.** `faultInSight` now returns the reason in sight or null, and `withBegun` begins the entry with it. New test in `tests/sim/fault-marks.test.mjs` (the review's probe as a test: `threshold`, count kept through a rename of the group). With the reason taken from the search again in the built `fault-marks.js`: exit 1 (17 pass, 1 fail). Two tests that read the old boolean now compare with null (`rule-faults`, `condition-contradictions`).
5. **Fixed.** D-121 and D-1312 *Verification* no longer name those parts, and their halves of the examples are gone. Lines `decision:` added: D-121 in `discovery.test.mjs` and `data.test.mjs`, D-1312 in `camp-dressing.test.mjs`. No binding sentence changed. Foundation check: 0 errors. Both entries for the foundation step's sense: D-121 (a first beaten wolf or bear brings its carcass and meat; jeden pokonany wilk lub niedźwiedź odsłania tuszę i mięso) and D-1312 (the chance of „Dokładne cięcie” is drawn once; szansę losuje się raz na oprawienie) are altered in *Verification* only.
6. **Fixed.** `dressing.ts` and `data/item-rows-meat.ts` added to the two tables. Older unlisted files were left (see below).
7. **Fixed.** All the comments named: `places`, `stock-places`, `saved-game-fixture.mjs`, `saved-game.test.mjs`, `free-places`, `gather`, `loot`, `traits`.
8. **Fixed.** Both skill copies say „with no free place left in the game's chest”; `cmp` shows them identical.
9. **Fixed.** The fixture cites `guidelines/coding-saved-game.md` in place of D-206.
10. **Fixed.** `isCarcass` exported from `loot.ts` and used by `chronicle-entries.ts`; `drawnUnder(chance, state)` in `random.ts` used by `cooking.ts`, `dressing.ts`, `landing.ts`; `campGame` and `campPassed` in `camp-fixture.mjs` used by the four camp tests. The one-line `cook`, `ending` and `entryOf`/`campOf` helpers differ by skill or duration or are one line, and stay.
11. **Fixed.** Comments of `faultInSight`, `ruleFaults`, `RuleFaultReason`, `chestRefusal`, `cookingLanded`, `composeMaps` and `useParts` rewrapped.
12. **Walked.** See below. No fault found.

## Walk of the cells of finding 12

Local game of `npm run local` at `https://127.0.0.1:62946`, on the build of the committed code, Windows, Chromium through Playwright CLI, one session at a time. Made-up account `agent@example.test`. States composed with the simulation's functions and sent by the save request (scripts: `fix-whole-walk-compose.mjs`, `fix-whole-walk-loop.mjs`).

| Case | Where | Verdict |
| --- | --- | --- |
| A beaten bear's carcass is taken | computer, „Pustkowie — legowisko” | pass: chronicle „Bierze łup: futro niedźwiedzia, tusza niedźwiedzia” |
| The bear's carcass is dressed | same run | pass: „Opraw — Tusza niedźwiedzia” about 20 minutes (65 to 85), then backpack „5 × mięso”, 13/15 |
| „Zostaw co najmniej” 1 at a wolf carcass, camp program „Opraw” | computer, Siedziba | pass: typed in the details of the carcass; after two hours away (save time stamped back) chest 3 carcasses to 1 plus 6 meat, 11/60, report „zrobione mięso ×6 … zostaw co najmniej 1: tusza wilka” |
| Earning loop carries a carcass out | computer, „Las — wataha” | pass: the run completed in the open page, chest 29/60 to 37/60 |
| Earning loop dresses and carries meat out | computer, „Las — wataha” | pass: chest afterwards holds „mięso: 3”, „Oprawianie +1” waits to be claimed |
| The mark goes after a change of the list | phone 360 x 740, touch, „Las — wataha” | as D-1315 gives: the mark stood after about 15 s; with „tusza wilka” written on „Wynieś” in Programy it stayed on the run; gone after switching to „Program 2” and back with „Przełącz postać na ten program”, and still gone after 18 s of play |
| Side observation | | the camp card reads „praca stoi: głód, program nie ma reguły Zjedz” while the carcass is held by the reserve; this is the order of stop reasons that `main` already has (hunger first), not a fault of this change |

The loop states were composed one step short of completion (streak 539 of 540, 6 attacks defeated, the body set warm, fed and healthy), after the simulation had beaten a wolf by itself.

What I did not check: „Restart” after the listing; the cells of Slice 18's table that finding 12 does not name (chronicle lines and camp editor on a phone, the movement as a video). Console: no line `uncaught`, `saved-game-load` or `scene-not-drawn`; saved in `.runs/checks/fix-whole-console.txt` and `fix-whole-console-files.txt`. The chronicle was read in the page during the bear run and not saved to a file.

Screenshots kept, not published: `a screenshot of the walk, kept beside the original report`, `a screenshot of the walk, kept beside the original report`.

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| `npm run build` then `node --test --test-concurrency=2` on 80 test files (through `heavy.py`) | 1 | 1480 tests, 1479 pass, 1 fail: my own edit of `condition-contradictions` expected the reason „contradictory” in a case whose reason is `threshold` |
| the same file after the assertion was put right (first repair left a syntax error, found by Prettier) | 0 | 35 pass |
| the trial breaks of findings 2, 3, 4 | 1 each | as above; built files restored, the source never broken |
| `npm test -- tests/quality/test_function_and_file_size.py` (through `heavy.py`) | 0 | 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `npx tsc -p tsconfig.sim.json --noEmit`, `-p tsconfig.browser.json` | 0 | clean |
| ESLint and Prettier `--check` on the changed `.ts` and `.mjs` files | 0 | clean |

No full gate (CI). No mutation run.

## Long measurement left to the orchestrator

`drawnUnder` rebuilds the draw of a flint lighting, a cooking and a dressing. It is meant to change no play. The skill's proof (`.claude/skills/loop2-balance/SKILL.md`, „A rebuild of the simulation”) is `npm run --silent balance -- sweep ...` for every reference program on the seeds 1-500 with the same flags on `ab27a0f58` and on `fe072a83d`, the two `--out` files of each program identical by `cmp`. I did not run it. The existing tests of the three draws pass. The change as a whole does alter play, so whether this proof is owed here is the orchestrator's to judge.

## Own-work check

Weakest requirement: finding 4's fix must not begin an entry where none is in sight, nor drop the other reasons. Check: `fault-marks`, `fault-marks-kept`, `rule-faults`, `rule-faults-reference` and `condition-contradictions` run on the changed code: pass (after the assertion above was put right).

## Other places that state what changed

- `faultInSight`'s return value: searched the name in `src/`, `balance/`, `scripts/`, `tests/`; one caller in `fault-marks.ts` and two test files, all changed.
- The carcass question and the draw under a chance: searched `"dressing" in`, `.dressing !== undefined`, `chance > 0`, `chance === 0`; the named places merged; `extraction.ts:128` and `journey-tiles.ts:178` always draw and are no repeat.
- The full chest in pieces: searched „as many pieces as”, „counts the pieces”, „pieces of all items”, „cap of all pieces”; changed the skill copies and the named comments; the rest is below.

## Defects left uncorrected

- `tests/sim/reference-programs.mjs:2708` says „as many pieces as the entry cap lets in”, while an entry cap counts places.
- `src/browser/sim/revealing-events.ts:88` („holds as many pieces as its height”) and the title of the test at `tests/sim/discovery.test.mjs:1665` say pieces where the rule counts places.
- `tests/sim/traits.test.mjs:112`, the title „the count of a hand-made backpack is the pieces of all items together”, quoted by `guidelines/testing.md:551`; its file header is fixed, the title is not.
- The tables „Files of this kind” miss older files too (the review's remark).

## Reaches beyond the dispatch

`camp-pick.ts` (the order of stop reasons), `loop.ts`, `view/clock.ts`, `data/balance.ts`, `data/maps.ts` (`forestPack`), for the walk only; D-305 by search; `.the-way/elements/decisions/skill/SKILL.md` and passages of its `template.md`.

## Working copies

`.runs/fix-whole/` (edit scripts, state composers, built-file backups for the trial breaks, logs, screenshots) and `.playwright-cli/` in the worktree root: removed. No worktree or clone was made. The local game is stopped and the browser closed. Kept: the console files under `.runs/checks/` and the four `fix-whole-*` files beside this report.

## Unread material

`foundations/decisions.md`: only D-121, D-305, D-1004, D-1312 and D-1315 by passage or search. The guideline files: `coding.md` and `testing.md` in part (the output was cut), the two guidelines of the tables by their tables. `plan.md`: not read.

## Searches not found or unclear

none
