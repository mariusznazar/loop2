PASS 4d842ba6498f5c34c08000a42bff2664867aa0a5

Reviewed: the fix 3f6e5392 („Szron” slows for 2 turns), the merge 855f8ca8 of `main` 7abc3c23 (saved game at version 29), and 4d842ba6 that joins them. The PASS does not cover the full `progression`, which was still running and which the fix needs before the merge.

## Answers to the questions

1. **Are the moved tests as strong as before?** Yes. None was loosened or removed, and each new number follows D-582 or D-581. With the turns of „Szron” set to 1, 3 or 4 in the build, five of the six moved test files fail each time. `spell-trees.test.mjs` does not, because it reads the preview, and `spells-data.test.mjs` ties the preview to the action. The one weak spot (M1) was as weak before.
2. **Does anything still say 4 turns for „Szron”?** Nothing in the tracked files, apart from the *Rationale* and *Rejected* of D-582, where it belongs. „4” with one rank of „Dłuższy szron” is right. The frozen task still says it; see "For the orchestrator".
3. **Do the two sides of the merge hold together?** Yes. No foundation entry was changed on both sides, and every entry `main` changed stands in the head word for word. Of the task's entries only D-582 and D-581 differ from the task's side of the merge, by the fix. 4d842ba6 adds nothing of its own beyond its two parents. The strict load holds the fields of both tasks, and the full document of the current version fills both.
4. **Does the carrying from 27 and 28 keep everything?** Yes, everything D-206 says is carried. See the check "Carrying" below.
5. **Which entries of `main` bear on this task?** See the list below. None contradicts the change.

## Findings

### Critical

None.

### Important

None.

### Minor

- **M1. The test of two ranks of „Dłuższy szron” cannot tell 6 turns from 5.** `tests/sim/effect-branches.test.mjs:155`. It reads only which turns the bear loses. Slowing of 5 and of 6 turns both take the first, third and fifth, so the title claims more than the test shows. With two ranks giving 5 turns in the build, this file still passes; `spells-data.test.mjs` and `suppression-effects.test.mjs` fail, so the number itself is protected. The old form had the same gap (7 against 8). Reading the turn in which `creatureEffects.slow.ends` is true would close it.
- **M2. The description of „Szron” does not fit the spell with no bought branch.** `src/browser/sim/data/actions.ts`, `frost`. The player reads „przez kilka jego tur traci co drugą”, while the creature loses one turn and acts in the next, and the slowing is over. The frozen task fixes this wording, so the author was right to leave it. It is a defect the task mandates, and changing it needs the human's word. It fits from the first rank of „Dłuższy szron” on.

### Out of scope

- **O1. Las — wataha II against its opener on other seeds.** The author reports 46.9 % against 46.5 % on seeds 501–1500, on `main` without this task too, set by a program that casts neither new spell. By D-448 a map must be harder than its opener, so the pass on seeds 1–500 rests on a narrow margin (44 % against 46.6 %). I did not repeat the measurement. Curing it needs a map's number or a reference program, which the task may not change.

## Entries `main` brought that bear on the parts this task touches

| Entry | Bearing | Verdict |
|---|---|---|
| D-448 | The rule the fix answers, cited in the new *Rationale* of D-582. `main` only adds „work done on the map” to the new rules a map may bring; the comparison with the opener is unchanged | The citation holds |
| D-136, D-131 | Pieces made on a map count while the character has them, so a fight that wears or breaks one matters | `made-here-kept.test.mjs` holds both cases; the result of a fight copies each piece with its mark |
| D-469, D-484, D-474, D-23 | Counted items made on a map, and which piece goes first | The cord is the only counted item a map can ask for, and no fight takes it. The comment at `MadeHereKind` in `data/items.ts` says what a later counted item taken by combat would need |
| D-133, D-179, D-187, D-188, D-302, D-311, D-327, D-329, D-368, D-439, D-515; `trip-transfer`, `trip-plan-progress`; glossary: „order map”, „element that does not work in this version” | Trip plan, map pages, header, judging, words | No conflict found with the spells, their trees or the paragraph of a fight |

D-206, D-213, D-386 and D-548, which rule the saved game, were not changed by `main`. No invariant test was weakened: the tests of `save-version` and `saved-game-reader` gained cases for version 28.

## Declined to judge

- Whether „Szron” with no bought branch is worth casting: the task lets the cycle weaken it to 2 turns, and its acceptance condition asks only that each spell is best somewhere in S0 or S1. The author has put it before the human.
- `main`'s own commits: the handoff leaves them out.

## For the orchestrator

- The full `progression` has to end with every map passing. Nothing here replaces it.
- The frozen task still gives the old numbers of „Szron”: *To do* 2 (4 turns), *To do* 3 („4 tury → 6 tur”), the row of D-144 in *Decisions in play*, and the calculation in *Context* (36 health for 70 energy with „Zawsze → Szron; Zawsze → Żar; Zawsze → Iskra”). The request has to carry the new ones: 36 health now costs 100 energy and needs „Zawierucha”, and that simple program loses 48.

## Checks

All in a worktree of 4d842ba6 of my own, built there, one test file at a time. The `dist` of the reviewed worktree is older than the fix (it still holds 4 turns), so a test run there without a build reads the old number.

| Check | Result |
|---|---|
| `git rev-parse` of `.the-way` against the gitlink | equal, 49639a42 |
| `npm run build`, `npm run typecheck` | exit 0, exit 0 |
| `node --test` on `effect-spells`, `effect-branches`, `suppression-effects`, `saved-game-spells-cast`, `spells-data` (`tests/sim`), `spell-trees` (`tests/view`) | exit 0 each |
| `node --test` on `carried-versions`, `carried-fields`, `carried-combat-set`, `carried-save`, `saved-game`, `saved-game-spells`, `saved-game-pieces`, `saved-game-made-here`, `combat-effects` (`tests/sim`) | exit 0 each |
| Turns of „Szron” broken to 1, 3 and 4 in `dist` | five of the six moved files fail each time |
| Two ranks of „Dłuższy szron” broken to 5 turns in `dist` | `effect-branches` passes (M1); `spells-data` and `suppression-effects` fail |
| `DOCUMENT_OF_28` against the full document of `main` at 7abc3c23, and 24–27 against `main`'s | equal |
| **Carrying** (scratch script): the documents of 27 and 28 carried and compared field by field | Every skill, rank and program is kept (programs start at content revision 0, D-442), and so are completed maps, solved maps, resurrection uses, pace, hints and picks. Nothing leaves the Understanding. The packs of the run and the loop reach the chest, no mark of a made piece stays, `lost` and `emptiedTrees` are empty, and the result loads back under 29. The other differences are the runs and loops that end, and the counters of the new game |
| Bear in S1, by a model I wrote from the task's numbers, over every sequence of the four spells | Matches the author: neither 60/90, without „Szron” 48/85, without „Żar” 48/90, both 36/100 (health/energy). With 4 turns it gives the old 36/70 |
| The same fight on the game's own code | The author's best program: 36 for 100. The simple program: 48 for 100 |
| `foundation_check.py` | exit 0, 0 errors |
| `git diff --check e07f6542 4d842ba6`; Prettier on the changed TS, TSX and MJS | clean |

**Not run, by the handoff:** the full gate, `progression`, browser tests. **Not run, my choice:** mutation testing with StrykerJS (the fix changes data alone and the merge one constant; I broke the numbers by hand), `check_instructions.py`, and the bear in S0, the fox and the wolf of the fight calculation.

No check command ran longer than 15 minutes.

## Reach beyond the dispatch

- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-saved-game.md`: `AGENTS.md` asks for them before a review of tests and code, and the merge raises the version.
- D-425, D-206, D-448, D-548 in `foundations/decisions.md`: the size of `saved-game.ts` (an exception by D-425), the carrying, and the rule the fix answers.
- `.the-way/task-cycle/review/fix.md` and part of `.the-way/task-cycle/change/SKILL.md`: how a fix is reviewed and how the search for other places is made.

## Working copies

`.runs/review-final/` in the worktree `skutki-w-walce-i-czary-s29`, with a git worktree `tree` and scratch scripts: removed.

## Unread material

- `task.md`: read in its lines on „Szron”, the saved game and the measurement, not whole.
- D-582 and D-581: read in the fix's diff and in search lines, not whole.
- The entries `main` changed: read as the diff, some long lines cut, not whole.
- D-425, D-448: long *Rationale* and *Rejected* lines cut.

## Searches not found or unclear

- There is no findings file for the fix: it answers a failed measurement. I took that measurement and the task's *To do* 6 in its place.
