FAIL f10b33b88bfc27d9400aa3a0772c043fc9347db0

Review of the whole change, range c33cc25a..f10b33b8, slices 1 to 19 and the foundation entries (78d9f162). One blocking finding, a sentence the instrument prints. The game, the maps, the programs, the counting of the instrument and the tests hold.

## Critical

None.

## Important

### I1. The sentence under the first table says of the craftsman's maps what the instrument does not do

- **Place:** `balance/progression.mjs:1037`, the string that starts "Each map was measured with the practice and ranks from the first solvings of the maps before it". **Slice 6, commit 8d881a12.** The line itself is older; slice 6 made it untrue and changed the file around it.
- **What is wrong:** the sentence says that *each* map was measured with the practice of *the maps before it*, each by "the best of the programs written for that map or for a map before it". D-438, in the paragraph this change adds, says the character has its practice "only from those maps before it that were measured with a character of the same archetype", and D-427, in the sentence this change adds, that a program counts "only for a character of that archetype". The code does the narrower thing (`takenBefore` and `countingOn` in `balance/counted-programs.mjs`). The printed sentence drops both qualifications.
- **Why it matters:** this output is what the human reads to judge the balance, and its tables go into the request (acceptance criterion on the tables). For the eight order maps it tells the reader that the craftsman brought the practice of some twenty maps, while he brings that of Zbocze and of the order maps before. The shares of 13.8 to 49.8 % then read as those of a far stronger character. The line "Measured with the craftsman: …" names the maps but does not correct the sentence. This is an account of a changed entry given more broadly and without its qualification, which WAY-263 grades Important.
- **Evidence:** the output in `reports/executor-18-quick.md`: the sentence stands under the table that holds Las — polana to Las — wilczy trop II. Break probe: with the practice taken from all maps before, 10 tests of `tests/balance/progression-archetype.test.mjs` fail, so the code does the opposite of what is printed.
- **Fix:** name the archetype in the sentence, for the practice and for the programs; for example "… of the maps before it that were measured with a character of the same archetype, each by that map's best program for that archetype …". A test or sample output that quotes the sentence follows it.

## Minor

All within the task unless said otherwise.

- **M1.** `foundations/decisions.md`, D-982, *Verification* (78d9f162): it names as checked by no test "that a thing of the craftsman stays for the craftsman on the meeting map and before it". On the meeting map the test "the craftsman's fibre clothing is made on Zbocze from the stock's fibre and worn there…" in `tests/balance/craftwork.test.mjs` does hold it: with the rule of the mage forced on the craftsman, it fails (probe below). It has no line `decision:`, and by the template such a part "reads as unchecked until the author of the line adds it", so the entry keeps the form and the finding is Minor. Add the line and narrow the sentence.
- **M2.** `foundations/decisions.md`, D-466, *Verification* (78d9f162, 77aa8a95): it names as unchecked the place of a line of rungs and the places listed for the maps of Las and for Zbocze. `tests/sim/data.test.mjs` ("the maps stand in the order D-466 gives…") and `tests/view/map-lines.test.mjs` compare the whole order of the 37 maps. Their `decision:` lines quote only the first sentence, so again the entry follows the template, but the quoted sentence already covers "after the line of rungs". Quote the list too and narrow *Verification*. What stays unchecked is the place of a map a later change adds.
- **M3.** `foundations/decisions.md`: the blank line before `### D-448` and before `### D-428` was lost (78d9f162). Form only.
- **M4.** `tests/view/order-header.test.mjs:4-5`: the comment "No map of the data holds an order, so each case lays one on Las" is untrue since slice 7 (c3387b4a). Slices 7, 10 and 13 named it and none changed it.
- **M5.** `guidelines/coding-balance-instrument.md`, rule „Programy wzorcowe”: it says the instrument reads from the file of the reference programs the map a program is written for, and does not mention `REFERENCE_PROGRAM_ARCHETYPES`, by which a program also counts (D-427). Not false, but the file was changed here (slice 3) and an author of a new mode would miss the second table (slices 5, 6).
- **M6.** `foundations/decisions.md`, D-368, last paragraph: the buttons „Otwarte: {mapa} →” "stay fixed at its bottom". Since slice 19 (54254243), on a phone with three or more of them, they scroll in a box that is itself fixed. No *violates* example is met and the way is the one the advisor settled, but the sentence no longer tells the whole. Executor 19 named it. Add half a sentence at the return step.
- **M7.** `tests/view/scene-frost-contrast.test.mjs`, the comment over `WORST_GROUND`: one line is left far longer than the paragraph around it (slices 12, 15).

## Judgement of the slices

- **Foundation entries:** the binding sentences of D-136, D-427, D-438, D-448, D-466, D-468, D-477, D-794 and D-982 agree with the code; the printed sentence of I1 does not agree with them.
- **1, 2:** hold. The rule that leaves a plain data file out of the fingerprint is conservative; its two tests fail without the code.
- **3:** the move agrees with WAY-365: made before the addition, with its estimate in the plan (770 counted lines and about 60 more against 800), along a part that changes on its own; no re-export, and neither file uses the other's definitions, the shared ones standing in `counted-programs.mjs`. The parts of guidelines this executor left unread (U1) I read; the move breaks no rule of them.
- **4, 5:** hold. The check-map test of slice 4 was written after its code; I read it, and it would fail without the archetype of the map.
- **6:** I1. The counting itself is right.
- **7, 9, 14:** the rows agree with the task's table, order and texts; the only number moved is the wolf of „Las — wilczy trop”, as tuning allows.
- **8:** the craftsman solves Zbocze on 22 % of the seeds, in the quick measurement as in the slice's report.
- **10 to 12, 16, 17:** each changed expectation has its cause in the data.
- **13:** walked what slices 7 and 9 left to it, each with a verdict. A piece *broken by use* was not walked, only one thrown away; tests of the simulation hold it.
- **15:** walked what slice 14 left to it, all right.
- **18:** the skill, in both copies, says what the instrument does.
- **19:** the fault of slice 13 is mended; the one-button case guards the windows that must not change.

No invariant test changed. No code was made to satisfy a test's own input. No reserved choice was taken. No screenshot file stands in the commits.

To tell in the request, no finding: the box of the end window starts at three opened maps, so windows of older maps change too; „Las — wyręb II” does not measure harder than its opener on the seeds 501-1000 (82.4 against 82.2 %), which by the task blocks nothing; Q1 to Q4 are settled by the day's advisor and not yet confirmed by the author; the full measurement is still to be made.

## Declined to judge

- A warning beside „Restart” leaves about 70 px of report at 360 × 640: older than this change and not caused by the number of buttons; outside the task.
- „Teren” writes "-10 °C" with a hyphen where the sentence of the condition has a minus sign: the same code writes it for every cold map; outside the task.
- The recorded frost colour of `forestEdge` at streak 0 did not come out again in slice 12's control: a map of an earlier change, and the measured ratio stays over 3:1; outside the task.

## Parts neither checked nor named:

none

## Checks

Run on the head, one after another, 20.8 GB of memory free. The tests ran in a separate worktree of the head.

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git status --short` | f10b33b8; clean, also at the end |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0: 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0: 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py c33cc25a f10b33b8` | ran: 68 files. `balance/progression.mjs` 1079 to 1042 lines, `stock.mjs` 376 to 441, `cli.mjs` 924 to 939 |
| `node tests/quality/eslint-size-rules.mjs` through the shared queue | exit 0: 0 functions and files over a threshold in 979 files |
| `node scripts/build.mjs` | exit 0 |
| `node --test` on each of `tests/balance/` progression-archetype, measured-archetype, craftwork, fingerprint, progression, progression-character, saved-progression | exit 0 each, 134 pass |
| the same on `tests/sim/` order-data, made-here, data, map-landscapes, content-identifiers, former-names, map-run-tiles | exit 0 each, 139 pass |
| the same on `tests/view/` end-window-lines, map-lines, strip-lines, region-strips, catalog-lines, map-catalog, maps-screen, scene-landscape, scene-frost-contrast, drawings-list, order-header, and `tests/scene-stills` | exit 0 each, 182 pass |
| `node --test tests/browser/end-window.test.mjs` | exit 0, 4 pass |
| Break: the stock of the order maps given to the mage (`counted-programs.mjs`) | progression-archetype fails, 3 tests, as it should |
| Break: practice taken from every map before | progression-archetype fails, 10 tests, as it should |
| Break: the craftsman's things leave for the craftsman too (`existsOnMap`) | craftwork fails, 2 tests, as it should |
| `cmp` of the two copies of the loop2-balance skill | identical |
| Second table of `progression-c33cc25a.txt` against `executor-18-quick.md` | the 29 older maps equal; only the 8 new rows differ; all 37 maps pass every condition |

Not run:

- The full gate, `progression --full` and a repeat of the quick measurement: the handoff forbids them.
- Mutation testing: under `src/browser/sim` only data and one optional field of a type changed, with no logic, the case in which `guidelines/testing.md` lets it be left out.
- A walk of my own in the browser: I judged the reports of slices 7, 13, 15 and 19 and ran the browser test; I did not look at the screenshots, so the look of the eight scenes rests on the executors' word.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

`.the-way/elements/decisions/template.md` for the grade of M1 and M2; WAY-263, WAY-364 and WAY-365 in the log of the-way.

## Working copies

`.runs/reviewer/head` in the reviewed worktree's ignored `.runs/`, a worktree of the head with a link to `node_modules`, made twice; both removed with `git worktree remove --force` and `git worktree prune`, the link first. The decision index stays in the session's scratchpad: `a place in the author's home directory`.

## Unread material

Of the 43 decisions of the index of my selection I read 8 whole (D-427, D-438, D-448, D-466, D-468, D-477, D-794, D-982) and of the others the binding sentences. Bearing on the change and not read whole: D-136 (its *Rationale* in part), D-368, D-370, D-396, D-449, D-464, D-465, D-542, D-314, D-622, D-425, D-981 and D-980.

Guideline files not read whole:

- `guidelines/styleguide-browser-view.md`: read "Nothing scrolls to the side" to "A change is checked in both layouts", "The screen Mapy" and "The screen of a map run", some of it cut by the tool; the rest not.
- `guidelines/testing.md`: read lines 1-155 and 284-560 but for some long cells, and "Trust boundaries" in part.
- `guidelines/coding-browser-module.md`: read its *Rules* and *Examples*, against which `src/browser/view/end-window.tsx` holds; not its table of files.
- `guidelines/coding-saved-game.md`: not read; no file of that kind changed.

## Searches not found or unclear

- The template of a decision and WAY-364 pull apart on M1 and M2: the template lets a part whose test has no `decision:` line read as unchecked, while WAY-364 calls a disagreement of content Important. I followed the template, since it speaks of this very case.
