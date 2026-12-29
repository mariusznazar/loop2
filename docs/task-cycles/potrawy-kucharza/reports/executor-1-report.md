# Report — executor-1, slice 1 (move the walk targets and the start of an activity out of two full files)

**Status:** done

## Files changed and commits

Commits on `task/potrawy-kucharza`: `9c84bc41d` (the slice, five files) and `d4013b2d3` (the guideline table rows, one file, outside the Change; see "Other places" below).

Slice commit `9c84bc41d` (refactor, by path, five files):

| File | Added | Removed | Note |
|---|---|---|---|
| `src/browser/sim/walk-targets.ts` | 75 | 0 | new |
| `src/browser/sim/activity-start.ts` | 134 | 0 | new |
| `src/browser/sim/program.ts` | 9 | 91 | walk functions cut out, four imports added from `walk-targets.js` |
| `src/browser/sim/run.ts` | 4 | 133 | `startActivity` cut out, `GameEvent` takes `ActivityStartedEvent` |
| `tests/sim/simulation-inputs.test.mjs` | 4 | 3 | the table and two calls point at `walk-targets.js` |

Total: 222 added, 205 removed (`git show --stat 9c84bc41d`).

What moved:
- `walk-targets.ts`: `nearestCampfireMinutes` (now exported, since `program.ts` calls it), `walkTarget`, `campfireTarget`, `furnaceTarget`, and the private `nearestByWalking`. Its functions take `WalkView`, a `Pick<MapRun, "tiles" | "character" | "campfires" | "furnace">` declared in this file. It imports no type of `program.ts`.
- `activity-start.ts`: `startActivity` (now exported) and the new type `ActivityStartedEvent`, the shape of the `activityStarted` event. `run.ts` takes it into `GameEvent` with `| ActivityStartedEvent`.
- Direction of imports: `program.ts` imports `walk-targets.ts`; `run.ts` imports `activity-start.ts`; `activity-start.ts` imports `program.ts` and `walk-targets.ts`. No file imports a file that imports it back. No file re-exports another's definitions.
- Unused imports removed from `program.ts` (`nearestTile`, `sameHex`, `actionMinutes`, `Hex`, `Tile`) and from `run.ts` (`campfireTarget`, `furnaceTarget`, `walkTarget`, `chooseActivity`, `actionMinutes`, `actionTarget`, `dataMinutes`, `CurrentActivity`).
- Line counts after the move (all lines, not the rule's count): `program.ts` 1039 → 971, `run.ts` 916 → 793. The size test passes (below).

Choices made: the walk functions take a named `WalkView` type instead of an inline `Pick` in each signature, so the shared shape is written once. Rejected: an inline `Pick` in each of the five signatures (repeats the same type five times).

## Checks (command and exit code)

| Check | Command | Result |
|---|---|---|
| Build | `npm run build` | exit 0 |
| Focused tests (9 files) | `node --test --test-concurrency=2 tests/sim/walk-target.test.mjs tests/sim/walk-feasibility.test.mjs tests/sim/furnace-walk.test.mjs tests/sim/simulation-inputs.test.mjs tests/sim/map-run-repeatability.test.mjs tests/sim/program-rule-pick.test.mjs tests/sim/world.test.mjs tests/sim/skills.test.mjs tests/sim/purity.test.mjs` | exit 0; 67 tests, 67 pass, 0 fail, 0 skipped |
| Function and file size | `python -B tests/quality/test_function_and_file_size.py` (through the queue) | exit 0, 2 tests OK |
| Lint of the changed files | `npx eslint` on the five files | exit 0, no problem |
| Format of the changed files | `npx prettier --write` on the five files | ran; `run.ts`, `program.ts`, `activity-start.ts` reformatted by it before the commit |
| No import of the moved names from `program.js` | `grep -rn "walkTarget\|campfireTarget\|furnaceTarget\|nearestCampfireMinutes\|startActivity" src tests balance scripts guidelines foundations` | none left; the only hits are the new files, their users in `program.ts`/`run.ts`, and the table in `simulation-inputs.test.mjs` |
| Sweep, `forestLairClub` | `npm run --silent balance -- sweep --map forestLair --program forestLairClub --seeds 1-500 --ranks secondSkin=1,strongerSpark=3,pressure=1 --gear mainHand=club,pocket1=bandage,pocket2=bandage,pocket3=bandage --chest stone=1 --out <side>/forestLairClub.json` | exit 0 on both sides |
| Sweep, `slopeFlintCamp` | `npm run --silent balance -- sweep --overlay .runs/executor-1/craftsman-slope.json --map slope --program slopeFlintCamp --seeds 1-500 --chest stone=1,stick=9,berry=5 --out <side>/slopeFlintCamp.json` | exit 0 on both sides |
| Proof | `cmp` of `before/forestLairClub.json` and `after/forestLairClub.json`; `cmp` of `before/slopeFlintCamp.json` and `after/slopeFlintCamp.json` | both identical (exit 0) |

Sides: `before` was run on the unchanged worktree at `dff88ca1a` (the simulation code of `e31111dfa` is the same; the only commit since the base is a docs commit). `after` ran on `9c84bc41d`. Files: `.runs/executor-1/before/` and `.runs/executor-1/after/`, each about 1.6 MB. The overlay is kept at `.runs/task-cycles/potrawy-kucharza/reports/executor-1-craftsman-slope.json`.

Time: each sweep took about a minute; no check ran longer than 15 minutes.

Not run:
- Slice 17's "plays all reference programs" — later slice.
- `npm test` — not run on this computer (cycle's rule); the full suite is the cycle's own run.

Added after the coordinator's message:
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (log `.runs/executor-1/foundation_check.log`), run after commit `d4013b2d3`.
- Mutation testing — the change is a move; the sweep proof stands in for it.

Test first: not applicable. This is a move with no behaviour change; the invariant tests (`simulation-inputs`, `function-and-file-size`, `purity`) were run and pass, and none is new or changed in its claim. The one test edit is the table key: `walkTarget` and `campfireTarget` moved from the `program.js` key to a `walk-targets.js` key, and the two calls read the new module. The test passes with them there, and it would fail if a name were left out of the table, because the run requires every table name to be called.

## The walk (`walkthrough.md`)

The handoff asks for a walk of the product in a browser. `walkthrough.md` says a change that only rebuilds code, with no change of what a user sees, has no walk, and the report gives one sentence why. Here: this change alters no screen, no answer, no command and no data the product shows, and the sweep proof shows the two reference programs play identically on 500 seeds. So no walk was run, and no browser was started. If the orchestrator wants a browser walk anyway, I can run one after the approval, one browser at a time, headless, with at least 6 GB free.

## Own-work check

- Requirement: behaviour does not change; the moved functions take only the parts they read; no file uses the other's definitions; every import points at the new place.
- Check: the sweep `cmp` pair above; the focused tests; the size test; the grep above; the import direction by reading the new files' import lists.
- Showed: both sweep outputs identical to the byte; all focused tests pass; no import of the moved names from `program.js`.

## Other places that state what changed

Search: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "sim/program\.ts|sim/run\.ts|program\.ts|run\.ts"` and the name grep above.

- `guidelines/coding-simulation-module.md`, section "Files of this kind": the table had no rows for `walk-targets.ts` and `activity-start.ts`. **Changed outside your Change**, as the coordinator directed: two rows added in alphabetical order (`activity-start.ts` after `action-targets.ts`, `walk-targets.ts` before `wear.ts`), both `copy` with `—`, in commit `d4013b2d3` (`docs: :memo: list the walk targets and the activity start in the simulation files table`, 2 insertions). Lines 81 and 92 still list `program.ts` and `run.ts`, which stay true.
- `src/browser/sim/combat-pieces.ts:3` and `src/browser/sim/landing.ts:3` mention `program.ts` and `run.ts` in comments. Their statements still hold (the program and the run are still in those files). Nothing changed there.
- No place in `foundations/` names the moved functions or their files.

Code taken over from existing code: none; the moves are whole functions with no copy left behind.

## Unread material

- The task document `.runs/task-cycles/potrawy-kucharza/task.md`: the handoff said to read only the passages its *Read* names. Those are foundation entries, which I read by range. I did not open the task document itself.
- `foundations/decisions.md:898-915` (D-425), `foundations/invariants.md` ranges (`function-and-file-size`, `simulation-inputs`, `simulation-isolation`, `walk-target`): read by the ranges given.
- `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`: read whole.
- `.claude/skills/loop2-balance/SKILL.md` lines 722-773: read.
- `.the-way/task-cycle/change/walkthrough.md`: read whole (above).

## Searches not found or unclear

- The handoff expects a browser walk of this slice; `walkthrough.md` says a pure rebuild has none. Unclear which the orchestrator wants. Stated above; not resolved here.
- Nothing else not found.

## Working copies

- `.runs/executor-1/` holds the sweep outputs (`before/`, `after/`), the overlay copy, and logs (`npm-ci.log`, `before.log`, `after.log`, `build.log`, `focused.log`). These are results, not worktrees; they stay and are ignored by git.
- No worktree, clone or script copy was made. The one worktree of the cycle is this one.

## Problems observed

- `npm ci` printed an npm audit notice (vulnerabilities reported by `npm audit`). Not checked against the audit rule (D-33) — that check is part of `npm test`, which was not run.
- The first `npm ci` attempt exited 0 without running, because the redirect target directory did not yet exist; the second attempt ran properly. The cause is my own ordering error, not the product.
