# Planner report — wlasny-mag-i-wilk, phase 1

- Status: done with concerns
- Plan: `docs/task-cycles/wlasny-mag-i-wilk/plan.md`
- Size report: `docs/task-cycles/wlasny-mag-i-wilk/plan-size.md`; all 8 slices fit, the largest at about 131 000 estimated tokens
- Checked: the size script; the readDrawingVariants command of the checks runs on the base (it lists nothing yet). Not run: any test, build or browser.

## Order

1. Slices 1 and 2: wolves 1 and 2, then wolf 3. They wait for nothing. Trust boundary.
2. Slice 3: the looks of the three mages as ignored drafts in `.runs/mage-drafts/`, standing pose, already in parts and layers. Waits for no other cycle. It commits nothing.
3. Slice 4: the script, its test, the part map. Waits for the first commit of `task/ruch-osobno-od-rysunku`.
4. Slices 5, 6, 7: one mage each, parts and finished variants. They wait for the same commit. Trust boundary.
5. Slice 8: the look on the drawings page and by night. Waits for the page on this branch.

Two messages arrived while planning. The first asked for the parts to be drawn now and only their final files to wait. The second said that the other cycle's commit fixes the names of each part's drawings and that the plan must not fix the set before it. The plan follows the second where they differ: the standing drawing of each part is made now, the further ones after the commit.

## For the orchestrator

- **Handoffs of slices 4 to 7:** add the number of the other cycle's commit and the ranges of its files. *Read* cannot name them, as they are not on this branch. They also add to the measured size; slice 4 has about 19 000 tokens left.
- **Slice 3** leaves `.runs/mage-drafts/`. No agent removes it before slice 7 is done. It exists in this worktree alone, so removing the worktree loses it.
- **Slice 4** leaves one case of `tests/mage-sprites.test.mjs` failing, and slice 5 makes it pass.
- **Slice 8** changes no file. Where it finds a fault, add a correction slice for that figure before the independent review, and have that figure looked at again.
- If the other commit is late, slices 4 to 7 all wait. The joining unit and its tests do not depend on the names and could be started, at the price of a further slice.

## Guidelines missing or uncertain

- The styleguide, "The screen of a map run", says of creatures that no pixel is drawn in. That contradicts an own wolf whose missing pose is drawn in. It is true until an own wolf enters the game, so phase 2 has to change it.
- `assets/sprite-variants/README.md` is wrong in two points, as the spec says; task 2 corrects it, and no slice touches it.
- No guideline says how a figure drawn for the game is made; the spec and the skill `loop2-scene-art` carry it.

Relation to the styleguide's example of the order of work: departed from. It orders environment, values, screen and states of an interface, and phase 1 changes no interface.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-82, D-425, D-537, for the test's expectations, the size of files and the script's kind; D-81 by its heading alone.
- `scripts/drawing-variants.mjs`, `scripts/craftsman-sprites.mjs`, the start of `tests/craftsman-sprites.test.mjs`, `tests/invariants/test_node_script_rules.py`, heads of the skill's scripts, a part of `README.md`: to name files and checks.
- `.the-way/product-guidelines/reading.md` (its first 80 lines), `.the-way/task-cycle/change/slice.md`, the head of `.the-way/task-cycle/slice_size.py`: how slices are read and measured.
- The names of commits of `task/ruch-osobno-od-rysunku` (still at fe5dce56, no commit of its own) and the file list of `task/strona-przegladu-rysunkow` against fe5dce56.

## Working copies

None made. Two small helper scripts stood for a moment in `.runs/` (`pl.py`, `chk.sh`), not in `.runs/planner/`; both are removed.

## Unread material

- `guidelines/styleguide-browser-view.md`: read "When to read", the rule on pictures of a character, the greater part of "The screen of a map run" and the example of the order of work; the rest not.
- `guidelines/testing.md`: read the levels in part, the rules on level, expected value, inputs, changing a test, behaviour and test files in the gate, and parts of the integration recipe; the rest not.
- `guidelines/coding-browser-module.md`: not read; phase 1 changes no browser module. `guidelines/coding-content-data.md`: its first 40 lines; phase 1 changes no data.
- `foundations/decisions.md`: D-271, D-272, D-315, D-316, D-317, D-319, D-320, D-322, D-349, D-389, D-445 and D-18 read in their main text, not to the end of each entry; the others named were read whole.
- `foundations/part_map.md`: `simulation` not read. `foundations/glossary.md`: its headings only.

The slices' *Read* names what their agents need of these whole.

## Searches not found or unclear

- No commit of the other cycle with the split into parts exists yet.
- `npm run drawings` is not in `package.json` at fe5dce56, as the task says.

## Questions

None.
