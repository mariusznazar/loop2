# Report: fix-whole

## Status

done with concerns. All findings are fixed, one half of M10 is contested. The full gate was not run (CI on the request is it).

## Commits (on `task/walka-z-zapowiedzia`, from `a2f062c19`, not pushed)

- `1a5cced3b` fix: answer the findings of the review of the fight of rounds (code, comments, tests)
- `06006d895` docs: write what the tests check of the decisions of the fight (`foundations/decisions.md`, `tests/view/icons.test.mjs`)
- `c05aa1b29` style: wrap a comment line of the icon styles

42 files, +299 / -252. Source: `body-row.ts` +31/-11, `clock.ts` +15/-18, `saved-game.ts` +11/-8, `scene-fight-plan.ts` +10/-27, `scene-turn-looks.ts` +18/-5, `creature-movements.ts` -22, `decisions.md` +39/-52; the rest are comments and tests (`git diff --numstat a2f062c19 HEAD`).

## Findings

- **I1** fixed. The explanation now reads: „Czary kosztują energię natury, a w walce także czynności: „Odskocz” po 5, „Uderz” i „Rzuć” po 4, pozostałe czynności nic. W walce energia nie wraca, a czaru ani czynności, na które jej nie starcza, postać nie wykonuje. Pusta energia nie odbiera zdrowia. Poza walką energia wraca o 0,5 na minutę, ale tylko przy sytości od 60 %, najwyżej do 100.” Prices and the return in a round come from the data; `staminaExplanation` shares the price helper and prints the same text as before. Tests: `body-row-explanation.test.mjs` (the text, and a new case for a non-zero return in a round), `body-row.test.mjs` (the word is now „Czary”).
- **M1** fixed. `passRun` passes at most 60 game minutes a pass; a paused or ended run takes the rest at once. Probe `fix-whole-m1-probe.mjs` (beside this report): one reading at 16x after a gap of 60 / 600 / 1800 s took 100 / 226 / 206 ms before and 49 / 74 / 70 ms after, ending on the same game minutes (943, 1920, 1920). It is a measurement, no test holds the bound.
- **M2** fixed. `power.takesTurn`, `CREATURE_SIGN_SHIFTS`, `SignShifts` and `signShifts` are gone, with the two tests that tested only that unreachable code (`creature-movements.test.mjs`, `scene-fight-plan-changes.test.mjs`; D-831 and the data give no power that takes the move of its own round).
- **M3** fixed. One `firstChanged`, exported by `scene-turn-looks.ts`.
- **M4** fixed. The four fallbacks are gone. The test fixtures of `scene-fight-frame.test.mjs` and `scene-timeline-fight.test.mjs` built rounds without `announced` and `defends`; they now give them, and four expectations of the timeline test changed to what a real round shows (the wolf arrives and stands in the pose of the announced blow, with its sign).
- **M5** fixed. See the next section.
- **M6** fixed. D-833 is now `none`, so the wrong example is gone; the two doubled spaces are gone; D-147's rationale says the number would add nothing „since the scene shows the turns of the fight as they go (D-830)”.
- **M7** fixed. Comments of `run-screen.css` (both places), `styles.css`, `fed-row.css`, `fed-row.tsx`; D-1060 now lists „moves of a creature”, with the quotation in `icons.test.mjs`.
- **M8** fixed. Seven comments give 0.028 and the fox.
- **M9** fixed. A last round in which the creature acted must end as that round did: a beaten side, or else the leaving of the creature. New cases in `saved-game-fight.test.mjs` (2 admitted, 4 refused). Three hand-written fixtures described fights the game cannot make and were refused by this: `saved-game-spells.test.mjs` (the document's outcome is now `creatureDeparted`, and a real flight is loaded in the same test), `saved-game-admitted.test.mjs` „a flight there” (the last round is now a flight by „Podmuch” with no action of the creature).
- **M10, `opponentPrepares`: contested.** `tests/sim/data.test.mjs`, „each condition suggests the action it writes or the group it opens in each direction, and nothing in the rest”, holds `opponentPrepares: { plain: "combat" }` in a deep equality over all conditions. With `suggests: {}` on the condition that test fails (90 pass, 1 fail); the data were restored.
- **M10, `staminaBelow`** fixed. The case is in `rule-conditions.test.mjs`; with `staminaBelow: null` the file fails on „staminaBelow” (65 pass, 2 fail); restored.
- **M11** fixed. The test holds each sign's own cells by the defence's name.
- **M12** fixed. The test carries the old shape (`current` null, `activeCombat`, `lastCombat` with a null result).
- **M13** fixed. „as drawn by hand”.
- **M14** fixed.

## Verification of the decisions (M5)

The handoff asked to name the test files. The entry template (`.the-way/elements/decisions/template.md`, „Verification”) forbids a test's path in an entry, so each entry names only what stays unchecked, the tests are tied by `decision:` lines, and the files are named here. Rejected: paths in the entries. Cost: a reader of the log finds the tests by searching for the number.

| Decision | Verification now | Test files that check the rest |
| --- | --- | --- |
| D-175 | unchecked: an archetype with no nature energy beyond those held, a saved number beyond range | `sim/fight-resources` (line added), `sim/fight-turns`, `view/body-row-explanation` |
| D-1240 | unchecked: the fox the easiest, the bear the hardest | `sim/data`, `sim/combat`, `sim/fight-turns` (line added), `sim/fox` |
| D-1242 | none | `sim/data`, `sim/opponent-prepares`, `sim/fight-turns`, `view/program-editor`, `view/rule-pick-view` |
| D-1244 | none | `sim/carried-save`, `sim/carried-versions`, `sim/former-names`, `view/carried-notice`, `view/page-carried-save` |
| D-1264 | none | `view/body-row-archetype` (second click and switch added), `view/fight-strength`, `view/opponent-row` |
| D-140 | unchecked: an effect ends with its encounter | `sim/combat`, `sim/fight-turns` (lines added), `sim/rozblysk` |
| D-141 | none | `sim/fight-turns`, `sim/encounters`, `sim/combat-spells` and others |
| D-143 | unchecked: a later attack in a minute that discovers something else | `sim/combat-discovery`, `sim/stamina-condition` |
| D-151 | unchecked: world conditions in combat | `sim/conditions`, `sim/stamina-condition` |
| D-309 | unchecked: the mage's health the signs read, no rule on `rule-running` in an attack | `sim/rule-signs`, `sim/fight-turns` (line added), `view/rule-signs` |
| D-388 | none | `sim/data` |
| D-498 | unchecked: nothing stands in place of the three removed branches | `sim/weakening`, `sim/counter`, `sim/former-names` (line and an assert added), `sim/data` |
| D-582 | none | `sim/effect-spells`, `sim/spells-data`, `sim/weapon-powers`, `sim/fight-turns` |
| D-830 | unchecked: the turns are not saved | `view/scene-fight-plan`, `view/scene-fight-plan-changes`, `view/scene-host-fight`, `sim/encounter-turns` |
| D-833 | none | `view/scene-turn-looks`, `view/fight-effects` |

„none” and the narrowed parts rest on reading the tests and their `decision:` lines, not on breaking the code for each claim.

## Checks

| Command | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 <120 test files>` through the heavy queue (every touched test file and those importing the changed modules) | 2152 tests, 2152 pass |
| after the last edit (comment only): `node --test tests/view/icons.test.mjs tests/view/tutorial-paths.test.mjs` | 58 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 2 tests OK |
| `eslint` and `prettier --check` on the changed files | exit 0 |

Not run: `npm test` as a whole (the rest of `tests/quality` and the other test files), no browser check of the new explanation.

## Own-work check

The diff was checked against each finding. Two things were found and put right during the runs: the fixtures above, and an unused import left by M2.

## Reach beyond the dispatch

Test fixtures and expectations changed as listed under M4 and M9. Nothing outside the worktree.

## Working copies

`.runs/fix-whole/` in the worktree (edit scripts, probe, backups of the two files broken for a test, test log), removed with `rm -rf` on its full path. The M1 probe is kept as `fix-whole-m1-probe.mjs`; it imports by `../../`, so it runs from a directory two levels under the worktree root, after `npm run build`.

## Other places that state what changed

The old sentence of the explanation stood only in `body-row.ts` and its test. No other list of the things that share no icon was found in `foundations`, `guidelines`, `.claude`, `src` or `tests`.

## Defects left uncorrected

- `tests/view/icons.test.mjs:1029`: an older comment speaks of „the task” and „the Choices of the task” (against D-82); not one of the findings.
- The text of D-311 still puts those fed „right under the body row”; D-1264 is recorded as narrowing D-311, so the log is consistent, but a reader of D-311 alone does not see the creature's row between them.

## Unread material

The full review report was not read again in this stage beyond what the findings file gives.

## Searches not found or unclear

None.
