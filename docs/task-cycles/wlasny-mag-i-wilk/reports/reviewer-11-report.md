PASS edabba8228fe95ca3fafa3a8ef7633ae1550ecee

Range e1ea397b..edabba82 (one commit), slice 3 of plan-2.md. `git rev-parse HEAD` was edabba82. The working tree already held slice 4's edits; everything below was read from the commits.

## Critical

None.

## Important

None.

## Minor

1. **The glow of a mage lying dead at the right edge passes the scene's frame by one column.** `tests/view/scene-timeline-moments.test.mjs`, the case "a mage facing left glows from the same column, and a dead one round where it lies": x 271, width 66, so the last column is 336, while the frame of 336 ends at column 335. The craftsman's box there ends at 329. Effect: at most the outermost column of a faint ellipse is cut, in one state. The numbers are the plan's own and agree with the drawing (columns 9 to 48 of the last frame facing left, plus 13 on each side), so the slice did what it was told. Slice 5 draws this box and should look at that state. Evidence: arithmetic from the test and `SCENE.width`.
2. **The walk used 1440 x 900, not the 1280 x 720 page area of the styleguide**, and its report gives neither touch nor the measurement for sideways scrolling at 360 px ("A change is checked in both layouts"). `reports/executor-11-report.md`, section Walk. This is where the executor's partial reading of the styleguide shows. No consequence found: the range changes no style rule, no size and no control, and each new sheet has its old frame size, so layout cannot move. The walk of Slice 5 should use the styleguide's sizes.

## Judged and found right

- The four committed sheets are the same git blobs as variant 2 at 8bc47261; the materials moved with 100 % similarity; `mage-1`, `mage-3` and all mage variants are gone; `assets/sprite-variants/README.md` stays.
- The committed script, run on a copy of the committed materials, writes byte-identical files.
- `joinFigure` and `mage-materials.mjs` are unchanged but for the header. Labels, variants, `variant.json` and the kaftan output left the script. All four sheets join before the first write.
- The worn-item tests: three gear places, expected values written by hand, not computed by the join. By reading, a join that compares the worn item with the torso's place for every part fails all three, as the executor reports.
- The glow boxes agree with the pixels I measured. Mage standing: columns 21-42, rows 30-63, giving 8 / 8 / 48 x 58. Mage lying: columns 15-54, rows 42-63, giving 2 / -4 / 66 x 46. The craftsman's values are the base's.
- Column 317 in `styles.css` is 275 + 42. While walking or falling the mage reaches further (falling, column 325), still inside the frame of 336, which stands whole at 360 px as the comment says.
- The figure box of Postać (32 x 34) holds the standing figure exactly; the three portraits cut neither hat nor sides. The card portrait hides about the lowest row of the boots, as it did before the slice.
- `craftsman-sprites.test.mjs` leaves out `mage-*` and `wolf-*`, which is stricter than before.
- Styleguide: no colour, length, font or control changed; the style section already describes this mage, its directory and its script.
- No code exists only to make a test pass. No reserved choice. No screenshot among the commits. No invariant test changed.
- Tests removed (labels, no `mage-<label>` directory, committed variants) follow the requirement that removes labels; the refusal of missing files stays covered.

## Trust boundary

`assets/sprite-variants/**` only loses files. At the files the script reads I tried a cut PNG, a PNG declaring 2,000,000,000 columns, the name `__proto__` for a sheet, a base at column 1,000,000,000 and a cell outside the picture. Each was refused with code 1, naming the file or directory, and nothing was written. The committed sheets hold only the chunks IHDR, IDAT and IEND, with alpha 0 or 255.

## Declined to judge

- Old text on the pack's mage and the directories `mage-<label>/`: `README.md`, `guidelines/testing.md`, `tests/view/icons.test.mjs` — Slice 4 changes these files by the plan.
- Comments of `src/browser/sim/data/scene.ts` and "columns 20 to 44" in `tests/view/scene-picture.test.mjs` and `tests/view/scene-archetype.test.mjs` — the slice leaves the scene data's comments to Slice 5; the two test comments should go with them.
- The look of the mage — the human chose it as seen.

## Checks

- `git rev-parse` of the four sheets in both commits: equal pairs.
- `reports/reviewer-11-box-probe.py` (opaque box of each frame, chunks, alpha) on sheets taken from the commits: exit 0, values above.
- `reports/reviewer-11-input-probe.sh`, in a copy made by `git archive edabba82`: the plain run exits 0 with four files equal by `cmp`; a surplus argument exits 2 with the `usage:` line; five crafted inputs exit 1 with nothing written.
- `git grep` over edabba82 for `mage-1|2|3`, `mage-<label>`, `elementalMage/`, `kaftan`, `makeVariants`, `319`, `columns 20 to 44`: only the places listed under Declined to judge, or unrelated ones.

Not run: the Node tests, the full gate and the browser, by the handoff (another agent runs them), so the test results and the walk are the executor's claims; `foundation_check.py`, because the working tree holds another slice's unfinished edits. The scene's screenshots were not opened. No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `guidelines/styleguide-browser-view.md`, because the handoff asks to judge against it.
- `src/browser/sim/data/scene.ts`, `character-portrait.tsx`, `character-portrait.css`, the portrait values of `tokens.css`, `scene-timeline.ts` (search only): to check the boxes and portraits.
- `plan-2.md`, slices 4 and 5 (matching lines): to see who owns the old text.

## Working copies

`.runs/reviewer-11/` in the task's worktree (sheets, the archive copy, probes): removed. The two probes are kept in `reports/`; they name paths under that directory.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in part — the opening, the rules on token values, two layouts, sideways scrolling, checking both layouts, a picture of a character, the style of the mage and wolf, the screens Siedziba, Postać and of a map run, and the accounts list; the rest by headings and a search for mage, character and picture.
- `.claude/skills/loop2-play/SKILL.md`, `walkthrough.md` and `ui_check.md`: not read, since I ran no browser.

## Searches not found or unclear

none
