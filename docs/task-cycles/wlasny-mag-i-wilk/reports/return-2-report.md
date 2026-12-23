# Return step, phase 2 (make-change)

**Status:** done

## Commit and files

- 2d096a25 `docs: :memo: say where the mage's death sheet comes from and where the mage stands in its frame` (not pushed)
  - `tests/view/scene-picture.test.mjs` +3 -2: the comment of the death sheet test still said the sheet is the pack's death sheet of the mage and that its source is not tested. It is joined from the mage's parts (D-539), and `tests/mage-sprites.test.mjs` compares it with what the script joins.
  - `src/browser/sim/data/scene.ts` +3 -3, comment of `CHARACTER_FIGURE`: it said the mage takes rows 30 to 63 in every idle frame. In frames 3 and 4 the figure starts at row 31, so it now says the mage stands within those rows.

No foundation entry was wrong against the code, and none was written or changed here.

## What was compared

- Entries the change writes or changes: D-271, D-539, D-640, D-415, D-315, D-550; `lpc-wolf-licence` (withdrawn); `sprite-credits`; the part map (`build-tools`, "External context", the claims of `browser-view` over the sprite directories). All match. The colour and size numbers of the styleguide section of the mage and the wolf were checked too: the listed colours equal the colours used in the four sheets of each figure (mage 33 of 33, wolf 28 of 28), and the standing figures measure 22 x 34 and 62 x 32.
- Entries the task names: D-271, D-272, D-316, D-322, D-349, D-364, D-389, D-445, D-540, D-550, D-554, D-600, D-601, D-315, D-18 were extracted without their Rationale and Rejected; only the first 200 lines of the extract (D-271, the start of D-272) were read as a whole. For the others the comparison rests on the searches below and on the diffs; D-317, D-319, D-320 and D-273 likewise. See "Unread material".
- Code numbers against pictures: the glow boxes of `SCENE_GLOWS` against the measured standing and last death frames of the mage and the craftsman; the wolf's first bite frame equals its idle frame (0 differing pixels).

## Settlements and where each went

| Settlement | Place |
|---|---|
| Row 1: mage of parts, wolf of ready frames | decision log, D-640 |
| Row 2: craftsman in the mage's style, bear and fox in the wolf's | `guidelines/styleguide-browser-view.md`, "The style of the mage and of the wolf" |
| Row 3: the craftsman's outfit as the one exception | decision log, D-271 |
| Row 4: a movement drawn after the choice enters without asking | decision log, D-415 |

All four were already written by the phase's commits. No outside source the change rests on is missing from the facts, no word in a new meaning needs a glossary entry, and no binding choice beyond these rows was found.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings
- `npm run typecheck`: exit 0
- `npx prettier --check` on the two changed files: exit 0
- `npm test -- tests/view/scene-picture.test.mjs`: 83 passed, 0 failed (run before the commit)
- `npm test -- tests/mage-sprites.test.mjs`: 33 passed, 0 failed
- Not run, as the handoff limits: the full test gate and the browser.

## Own-work check

Requirement: every other place that states as today what the change altered is corrected (WAY-420). Check: searches for the pack's mage and wolf, the old sizes and columns, the old directories and variants. A first search, by the phrase "mage of Pixel Crawler" and its near forms, missed the test comment; a search by "pack's ... sheet" found it.

## Other places that state what changed

Searched over tracked files without `.the-way`: the mage of Pixel Crawler or of the pack, the wolf of the pack, `LPC Wolf`, "four packs", the violet robe and white beard, `mage-<label>` and `mage-[123]`, the old glow boxes, `25 px`, `63 px`, columns and rows of the old figures, `sprite-variants`, the `mage-*.png` names, "side views", "pack's sheet". Changed: the two places above. Left: `foundations/environment_facts.md`, the row of the withdrawn identifier; the Rationale and Rejected of D-271 that speak of the packs as history; statements on the bear, the fox, the craftsman and the campfire, which still hold.

No code was taken over, so there is no repeat.

## Working copies

`.runs/return-2/` (under the worktree): a text extract of decisions, a colour comparison script and two cut frames. Removed.

## Reach beyond the dispatch

`tests/view/scene-picture.test.mjs` around the death sheet test, the diffs of the commits the handoff names, and `assets/sprite-variants/README.md`: needed for the comparison.

## Unread material

- `.the-way/task-cycle/change/SKILL.md`, the return step file, the task, the spec and both plans: read whole.
- The extract of the named decisions beyond its first 200 lines, as said above.

## Searches not found or unclear

none

## Choices

- The two comment corrections are the only edits. Rejected: rewording "takes columns 21 to 42 and rows 30 to 63" in the comment of `SCENE.rightEdgeX` too, which holds as the span of the standing figure over its frames. Cost if wrong: one comment line.

## Fix after the review of 2d096a25 (reviewer-return-2-report.md, finding I1)

**Status:** done. Commit 1fd85b61 (not pushed).

- `tests/view/scene-picture.test.mjs`: the comment of the wolf's file test no longer says the pixels are a pack's; the frames are the game's own drawing (D-271, D-640). In the comment of the sink test, "a new sheet of the pack" is now "a new sheet", since the wolf it covers is no pack's.
- Further statements of the same kind found in the sweep, both outside the finding: `src/browser/view/scene-archetype.ts` (header) said the mage's figure takes the columns of `SCENE_FIGHT.mageFigure`, and `tests/view/scene-timeline-effects.test.mjs` said the figure ends at 189. Both now call them the envelope.
- Search: the non-picture files the task's commits change, for "pack", "unchanged", "moved", "recolour", "side view", "cut from", then `tests`, `src` and `scripts` for "figure ends|takes|is", "pack's own", "source sheet". Left as they are, since they still hold: the statements on the bear, the fox, the dust, the fire, the chest, the clearing and the craftsman.
- The first report's "Other places" search missed the wolf's comment: it looked for "pack's ... sheet", not "pack's own".
- Checks: `npm test -- tests/view/scene-picture.test.mjs` 83 passed; `npm test -- tests/view/scene-timeline-effects.test.mjs` 33 passed; `npm run typecheck` exit 0; prettier exit 0; foundation check 0 errors. No full gate, no browser.
- Working copy: `.runs/return-2/` held two edit scripts; removed.
- Comments only; no code changed.
