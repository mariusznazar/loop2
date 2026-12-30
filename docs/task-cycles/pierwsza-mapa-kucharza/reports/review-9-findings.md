# Findings of the review of slice 9 — to fix

## Important

### I-1. The loop case lays those fed on a map the loop does not run on

- **Place:** `tests/sim/feed.test.mjs:280-297`, "a loop on a map with those fed reveals nothing".
- **What is wrong:** `fedTest` lays `fed` on `MAPS.forest`, but the case starts the loop on `forestEdge`. The map run of the loop holds no one fed.
- **Why it matters:** the slice's *Goal* requires test-first that none of the three discoveries of the first minute happens in a loop. This case runs a loop on an ordinary map, so it cannot fail for anything that concerns those fed. A loop that brought „Idź — wędrowcy”, „Nakarm” and „Sytość wędrowców” on a map with those fed would pass it.
- **Evidence:** probe `reports/review-9-probe-loop.mjs` (run from the worktree root after `npm run build`). Output:
  - `fed laid on forest: loop map forestEdge, minute 2, fed null, understanding unchanged true`
  - `fed laid on forestEdge: loop map forestEdge, minute 2, fed [{"satiety":98.8,...},{"satiety":98.8,...}], understanding unchanged true`
- The second line shows that the behaviour itself holds, and that laying those fed on `forestEdge` in this case (`withLaidMap("forestEdge", ...)`) is enough. A precondition such as `assert.ok(passed.loops[1].run.fed)` would keep it from going hollow again.

