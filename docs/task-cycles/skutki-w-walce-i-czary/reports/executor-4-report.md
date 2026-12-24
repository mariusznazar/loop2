# Report — executor of slice 4

**Status:** done with concerns (one concern: the `progression` measurement that `guidelines/coding-simulation-module.md` asks of a move was not run; see "Checks not run").

## Commits

- `5ca4675b` refactor: the kinds of a branch's effect and the units of its value stand in branch-effects.ts (slice 4, D-425)

## Files changed (added / removed)

- `src/browser/sim/data/branch-effects.ts` 109 / 0 (new)
- `src/browser/sim/data/skills.ts` 10 / 104
- `src/browser/sim/skills.ts` 1 / 1
- `src/browser/sim/spells.ts` 2 / 1
- `src/browser/sim/data/items.ts` 1 / 1
- `src/browser/sim/data/resources.ts` 1 / 1
- `guidelines/coding-content-data.md` 1 / 0

## Checks

| Command | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 (2 tests) |
| `npm test -- tests/sim/skills.test.mjs` | 0 (27 pass) |
| `npm test -- tests/sim/tiers.test.mjs` | 0 (6 pass) |
| `npm test -- tests/sim/counter.test.mjs` | 0 (10 pass) |
| `npm test -- tests/view/character-skills.test.mjs` | 0 (18 pass) |
| `npm test -- tests/view/knowledge-trees.test.mjs` | 0 (9 pass) |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 (0 errors) |
| `npx prettier --write` on the six TS files | all reported unchanged |
| `node probe.mjs` (own-work check, below) | 0 |

`npx prettier --check guidelines/coding-content-data.md` warns about that file. Markdown is outside the Prettier scope of D-32, and I did not reformat it; I did not check whether the base warns too.

No test was written first: a move with no change of behaviour names no new failing test.

## Checks not run

- Full suite: not this stage's (WAY-160).
- Full `progression` measurement before and after. `guidelines/coding-simulation-module.md`, "When to read", says that a change of the simulation that should not change gameplay, moving code between files among them, proves it by an identical result of the full measurement. The plan's *Checks* of slice 4 do not name it, so I did not run it. In its place, the probe below shows that the data the simulation reads are equal to the base's; the other changed lines of code are imports of types and two comments. Whether the measurement is still owed (once for the cycle, for instance) is the orchestrator's to decide.

## Own-work check

- Requirement most at risk: "a move with no change of behaviour" — a unit constant bound to the wrong branch, or a value lost in the move.
- Check: transpiled `data/skills.ts` of the base (`7cf6e1e4`) and the new `data/skills.ts` with `data/branch-effects.ts`, and compared all exports with `util.isDeepStrictEqual`.
- Result: equal (`BRANCHES`, `SKILLS`, `MINIMUM_ACTION_MINUTES`, `PATROL_LIMIT`; 57 branches), exit 0.

## Behaviour a user sees

None changes: types, constants and comments move or change; the probe shows the data equal. No walk.

## Reach beyond the dispatch

- `src/browser/view/combat-line.ts` around line 185: read how the instrumental is written, to word the two comments.
- `foundations/part_map.md`: searched for how `src/browser/sim/` is claimed (`src/browser/sim/**`, so the new file needs no entry).
- The personal rules `.ai/rules/scripts.md` and `.ai/rules/git.md` of the author, before the script and the commit.

## Working copies

- `.runs/executor-4/` in the worktree (edit script, base and new copies of the two data files, probe, test output log): removed. The edit script was first written by mistake into the session's scratch directory and moved from there into `.runs/executor-4/` before it ran, so nothing remains in the scratch directory.

## Other places that state what changed

Searched the files git tracks (without `.the-way`) for `BranchEffect`, `UnitForms`, the five unit constants, `data/skills.ts`, `instrumental` and "no sentence writes".

- Changed: imports in `src/browser/sim/skills.ts` and `src/browser/sim/spells.ts`; the table of files in `guidelines/coding-content-data.md`; the comments in `data/items.ts` and `data/resources.ts`.
- Nothing else states where these definitions stand. `balance/*.mjs` import `BRANCHES` and `SKILLS`, which stay in `data/skills.ts`.
- D-444 *Rationale* (`foundations/decisions.md:7559`) already says a sentence names the weapon by the instrumental.
- No code was taken over as a second copy: the definitions were moved.

## Choices

- `UnitForms` and the five constants went into `branch-effects.ts` and are now exported; the inline unit objects written inside single branches stay where they were, as they are no named constants. Cost if wrong: a few more lines in `skills.ts`.
- The new comment: "The instrumental of the name; the paragraph of a fight names the weapon of a blow by it."

## Unread material

- `foundations/decisions.md:914-931` (D-425): the output was cut by the tool; I read its body (the thresholds, the exceptions, the separate ESLint run, the scope), not the lines after *Relations*.
- Foundation entries row 7: read as copied in the handoff.

## Searches not found or unclear

- none
