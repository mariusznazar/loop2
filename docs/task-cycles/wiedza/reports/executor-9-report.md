# Executor report — slice 9 (the look of the tile of a thing, of the plaque „nowe” and of the dot of a tab)

**Status:** done with concerns (see Foundation check below; the full gate was not run, by the human's instruction)

**Worktree:** `the task's worktree`, branch `task/wiedza`, slice base `e1639645`.

## Commits

| Commit | Subject | Files |
|---|---|---|
| `483631ec` | test: :white_check_mark: hold the look of the tile of a thing, its plaque and the dot of a tab on the real stylesheet | `tests/view/knowledge-controls-look.test.mjs` (+200) |
| `4d3a73ac` | feat: :sparkles: draw the tile of a thing, its plaque and the dot of a tab from the tokens | `src/browser/styles.css` (+84, −0) |

Total: 2 files, +284 lines, 0 removed. The test was committed first; its red run was against the stylesheet of the slice base, and its green run after the stylesheet commit.

## What changed

- `src/browser/styles.css`, after the item-tile rules: `.button.thing-tile` (tile on `highlight`, frame in `control-border` set by `--frame-width`, `width: 100%`, icon over name, `.thing-name` in `--font-size-thing-tile-name` with `overflow-wrap: break-word`, no truncation); `.button.thing-tile[aria-expanded="true"]` (frame `accent`, `--bar-width` = 2 px); `.button.thing-tile .plaque-new` (corner at `--thing-tile-plaque-offset`); the generic `.plaque-new` pill (`discovery` fill, `page` text, `--radius-pill`, tokens for padding and size).
- `src/browser/styles.css`, after `.button.tab:disabled`: `.tab-dot` (`discovery`, `--tab-dot-size`, `--tab-dot-gap`, round via `50%`).
- `src/browser/styles.css`, the block `@media (width < 1280px) and (hover: none)`: `.button.thing-tile:hover:not(:disabled)` keeps `highlight` under the pointer on a device that does not hover.
- `tests/view/knowledge-controls-look.test.mjs` (new): six cases, each with its `// decision:` line (D-535 ×3 quotes, D-534, D-499). Uses the real stylesheet via `game-stylesheets.mjs` and `stylesheet-rules.mjs`, and renders `ReactButton` (`thing-tile`) and `ReactTabBar` (a tab with `fresh`).

No file of `foundations/`, `guidelines/` or other tests changed.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/knowledge-controls-look.test.mjs`, written first, run on the slice base stylesheet | exit 1; 6 of 6 failed on their assertions, e.g. `expected "var(--highlight)", got "transparent"`, `expected "var(--control-border)", got "var(--place-control-border, var(--control-border))"`, `expected "var(--discovery)", got null` |
| `npm test -- tests/view/knowledge-controls-look.test.mjs`, after the stylesheet | exit 0; 6 pass, 0 fail |
| `npm test -- tests/view/shared-controls.test.mjs` | exit 0; 182 pass, 0 fail |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | exit 0; 4 tests OK |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | exit 0; 3 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1; 6 errors, all outside my files (see below). My test's 6 quotation errors were fixed before commit |

The full gate `npm test` with no argument was not run (held back by the human's instruction). The `.the-way` pin was not checked by me.

## Foundation check: 6 errors outside this slice

`knowledge-lines.test.mjs:56`, `:98`; `knowledge-screen.test.mjs:166`, `:189`, `:190`, `:281`: "the quotation stands in no binding sentence of `D-416`". I did not touch these files nor any decision, and `git diff e1639645..HEAD` shows only my two files, so the inputs of that check are the same as on the base. I did not run the check on the base separately (no working copy made); that is a deduction, not a measurement.

## Walk through the running product

Not performed, and why: the change alters no behaviour a user sees. The new rules apply only to `thing-tile`, `plaque-new` and `tab-dot`, which no screen draws yet (grep of `src/browser` for `thing-tile`, `plaque-new`, `tab-dot` and `fresh` finds only the controls themselves). The walk the slice names is left to Slice 18, as its section says.

## Own-work check (section 3)

- Requirement: the tile at rest is on `highlight`, framed in `control-border`, and unchanged under the pointer. Check: test cases 1 and 2 (under the pointer is emulated by applying each rule whose selector matches once `:hover` is removed, because jsdom does not match `:hover`). Result: pass. Not checked by the test: the real hover and the real layout.
- Requirement: framed 2 px in `accent` while `aria-expanded` is true, and not while it is false. Check: test case 3. Result: pass.
- Requirement: the plaque is a pill filled with `discovery`, its words in `page`, in the upper right corner. Check: test case 4 (fill, text colour, radius, absolute position, top and right offsets). Result: pass. The actual corner position is a layout fact, not checked.
- Requirement: the dot is `discovery` beside the tab's name. Check: test case 5 (background, size, margin). Result: pass.
- Requirement: on a device with no hover in the phone layout, the tile takes no background under the pointer. Check: test case 6, using the media string `(width < 1280px) and (hover: none)`. Result: pass.
- Requirement: the name breaks between words and is never cut, and the icon sits over the name. Check: none in the test (jsdom does not lay out). Reviewed by reading the rules only: `overflow-wrap: break-word`, no `text-overflow`, `flex-direction: column`. Left to the browser walk.
- Requirement: the tile has no unlisted value (token-values invariant). Check: `test_browser_view_token_values.py`, pass.

## Choices made

1. Tile name wraps with `overflow-wrap: break-word`. Rejected `anywhere`, which the item tile uses, because the task asks for breaks between words. Cost if wrong: a very long word without spaces would wrap mid-word; the walk checks this.
2. Tile frame is set to `control-border` explicitly. Rejected relying on the base `.button` rule, which takes `--place-control-border` first, because D-535 says `control-border`. Cost if wrong: a place that sets `--place-control-border` cannot restyle the tile.
3. The tab dot's words „Coś nowego” stay in the DOM for readers but do not show: `font-size: 0` and `color: transparent`. Rejected a clip-based hidden technique, because it needs `px` values that the token invariant forbids. Cost if wrong: some readers may skip text at size 0; to check in the browser walk.
4. The plaque's pill rule `.plaque-new` is generic, and only the tile places it absolutely. The tree and card placements (Slices 13 and 17) will reuse the pill.
5. Under-pointer test is emulated (see own-work check); the hover:none rule was added to the existing block rather than a new media block.

## Unread material

- `.the-way/task-cycle/change/ui_check.md`: not read. The change alters no screen the player sees, so the method's trigger (a change that alters what a screen shows) does not hold.
- `.claude/skills/loop2-play/SKILL.md`: not read; the walk was not performed (see above).
- `task.md` lines 29 and 32 (To do items 3 and 6): read through a `cut` at 1500 characters, so the tail of each item was not read. The slice's own section of the plan (word for word in the handoff) was read in full.
- `foundations/decisions.md` D-499: read through its Rules paragraphs and its Verification, its Rationale only in part. D-534: read through the lines that name the plaque, the dot and the Verification (grep-selected lines), not whole. D-535: read whole. D-39, D-40, D-42, D-44 were read only as the styleguide quotes them.
- `guidelines/styleguide-browser-view.md`: read whole (two reads, 1748 lines). `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`: read whole.
- `src/browser/styles.css`: read the ranges the handoff names (560–734, 835–960, 1675–1700, 1775–1795) only; the rest of the file was not read.
- `plan.md` Foundation entries table: read lines 8–26 (rows numbered by table order; row 11 = D-534 screen decision, row 12 = D-535 tile decision, by their headings).

## Searches not found or unclear

- The styleguide (`guidelines/styleguide-browser-view.md`) has no rule or States entry for the kind `thing-tile`, its plaque or the tab dot. Searched tracked files for `kafel rzeczy`, `thing-tile`, `plakietk… „nowe”`, `tab-dot`, `Coś nowego`: hits only in the tokens file, the decision text (not read in full here) and my stylesheet and test. The kitchen-sink page has no sample for the new kind (`src/browser/kitchen-sink/`); the styleguide says a new kind of control reaches that page in the same change. The plan puts the sample in another slice (Slice 10 by its number). Process remark for the cycle.
- The plan's row numbering was inferred from table order and confirmed by the headings of D-534 and D-535.
- The base result of `foundation_check.py` for the six D-416 errors was not measured on the base (see Foundation check).

## Other places that state what changed

Searched tracked files (excluding `.the-way`) with `rg -U` for `thing-tile`, `plaque-new`, `tab-dot`, `plakietk… „nowe”`, `kafel rzeczy`, `Coś nowego`. Found:
- `src/browser/tokens.css:354–363`: the tokens of Slice 8, which this slice reads and did not change.
- `foundations/decisions.md` D-534 and D-535: state the same look; not changed by this slice; my rules match their sentences as far as the tests hold them.
- `guidelines/styleguide-browser-view.md`: no entry for the tile or the dot (see Searches). Nothing there states the old look, so nothing needed changing in this slice.

Nothing outside my *Change* was changed.

## Defects left uncorrected

None in my files. The six foundation-check errors above are outside my slice.

## Working copies

No worktree, clone or copy was made. My run logs and one scratch script in `.runs/executor-9/` (ignored by `.gitignore`) are removed before return.
