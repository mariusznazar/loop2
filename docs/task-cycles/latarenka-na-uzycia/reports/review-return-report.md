PASS b2a2f6bca1b3ac29740593c2058fd96bfcf86b85

Review of the return step (`0b374c7a8..26d390ef9`) and of the merge of the target branch (`b2a2f6bca`, parents `26d390ef9` and `9095da09d`).

## Critical

none

## Important

none

## Minor

1. **D-469, *Verification* (`foundations/decisions.md`, the entry's pair of examples): the part it calls unchecked is in fact held by tests that lack its line `decision:`.** The return step left the pair to stand "only for the parts no test holds" (its commit message). It names „Naostrz” and „Załataj” offering no lantern, and „Naostrz” giving a lantern uses back. A lantern row given any of the four marks fails a test today:
   - `sharpen`: `tests/sim/mending.test.mjs:224-227`, the exact list of marked items and of targets;
   - `patch`: `tests/sim/mending.test.mjs:429`, the exact list of targets;
   - `repair`: `tests/sim/actions.test.mjs:625`, the exact list of targets;
   - `binding`: `tests/sim/catalog-loot-weapons.test.mjs:167`, only a weapon carries the mark.

   Evidence: the probe under "Checks". Why it matters: an agent is sent to compare by hand what the gate already holds. Why only Minor: by `.the-way/elements/decisions/template.md`, "Verification", a test counts only by its line `decision:`, and none quotes "The lantern is a tool kept piece by piece, and the data mark it neither …", so the entry follows its form, no reader acts wrongly by it, and no part loses its check. Repair: lines `decision:` with that sentence at those tests, and the lantern taken out of *Verification* with the pair. The statement is older than this range: the base says it too.

## Return step, what was checked

- The range changes only the two pairs of examples; no binding sentence, no code, no test.
- D-469, the removed examples stand for parts that tests hold with a line `decision:`: kept piece by piece (`pieces.test.mjs:60`, `data.test.mjs:1755`), numbers of its own (`data.test.mjs:1678`), no shortening (`extraction-tools.test.mjs:44` and `:63`). Opened: they hold it.
- D-476, the removed examples: the numbers drawn by one mechanism are held by `pieces.test.mjs:268`, the first tool left at a meeting by `first-tools.test.mjs:68`. The remaining pair names just the part *Verification* calls unchecked, that nothing else gives a piece. Correct.
- Each of the nine rows of *Settlements to record* goes to a place the report of the return step names; no missing entry found within this range.
- The author's judgment that no walk through the running product is due agrees with the range, which changes text of the foundation alone.

## Merge, what was checked

- The tree of the merge commit equals the tree of an automatic merge of its parents (`29d3f6116`), so it holds no hand edit.
- `foundations/decisions.md`: `main` changed D-413 and D-950 and added D-1100; the task changed other entries and added D-1110 and D-1111. No entry is changed by both and no number collides. D-1100 (the window of the large map) says nothing of a lantern, a flint, a first tool or a meeting, and no entry of the task speaks of the drawing of the map. D-1100 leaves the window open at a discovery, and D-1019 shows the window of a met archetype at one: this meeting of the two is wholly on `main`, the task changes only the words inside the second window.
- Code: no file under `src/` or `tests/` is changed by both sides. The files of `main` take the whole game state and read none of the fields the task adds or removes; the whole builds with its type check. No reader of saved games is changed by `main`, so the merge moves no trust boundary.
- No use of what the task removed (`burning-pieces`, `lanternWentOut`, `lanternMinutes`, `lamp`, „/360”) is left or came in with `main`; the one hit, „360 minut …” in `src/browser/sim/data/maps.ts:553`, is the condition of a map.
- Guidelines: the sides changed different files (`coding-simulation-module.md`; `styleguide-browser-view.md` and `testing.md`) and do not contradict each other. The new rule of the balance skill on ordering a measurement changes nothing for this task, which adds no map.

## Declined to judge

- The change of `main` itself (the look and behaviour of the large map, the CI file): reviewed in its own requests.
- The breastplate named in the same sentence of D-469's *Verification*: not of this task.

## Checks

- `git merge-tree --write-tree 26d390ef9 origin/main` and `git rev-parse HEAD^{tree}`: the same tree; exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn, exit 0.
- `node scripts/build.mjs` at HEAD: exit 0.
- `node --test --test-concurrency=2` on 16 files: `tests/view/` map-window, world-area, world-goods, world-goods-look, lantern-words, tutorial-archetype-window; `tests/sim/` first-tools, lantern, lantern-fire, camp-lantern, pieces, extraction-tools, mending, data, catalog-loot-weapons, actions: 292 passed, 0 failed, 0 skipped. Free memory before: 16.9 GB.
- Probe of finding 1, on a copy of `dist` and `tests/sim`: in `dist/browser/sim/data/items.js` the row `lantern` given, one at a time, `sharpen: { uses: { item: "stone", count: 1 }, wear: 5 }`, `patch: { uses: { item: "fiber", count: 2 }, minutes: 5 }`, `repair: { uses: { item: "rope", count: 1 }, blows: 5 }`, `binding: true`; then `node --test tests/sim/mending.test.mjs tests/sim/actions.test.mjs tests/sim/catalog-loot-weapons.test.mjs`. Unchanged copy: 73 passed. Each of the four changes: 1 failed, the test named in the finding. The same probe of the breastplate did not apply its change and gives no result.
- Not run: the full gate, `tests/quality` (formatting and lint) and the tests of the browser, left to CI as the handoff gives; so the merged state is unverified by them.
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, "Verification": when a test counts as holding a sentence.
- `.the-way/foundations/decisions.md`, WAY-364 and WAY-419: the grade of finding 1.
- The tests named above, to see what they hold.

## Working copies

`.runs/review-return/` (a copy of `dist` and `tests/sim`): removed. `dist/` of the worktree was rebuilt at HEAD by the product's own build.

## Unread material

The diff of `main` for `.github/workflows/tests.yml`, `tests/quality/test_ci_workflow.py`, `tests/invariants/test_account_server_typecheck.py` and the end of `guidelines/testing.md`, `run-screen.tsx`, `world-area.tsx` and the tests of the view: read by the list of files, by search or in part only, since the task touches none of them. `whole_change.md` and `fix.md` are not for this review.

## Searches not found or unclear

none
