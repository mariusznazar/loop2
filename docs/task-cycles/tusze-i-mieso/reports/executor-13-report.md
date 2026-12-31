# Report — executor of Slice 13

**Status:** done

## Commits (base 44769eb78, not pushed)

- `2ba22dc7e` feat: give the cook the tree „Oprawianie” and the movement of the dressing
- `efeaf10ea` docs(foundations): say what a test now holds of the tree of dressing

## Files (added / removed)

- `src/browser/sim/data/branches-of-dressing.ts` (new) 30 / 0
- `src/browser/sim/data/branch-effects.ts` 6 / 3 (new effect kind `extraPiece`; comment "pieces" to "places")
- `src/browser/sim/data/skills.ts` 2 / 0
- `src/browser/sim/dressing.ts` 32 / 9 (`dressingLanded(state, carcass, skills, roomFor)`, draws from `dressingRandom`)
- `src/browser/sim/landing.ts` 4 / 2
- `src/browser/sim/data/movements-cooking.ts` 62 / 4 (movement `cut`, play `dress`, knife `stoneKnife` in the near hand)
- `tests/sim/dressing-tree.test.mjs` (new) 257 / 0
- `tests/sim/saved-game-fixture.mjs` 9 / 1
- `tests/sim/item-sources.test.mjs` 1 / 0
- `foundations/decisions.md` 7 / 9: *Verification* of **D-495** (curve of „Oprawianie” now held), **D-496** (now `none`), **D-1312** (only "numbers stand in the data" and the camp stay unchecked)

## Mismatches with the plan

- `src/browser/sim/branch-effects.ts` is `src/browser/sim/data/branch-effects.ts`.
- `data/archetypes.ts` and the skill row in `data/skills.ts` needed no change (Slice 12).

## For Slice 14

`dressingLanded` takes `roomFor`, so the camp can give the room of the chest (as `cookingLanded` in `camp-landing.ts`). D-1312 *Verification* names the camp part as unchecked; a test of it should take that out.

## Checks

Written first: `npm test -- tests/sim/dressing-tree.test.mjs` failed on the base code with assertion failures (for one, 20 !== 16 minutes and chance 0 !== 0.15). The exit code was masked by a pipe and was not recorded.

Final runs, each `npm test -- <file>`, all with fail 0 (exit codes masked by pipes; results read from the runner's totals):

- `tests/sim/dressing-tree.test.mjs` 8 pass (run again after the last comment edit)
- `tests/sim/dressing.test.mjs` 10
- `tests/sim/counter.test.mjs` 6
- `tests/sim/item-sources.test.mjs` 1
- `tests/sim/cooking-tree.test.mjs` 9
- `tests/sim/archetypes.test.mjs` 10
- `tests/sim/skills.test.mjs` 28
- `tests/sim/tiers.test.mjs` 7
- `tests/view/doing-movements.test.mjs` 10
- `tests/sim/carried-fields.test.mjs` 2
- `tests/sim/saved-game.test.mjs` 107 (about 4 min, run directly in the background, not through `heavy.py`)

Failed first, then passed after the fixture got the action, the tree and the ranks:

- `tests/sim/carried-fields.test.mjs`: 1 fail (a current-version document did not load), then 0.
- `tests/sim/saved-game.test.mjs`: 15 or more load cases failed (the output was cut at 15 lines), then 0 of 107.

I did not measure these failures on the base separately.

Other checks:

- `python -B .the-way/elements/common/foundation_check.py`: first 1 error (a `decision:` quotation in my test did not start a sentence), fixed, then 0 errors, exit 0.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `npx prettier --check` and `npx eslint` on the changed files: pass.

Not run: the full suite, `tests/sim/data.test.mjs` and `tests/sim/former-names.test.mjs` (announced failing until Slice 14), and other view tests that iterate movements (`cooking-scene`, `weapon-hand`, outside *Checks*).

## Own-work check

Requirement most at risk: "the cook bends with a knife in the near hand" being visible. I composed the four images of the cook from `figureLayers` of the built view into a PNG and looked at it (bare body, no clothing). The first version hid the knife in one image and dipped it under the ground line in another; I changed the poses. In the final version the knife shows in all four images, lies above the ground and leaves the face free. This was not a browser check.

## Walk

The walk of the tree (Postać, Wiedza) and of the movement is left to Slice 18, as the *Goal* gives.

## Choices (way rejected, cost if wrong)

- New effect kind `extraPiece`, not reuse of `extraPortion`: reuse would let a cooking rank and a dressing rank add up in `skillBonus`. Cost: a rename.
- Only the extra piece is limited by room; the 3 or 5 pieces always land. Rejected: the cooking's `min(made, room)`, which could cut the guaranteed meat in an overfull backpack.
- Movement: `ASTRIDE` legs, four images, 240 ms. Rejected: kneeling, which is close to the moss gathering. Cost: a data edit.
- Branch descriptions: „Krótsze każde oprawianie tuszy” and „Szansa na jedną sztukę mięsa więcej przy każdym oprawieniu; sztuka, na którą nie ma miejsca, przepada” (patterned on cooking's; the task gives no wording).

## Other places that state what changed

Searched: `branches-of-cooking|movements-cooking|two cookings|both cooking`, `extraPortion`, "cooking generator". Changed in my files: the header of `movements-cooking.ts`, the comment of `branch-effects.ts`. Only named, all outside my *Change*:

Changed outside my *Change*, because the orchestrator sent me back (only the statements this slice altered):

- `.claude/skills/loop2-scene-art/SKILL.md:256` and its identical copy `.agents/skills/loop2-scene-art/SKILL.md:256`: `movements-cooking.ts` holds the movements of the two cookings and of the dressing.
- `guidelines/styleguide-browser-view.md:1342`: the same statement.
- `guidelines/coding-content-data.md`, table "Files of this kind": row for `data/branches-of-dressing.ts`.

Commit: `e228e18d6`.

Repeat, not merged (`cooking.ts` and `random.ts` are outside my *Change*): "draw only where the chance is above 0, move the state, compare" stands in `src/browser/sim/cooking.ts` (`cookingLanded`), `src/browser/sim/dressing.ts` (`dressingLanded`) and `src/browser/sim/landing.ts` (`lightingToolUsed`).

## Reaches beyond the dispatch

To understand the code and tests to mirror: `camp-landing.ts`, `character.ts` (`backpackRoom`), `places.ts`, `random.ts`, `revealing-events.ts`, `data/movements-gathering.ts`, `data/movement-legs.ts`, `data/figure-parts.ts`, `data/held-things.ts`, `view/scene-figure.ts` (for the render), `tests/sim/cooking-run.test.mjs`, `dressing.test.mjs`, `doing-movements.test.mjs`, parts of `counter`, `tiers`, `skills`, `weakening` tests, D-1312, D-1313, and the decisions template.

## Working copies

`.runs/executor-13/` (render script and PNGs, no worktree), removed.

## Unread material

None of the named material. Of files I changed, `data/skills.ts`, `tests/sim/saved-game-fixture.mjs` and `foundations/decisions.md` were read by ranges, not whole.

## Searches not found or unclear

`src/browser/sim/branch-effects.ts` does not exist at the path the plan gives (see above).

## Return to the slice

One more commit on the orchestrator's message, with the four files above. After the edit: `python -B .the-way/elements/common/foundation_check.py` 0 errors, exit 0; `python -B .the-way/instruction-files/check_instructions.py` 0 errors, 0 warnings, exit 0. No test was run again, as the change is prose alone. The repeat in `cooking.ts` is left for the return step.
