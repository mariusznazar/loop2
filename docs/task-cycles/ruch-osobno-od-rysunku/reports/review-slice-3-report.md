PASS 683e87912d4f665027408762e1d3eae740d380db

Range 6176eba4..683e8791, one commit, five files. HEAD is the head given; `.the-way` stands on the pinned commit.

## Critical

None.

## Important

None.

## Minor

1. **White specks between the outlines, `assets/sprites/mage-arms.png` cells 2 and 6 over `mage-bodies.png` cell 1.** `leaning`, near arm `bent` turned once, far arm `straight` turned once: single white pixels of the beard show between the outlines of the two arms (`the author's picture of the mage's arms over the bodies (not kept)`, second row, third figure). It reads as noise, not as a second arm. The executor names it. Slice 13 is the first to show the figure in motion; look at this posture there.
2. **The far arm `straight` on `upright` is hardly seen.** Only a strip about three pixels wide shows at the front of the body, and little of its hand (`the author's picture of the mage's arms over the bodies (not kept)`, first row, second figure). On `leaning` it is seen whole (`the reviewer's picture of the mage composed from the parts of Slice 3 (not kept in the record; it lay beside this report)`, second row, first figure). A thing in the hanging far hand would show mostly by itself. The executor names it.
3. **`src/browser/sim/data/figures.ts`, `stooped`: the neck (x 43) lies behind the far shoulder (x 46).** `figure-parts.ts` describes `stooped` with the neck in front of the shoulders. The near shoulder (39) agrees. No effect today: the mage draws no head apart, so nothing reads `neck`.

No finding goes beyond the task.

## Against the requirements

- Bodies: seven cells of 64 × 64, in the order and leg pairs asked; no arm, hand or sleeve on any. Arms: eight cells, each with a closed hand, the far ones in the darker tones.
- Colours: 0 outside the mage's own four sheets, measured with a probe of my own and not the executor's script. No partly transparent pixel, no colour hidden under a transparent one, each cell one connected piece.
- Points and boxes agree with the files (the test, which reads the files). Each `hand` lies on the fist and each `pivot` in the shoulder (printed cell by cell by the probe).
- Composed with the game's `figureLayers`: every arm drawing on every torso, some arms turned, one figure lying, two facing left. The arms join the body, the character stays the same mage, no second sleeve is seen.
- No sheet of today changed. Nothing in the view reads `ARCHETYPE_FIGURES`, so the game shows and loads none of it (D-711).
- README and the table of `icons.test.mjs` name both files under Pixel Crawler, made by hand (D-271, `sprite-credits`). The search for other lists of sprite files found none left unchanged.
- No code made for a test, no reserved choice, no screenshot among the commits, no operation that cannot be undone. No invariant test's assertions changed; the table read by the `sprite-credits` test gained two rows.
- The executor's own-work check names a fitting requirement (no gap, each walk posture its own cell). I read `slice-3-lack.mjs` and it would catch a gap; I did not rerun it. Its judgment that no behaviour a user sees changes agrees with the change.

**Trust boundary, `assets/sprites/**`.** Both files hold IHDR, IDAT and IEND only, with right checksums, pixel data of exactly the size the header asks, and nothing after IEND. The copies in `dist/public/sprites/` have the same hashes. `checkPng` refuses crafted versions of both: a text chunk, bytes after IEND, no IEND, an SVG under the name, bytes after the pixel data.

## Declined to judge

- The figure in motion on the drawings page: left to Slice 13 by the plan, with item 2 of To do and the second acceptance criterion.
- The foundation-check error `drawings-server-access` the executor reports: this slice touches nothing of it. I did not rerun that check.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/scene-figure.test.mjs` | 0, 27 pass |
| `npm test -- tests/view/icons.test.mjs` | 0, 51 pass |
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| `npx eslint` on `figures.ts` and `icons.test.mjs` | 0 |
| `npx prettier --check` on the same | 0 |
| `review-slice-3-probe.mjs` (chunks, colours, pieces, points, composed picture) | 0, as above |
| `review-slice-3-crafted.mjs` (crafted PNG) | both real files accepted, all 10 crafted ones refused |
| Looked at the executor's three pictures and `the reviewer's picture of the mage composed from the parts of Slice 3 (not kept in the record; it lay beside this report)` | as above |

All of them together took under a minute. Not run: the full suite and any browser, both ruled out by the dispatch. The executor's failing-first runs were read in its report, not repeated.

## Reaches beyond the dispatch

- `src/browser/view/scene-figure.ts`, whole: how cells are composed.
- `scripts/static-files.mjs` (lines 1–75) and `scripts/png-check.mjs` (whole): what the build refuses at the boundary.
- `.claude/skills/loop2-scene-art/image.mjs`, first 60 lines: the picture writer the probe uses.

## Working copies

`.runs\review-slice-3`, scripts and output only: removed. Kept beside this report: `review-slice-3-probe.mjs`, `review-slice-3-crafted.mjs`, `the reviewer's picture of the mage composed from the parts of Slice 3 (not kept in the record; it lay beside this report)`; to run a script again, put it in a directory directly under `.runs/`, for the probe `.runs/review-slice-3/`, after `npm run build`.

## Unread material

- `spec.md` and `task.md`: the passages named and those around them, not whole.
- `tests/view/icons.test.mjs`: the sprite table and the test after it, not whole.

## Searches not found or unclear

None.
