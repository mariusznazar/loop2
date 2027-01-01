FAIL 629c72ab73f8b43da3b38807cd22be73ea3233cc

Review of the fix, range e2c6b258c..629c72ab7 (commits 6b9715a89, 629c72ab7). `git rev-parse HEAD` in the task worktree gave the head above. 1 blocking finding, 1 Minor, both new in the fix.

## Findings

### Critical

none

### Important

#### N1. D-128 still requires the mark the fix removed (blocking, in scope; new in 6b9715a89)

- **Place:** `foundations/decisions.md:9719`, D-128, binding sentence: "An action that no event reveals yet has none there either and is marked so, and the Understanding of a new game does not hold it." The same sentence is cited by `tests/sim/camp-walk.test.mjs:108`.
- **What is wrong:** "there" is the data beside the action, as the first paragraph of D-128 says. The mark was `notRevealedYet: true` in the row of `walkToCamp` in `src/browser/sim/data/actions.ts`, the only such mark. The fix deletes it, so nothing in the data marks the action any more; what keeps it out of a new game is the list in `src/browser/sim/journey-opening.ts`. The entry now states something the code does not do. The sentence also covers actions only, while the list now holds conditions back too.
- **Why it matters:** an agent that adds an action or a condition for the journeys (the next task of the plan) and follows D-128 would look for the mark or bring it back, which is the two-place entry that finding 1 removed. By the method, an entry whose content does not agree with the code is Important (WAY-263, WAY-364), and a place that still states what the fix altered belongs to the fix, also outside its diff (WAY-420).
- **The fix report** says "D-118 and D-128 still hold". For D-118 that is right. For D-128 it is right only for the last part of the sentence (a new game does not hold it), and the cited test checks that part alone, so it passes.
- **Share of mine:** my finding 1 proposed that the mark "may then go" and did not name this sentence. The code is right; the entry has to follow it.
- **Possible fix:** change no code. Alter the sentence of D-128 so that it says what holds now, for example that an action or a condition that no event reveals and the journeys teach has none there either, stands on the list of what the journeys teach, and is not held by the Understanding of a new game. Then update the `decision:` line of `tests/sim/camp-walk.test.mjs:108`, and consider the same line on the new test in `tests/sim/journey-opening.test.mjs:158`, which holds the part about the list. A binding sentence changes, so it goes by the product's skill for decisions.

### Minor

#### N2. The comment on a condition's `revealedBy` was not updated with the one on an action's

- **Place:** `src/browser/sim/data/conditions.ts:43-46`: "absent for a condition known from the start of a new game."
- **What is wrong:** since the fix, a condition on the list of the journeys also has no `revealedBy` and is not known from the start. The fix added that case to the twin comment in `data/actions.ts:105-108` and not here. No such condition exists today, so nobody is misled about a present one. Slice: the fix itself.

## The findings of the findings file

1. **Fixed.** `newUnderstanding` leaves out what `JOURNEY_LESSONS` names, actions and conditions. My probe on the built head, with one action and one condition that no event reveals added to the list and nothing else changed: a new game holds `[always]` / `[explore]`, and the solving of „Las — głębiej” announces `probeCondition`, `walkToCamp` and `probeAction`. Before the fix the new game held both. The new test uses `explore` and `always`, which no event reveals, so it exercises the case the old tests missed. A new game of today is unchanged: `data.test.mjs` still requires exactly `["explore"]`. No caller passes an argument by accident: every call in `src` is `newUnderstanding()`. No import circle.
2. **Fixed.** The test carries the `decision: D-310` line with the sentence as the entry has it, and the test holds its parts: both reasons, actions and a condition. *Verification* no longer names that part as unchecked and its pair is gone; what it still names as unchecked is unaltered.
3. **Fixed.** The comment says an added entry is held by no new game; the code makes it true with no data row to change.
4. **Fixed.** The header comment of `tests/view/journey-scene.test.mjs` is wrapped as its neighbours are.

None was contested.

## Trust boundary

`saved-game.ts` is not in the fix diff. It builds from `newUnderstanding()`, whose result for the game's own list is the same as before; its focused tests pass.

## Parts of binding sentences altered by the fix (WAY-419)

None was altered. D-310 lost only an unchecked part that a test now holds.

## Declined to judge

- Conditions of the list against `tests/sim/data.test.mjs`, which wants a row of its table for every condition but `always`: whoever adds one that no event reveals names it in that test, as `walkToCamp` is named. This is the expected update of a test that lists the data, not a second entry in the product.

## Note for the orchestrator, outside the fix

The GitHub run 53115361659, on the earlier commit d8d39a687, ended as **failed**: part 1, `tests/invariants/test_application_build_drawings.py`, `test_game_code_importing_a_page_module_stops_the_build_by_its_name`. The stated cause is that `npm run build` in its temporary copy did not end within 300 s; no assertion about the code failed. I did not find why it took so long and do not call it a chance failure. The head under review has no run of its own that I saw, so the full run before the merge has to show this test passing.

## Checks

In a detached worktree of 629c72ab7, exit codes read directly:

- `npm run build` (through heavy.py): 0
- `npm run typecheck`: 0
- `node tests/sim/probe-lesson.mjs` (copy of `review-whole-probe-lesson.mjs`, unchanged): 0, output as under finding 1
- `node --test --test-concurrency=2` (through heavy.py) on `tests/sim/` `journey-opening`, `data`, `map-recipe`, `reset-scope`, `repertoire`, `completed-understanding`, `saved-game`, `import-cycles`, `unusable-rules` and `tests/view/` `journey-picks`, `journey-scene`: 0, 331 of 331 pass
- `python -B .the-way/elements/common/foundation_check.py`: 0, 0 errors (it does not compare the meaning of an entry with the code, so it does not see N1)
- ESLint on the changed `.ts` and test files but `journey-scene.test.mjs`: 0
- Prettier `--check` on all changed `.ts` and test files: 0

By reading: `git grep` for `notRevealedYet` (no match left), for the callers of `newUnderstanding`, for `revealedBy` in `src`, `balance`, `scripts`, and for "marked so", "no event reveals", "no revealing event" in `foundations`, `guidelines`, `src`, `tests`, `.claude`. The author's search used "no revealedBy" and "mark … journey", which do not match the sentence of D-128.

Not run: the before/after comparison (`sweep`), which the orchestrator repeats; the full suite, which runs before the merge; mutation testing, which the product does not run for a fix.

Checks longer than 15 minutes: none.

## Reach beyond the dispatch

none. I read the log of the GitHub run with `gh run view`.

## Working copies

`.runs/review-whole/head` (detached worktree with a junction to `node_modules`) and its parent directory with logs: removed. The task worktree is clean and at the reviewed head.

## Unread material

None of the findings file, the fix report, `fix.md` or the diff.

## Searches not found or unclear

none
