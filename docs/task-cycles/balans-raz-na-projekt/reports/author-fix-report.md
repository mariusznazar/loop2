# Fix report — review of the whole change

- **Status:** done
- **Commits:** ae8da2a8, e18f5e01 (fix range from eff7702e)
- **Files:** `.claude/skills/loop2-balance/SKILL.md` and its copy, `AGENTS.md`, `foundations/decisions.md`

## Findings

- **I-1 — fixed.** The `main=` line now stands in the block of step 3 and in the block of the close pair. Check: both `sh` blocks were cut out of the skill and run, each in its own `bash` with `main` unset and `npm run balance` replaced by a printer of its arguments. Step 3 gave `--out .runs/pomiary/full/progression-eff7702e.txt`, the pair gave `--saved .runs/pomiary/saved`. The measurement itself was not run and nothing was written to the shared directory.
- **I-2 — fixed.** `AGENTS.md`: the sentence covers "such a change" (of how the game plays), and a new sentence names the proof of a rebuild and the section "A rebuild of the simulation". The skill, section of the short check: both "No change waits before its merge for a measurement of every map" and "A change that adds or changes no map" are limited to a change of how the game plays, and the rebuild's own proof is named. The first of the two was not in the finding; it stood against the two full measurements of a rebuild that touches enchanted things. Check: the three texts read against the section of the rebuild and the simulation guideline.
- **M-1 — fixed.** "the newest file of `.runs/pomiary/full/` made before this task".
- **M-2 — fixed.** D-449 names D-488 in the bound of the corrections and in the violating example that states the same bound.
- **M-3 — fixed.** `src/browser/sim/data/enchanting.ts` is named beside the `branches-*.ts` files. The full path is given because the instruction-file check warned that the bare name does not exist (second commit).

## Checks

- `cmp` of the two skill copies after the first commit — identical; the second commit copied one over the other.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — after ae8da2a8: 0 error, 2 warn (the bare `enchanting.ts`); after e18f5e01: 0 error, 0 warn.
- `python -B -m unittest tests.agent_workflow.test_loop2_balance_skill` — OK.
- Not run: the full gate; any measurement of all maps.

## Other places that state what changed

Searched `adds or changes no`, `No change waits`, `newest file`, `branches-*`, `D-438 or D-448`, the two commands with `$main` in `AGENTS.md` and the skill. The full command in the section "Saved results" already sets `main`. The D-449 bound was changed in its binding sentence and its violating example.

## Defects left uncorrected

none

## Working copies

`.runs/author/` (the edit script and the two extracted blocks); removed.

## Unread material

none

## Searches not found or unclear

none
