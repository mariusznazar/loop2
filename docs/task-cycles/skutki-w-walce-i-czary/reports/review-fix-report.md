PASS d2d1184ba2f521b86a32d210e466e6e78b801afb

# Review of the fix — range 00fb6063..d2d1184b

The findings file holds Minor findings alone. Fixed: 9 whole, 1 in part. No action needed: 1. New Critical or Important: 0. New Minor: 0.

## Findings of the file

1. **Fixed.** The rationale of D-145 now says "from the first attack of a creature (D-143)". Compared word by word, `foundations/decisions.md` differs from 00fb6063 in this place alone; the rest of its diff moves line breaks.
2. **Fixed.** The case „no effect” lays an empty record on a turn in which the wolf strikes. With the refusal switched off in a copy of the build, the file fails (exit 1).
3. **Fixed.** The load refuses an action of a creature the fire left with no health, and a missing part of the creature beside effects that are not the fire's death. Each of the two checks, switched off alone, fails the file (exit 1). The stricter load still takes what the game writes: 10 080 fights that the engine resolved, saved and loaded, came back unchanged with none refused. Among them the fire beat the creature 414 times, 220 of them with the character acting first, and the character first ended the fight by a blow 1760 times. This closes the check the author named as not made.
4. **Fixed.** The condition in `startedTurn` is gone and no fight of the 10 080 holds an end of the burning in the turn it beat the creature. The author keeps `first ||` in `burnedDown`, with evidence I confirm: after the fix of finding 3 it decides, and without it the file fails (exit 1).
5. **Fixed.** The case casts `frost` and `ember` of the data with the same expected paragraph, and the comments no longer say there are three spells of combat.
6. **Fixed.** `trees: 16`; the file passes.
7. **Fixed.** Six cases, one for each passive branch of the two trees, each comparing Martwa strefa with Las — jar by numbers written out.
8. **Fixed.** The list holds the five spells; 85 of 85 pass.
9. **Fixed.** The case of version 27 names the three programs with a gone part.
10. **No change needed.** I accept the author's answer: no threshold is passed, and the finding asked for no change now.
11. **Fixed in part, the rest accepted.** The lines are reflowed. The capital after „Mam co najmniej” stays as the task writes it; I drop that part of the finding.

## What the fix itself broke

Nothing found. No expectation was weakened, no code serves a test alone, and no place I found still states what the fix altered. The *Verification* of D-144 with "the three spells of combat" stays for the return step, as already listed.

## Changed tests of invariants

Under `save-version`: `saved-game-spells-cast` (one case moved, two added) and comments of `saved-game-spells`. In `carried-versions`, under the reader, one assertion was added.

## Checks run

All in the reviewed worktree at d2d1184b. None ran over 15 minutes.

| Check | Result |
|---|---|
| `npm test --` on each of `tests/sim/saved-game-spells-cast`, `suppression-effects`, `carried-versions`, `combat-effects`, `saved-game`, `saved-game-spells`, `tests/view/combat-line-spells`, `scene-picture` | exit 0 each; 5, 17, 11, 10, 82, 16, 12 and 85 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0; 0 errors |
| `npm run typecheck`; `npx eslint` on the changed files | exit 0 each |
| `npx prettier --check` on the changed files | all in style; exit code not captured |
| four changes of the built load, in a copy | baseline exit 0; exit 1 for each |
| `reports/review-fix-sweep.mjs` | exit 0; 10 080 fights, none refused |

Not run: the full gate and the full `progression`, which the dispatch forbids; `check_instructions.py`, as no instruction file changed.

## Working copies

`.runs/worktrees/skutki-w-walce-i-czary-fundament/.runs/review-fix/` held the logs, the sweep and a copy of the build; removed. No worktree made. The runs rebuilt the ignored `dist/`. Kept beside this report: `review-fix-sweep.mjs`, which runs from a directory two levels under the repository's root, such as `.runs/<name>/`, after a build.

## Reaches beyond the dispatch

None but the rebuilt `dist/`.

## Unread material and unclear searches

No guideline or decision was read anew for this fix beyond those of the review of the whole change. No search was unclear.
