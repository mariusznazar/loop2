FAIL 2aab6609d51aae47005dddd026db4a07da6a4f24

Range `7c87b2e14f434ed34bf33906f3baeb192337af1c..2aab6609d`. One author, no plan, so no slice is named.

## Critical

None.

## Important

**1. After the deletion of a condition the pick of the next one keeps the typed text or the clicked kind of the deleted one** (blocking, within the task)

- **Place:** `src/browser/view/rule-pick.tsx:259-260`, `ConditionTarget` with the key `condition.kind` alone; `src/browser/view/condition-field.tsx:758`, a row with the key `at`, its index; the state `typed` and `clicked` in `src/browser/view/thing-pick.tsx`.
- **What:** a rule holds two conditions „Zapas” in one list, a berry and then a spear. The player opens the berry, clicks the kind „Leczenie” or types „jag”, and deletes that row through „⋯” → „Usuń warunek”. The next row takes the same index and stands open. Both keys stay the same, so React keeps the state of the pick of the deleted condition.
- **Seen:** the open condition is the stock of a spear. After the click on a kind the pick shows „Leczenie” with „Opatrunek”, „Okład z ziół”. After the text the field holds „jag”, no kind is shown and the things are „Jagoda”, „Suszona jagoda”. The control, with nothing clicked or typed, shows „Broń” with the spear among its things, as it should.
- **Why it matters:** the task asks that on open the kind of the thing the rule holds is seen, and D-1018, which this change writes, says „when the pick opens, the kind of the thing the rule holds is shown”. The player sees a pick with no chosen cell and a search nobody typed for this condition. A click there changes the rule at once.
- **Evidence:** `reports/probe-deleted-condition.test.mjs`, 1 pass (the control), 2 fail. Copy it to `tests/view/` of a built worktree and run `node --test --test-concurrency=2 tests/view/probe-deleted-condition.test.mjs`.
- **A fix that would do:** make the pick start anew whenever another condition comes under it, not only another kind, with a test of the deletion. The state must still last through a pick of a thing in the same condition, as D-299 needs.

## Minor

**2. A test claims more than it checks.** `tests/view/thing-pick.test.mjs`, the case "after a change of the kind of the condition or of the action the field is empty and the kind of the held thing is shown" (about lines 280-303), asserts only `shownKinds().length === 1`, twice. A pick that opened on a wrong kind would pass. It should name the expected kind. The comment above it, "carried over to the pick of another condition or action", also names the fault of finding 1, which no case tries. Within the task.

**3. The new search field draws the icon mask by itself.** `src/browser/view/search-field.tsx:26-32` writes out the `span.icon-mask` with its `--icon`, which `IconMask` of `src/browser/view/controls/react-button.tsx` already draws. That one takes no class, so it would need one. Older local copies stand in `map-catalog.tsx` and `region-strips.tsx` (WAY-420). Below the threshold of size, structure only. Within the task.

**4. The credit of the magnifying glass names only half of its use.** `src/browser/view/credits.ts:415` gives the player „szukanie mapy albo zasobu”, while the icon now stands at the search of things of a rule too. The author's report names it. Within the task.

## Out of scope

**5. „Idź” on a thing that lies on no map (older than the change, by reading only).** The author reports that in a rule just added, with „Zapas” of an item that is no resource, such as the spear, a click on „Idź” throws `program: resource spear is not a resource of the map`. The code agrees: `actionOn` in `src/browser/view/action-suggestion.ts:53-60` casts the item to a resource, and `targetableResources` (`program-editor.ts:242-250`) returns it unfiltered for a kind the data do not narrow. The range does not touch either file. I did not reproduce it. It deserves a task of its own, since it stops the player's action with an error.

## Declined to judge

- Finding 5, for the reason given there.
- The other two local copies of the icon mask, in `map-catalog.tsx` and `region-strips.tsx`: older than the change.
- The size of `items.ts`: 986 lines in all, near the limit of 800 counted lines (about 775 by the author's count) but under it. A merge with a parallel change of the items could cross it; the reconciliation should run the size rule.

**Parts neither checked nor named:** none. D-299: each part of the search, the threshold, the picks of an action and of a condition and the deleted text have a case in `thing-pick.test.mjs` or `rule-pick-view.test.mjs`; the missing row of recent picks is named unchecked with a pair of examples. D-1018: the groups, the threshold, the row of kinds and the kind on open have cases, and "Each thing made keeps a rule" is named unchecked. The kind on open is tested on a first opening only, which let finding 1 through. The changed sentence of D-325 has cases in `catalog-lines`, `map-catalog` and `region-strips`.

**Checks the product gives this review:**

- Mutation testing of a change of the part simulation (`guidelines/testing.md`): not run. The change there is data without logic, the field `group` of each item and the table of groups, and no test there was weakened.

No invariant test is changed in the range. The change takes no reserved choice. No screenshot is among its commits.

## Checks

- `git rev-parse HEAD`: the head given; `git status` clean before and after.
- `python -B .the-way/task-cycle/change_file_sizes.py 7c87b2e14 2aab6609d`: exit 0; 29 files, 33207 → 33943 lines. `items.ts` 950 → 986, `rule-pick.tsx` 571 → 406, `pick-grid.tsx` new 179, `thing-pick.tsx` new 96, `thing-pick.test.mjs` new 360.
- `node tests/quality/eslint-size-rules.mjs` in the head worktree: exit 0, "0 functions and files over a threshold in 1116 files". No run on the base was due.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npm run build` in the head worktree: exit 0.
- `node --test --test-concurrency=2` through the shared queue, on `tests/sim/` data, sword and `tests/view/` action-suggestion, catalog-lines, condition-edits, condition-window, gear-rule-panel, item-verb-panel, map-catalog, region-strips, rule-pick-view, rule-picks, thing-pick: exit 0, 268 pass, 0 fail.
- The probe of finding 1: exit 1, 1 pass, 2 fail.
- By reading: the kind of each item against the task's table, the texts of D-299 and D-1018 against the projected texts, the six settlement rows, all met; the two phone mockups against the code: the order of the field, the kinds and the things agree. The author's walk and own-work check agree with the change; neither tried the deletion of a condition.

Not run:

- The full suite: the user's limits leave it to CI on the request.
- A real browser: the look, the columns and the touch targets rest on the author's walk and are unverified by me.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/condition-field.tsx`, `rule-panel.tsx`, `action-suggestion.ts`, `program-editor.ts`: to follow the keys and the author's reported fault.
- The project definition: a search and its entries on the pick of a thing, to compare them with the recorded decisions.

## Working copies

- `.runs/review-whole/head`, a worktree of the head: removed, and `git worktree prune` run.
- The rest of `.runs/review-whole` (index, outputs): removed.

**Unread material:** 10 decisions of the index read whole: D-299, D-1018, D-290, D-306, D-289, D-325, D-988, D-486, D-44, D-408. The other decisions listed in full in the index were read by their binding text without rationale, among them D-288, D-300, D-118, D-425, D-421, D-423, D-363, D-469, D-992, D-996; the rest by heading alone. `guidelines/coding-simulation-module.md`: the first 40 lines, since the change there is data. `foundations/part_map.md`: long lines cut at 1500 characters. `guidelines/coding.md`: lines cut at 600 characters. Of the invariants, content-identifiers, browser-view-framework and browser-view-token-values read whole, the others by name. The two computer mockups were not viewed.

**Searches not found or unclear:** none.
