# Report: correction fox-1 (the fox stronger, its attacks on „Las — głębiej” rarer)

Status: done. Commit `e0ea30f409657c3f6eb194fc9a7616bb3da5e412` on `task/walka-z-zapowiedzia`, not pushed, tree clean.
28 files, +103 -53.

## The change

- `src/browser/sim/data/creatures.ts` (+4 -4): fox health 30, strike 10, bite 4, strong bite 10.
- `src/browser/sim/data/maps.ts` (+7 -6): „Las — głębiej” I-IV chance/quiet minutes 0.028/54, 0.030/50, 0.032/47, 0.033/46. The comment above „Las — wyręb” rewritten: it compared its wolves with old (already stale) numbers of IV.
- `foundations/decisions.md` (+6 -6): D-142 (binding sentence, Rationale, Rejected) and D-1240 (binding sentence, Rationale, Rejected), through `the-way-record-decision`.
- `tests/sim/small-fox-fixture.mjs` (new, +11) lays the former fox (24, bites 3 and 8) for the cases whose subject is a rule of a fight, gear or record; 19 files of `tests/sim` import it.
- `fox`, `data`, `map-card`, `combat-discovery` tests hold the new numbers (the data, the D-142 and D-1240 quotes, ten kicks against nine bites, death at the fifteenth bite). `judging.test.mjs` lost its two `decision: D-1240` lines, which now quoted the fixture's numbers and held nothing. `tests/balance/lines.test.mjs` lays the existing `rare-attack-fixture` for its stock cases: with the stronger fox the two take lists gave identical runs.
- `plan.md` not changed: no unmade slice states the fox's health or blows (only Slice 36, already made).

## Checks

- Tests, 185 files of `tests/sim`, `tests/balance`, `tests/view` selected by search (fox, forestDeep, CREATURES, reference programs and the like), run by name, not as whole directories: at head `9bbf321ea` before any edit 3428 tests, 60 failing; after, 3428 tests, 60 failing, exit 1, the same names (`comm` both ways empty). The other files of the three directories were not run: CI is to cover them. No copy was made; "before" ran in the worktree itself.
- `tests/sim/fight-losses.test.mjs` holds, the fox case („with a stick the program of strikes alone never dies to the fox…”) included.
- `npx prettier --check` and `npx eslint` on the changed TS/JS files: eslint exit 0; prettier flagged one indent in `encounters.test.mjs`, rewritten by `prettier --write` before the final test run.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 44 errors, all quotation errors in `tests/view/*` and `tests/sim/saved-game-spells.test.mjs`; none names D-142 or D-1240 and none is in a changed file. No count was taken at the base.
- `python -B tests/quality/test_function_and_file_size.py`: 2 tests OK. The rest of `tests/quality` and the full gate not run.
- Balance, `node balance/cli.mjs progression --maps forestDeep,forestDeep2,forestDeep3,forestDeep4 --jobs 4` (seeds 1-500), through `heavy.py --free 6`, exit 0:

| Map | Best share | Opener's best share | Median game minutes of solved runs | Solvable / harder than opener |
| --- | --- | --- | --- | --- |
| I | 90.8 % | Las 93.6 % | 627 | yes / yes |
| II | 83.4 % | 90.8 % | 683 | yes / yes |
| III | 72 % | 83.4 % | 742 | yes / yes |
| IV | 57.4 % | 72 % | 798 | yes / yes |

  Every rule of the best program usable: 4 maps checked, none failed. The shares equal those of `measure-1-report.md`, variant c. Fights per map run were not counted by this run.
- Measurement of all maps: not run, left to the orchestrator (`measure-progression.yml` on this branch).

## Walk of cases

The change alters what a user sees. Local start over HTTPS, headless Chromium through Playwright CLI, computer layout, composed game states, Windows.

| Case | By what | Verdict |
| --- | --- | --- |
| Page of „Las — głębiej” shows the fox and its attack rhythm | screen text | pass: „30 zdrowia · cios 10”, „2,8 % … 54 min … ≈ 90 min” |
| Pages of II-IV | screen text | pass: 3 %/50/≈ 83, 3,2 %/47/≈ 78, 3,3 %/46/≈ 76 |
| A fight with the fox | run screen after „Wznów” | pass: „Napada lis (30/30)”, „Lis gryzie: −4” and „−10” alternating |
| Side observation | console | no error during the run |

What I did not check: the fox's card on „Wiedza” (no control naming the fox found there in this state; its view tests are among the 60 that fail at the base), the phone layout, the chronicle. The composed character (no weapon) died to the fox in that fight; the lines call it „Mag”, not looked into. No screenshot is shown. The console is in `.runs/checks/fox-1-console.txt`.

## Reaches beyond the handoff

The fixture and the rare-attack import in `lines.test.mjs`; the comment above „Las — wyręb”.

## Choices, with the rejected way

- Fixture with the former fox for cases that use it as a creature without a defence, instead of recomputing some 80 expectations by hand. Cost if wrong: those cases no longer exercise the game's fox; a review may ask for recomputation. The game's own numbers are held by `fox.test.mjs` and `data.test.mjs`.

## Other places that state what changed

- Searched `tests`, `src`, `foundations`, `guidelines`, `README.md`, `.claude`, `.agents`, `balance` for the old health, blows and chances; decisions found by the fox's numbers are D-142 and D-1240 (D-388 needed no change).
- The balance skill (`.claude/skills/loop2-balance/SKILL.md`, about line 243) keeps a measured share on „Las — głębiej” taken with the old data; it is a record of a measurement, left as it is.

## Defects left uncorrected

- 60 tests fail at the base and still do (in `encounter-gear`, `saved-game`, `throw`, `weapon-wear` and view files), owned by unmade slices.
- D-1240 *Verification* says no test checks any part of the decision, while `data.test.mjs` and `fox.test.mjs` carry its quotes; stale before this change.
- Seen in an earlier report, not looked into here: stale Verification sentences in D-143, D-388, D-1242, D-498, and stale D-771.

## Working copies

No worktree or copy of the repository was made. `.runs/fox-1/` (scripts, test and measurement output) and `.playwright-cli/` stood under `` and are removed. The local game start is stopped; its database stays under `.runs/local-start/` as the play skill gives.
