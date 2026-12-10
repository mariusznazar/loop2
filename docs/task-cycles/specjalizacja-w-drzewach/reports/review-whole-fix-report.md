PASS aba08caa86a29c105dd36e5724d615144feea661

# Review of the fix of the whole-change findings — specjalizacja-w-drzewach

Range `8c35e6700a791663526516012b50234010e0d0bc..aba08caa86a29c105dd36e5724d615144feea661`, four commits:

- `c389d43b`: tests of the waiting reduction, the unworn shield and a take-back across map runs;
- `7445a152`: the focus handed to the other button of a tile;
- `10b355ad`: D-199 and the *Verification* of the changed decisions;
- `aba08caa`: the label of a precondition.

`git rev-parse HEAD` in the reviewed worktree gives `aba08caa…`, the head given. The method is `.the-way/task-cycle/review/SKILL.md` with `fix.md`. The findings file `reports/whole-findings.md` bounds the review. It holds the three blocking findings and Minor findings 1-16, all within the task.

Summary: every finding of the file is fixed. The fix diff adds no Critical or Important finding. Two Minor notes follow, neither of which blocks.

## Each finding of the findings file

### Blocking

- **I1 — fixed.** `tests/sim/weakening.test.mjs` replaces the case that asserted nothing with two cases, one for „Uderz” and one for „Kopnij”. In each, „Zawierucha” takes the wolf's turns, so the dodge's reduction still waits when the blow with no rank comes. The case then checks that the wolf's fourth blow is 2 and that the dodge gives its practice. Before that it checks that the actions run in the order `[GALE, DODGE, blow]`, so the reduction really waits.
  - Evidence: in a worktree of the head I turned `src/browser/sim/combat.ts:186` into `if (false) return fight;` and ran `node --test tests/sim/weakening.test.mjs`: exit 1, 2 failed. Restored, the file passes.
- **I2 — fixed**, by the second way the finding gave. `tests/sim/shield.test.mjs` has a new case, „a blow that a dodge brought to 0 wears no shield, with ranks of „Zwinny odskok” above what the data allow”. Its two ranks are labelled as above what the data allow, and it asserts `shield(100, 2, 1)`. D-481 *Verification* („a blow a dodge brought to 0 wearing none”) now names a test that exists.
  - Evidence: with `combat.ts:163` turned into `true ? shieldBlow(…)`, `node --test tests/sim/shield.test.mjs` exits 1 with 1 failed; restored, it passes.
- **I3 — fixed.** The second paragraph of D-199 (`foundations/decisions.md:7857`) now gives the tiles in tiers:
  - a tile's name, its ranks as dots, its „description from data”, „teraz → po kupnie” and its price;
  - „Kup” with every reason that disables it, and „Cofnij”.

  The third paragraph (7859) gives „teraz {wartość} → po kupnie {wartość}” and, „on a line of its own”, „cena {cena}”, which is what the screen draws. The old list (rank and maximum rank, „… · cena {cena}”) is gone from the entry. `git grep` finds no other place stating it. The quotations of D-199 moved in the three view test files. `tests/view/branch-words.mjs` now says that it joins the parts as the view computes them and that the screen draws no such line, and the *Verification* of D-199 says so too. The foundation check holds the moved quotations (0 errors).

### Minor

1. **Fixed.** The *Verification* of D-144, D-199, D-416, D-440, D-463, D-492, D-493, D-494, D-496, D-497 and D-498 now names, under `tests:`, the parts that the tests hold. A pair of examples stays only for a part no test holds: the aim of two thirds (D-493), the purchase of a branch without the branch it acts on (D-494), the floor of 0 (D-497) and the layout of the tiles (D-199).
   I checked against the tests that no part lost its test when the fix cut a pair:
   - the dodge after „Uderz” with „Parowanie”, and the reverse: `weakening.test.mjs:108, 154`;
   - „Kontra” with a shield: `counter.test.mjs:131`;
   - one waiting reduction, not added: `weakening.test.mjs:108`;
   - the take-back costing no practice: `take-back.test.mjs` „the practice stays”;
   - a whole tree taken back at once: `take-back.test.mjs:147`;
   - a branch opened by points spent: `tiers.test.mjs:222`.
2. **Fixed.** `tests/sim/take-back.test.mjs` adds two cases:
   - a take-back while a manual map run waits in a pause, after a completion or after a death; the practice stays, „Restart” keeps the rank, and the next map run after „Zakończ” starts without it;
   - a rule with the action of a branch taken back stays in the program and reads „gałąź niewykupiona”.

   `tests/sim/loop.test.mjs` adds a take-back during an earning loop: the map run going on keeps the rank and the next one starts without it. All pass on the head.
3. **Fixed.** `tests/view/judging-cache.test.mjs:4` and `tests/view/judging-cache-gear.test.mjs:257` say version 4.
4. **Fixed.** In `tests/sim/take-back.test.mjs` the price assertion stands before the acts, labelled „precondition”.
5. **Fixed.** `guidelines/testing.md:178` says: „zapisana forma oceny ma wersję 4, którą niesie klucz”.
6. **Fixed.** `assert.deepEqual(character(taken, 1), character(bought, 1), "character 1 is as it was")`.
7. **Fixed.** `tests/sim/saved-game-tiers.test.mjs:8` says „costs 2 for each of its two ranks”.
8. **Fixed.** The comment at `saved-game-tiers.test.mjs:190-191` now says the case catches a load that refuses the rank.
9. **Fixed.** The three `decision:` lines on cases of admission are removed.
10. **Fixed.** `BranchTile` in `src/browser/view/character-trees.tsx:64-75`: where the pressed button held the focus and disabled itself by its own act, the focus goes to the other button of the tile. The rule stands in the styleguide (`guidelines/styleguide-browser-view.md`, screen Postać). The case „„Kup” or „Cofnij” that disables itself hands the focus to the other button of its tile” (`tests/view/character-screen.test.mjs`) covers it.
    - Evidence: with the hand-over line turned into `void held;`, that file exits 1 with 1 failed; restored, it passes.
    - A button disabled by its own act always leaves the other one active: a branch with its last rank bought can be taken back, and a rank just taken back can be bought again. So the hand-over never lands on a disabled button.
11. **Fixed.** Both copies of the balance skill read „thresholds, prices, branches and their tiers”. `cmp` says they are byte for byte equal.
12. **Fixed.** `guidelines/coding-saved-game.md:184-185` names the check of a rank against the level of its tier (D-494).
13. **Fixed.** `guidelines/coding-browser-module.md:285-290` names „Kup” and „Cofnij” and every reason that closes each.
14. **Fixed.** The title now reads „a bite the dodge and the shield brought to 0 counted” (`tests/sim/combat-spells.test.mjs:231`).
15. **Fixed with I3**, by stating what the helper stands for, as the finding allowed.
16. **Nothing to fix.** The finding asked for no change: slice 14's walk met it.

No finding is contested.

## The fix diff

| What | Where | Result |
|---|---|---|
| The focus hand-over | `character-trees.tsx` | It reads whether the pressed button held the focus before the act, and whether it is disabled after it. That relies on the act drawing the screen before it returns. The test, through `screen.update` inside the act, and the fixer's walk in Chromium both show it does. No branch of it exists for a test's input. |
| The test with two ranks of „Zwinny odskok” | `shield.test.mjs` | It reaches a state the data cannot make. It is labelled so, and it is the way the finding offered. |
| The rewrite of D-199 | `foundations/decisions.md` | Every sentence of the old second paragraph that still holds survives. The paragraphs stand within the limits the foundation check gives. |
| The size rule | `npm test -- tests/quality/test_function_and_file_size.py` in a worktree of the head | Passes. `BranchTile` grew by 13 lines, far below the threshold. |

Minor notes (not blocking):

- `foundations/decisions.md:7898-7899`, D-199's new pair: „complies: the three tiles of a tier standing side by side in a wide window”. No tier of today's data holds three tiles; the largest holds two. An example teaches either way, but „two” would match what an agent can see on the screen.
- Outside the fix diff: `tests/sim/cheaper-spells.test.mjs:203`. Its title says „Tańsza zawierucha” „is bought without it” (without „Zawierucha”), but the case writes the ranks by hand and buys nothing. No test holds that purchase. D-494's *Verification* now says so, with a pair. The fixer named this under „Defects left uncorrected”.

## Checks

| Check | Command or method | Exit / result |
|---|---|---|
| Head | `git rev-parse HEAD` in the reviewed worktree | `aba08caa…` |
| Foundation | `python -B .the-way/elements/common/foundation_check.py`, in the reviewed worktree | 0; 0 errors |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py`, in the reviewed worktree | 0; 0 error, 0 warn, 126 info |
| Balance skill copies | `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` | 0; equal |
| Build | `npm run build` in a worktree of the head | 0 |
| Focused tests | `node --test` on `tests/sim/` `weakening`, `shield`, `take-back`, `loop`, `saved-game-tiers`, `combat-spells`, `counter` and `tests/view/` `character-screen`, `character-skills`, `spell-trees`, `judging-cache`, `judging-cache-gear`, `character-gear-pick` | 0; 299 pass |
| Probe of I1 | `combat.ts:186` → `if (false) return fight;`, then `npm run build` and `node --test tests/sim/weakening.test.mjs` | 1; 2 failed, as needed. Restored. |
| Probe of I2 | `combat.ts:163` → `true ? shieldBlow(…)`, then build and `node --test tests/sim/shield.test.mjs` | 1; 1 failed, as needed. Restored. |
| Probe of Minor 10 | `character-trees.tsx`, hand-over line → `void held;`, then build and `node --test tests/view/character-screen.test.mjs` | 1; 1 failed, as needed. Restored. |
| Formatting of the changed code and test files | `npx prettier --check` on the 13 changed `.tsx`/`.mjs` files | 0 |
| Types | `npx tsc --noEmit -p tsconfig.browser.json` | 0 |
| Lint | `npx eslint src/browser/view/character-trees.tsx` | 0 |
| Size rule | `npm test -- tests/quality/test_function_and_file_size.py` in the worktree of the head | 0; 2 tests OK |
| Places that still state what the fix changed | `git grep` for „po kupnie {wartość} · cena”, „kupnie · cena”, „rank and maximum rank, description from data” | none found |

Not run:

- the full gate `npm test`, held back by the orchestrator;
- StrykerJS: the three probes above cover the mutants that survived in the review of the whole change;
- a walk in the browser: the focus change is held by a test and by the fixer's walk (`reports/fix-whole-report.md`), and none of my findings needs a walk.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/sim/counter.test.mjs`, `tests/sim/tiers.test.mjs` and the remaining `tests/sim/weakening.test.mjs` cases: to check that each part cut from a pair of examples still has its test.
- `foundations/decisions.md`: the rewritten *Verification* blocks of the eleven entries, and D-481 for I2.

## Working copies

- `.runs/review-whole-fix/head`, a worktree of `aba08caa` with `.the-way` initialized. Its `node_modules` was a directory junction to the task worktree's own `node_modules`, so nothing was installed. The junction was removed first with `cmd /c rmdir` (the task worktree's `node_modules` stays whole), then the worktree with `git worktree remove --force` and `git worktree prune`. The directory `.runs/review-whole-fix/` is removed.
- The reviewed worktree is clean (`git status --short` prints nothing).

## Unread material

- `reports/whole-findings.md`: read the first 20 lines (I1 and the head of I2). The findings themselves are my own, given word for word in `reports/review-whole-report.md`, so the rest was not reread.
- `foundations/decisions.md`: of D-144, D-416, D-440, D-463 and D-481, only the *Verification* blocks the fix changed, not the entries whole. D-199 was read whole at the head.
- `guidelines/testing.md:178`: read only the sentence the fix changed, not the whole row.
- No other guideline file was reread whole in this review. The fix changes no rule of a guideline beyond the passages read in its diff, and my selection for the review of the whole change still stands.

## Searches not found or unclear

- A tier of today's data with three tiles, the case D-199's new pair names: none found. The largest tier holds two branches (see the Minor note).
- A test that buys „Tańsza zawierucha” without „Zawierucha”: none found. The title of `tests/sim/cheaper-spells.test.mjs:203` claims it.
