PASS 06a77e8189426ffe7145564924cc55813780c24f

Review of correction 1, range `8d9950b69..06a77e818`, one commit, against `correction-1-remarks.md`.

## The remarks

- **The crash at „Zapas” of a thing on no map followed by „Idź” is corrected, in a commit of its own: made.** `actionOn` in `src/browser/view/action-suggestion.ts:54-62` gives no action on the map for a thing outside `allowedResources(null)`, the resources of all the maps, which is the same set the program check uses outside a map run. The click then writes the action on the first of its targets.
- **First a test that reproduces it: made.** The new case runs on Programy and on the screen of a map run. With the file of the base put back, both fail: expected `walkTo stick`, got `gather stick`, since the refused program changed nothing. On the head both pass. One commit holds the test and the fix, so the order is shown by the red run and not by the history.
- **The rule behaves as any other whose target is not on the map, with no stop: made.** A resource that lies on another map is turned away by `mayBePicked` and takes the same way to the first target, so the two cases now end alike.
- **The other actions with a target at the same place: made.** By the data, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Przywołaj” narrow their targets and never took such a thing; „Idź” and „Wyczuj” narrow nothing and are both in the test. The actions on items ask `itemTargets`.
- **Stop if it changes the rules of the game: rightly not stopped.** D-289 already says that such a thing is no target of „Idź” or „Wyczuj”, and D-306 starts an action from the thing of the condition only "where it may take it". No condition of the data writes „Idź” on a thing of the backpack („Zapas” writes only the takings from a tile), so D-988 and D-989 are untouched.

Points 1, 2 and 4 of the remarks ask for nothing; the renumbering and the kind of the lantern wait for the merge of the other request.

## Findings in the diff

**Critical:** none. **Important:** none.

**Minor:**

1. The correction's report says „Page errors and console errors over the whole walk: none”, while the console file it keeps, `.runs/checks/wybor-correction-console.txt`, holds one error: status 401 at `/api/account`. The address is that of the account and not of the rule panel, so it reads as the answer to a visitor not signed in. It has no bearing on the correction, but the report should have named it. No file of the change is concerned.

## The walk

The report judges that the change alters what a user sees, and that agrees with the change. The cases follow from the remark: „Idź” and „Wyczuj”, a thing on no map and one on another map, Programy and a map run, the run going on afterwards, a resource of the map as the regression, and the phone layout for „Idź”. Each case left unchecked is named with what it is; a camp program holds neither action. I did not repeat the walk.

The own-work check names the fitting weak point, a resource of another map, and tries it.

## Declined to judge

- Whether the click should leave the action greyed or unset instead of starting from the first target: the behaviour for a target that may not be taken is older than this correction and is what the remark asks to match.

## Checks

In a worktree of the head, `.the-way` at the pinned commit:

- `npm run build`: exit 0.
- `node --test --test-concurrency=2`, through the queue, on `tests/view/` action-suggestion, program-editor, branch-picks, archetype-picks, thing-pick, rule-pick-view, camp-programs: exit 0, 140 pass, 0 fail.
- action-suggestion with the base's `action-suggestion.ts`: exit 1, 11 pass, 2 fail, the two new cases.
- `python -B tests/invariants/test_cross_part_imports.py`: OK, 11 tests; the new import of the simulation is allowed.
- `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold. `npx eslint` on both files: exit 0.

In the reviewed worktree: `foundation_check.py` 0 errors; `check_instructions.py` 0 errors, 0 warnings.

Not run: the full suite (left to CI by the user's limits) and a real browser (the walk covers it, not repeated). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

`allowedResources` in `src/browser/sim/program-check.ts`, the targets in `src/browser/sim/data/actions.ts` and the suggestions in `src/browser/sim/data/conditions.ts`, to judge the other actions and the rules of the game; the kept console file, to check the walk.

## Working copies

`.runs/review-correction`, with a worktree of the head: removed and pruned.

**Unread material:** none.

**Searches not found or unclear:** none.
