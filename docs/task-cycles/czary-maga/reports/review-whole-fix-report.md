PASS af247462eec29c0e5c8da8a12973b88c7d1559ca

# Review of the fix of the findings of the review of the whole change — task `czary-maga`

- Range: `407cbdb1..af247462`. The 7 commits are `44c583bf`, `455a7205`, `8d198498`, `497da751`, `3225eaac`, `606cb552` and `af247462`; together they change 15 files, +689 −149.
- `git rev-parse HEAD` in the reviewed worktree is `af247462eec29c0e5c8da8a12973b88c7d1559ca`, and `.the-way` is at `45802dc2`.
- Method: `.the-way/task-cycle/review/SKILL.md`, and `.the-way/task-cycle/review/fix.md` read whole. The findings file `reports/fix-whole-findings.md` bounds this review. The fix report `reports/fix-whole-report.md` was read as claims to verify.
- Result: every finding of the file is fixed, except M-c, which remains in part as a Minor that blocks nothing, and M-k, whose contest I accept. The fix diff holds no new Critical or Important finding.

## Each finding

**I-1 — fixed.** The glow is no longer a smooth CSS shape.
- The `radial-gradient` is gone from `src/browser/run-screen.css:1316-1452`. The glow is now two bands of one colour, each a stepped ellipse. Each band is a union of mask rectangles of whole scene pixels.
- Every rectangle sits on the grid of the mage's 64 × 64 frame. Standing, the box is 51 × 56: left at 7/64, width 51/64, the rectangle widths odd and the heights even, so they centre on whole pixels. Lying, the box is 68 × 40: left at 9/64 or −13/64, top at 36/64, with even widths and heights.
- So the edge is a staircase of scene pixels, as the frost's is (D-271, D-372). D-271 is unchanged and is now met: CSS draws a layer of colour on the scene's grid, in a colour the human chose (the tint's gold).
- The styleguide paragraph (`guidelines/styleguide-browser-view.md`, rule „The scene of a map run”) now describes the stepped bands on the scene's grid. „Eliptyczne pierścienie … w granicach D-271” is gone.
- What I verified: the CSS arithmetic and the passing invariant tests.
- What I took from the fix report without checking it myself: the pixel analysis in a real browser at both sizes of the scene (`reports/fix-whole-grid-672.txt`, `reports/fix-whole-grid-336.txt` and `reports/fix-whole-still.txt`, with 0 changed pixels outside the staircase). I opened no browser.
- The look is still the human's to judge (D-415).

**M-a — fixed.** `src/browser/view/scene-otulina.tsx:1-8` now says that the element draws nothing and has no place, and that the glow is the mage's own `::before`, drawn only while this element stands after the mage. „The next slice” is gone, from the test header too.

**M-c — remains in part (Minor, blocks nothing).**
- The sources (`src/browser/tokens.css:111-113`) are now true and complete as far as the facts go. Each gives the agent's choice, the task and the date, and says that no D-42 threshold bounds the value. The colour names where it was read: `scene-tint-warm` of the same file, a value Mariusz chose. The two opacities say they were read from no place.
- The rule „Every value with its source” (`guidelines/styleguide-browser-view.md:518-529`) still asks for a place read from, and its list of kinds of source has none for „chosen by viewing the built game”. The opacities therefore still do not meet the rule's form.
- The fix rightly did not add a kind itself: the list is settled with Mariusz, and `src/browser/AGENTS.md` forbids choosing a changed value without the human.
- What closes it is a question at the request, not a code change: Mariusz either accepts the two opacities as chosen (the source then names his choice) or chooses other values.

**M-d — fixed.**
- What changed in the load (`src/browser/sim/saved-game.ts`):
  - It reads an Otulina against the skills of the map run's character, through `wrapMost`, at both places: the map run, and the result of its last encounter.
  - It refuses a lost turn in an encounter whose turns hold no action that takes turns (`takesTurns`, „Zawierucha”).
- `castWrap` now uses the same `wrapMost`, so the load reads exactly the numbers the game casts.
- Whether the game can now write a state its own load refuses (D-386, D-206):
  - A map run keeps the skills of its start (D-200).
  - A death that takes the ranks changes the team's character and not the map run's character (`teamAfterDeath`, `src/browser/sim/game.ts`), so the ended map run on the screen keeps the skills under which its Otulina was cast.
  - `Fight.lostTurns` starts at 0 in each `resolveCombat`, and only a cast of „Zawierucha” sets it.
  - I found no path to a refused state.
- I ran the game's own states through the load:
  - The fix's play probe, copied into a worktree of the head: 17 657 saves after every game minute of 45 map runs, refused 0. They held 7 018 Otulinas of blows, 8 764 of minutes, 80 flights and 2 lost turns. Output kept as `reports/review-whole-fix-probe.txt`.
  - The new `tests/sim/saved-game-spells-cast.test.mjs`, whose states the game composes with `createCharacter`, `buyBranch`, `send`, `advanceMinutes` and `resolveCombat`, passes.
  - The crafted refusals, at the cast minutes + 1, blows without „Druga skóra” and a lost turn in a kick-only fight, are in that file and in `saved-game-spells.test.mjs`. Both pass.
- The rewritten frozen document of version 15 in `saved-game.test.mjs` carries the comment the guidelines require for a change without a version raise: no document of version 15 is on any server.

**M-e — fixed.** `characterAction` refuses damage other than 0 in a turn of a combat spell whose data give no damage („Podmuch” and „Zawierucha”), and the game writes 0 there. The turns of a game-made flight and of a fight with „Zawierucha” load back (`saved-game-spells-cast.test.mjs`, third case). Damage in „Iskra” is not compared with the data; the finding did not name „Iskra”.

**M-h — fixed.** The new case `tests/sim/combat-spells.test.mjs` „with „Druga skóra” an encounter that ends right after the third bite leaves no Otulina” passes. StrykerJS at the head no longer lists the mutant `left.blows >= 1` at `struckWrap` among the survivors: the tests kill it.

**M-i — fixed.** The new case in `tests/sim/otulina.test.mjs` holds „Druga skóra” together with a branch of another tree. The `true &&` mutant of `lastingBlows` is killed: it is no longer among the survivors.

**M-j — fixed.** The same case asserts `{ kind: "lasting", blowsLeft: 3 }` right after the landing and 45 minutes later, and `saved-game-spells-cast.test.mjs` saves and loads the game's own Otulina of blows. Both `kind: ""` mutants are killed.

**M-k — contest accepted.**
- The fix shows two things:
  - The test already fails for the reverse comparator (`b.place - a.place`).
  - The mutant `a.place + b.place` orders every list exactly as the real comparator does: V8's sort always passes the later item first, so for a tie both comparators return a positive number. The probe `reports/fix-whole-probe-tie-sort.mjs` gives 0 different orders in 20 000 lists and the later item first in all of 22 707 504 comparator calls.
- The gate runs on Node, so no test can kill the mutant. It survives in my StrykerJS run too (`spells.ts:127`), which agrees.
- The tie rule's missing foundation sentence stays M-b, for the return step.

## Fix diff inspected for what it broke

- No new Critical or Important finding.
- The new refusals at the trust boundary narrow what the load takes without refusing a state the game writes (above).
- The changes to existing tests add branches to the characters of the hand-made documents, so those documents remain states a game could make. No assertion is weakened: the counts of trees grow by the tree of „Podmuch” that these documents now hold.
- Code that passes a test without meeting the requirement (WAY-409): none found.
- The formatting commit `606cb552` holds only Prettier's output, and `af247462` names it in `.git-blame-ignore-revs`, as the rule „Reformatting commits” of `guidelines/coding.md` asks.
- StrykerJS on `spells.ts` and `combat-spells.ts` at the head: 191 mutants, 183 killed, 7 survived, 1 not covered (95,81 %, up from 93,65 %). The survivors are the six I classified as equivalent or not worth fixing in the whole review (`combat-spells.ts:44`, `:70`, `:72`, `:75`, `:118`; `spells.ts:156`) and M-k's comparator (`spells.ts:127`). The uncovered one is the error message of `combat-spells.ts:76`. Log: `reports/review-whole-fix-stryker.txt`.
- Note for the return step, as the coordinator asked, and no finding: `guidelines/coding-saved-game.md:127` and the saved-game row of `guidelines/testing.md:176` do not yet name the new refusals (an Otulina against the character's skills, a lost turn only with „Zawierucha”, no damage in „Podmuch” and „Zawierucha”) or the cases of `tests/sim/saved-game-spells-cast.test.mjs`.

## Declined to judge

- Damage of „Iskra” in a loaded turn compared with its data: the findings file did not name it, and the fix report explains why it is left (Choice 4). Outside this review's bound.

## Checks run

| Check | Where | Exit | Result |
|---|---|---|---|
| `git rev-parse HEAD` | reviewed worktree | 0 | `af247462eec29c0e5c8da8a12973b88c7d1559ca` |
| `python -B .the-way/instruction-files/check_instructions.py` | reviewed worktree | 0 | 0 errors, 0 warnings, 118 info |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree | 0 | 0 errors |
| `npm run build` | worktree of the head | 0 | — |
| `node scripts/test-node-file.mjs <file>` for 16 files: `tests/sim/{saved-game-spells-cast, saved-game-spells, saved-game, saved-game-pieces, previous-programs, otulina, combat-spells, rozblysk, sense-renew, loop-record, catch-up, death}.test.mjs`, `tests/view/{scene-otulina, combat-line-spells, scene}.test.mjs`, `tests/balance/agreement.test.mjs` | worktree of the head | 0 each | all pass |
| `python -B scripts/test.py` on `tests/quality/test_quality_invariants.py`, `test_function_and_file_size.py`, `test_mutation_test_selection.py`, `tests/invariants/test_browser_view_token_values.py`, `test_design_token_sources.py`, `test_design_token_contrast.py` | worktree of the head | 0 each | OK |
| `node .runs/fix-whole/probe-played.mjs` (the fix's probe, copied) | worktree of the head | 0 | 17 657 saves, 0 refused; `reports/review-whole-fix-probe.txt` |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/spells.ts,src/browser/sim/combat-spells.ts"` | worktree of the head | 0 | 191 mutants: 183 killed, 7 survived, 1 not covered; `reports/review-whole-fix-stryker.txt` |

Not run: the full gate, which the coordinator forbids; a real browser, so the pixel grid of I-1 rests on the CSS arithmetic and the fix's browser analysis; Firefox and Edge.

## Reaches beyond the dispatch

- `src/browser/sim/game.ts:664-720` (`teamAfterDeath`): to see whether a death that takes the ranks changes the skills of the map run's character, which the new load reads. It does not.
- `src/browser/sim/saved-game.ts:1330-1370` (`plainMapRun`): to see which skills the load passes to `wrap`. They are those of the map run's own character.

## Working copies

- `.runs/review-whole-fix/head`: a worktree of `af247462`, with `.the-way` populated, `node_modules` a junction to `the main checkout of the repository/node_modules`, and a copy of the play probe at `.runs/fix-whole/probe-played.mjs`.
  - The junction was removed first with `rmdir` on the link, and `the main checkout of the repository/node_modules` was checked intact. Then the worktree was removed with `git worktree remove --force`, and `git worktree prune` was run.
- `.runs/review-whole-fix/`: the check outputs, removed by that full path. Kept in `reports/`: `review-whole-fix-stryker.txt` and `review-whole-fix-probe.txt`.
- Remainder: none. `git status --short` of the reviewed worktree is empty.

## Unread material

- From the fix report, read whole: its sections on each finding (lines 21-160).
- From the fix report, not read: its sections on the look of the glow, reaches, working copies, choices, problems and concerns (lines 161-293). Only Choice 4 was taken from the report's own summary at line 90.
- The fix's own artefacts: the browser analyses (`fix-whole-grid-*.txt`, `fix-whole-still.txt`, `fix-whole-mixed.mjs`) and the mutant log `fix-whole-mutants.txt` were not opened. I judged M-h, M-i, M-j and M-k by my own StrykerJS run instead, and I-1 by the CSS.
- Test files: only the diff of the changes the fix made, and the headers and case names of `saved-game-spells-cast.test.mjs`. The rest were judged by running them.
- Foundation and guidelines: nothing beyond what my review of the whole change read. D-271, D-372 (only through its binding sentences in my index) and the styleguide rules „Every value with its source” and „The scene of a map run” were re-read where the fix touches them.

## Searches not found or unclear

- A kind of source in the styleguide rule „Every value with its source” for a value read from no place: not found (M-c).
- A path of the game that writes an Otulina beyond the skills of the map run's character, or a lost turn without „Zawierucha”: not found, by reading the code and running the play probe.
