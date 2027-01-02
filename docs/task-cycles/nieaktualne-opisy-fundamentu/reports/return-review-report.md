PASS c3a1bb594f89f7d13c6aff7b66d1e629e3dbe51c

Range `72d43fa67..c3a1bb594`: one commit, `foundations/decisions.md`, only the field *Verification* of D-05 and of D-439.

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. `foundations/decisions.md:208`, D-05, the example `violates:`. A second process in the loop2 container that listens is already refused by the invariant `loop2-one-serving-process`: `tests/invariants/test_loop2_one_serving_process_container.py` asserts exactly one listening process before the requests, and `tests/invariants/test_loop2_one_serving_process.py` refuses a listener on another port in the tree of `npm start`. The decisions template wants the pair only for the part no test holds. An example of that part alone would be, for instance, the report of a browser failure sent to a service outside the loop2 container. No consequence beyond a check made twice: the example does break the decision.
2. `foundations/decisions.md:16455`, D-439, "No invariant and no test checks the gear the twelve runs start with". The words stood before the range, which kept them while it rewrote the sentence. `tests/sim/weapon-wear-runs.test.mjs:476` judges a character with a club in its main hand and needs the club's blows in some seed, so a judging with an empty hand would fail there. That test cites D-439 only for the counts of blows, and a test counts only by its line `decision:`, so the sentence follows the template. It says less than the tests hold, never more.

## What I checked in the two entries

- **D-05.** The code does what the sentence says: `src/server/app.ts` mounts the account routes (the browser failure report among them), the save routes, `ownerRoutes` and the static files on one Express application, and `src/server/main.ts` starts one listener. The invariant names only the built game and account and save requests, and its tests send only unmatched `/api/` paths. `tests/transport.test.mjs` and `tests/owner-routes.test.mjs` do reach the routes on one application, but no test has a line `decision: D-05`, so by the template the part reads as unchecked and the new words are right.
- **D-439.** The judging passes the character's own `wear`, `gear` and `gearPieces` and reads nothing of a map run in progress (`src/browser/sim/judging.ts`), as the sentence says. `tests/sim/weapon-wear-runs.test.mjs:476` has no map run. `tests/sim/judging.test.mjs`, "a character in an earning loop or in the manual map run is judged as one outside both", and `tests/sim/gear-transfer.test.mjs`, "a judging takes nothing of the gear or the chest", have a manual map run only at its start, where its counts equal the character's, so neither tells the two apart. The new words and the new example are right.
- WAY-419: on the target branch's side neither part had a test or a pair that the change took away, so naming it unchecked with a pair of examples is enough.
- Other places: the *Rationale* of D-05 names the same four groups of routes. A search of `foundations/`, `guidelines/`, `src/` and `.claude/skills/` for the two sentences found no place that says otherwise.
- The report's table: I read *Verification* of D-44, D-128, D-192, D-331, D-338, D-346, D-383, D-407, D-421, D-491, D-502, D-518, D-528 and D-529. Each names the part the table calls unchecked, or, for D-421, leaves the whole decision to an agent's comparison. The settlements of rows 1 and 2 stand where the report says.

## Findings the step took over

none

## Declined to judge

- The report's list "Left uncorrected, for the request": none of it is in the range, and the report carries it to the request.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `git diff --check 72d43fa67..c3a1bb594`: exit 0.
- `git rev-parse HEAD`: the head of the range; the tree is clean; `.the-way` stands on the pinned commit; `.runs/return` is gone.
- No test ran, as the handoff says: what tests hold is read from their code. I made no mutation.

## Reaches beyond the dispatch

- `foundations/invariants.md`: `loop2-one-serving-process`, `loop2-api-error-route`, `owner-panel-authorization`, `browser-failure-report`, to see what they hold.
- The tests and source files named above, to check the claim "no test".
- `.the-way/elements/decisions/template.md`, the passages on *Verification*, for its form.
- *Verification* of the fourteen decisions named above, to sample the report's table.

## Working copies

none

## Unread material

- `task.md`: read to the middle of "Sekcja G, lista pierwsza", with the rows of D-05 and D-439; the rest of the section G lists was not read.

## Searches not found or unclear

none
