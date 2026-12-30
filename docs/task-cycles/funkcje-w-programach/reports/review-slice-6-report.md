PASS 51b2f6025821b0e8a408eca842d3a8cc66f3aa2b

# Review of Slice 6, range fbc3037db..51b2f6025

The range does what To do 22 and the slice ask. No Critical or Important finding. Three Minor findings, none out of scope.

## Findings

### Critical
None.

### Important
None.

### Minor

1. **The new text cites D-27 for a claim D-27 does not make.**
   - Places: `.claude/skills/loop2-scene-art/SKILL.md:688-689` and its copy `.agents/skills/loop2-scene-art/SKILL.md:688-689` ("...a building, an action or a function is the game's own drawing (D-27)"). Also the comments at `src/browser/styles.css:1675-1676` and `src/browser/view/controls/react-game-icon.tsx:2`.
   - What is wrong: D-27 lists "a thing, a creature, an archetype, a building or an action". D-1060, which forbids shared pictures, has a list without functions too. Neither is amended by the range, and the plan's *Foundation entries* has no row for them (only D-291 and D-40).
   - Why it matters: a reader who checks the foundation finds no rule that a function's icon is an own drawing on the grid, or that nothing else may take its picture. The code is right: the icon is an own drawing, and `tests/view/icons.test.mjs` holds it to both rules.
   - Proposed fix: add the function to D-27, and to D-1060's list, through the recording skill at the return step; or drop the D-27 citation for functions.

2. **One place that states what draws which icon was missed.**
   - Place: `guidelines/coding-browser-module.md:416`: "ikonę rzeczy albo czynności, tę drugą na polu jej rodzaju, daje w nich i na każdym ekranie `GameIcon` (D-291)".
   - What is wrong: it does not name the function or `plate-function`. The same fact was updated in the styleguide, `styles.css`, `react-game-icon.tsx` and the skill. The executor's search did not find this line.
   - Why it matters: an agent that changes a view module reads this guideline. The sentence is incomplete rather than false.

3. **D-291's *Verification* is now partly out of date.**
   - Place: `foundations/decisions.md`, D-291, *Verification*: "No invariant and no test checks ... or the icon of a use of a function."
   - What is wrong: the new case in `tests/view/icons.test.mjs:515-538` carries a `decision: D-291` line and checks the icon name and the plate of `functionLook()`. The screens stay unchecked.
   - Why it matters: the entry under-reports what is held. The return step, or the slice that draws the screens, can narrow the sentence to the screens.

## What was checked against the claims

- **Grid and colours (To do 22).** `assets/icons/function.svg` read back into a 16 x 16 grid equals `.runs/inputs/ikony_funkcje_rysunki.json`: 163 squares on both sides. All six colours already stand in other icon files.
- **Trust boundary (`assets/icons/**`).** The new file is one `svg` element with the SVG namespace and six `path` elements. It has no script, event attribute or outside reference. `icon-file-content` passes in both its Python and Node forms.
- **Plate.** `--plate-function: #1f5f66` has its `Source:` comment, naming question M3, and no other plate role has this value. `.plate-function` is linked in `index.html` and copied to `dist/public`. The disabled rule in `styles.css` has higher specificity than `.plate-function`, so a disabled button still takes the grey plate although the new sheet loads later.
- **Test.** The case fails if the look, the rule in a linked sheet or the distinct colour breaks; its expected values are written by hand. The executor saw it fail first. I made no probe of my own.
- **Walk.** `functionLook` has no caller in `src/`, so no screen of the game changes. The judgment "no walk" agrees with the code.
- **Commits.** The second commit changes comments and the skill text only; the two skill copies are byte-identical.

## Declined to judge

- How the icon looks on the game's screens: no screen shows it before Slice 9.
- Whether `#1f5f66` is told apart from `plate-move` `#3b754e` in the forms of colour blindness: the human chose the colour (M3).

## Checks run (in the reviewed worktree; only ignored build output was written)

| Command or method | Result |
| --- | --- |
| `heavy.py -- npm run build` | 0 |
| `heavy.py -- npm run kitchen-sink -- --build-only` | 0 |
| `heavy.py -- node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/game-icon.test.mjs tests/view/icon-credits.test.mjs` | 0, 54 pass |
| `heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_design_token*.py"` | OK, 7 |
| `python -B -m unittest discover -s tests/invariants -p "test_icon_file_content.py"` | OK, 2 |
| `python -B -m unittest discover -s tests/invariants -p "test_browser_view_token_values.py"` | OK, 4 |
| `python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"` | OK, 2 |
| `heavy.py -- python -B -m unittest discover -s tests/agent_workflow -p "test_loop2_scene_art_skill.py"` | OK, 7 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npx --no-install prettier --check` on the changed CSS, HTML, TS, TSX and test files | 0 |
| `npx --no-install eslint` on the changed TS, TSX and test files | 0 |
| Manual: SVG against the input grid (inline Python) | equal |

Not run: a browser check of the page of samples (optional by the handoff; the grid equals the one the human chose and the cascade was read in the stylesheets), and the full gate (the cycle's own run).

## Reaches beyond the dispatch

- `foundations/decisions.md` D-27 and D-1060, read for the lists of icon kinds (finding 1).
- `tests/view/icons.test.mjs` (the cases around the new one), `tests/view/game-icon.test.mjs`, `tests/view/game-stylesheets.mjs`, `scripts/static-files.mjs`, `src/browser/view/controls/react-game-icon.tsx`: how the plate is drawn, linked and copied.
- A search of the repository for other statements of what changed (finding 2).
- The plan, searched for `plate-function` and `D-27`.

## Working copies

None made; `.runs/review-slice-6/` was not created.

## Unread material

none

## Searches not found or unclear

none
