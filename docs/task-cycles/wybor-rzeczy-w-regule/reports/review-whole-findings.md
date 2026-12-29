# Findings of the review of the whole change, range 7c87b2e14..2aab6609d, in the reviewer's words

## Blocking

**1. After the deletion of a condition the pick of the next one keeps the typed text or the clicked kind of the deleted one** (blocking, within the task)

- **Place:** `src/browser/view/rule-pick.tsx:259-260`, `ConditionTarget` with the key `condition.kind` alone; `src/browser/view/condition-field.tsx:758`, a row with the key `at`, its index; the state `typed` and `clicked` in `src/browser/view/thing-pick.tsx`.
- **What:** a rule holds two conditions „Zapas” in one list, a berry and then a spear. The player opens the berry, clicks the kind „Leczenie” or types „jag”, and deletes that row through „⋯” → „Usuń warunek”. The next row takes the same index and stands open. Both keys stay the same, so React keeps the state of the pick of the deleted condition.
- **Seen:** the open condition is the stock of a spear. After the click on a kind the pick shows „Leczenie” with „Opatrunek”, „Okład z ziół”. After the text the field holds „jag”, no kind is shown and the things are „Jagoda”, „Suszona jagoda”. The control, with nothing clicked or typed, shows „Broń” with the spear among its things, as it should.
- **Why it matters:** the task asks that on open the kind of the thing the rule holds is seen, and D-1018, which this change writes, says „when the pick opens, the kind of the thing the rule holds is shown”. The player sees a pick with no chosen cell and a search nobody typed for this condition. A click there changes the rule at once.
- **Evidence:** `reports/probe-deleted-condition.test.mjs`, 1 pass (the control), 2 fail. Copy it to `tests/view/` of a built worktree and run `node --test --test-concurrency=2 tests/view/probe-deleted-condition.test.mjs`.
- **A fix that would do:** make the pick start anew whenever another condition comes under it, not only another kind, with a test of the deletion. The state must still last through a pick of a thing in the same condition, as D-299 needs.

## Minor, within the task

**2. A test claims more than it checks.** `tests/view/thing-pick.test.mjs`, the case "after a change of the kind of the condition or of the action the field is empty and the kind of the held thing is shown" (about lines 280-303), asserts only `shownKinds().length === 1`, twice. A pick that opened on a wrong kind would pass. It should name the expected kind. The comment above it, "carried over to the pick of another condition or action", also names the fault of finding 1, which no case tries. Within the task.

**3. The new search field draws the icon mask by itself.** `src/browser/view/search-field.tsx:26-32` writes out the `span.icon-mask` with its `--icon`, which `IconMask` of `src/browser/view/controls/react-button.tsx` already draws. That one takes no class, so it would need one. Older local copies stand in `map-catalog.tsx` and `region-strips.tsx` (WAY-420). Below the threshold of size, structure only. Within the task.

**4. The credit of the magnifying glass names only half of its use.** `src/browser/view/credits.ts:415` gives the player „szukanie mapy albo zasobu”, while the icon now stands at the search of things of a rule too. The author's report names it. Within the task.
