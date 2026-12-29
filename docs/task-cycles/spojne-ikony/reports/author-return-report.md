# Return step — spojne-ikony

**Status:** done. Commit `f973627ed` on `task/spojne-ikony`, not pushed. 6 files: the decisions and five test files. No product code and no binding sentence changed.

## Settlements

| Row | Went to |
|---|---|
| 1 | D-27 |
| 2 | D-43 |
| 3, 5 | D-291 |
| 4 | D-40 |
| 6, 7, 10 | skill `loop2-scene-art`, section "Icons", and `reserved_icons.md` |
| 8 | D-1060, new |
| 9 | D-325, and D-331 with it |

None was missed. No new decision, invariant, environment fact or glossary term: "plate" is used as D-40 and D-291 state it, and the change rests on no new source outside the product. A choice that binds after the merge and has no entry was not found.

## Corrected in this step

- D-40, D-70, D-543: the old description of their tests is gone, as the decisions' template asks of an entry a change touches. I compared it with the tests: one part has none, that the icon of a met archetype stays after a load, and D-543 names it as unchecked.
- D-331: it named the roles of the circles as unchecked, though `tests/view/region-strips.test.mjs` holds them. The part and its examples are gone; the examples now speak of the badge.
- D-27, D-43, D-291, D-512: examples a test holds are gone. D-291 names two parts no test holds: that a place which draws an action's icon hands on its plate, and that the plate fills the plaque of a discovery. D-43 names the drawing of a sign as a mask. D-320 names the role of the words of the badge.
- Tests: lines `decision:` added for sentences the tests already held (D-27, D-291, D-512, D-543, D-1060), and one short test added, that a drawing is shown as its picture, with no mask and no colour of a text (D-43). Seen failing once with the rule turned into a mask, then restored.
- `tests/view/shared-controls.test.mjs`: a test name and its comment still spoke of a tile's icon in `text-strong`.

The part map of `browser-view` and `simulation` matches the code. The search by the names the code adds (`GameIcon`, `actionLook`, `plate`, `icon-grey`, `creature-line`) and by "icon" over every binding sentence of the log found nothing else stale.

**Entries and marks.** These changes alter no meaning, so they take no mark, but for the pairs of examples written anew, which are `the cycle's`:

- D-331, complies: "the badge of the circle of Zbocze 22 px across in the computer layout, in `text-strong` with a dark bust"; violates: "a badge in `accent`". English: the examples show the badge's measures and colours. Polski: przykłady pokazują miary i kolory plakietki.
- D-543, complies: "the icon of the craftsman still on its tile after a reload in the map run of the meeting". English: the icon outlasts a reload. Polski: ikona zostaje po przeładowaniu.
- D-291, violates: "the icon of an action on a plaque of a discovery with `panel` around its plate". English: the plate must fill the plaque. Polski: pole ma wypełniać plakietkę.

## Parts and their checks:

| Part | Held by |
|---|---|
| D-27: own drawing on 16 × 16; three single-colour signs | `tests/view/icons.test.mjs` |
| D-27: a human chose the drawing | unchecked, named |
| D-40: five plates and their kinds | `tests/view/game-icon.test.mjs`, `icons.test.mjs` |
| D-40: the grey plate | `game-icon.test.mjs` |
| D-40: none of the six stands for anything else | unchecked, named |
| D-42, D-322: `discovery` at 3:1 on each plate | invariant design-token-contrast |
| D-43: a coloured icon keeps its colours | `game-icon.test.mjs`, `rule-editor`, `scene-view`, `trip-plan`, `world-area` |
| D-43: a sign as a mask and its colour | unchecked, named |
| D-291: plate of the kind; no plate under a thing; grey when unavailable; a thing grey only in a disabled button | `game-icon.test.mjs`, `icons.test.mjs` |
| D-291: every place hands on the plate; the plate fills the plaque | unchecked, named |
| D-320: the words in `text-strong` | unchecked, named |
| D-322: colours of the icon on a plaque | unchecked, named |
| D-325: outline of an animal, dimmed with it | `region-strips.test.mjs`, invariant design-token-contrast |
| D-325: shortened wording of the counters and the switch | `maps-who.test.mjs` |
| D-331: frame, icon and outline of a circle | `region-strips.test.mjs` |
| D-365: icon in its own colours | `scene-view.test.mjs` |
| D-416: the wolf among the creatures | `knowledge-kind-tab.test.mjs`, `tests/sim/data.test.mjs` |
| D-444: words of an item without the title of its icon | `tests/sim/data.test.mjs`; the icon unchecked, named |
| D-446: the archetype's icon in its own colours | `character-screen.test.mjs` |
| D-512: own colours, size, dimming | `world-area.test.mjs`, `terrain-picture.test.mjs` |
| D-1060: one meaning, no reserved drawing, repeats with a reason | `icons.test.mjs` |
| D-1060: alike pictures, the worth of a reason, signs given in words | unchecked, named |
| „Ugotuj w garnku” in D-196, D-244, D-289, D-290, D-318, D-479, D-992, D-1026 | tests with a line `decision:` quoting it, in `camp-cooking-pick`, `waited-things`, `program-editor`, `rule-picks`, `cooking-scene`, `cooking-tree`, `camp-programs`, `cooking-start` |

## Checks

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2` over the five changed test files | 0, 276 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npx eslint` and `npx prettier` on them | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 error, 0 warn |
| one-off comparison: every quotation after `decision:` in the test files this branch changes stands in the log | 0 missing |

Not run: the full `npm test`, which CI on the request runs.

**Working copies removed:** `.runs/author/` in the root of the worktree.
