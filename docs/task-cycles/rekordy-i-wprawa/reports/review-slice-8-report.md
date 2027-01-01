PASS 3afcd52e589acd22d3182218855fedca3f7c68f7

# Review of slice 8, range 0b7ebb841..3afcd52e5

Blocking findings: none. Minor: 3. Out of scope: 0.

The product code does what the section of the plan and D-546, D-1530 and D-1531 require. The carrying pays the journey's practice (capped at the largest safe integer), raises both records, settles an unsettled death first, and pays nothing for a lost character. A reset passes no `returned` and neither pays nor raises. A gone skill of the journey's practice is named. The paid practice counts when the trees are judged, because `keptTrees` reads `closing.team`. Crafted input at the trust boundary threw in no case and broke no record order (probe below).

## Critical

None.

## Important

None.

## Minor

1. `tests/sim/closed-outings.test.mjs:303-304` — the marker and the test say opposite things.
   - The line `decision: D-546` now quotes "... with both records raised, its practice paid ...", while the test under it asserts that no practice is paid.
   - The test takes the reset path (`closedOutings` with three arguments). Its expectation comes from D-1530, "A reset (D-402) closes a journey as it closes a manual map run, with no practice and no record of a return."
   - The title ("... and no practice") does not say this is the reset, so a reader takes it for the carrying.

2. `src/browser/sim/carried-outings.ts:254-262` (`carriedTravel`) — a going journey of a version 50 or 51 document raises neither record.
   - The probe's document of 51 has the character at `{q: 2, r: -1}`, two tiles from the camp, and gives 0 and 0.
   - D-546 says without qualification "with both records raised", and D-1531 calls „Najdalej” the farthest the character has been from the camp.
   - The plan mandates the behaviour ("A record the document does not hold reads as 0"), and such a document holds no distance the journey reached. The position gives only a lower bound. The test at `tests/sim/carried-journey.test.mjs` states the 0 and 0 on purpose.
   - Released `main` wrote versions 50 and 51 only before `journey.farthest` existed, so a version 52 or later save is not affected.

3. `src/browser/sim/carried-closing.ts:480` — no test separates `journey.run?.characterId` from `gone.character.id`.
   - They differ only where a damaged document puts the journey's character also on a loop or on the manual run (`taken`, line 440). Passing the closing's number there would silently pay nothing and raise nothing, and every test of the slice would stay green.
   - The behaviour today is right: in the probe case "journey character also on a loop" both are paid and the records rise to 9 and 5.

## Declined to judge

- The D-1530 and D-1531 *Verification* lines at the head of the range did not name the tests this slice adds: a later commit on the branch (after the range) already names them.
- The two foundation check errors at the head of the range (`tests/view/journey-skills-tab.test.mjs:136-137`, D-492 and D-287): that file and those entries are not in the range, and `be956b653` with `bd04ce04e` repaired them. The check gives 0 errors on the worktree as it stands.
- `paidSkills` in `closed-outings.ts` repeats the shape of `paidPractice` in `skills.ts`: it differs on purpose by the cap.
- A practice key such as `__proto__` in a crafted journey is named to its own player as a lost skill: a loop's practice is read by the same function, and the behaviour is older than this slice.

## Checks

All in a detached worktree of `3afcd52e5`, unless said otherwise.

| Check | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2` on `carried-journey`, `closed-outings`, `reset-scope`, `carried-versions`, `carried-team`, `waiting-loop` (all `tests/sim/*.test.mjs`) | exit 0, 218 passed |
| `python .../heavy.py -- node --test --test-concurrency=2` on `carried-fields`, `carried-fields-52`, `carried-version-groups`, `carried-save`, `carried-outings` | exit 0, 86 passed |
| `node --test --test-concurrency=2 tests/sim/journey-practice.test.mjs` | 10 passed, 0 failed (the 2 failures the executor saw on its base do not show at this head) |
| `npx eslint --rule <max-lines-per-function 200, max-lines 800>` on the four changed source files and three of the test files (in the head worktree; the limit on a file does not bind tests) | no report |
| `npx prettier --check` on the changed files | clean |
| `npm run typecheck` | no error shown |
| `python -B .the-way/elements/common/foundation_check.py` at the head | exit 1, the 2 errors named under Declined to judge; 0 errors on the current worktree |
| Probe of crafted documents, `node ../probe.mjs` from the head worktree; script kept as `reports/review-slice-8-probe.mjs` | no throw for odd practice keys, distances, character numbers, journey shapes, a doubled character, or a character on journey and loop |

Read, not run: the diff of the tests, and the changed expectation "a carried journey takes no use of the resurrection", whose cause is D-546.

Not run: `carried-fields-50`, `carried-fields-51`, `carried-trees`, `carried-waiting-loop` (the executor reports them passed in its batch); the full set, the directories `tests/sim` and `tests/view`, `tests/quality` (limits of the user); mutation testing (not run in a slice's review, D-94); no walk in a browser.

### Long check

The batch of five files took about 19.5 minutes (`duration_ms` 1170760) with `--test-concurrency=2`, which is Node's switch for parallel files; it was held at 2 by the limits of the user. The number of cores used was not observed.

## Reaches beyond the dispatch

- `.the-way/task-cycle/review/SKILL.md`: the method.
- `src/browser/sim/journey-records.ts`, `closed-outings.ts`, `carried-outings.ts`, `carried-closing.ts` whole; parts of `carried-save.ts`, `carried-team.ts`, `saved-game.ts`, `skills.ts`, `former-names-lookup.ts`: to follow the values of a document into the load.
- `foundations/decisions.md` D-425 and the invariant `function-and-file-size`: the executor left the size rule unrun.
- `git log` of `main` for the saved game version that first held `journey.farthest`: finding 2.
- `plan.md`, by search for D-492 and D-287: whether the foundation errors belong to another slice.

Rows of the plan named by number whose words were missing from the handoff: none.

## Working copies

`.runs/review-slice-8/` held a detached worktree `head` (with junctions `node_modules` and `.the-way`), a probe script and logs. The junctions were removed first, then the worktree, then the directory. Nothing remains. The probe is kept in `reports/review-slice-8-probe.mjs`.

## Unread material

none. The passages of the task in the handoff; D-200, D-206, D-213, D-402, D-545, D-546, D-1450, D-1451, D-1530 and D-1531 and the invariants `save-version`, `death-settled-once`, `saved-game-reader` and `journey-practice`, each whole; the guideline files `coding.md`, `testing.md`, `coding-saved-game.md` and `coding-simulation-module.md`, each whole.

## Searches not found or unclear

None.
