Status: done

# Fix report of the one author — the findings of the review of the whole change (`FAIL 42d75721`)

Worktree `the task worktree`, branch `task/przyspieszyc-pomiar-balansu`, fix range `42d75721..60bc339d`. Method: `make-change`, the fix of a review's findings (`fix.md` read whole).

## Commits and files

- `449f716e` test: the tests of D-488 and of `--tuning-seeds` (I-1, I-2, M-2).
- `50427d83` refactor: the pool counts no stock of a single program (M-1).
- `60bc339d` docs: D-488's *Verification*, its pair and *Rejected* (M-3, M-4); the two sentences of the skill, both copies (M-5).

`git diff --stat 42d75721..HEAD`: `tests/balance/progression.test.mjs` +/− 100, `balance/threads.mjs` 14, `balance/progression.mjs` 6, `foundations/decisions.md` 6, `.claude/skills/loop2-balance/SKILL.md` 15, `.agents/skills/loop2-balance/SKILL.md` 15; 6 files, 100 insertions, 56 deletions.

## Each finding

**I-1 — fixed.** The test "a map fails where its best program has a rule whose action a branch opens that the character built for it did not buy, and the line under the two tables says so" (`tests/balance/progression.test.mjs`) now measures with `forestDeepSettledPatrol`, `forestBest` and `emptyProgram`. The passing case gives the measurement 100 practice of gathering, which buys no rank of „Obchód” alone (precondition), while the character built for Las — głębiej holds 182 (100 + what Skraj lasu and Las pay by `forestBest`), which buys it (precondition). So a check that reads the practice given in place of the built character's fails it. The failing case measures Las — głębiej and Las — wataha with no practice given. Found by `.runs/author/probe-i1.mjs` (given 0 → built 82, no rank; given 100 → built 182, rank 1; the patrol program the best in each). The reviewer's mutant, applied with `git apply reports/review-whole-probes/m3-d488-starting-practice.patch`: `node --test --test-name-pattern="a map fails where its best program" tests/balance/progression.test.mjs` — exit 1 (0 pass, 1 fail; `usesEveryRule` actual false, expected true, not a precondition); patch reverted with `git apply -R` — the same command exit 0 (1 pass). D-488's *Verification* `tests:` clause now names what the test holds: "passing where that character bought it though the practice given to the measurement alone buys no rank" — this answers the contradiction the reviewer marked.

**I-2 — fixed.** The test "with tuning seeds a map and its opener are measured on them, with the character the maps before it give on the measurement's seeds" now takes the tuning seeds 9–11, on which Skraj lasu's best share (66.7 %) differs from its share on the measurement's seeds 1–8 (100 %), and Las's best share with the opener's character differs too (66.7 % against 87.5 %); both stand as preconditions. It asserts `openerBestShare` and, new, `withOpenerShare` against independent sweeps on the tuning seeds with the opener's character (no practice, no stock). The chain on 9–11 still gives Las another character (eating 16 against 17), so the first precondition holds. Mutants: `git apply …/m1-tuning-with-opener-on-full-seeds.patch`, `node --test --test-name-pattern="with tuning seeds a map and its opener" tests/balance/progression.test.mjs` — exit 1 (`withOpenerShare` actual 87.5, expected 66.7); `…/m2-tuning-opener-share-on-full-seeds.patch`, same command — exit 1 (`openerBestShare` actual 100, expected 66.7); each reverted, the command exit 0 (1 pass).

**M-1 — fixed.** `balance/threads.mjs`: `programStock` left `CHUNKS` and the import; `measureProgramInChunks` takes the measurement's `stock` and its doc says every measurement of the mode holds one. `balance/progression.mjs`: `measureFrom`'s doc says `stocks` holds the stock of each program, and the call reads `stocks.get` (no `?.`). `measureProgram`'s own fallback (`measurement.stock ?? programStock(…)`) stays, as the finding notes the tests use it. Same results as the base, by `.runs/author/compare.sh .runs/author/compare-list-fix.txt` (base `8e70d4b7` against the fixed tree, 97 s): the four `progression` runs (`--maps forestDeep2 --seeds 1-20`; `--maps forest,forestDeep --programs …` 1–30; `--maps forestPack --thing-program … --holder-programs …` 1–10; `--maps forestDeep --gear mainHand=stick --jobs 3`) differ only by the empty line and the line of the check, and `check-map --overlay balance/overlays/example.json --programs forestBest,forestNaive` is the same. **The full run b (6 min 36 s, identical to the reference but for the line) was made before this change**, on `5aeaddc9`; the change removes a path no measurement of the mode took, so I did not ask for another full run.

**M-2 — fixed** in I-1's test: its failing case measures two maps and asserts `2 maps checked, 2 failed: Las — głębiej, Las — wataha.` (the plural and the names joined by `, `); the passing case keeps `1 map checked, none failed.`

**M-3 — fixed** through the decisions skill (`.the-way/elements/decisions/skill/SKILL.md`, step 3 *Verification*; the template's "Verification"): the *violates* item "the line printed only where a map fails", which the test holds, is gone; the pair keeps "whether or not that rule fires" and the line naming „Ucisk” or „Opatrywanie małych ran”. The `tests:` clause names what the test now holds (the built character against the practice given; the line on a measurement where maps fail and on one where none does). The meaning is unchanged. `foundation_check.py` — 0 errors.

**M-4 — fixed.** *Rejected*: "a measurement of several minutes to a dozen or more" in place of "several to some tens of minutes", for „pomiar rzędu kilku do kilkunastu minut”.

**M-5 — fixed**, both copies identical (`diff` — no output). The rung section now reads: "Their shares then differ from those of the full run by the seeds alone: for a share near 50 %, a share on 100 seeds drawn at random from the 500 lies within about 9 percentage points either way of the share on all 500 in about 19 draws of 20 (two standard deviations), and nearer 0 % or 100 % within less. The seeds 1-100 are one fixed slice of the 500, not a draw, so read the 9 points as the size of the spread to expect, not as a bound." The Timing item now reads: "A run narrowed to one map still measures every map that stands before it in the data, so a map that stands late takes a large part of the full run's time: `--maps forestLair`, the 21st of the 29 maps, on seeds 1-500 took 3 min 48 s (13 min 10 s before the change)." (21st of 29 read from the built data.)

## Checks (command, exit code), on `60bc339d`'s tree

- `node --test tests/balance/*.test.mjs` — 0 (202 pass, 0 fail).
- `node --test tests/sim/*.test.mjs` — 0 (1672 pass).
- `npm run --silent typecheck` — 0; `npx eslint balance tests/balance src/browser/sim/skills.ts` — 0; `npx prettier --check balance tests/balance src/browser/sim/skills.ts` — 0; `node tests/quality/eslint-size-rules.mjs` — "0 functions and files over a threshold in 480 files".
- `python -B .the-way/elements/common/foundation_check.py` — 0 (0 errors); `python -B .the-way/instruction-files/check_instructions.py` — 0 (0 error, 0 warn).
- The mutants' runs and the comparisons: above.
- Not run: the full `npm test` (CI is the final gate, as the coordinator gives) and no full measurement (none needed by the fix).

## Own-work check

The finding the fix most likely leaves unmet: that the new preconditions of I-2 hold by chance of the seeds, so a later change of the game's data could make the shares on 9–11 and 1–8 equal and the test then fails on a precondition rather than passing silently — a visible failure, not a lost protection. Checked by running each reviewer mutant against the fixed tests: each fails on its assertion, not on a precondition (outputs `.runs/author/fix-m1-…log`, `fix-m2-…log`, `fix-m3-…log`).

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' ':!docs/task-cycles' | xargs -0 rg -n -U` for `percentage\s+points\s+either`, `nearly\s+as\s+long`, `programStock[^s]`, `several\s+to\s+some\s+tens`, ``stocks`,\s+where\s+given``: the remaining hits are the new sentence of the skill (both copies) and `measureProgram`'s fallback to `programStock` in `balance/progression.mjs`, which stays. None left saying the old thing.

## Defects left uncorrected

- `balance/progression.mjs`: `programStock` stays exported though no file outside imports it now (only `measureProgram`'s fallback in the same file calls it); harmless, left since the finding asks only the pool's chunk.

## Unread material

- `reports/review-whole-report.md`: not read whole; the findings file, the probes' `README.txt` and the three patches were enough for the findings.

## Searches not found or unclear

none

## Working copies

- `.runs/author/base` (the worktree of the base): used by the comparisons of M-1, then removed with `git worktree remove --force` (exit 0) and `git worktree prune`; `git worktree list` no longer shows it.
- `.runs/author/` keeps the scripts and logs of the work (`probe-i1.mjs`, `compare-list-fix.txt`, `fix-*.log`); the evidence the reports need stays in `reports/author-evidence/`.
