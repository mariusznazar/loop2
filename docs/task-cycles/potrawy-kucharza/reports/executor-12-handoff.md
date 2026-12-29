# Handoff — executor-12

Stage: a slice, or the retry of a slice. Slice 12 of the plan.
Agent directory for working copies: .runs/executor-12/
Method: .the-way/task-cycle/change/SKILL.md (read it whole; your variant is „a slice, or the retry of a slice”).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Report path: .runs/task-cycles/potrawy-kucharza/reports/executor-12-report.md — the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
Commit your work by path, with messages in English in the form of the repository's commits. Do not commit anything under .runs/.
The worktree has `npm ci` to be run where node_modules is missing, in the background through the shared queue.

The walk of this slice runs the product as .the-way/task-cycle/change/walkthrough.md gives. Browser: one at a time, headless, only with at least 6 GB of memory free. No limit on test runs holds back the walk.

## Your section of the plan (word for word; .runs/task-cycles/potrawy-kucharza/plan.md)

### Slice 12 — the documents of the new save version

- **Goal:** The tests hold a whole document of the current version, 40, with everything this change added to it: both things and both actions in the lists that name every one, the skill `cooking`, the condition `dishBelow`, a working dish in a map run and at the camp, a campfire with embers and the camp's embers, and the states of the generator `cooking`. The whole document of version 39, as main wrote it after PR 290, stands apart and is carried into the game, with a test of its own that every one of its fields is carried or named as passed over; the fields that the carrying passes over, the camp's dish, its embers and its generator among them, stand in the list of such fields. The register of names holds the condition `dishBelow`. Version 40 is not merged, so its document may still be written again within this task without another raise, with the comment the guideline asks for above it. Every test file that Slices 2, 9, 10 and 11 left failing over the save passes.
- **From the merge of main:** beside the documents, hand-built camps, run records and backpacks in `saved-game.test.mjs` and `saved-game-camp.test.mjs` lack the new cooking fields and kinds (merge-report.md, „Tests still failing”); 19 tests failed there with the documents patched. The comment at `tests/sim/saved-game.test.mjs:322` names 39 as current. The docstring of `carriedCamp` in `src/browser/sim/carried-save.ts` does not name the embers and the dish it passes over.
- **From the review of the merge:** `saved-game-documents.mjs`, the `CAMP` of `saved-game-camp.test.mjs`, `MINUTES_BY_ACTION` and the hand-built backpack of the gear-edges test of `saved-game.test.mjs` have to be updated too.
- **Change:** `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/saved-game-camp.test.mjs` · `tests/sim/saved-game-meal.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-fields-fixture.mjs` · `tests/sim/carried-document-39.mjs` · `tests/sim/carried-fields-39.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/saved-game-documents.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game.test.mjs:92-350` the document of the current version · `tests/sim/saved-game.test.mjs:830-1167` documents built on it · `tests/sim/carried-document-37.mjs:1-60` a whole document of an older version · `tests/sim/carried-fields-37.test.mjs` · `tests/sim/carried-fields-versions.test.mjs` · `foundations/invariants.md:1078-1086` save-version · `foundations/invariants.md:1428-1436` saved-game-reader · `foundations/invariants.md:1438-1446` former-identifiers
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`; `node --test --test-concurrency=2 tests/sim/saved-game.test.mjs tests/sim/saved-game-camp.test.mjs tests/sim/saved-game-meal.test.mjs tests/sim/saved-game-extracted-here.test.mjs tests/sim/saved-game-made-here.test.mjs tests/sim/saved-game-dish.test.mjs tests/sim/enchanted-piece.test.mjs tests/sim/furnace-walk.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-fields-versions.test.mjs tests/sim/carried-fields-39.test.mjs tests/sim/former-names.test.mjs tests/sim/carried-save.test.mjs`, through the queue; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 10 and 11

## Current ranges of the foundation entries (where they differ from the section's, these hold)

- save-version — `foundations/invariants.md:1078-1086`
- saved-game-reader — `foundations/invariants.md:1428-1436`
- former-identifiers — `foundations/invariants.md:1438-1446`

The task document is .runs/task-cycles/potrawy-kucharza/task.md; read the passages your *Read* names there.
