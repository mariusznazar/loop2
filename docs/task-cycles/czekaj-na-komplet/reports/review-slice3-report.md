PASS b49f332a42b3000553b9568aef6c49b28467598e

# Review of slice 3: the trip plan holds the switch

Range `3678c6639..b49f332a4`, one commit. No blocking, Minor or out-of-scope finding.

## Findings

None.

What was checked against the slice's Goal, the task and D-179, D-180, D-182, D-206, D-213, D-442:

- The check of a program (`src/browser/sim/program-check.ts`, `checkTripPlan`) admits `waitForAll` only as `true` and keeps it; a plan without the key gains none. An inherited key is not read. The refusal message takes an object or an array as a word, so no document value makes it throw.
- A camp program with the switch is refused (`fitsCamp`); the reader of older saves drops it from a camp program.
- The reader (`src/browser/sim/carried-programs.ts`, `carriedTripPlan`) keeps `true` in a map program, gives a program without the key none, and loses a map program with any other value, as D-206 gives for a bad value.
- Crafted input (probe below): nine values of the key, in a document of the current version and of version 37. The load answers `shape` or `version` to every one but `true` at the current version, the reader throws on none, and the state it gives loads again (`saved-game-reader`). An own `__proto__` key in place of the switch is refused by the load.
- A copy, the content revision, the fingerprint of a judging, the reduced program of a run or a loop (`programInRepertoire`), the run copy and base read by `carried-outings.ts`, the screen's edit of a list (`view/trip-plan.tsx`) and the balance instrument's rewrites of a plan all take or spread the whole `tripPlan`; no other place in `src/` or `balance/` found that builds a plan from its two lists and would drop the key, besides the check and the reader changed here.
- Tests: `tests/sim/wait-switch.test.mjs` states its expected values itself and covers the refusal, the camp refusal, the reader's three answers, the copy and load, the revision and fingerprint, and a new program. The one changed existing assertion (`tests/sim/camp-programs.test.mjs`, the version number for `SAVED_GAME_VERSION`) is what the slice's Goal orders.
- Guidelines: the key stands in the list of optional keys of `guidelines/coding-saved-game.md`; the reader uses the shared checks of `document-checks.ts`; comments give reasons.
- Reserved choice: none. User interface: none changed; the executor's "no walk" agrees with the diff.

## Declined to judge

- `SAVED_GAME_VERSION` stays 38 while the shape of `TripPlan` changes, and the full document of the current version does not yet hold the key, against "Wersja podnoszona razem z kształtem" of `guidelines/coding-saved-game.md` and D-206: out of this slice, Slice 9 of the plan raises the version, keeps the version 38 document and puts the switch into the current one. The branch must not be merged without it.
- The switch on the screen, „czeka na komplet” in the folded line and what the switch does to a start: later slices of the plan; nothing in this range can set it.

## Checks

| Check | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2` on wait-switch, program, camp-programs, carried-programs, content-revision, judging-record, trip, saved-game, carried-versions, carried-outings (`tests/sim/`) | 341 of 341 passed, 0 failed |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx eslint` on the four source files and two test files | exit 0 |
| `npx prettier --check` on the same files | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | exit 0, nothing over a threshold |
| `git diff --check 3678c6639..b49f332a4` | exit 0 |
| `git -C .the-way rev-parse HEAD` against the gitlink | equal, `bc3ad67e` |
| Probe: a saved document with `"waitForAll"` set in turn to `true`, `false`, `0`, `"true"`, `null`, `{}`, `[{"toString":null,"valueOf":null}]`, `{"toString":1,"valueOf":1}`, `{"__proto__":{"waitForAll":true}}`, read by `loadSavedGame` and `carriedSave`, the carried state saved and loaded again | exit 0, as described under Findings |

Not run: the full gate, `tests/quality` and mutation testing (the cycle's run and the review of the whole change).

## Reach beyond the dispatch

- `plan.md`: searched for the version and `waitForAll`; read the table "Choices" and the Goal of Slice 9, to see whether the missing raise of the version has an owner.
- `src/browser/sim/` (`gone-parts.ts`, `judging-record.ts`, `programs.ts`, `loop.ts`, `judging.ts`, `game.ts`, `saved-game.ts`, `carried-outings.ts`, `carried-save.ts`, `understanding.ts`, `camp-pick.ts`, `document-checks.ts`), `src/browser/view/` and `balance/` (search hits and passages): to find places that could drop the key or read it wrongly.

## Working copies

`.runs/review-slice3/` held the probe `probe.mjs`; removed. No worktree or clone. The build wrote the ignored `dist/` of the task's worktree, and its log stands in the session's scratch directory (`a file outside the repository`). `git status` is clean.

## Unread material

none

## Searches not found or unclear

none
