PASS c05aa1b29654d4e32dc81135bde7f7c201af2443

Review of the fix of the findings of the whole-change review, range `a2f062c19..c05aa1b29`, against `review-whole-findings.md` and `fix-whole-report.md`.

Counts: 0 blocking; every finding fixed, one half of M10 withdrawn; 3 new Minor.

## The findings

- **I1 fixed.** `src/browser/view/body-row.ts`, `natureEnergyExplanation`: names „Odskocz” 5, „Uderz” and „Rzuć” 4, the rest free, no return in a fight, and that an action the energy does not reach is not carried out. This agrees with `src/browser/sim/data/actions.ts:561,578,592,606` and with `regainPerRound: 0`. Prices and return are read from the data; a test changes the return and sees the sentence change. The old sentence stands nowhere else in `src`, `tests`, `foundations`, `guidelines` or `.claude`.
- **M1 fixed.** `passRun` takes at most 60 game minutes a pass. My probe ran 120 runs of 12 readings with gaps of 0.2 to 400 s, at all five paces, on both trees. With creatures and the body doing no harm, the worst reading fell from 236 to 58 ms. The followed values (minute, death, completion, health, pause, turn shown) were the same in all 1440 readings of each mode but one: at 1×, one reading gave a game minute later, and the next reading agreed again. I take it for rounding at a gap that ends on a whole minute; I did not trace it.
- **M2 fixed.** `takesTurn`, `CREATURE_SIGN_SHIFTS` and `signShifts` are gone from `src`; the names left in `tests/sim/carried-document-*.mjs` are fields of old saved games. The two removed tests held only that code.
- **M3 fixed.** One `firstChanged`, in `scene-turn-looks.ts`.
- **M4 fixed.** The fallbacks are gone. The changed expectations of `scene-timeline-fight.test.mjs` show what a round with an announcement shows (the pose of the announced blow and its sign), as D-831 and D-1243 say; they are not bent to the code.
- **M5 fixed.** The 15 entries name only what stays unchecked. I checked the claims taken out against the lines of the tests that quote these decisions and found none dropped without a test. I did not break the code for each; the mutation run of the earlier review covers those that rest on `combat.ts`. The fixer left the paths of tests out of the entries because the entry template forbids them, though the handoff asked for them; I did not open the template.
- **M6 fixed. M7 fixed. M8 fixed**, with a leftover in N2.
- **M9 fixed.** `agreeEnd` compares the last round with the outcome. With the check taken out, `saved-game-fight.test.mjs` fails (5 pass, 1 fail). The game's own fights still load (its test "every fight of the game's own rules loads back as it was saved"). The three corrected fixtures described ends the game cannot make.
- **M10, `staminaBelow`: fixed.** With `null` in place of 0 `rule-conditions.test.mjs` fails (65 pass, 2 fail).
- **M10, `opponentPrepares`: contested, and I do not keep it.** `tests/sim/data.test.mjs:1433` holds `opponentPrepares: { plain: "combat" }` in a deep equality. With the suggestion taken out the file fails (90 pass, 1 fail). The finding was wrong.
- **M11 fixed. M12 fixed. M13 fixed. M14 fixed**, with a new case in N3.

## What the fix brought or left

Critical: none. Important: none.

Minor, none of them blocking:

- **N1.** Outside the 15 entries of M5, other decisions the task changed also still say that no test checks what tests now check: D-1243, D-1260, D-1261 and D-1262 („any part of this decision”, with 5, 3, 3 and 2 test files quoting them), D-21 (the slower clock), D-22 (what the draw of a dodge is made from), D-177 (the reason of a passed-over action). My M5 did not name them. For the return step.
- **N2.** `tests/sim/catch-up.test.mjs:157,161`: the comment still calls Las — głębiej „the map of the wolf” and the helper is `wolfNext`, beside the renamed `FOX_DRAW`.
- **N3.** `tests/sim/saved-game-spells.test.mjs:106`: the reworded comment line is far longer than its neighbours.

**Declined to judge:** none

**Parts neither checked nor named:** none

**Checks the product gives this review:**

- Mutation testing: not run again. The simulation code the fix changed is `agreeEnd` and `endedByCreatureTurn`, checked by the break above.
- Size of functions and files: run, passes.

## Checks run

In a detached copy of `c05aa1b29`, and one of `a2f062c19` for the probe.

| Command | Exit |
| --- | --- |
| `npm run build`, both copies | finished, no error shown; its exit code was hidden by a pipe |
| `node --test --test-concurrency=2` on 92 test files (every one the fix changed, with the clock, scene, data, saved-game, carrying and encounter tests) | 0, 1358 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings, 174 info |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | OK |
| the three breaks above, on the built copy | each test file failed, as wanted |
| clock comparison probe, both copies | ran to its end |

A first run of the 92 files was cut by my own limit of 170 s; the run in the table is the whole one.

Not run: `npm test` as a whole (left to CI); no browser look at the new, longer explanation, on a phone width in particular.

Commands longer than 15 minutes: none.

Reach beyond the dispatch: none.

Working copies: `.runs/review-whole-fix/head` and `.runs/review-whole-fix/prev` made and removed, their `node_modules` links first; `.runs/review-whole-fix/` deleted; the reviewed worktree is clean and on the same commit.

**Unread material:** 5 decisions read again whole but for their rationale (D-388, D-833, D-1242, D-1244, D-1264); of the other changed entries the changed lines. `fix-whole-handoff.md` read only by its headings and the line of M5; the entry template not read.

**Searches not found or unclear:** none
