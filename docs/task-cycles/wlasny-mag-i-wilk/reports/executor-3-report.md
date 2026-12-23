# Report — executor of slice 3, the look of the three mages

**Status:** done

## Files and commit

No commit, as the slice says. Base: 30ab62b6. The product, all under the ignored `.runs/`:

- `.runs/mage-drafts/looks.md` — for each mage the palette, outline and shading rule, points, and which file holds what
- `.runs/mage-drafts/mage-1/`, `mage-2/`, `mage-3/` — in each `drawing.mjs` (the source: palette, letter grids, points), `body.png`, `start.png`, `kaftan.png` (six parts each, one cell of 48 × 48 a part), `parts.json`, `standing-plain.png`, `standing-kaftan.png`, `standing-body.png`
- `.runs/drawing-code/mages/` — the shared drawing code, its checks, and the previews `rows.png`, `kaftan.png`, `silhouettes.png`, `scene.png`

## What was drawn

- **1, with wolf 1:** stocky, large head, white beard, wide blue hat with a flame on its band, plain blue robe with a gold hem. Full outline in wolf 1's ink, two shades.
- **2, with wolf 2:** slender, small head, dark pointed beard, tall thin red hat with an ice gem, short red coat, narrow dark cape behind, long legs. Outline in a dark shade of what it encloses, three shades.
- **3, with wolf 3:** broadened by a fur mantle, long grey beard, soft violet hood with a fur brim and four coloured stones of the elements. No outline, the edge in the darkest shade, five shades with folds, fur and weave.

The kaftan is the same garment in all three: straw-coloured, to the hip, long sleeves, a brown cord.

## Measured (`sheet-frames.mjs measure`, half-open)

| Figure | Width × height | x | y | Rows of the near and far leg in sight |
|---|---|---|---|---|
| craftsman, first frame | 15 × 30 | 25–40 | 34–64 | |
| 1 plain | 25 × 31 | 20–45 | 33–64 | 5, 6 |
| 1 kaftan | 25 × 31 | 20–45 | 33–64 | 5, 6 |
| 2 plain | 22 × 34 | 21–43 | 30–64 | 9, 11 |
| 2 kaftan | 22 × 34 | 21–43 | 30–64 | 9, 9 |
| 3 plain | 22 × 32 | 21–43 | 32–64 | 5, 6 |
| 3 kaftan | 21 × 32 | 21–42 | 32–64 | 6, 8 |

All six lie within spec decision 6: 21–29 × 29–34, columns 16–47, rows 30–63, the middle within one column of 32. Mage 2 is at the upper limit of the height and mage 3 in the kaftan at the lower limit of the width. The rows of the legs come from `build.mjs`.

## Looked at

My judgement; the human chooses. In the previews each reads as a mage by hat, beard and robe, and the element signs (flame, ice gem, four stones) are visible at the size of the scene. The three differ by outline alone: 1 a broad low block under a wide hat, 2 narrow with a thin tall hat and a straight brim, 3 wide shoulders with a hood falling back and no brim. The craftsman is a round head on a narrow body, unlike all three. Mage 1 is the closest to today's mage, since both have a wide hat and a white beard; it is lower and wider, with a curled hat tip and visible legs.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure` over `assets/sprites/craftsman-idle.png#64` and the six `standing-plain.png#64` and `standing-kaftan.png#64` | 0 | the table above |
| `node .runs/drawing-code/mages/build.mjs` | 0 | no fault: points on filled pixels of the body, each part standing on its torso point, room of 4 round the head and 8 behind the torso, size, place, rows of legs |
| `node .runs/drawing-code/mages/own.mjs` | 0 | every edge pixel of the nine figures follows its style's rule, no half-transparent pixel, no pixel of the same colour at the same place as today's mage or the craftsman |
| `bash .runs/drawing-code/mages/look.sh <folder>` and `preview.mjs` for `scene.png` | 0 | the previews, looked at |
| `checkPng` of `scripts/png-check.mjs` over the 18 PNG files | 0 | none refused |
| `git status --short` | 0 | not empty: eight files of the other agent (`README.md`, `foundations/part_map.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md`, `scripts/mage-materials.mjs`, `scripts/mage-sprites.mjs`, `tests/invariants/test_node_script_rules.py`, `tests/mage-sprites.test.mjs`); none is mine |

Not run: Node tests, the full tests and a browser, as the handoff rules. No test was written, since nothing of the product changes.

**Own-work check.** The requirement most likely to be missed was the five rows of each leg together with whole parts that join by their points. `build.mjs` checks both and found no fault. It counts the leg rows left in sight in the joined figure; trousers count as leg, see the first choice.

**Walk through the product:** none, the slice alters nothing a user sees.

## Choices

- **"Five rows of each leg below the starting clothes" is read as below the robe or coat.** The trousers are starting clothes of the place `legs`, which leggings replace, so they do not count as covering. Rejected: bare legs, which leave the place `legs` empty. Cost if wrong: the trousers' grids go from `start`.
- **Boots belong to the body**, since no gear place covers feet and a mage in leggings would otherwise be barefoot. Cost if wrong: boots move to `start`.
- **The parts overlap by their outlines:** each piece carries its own whole outline, so in mages 1 and 2 a line also separates the arm from the robe. Rejected: an outline round the joined figure alone, which the script would have to draw. Cost if wrong: the outline step.
- **Colours** blue, red and violet, beside the slate, brown and violet-grey wolves; green avoided because of the forest and the craftsman. Cost if wrong: one table a mage.
- **`parts.json` is a draft of the form.** I did not compare it with the script the other agent is writing; slices 5 to 7 fit it to that script.
- **Two additions to the slice's *Change*:** the shared drawing code stands in `.runs/drawing-code/mages/`, beside the wolves' code, and each mage also has `standing-body.png`.

## Other sections

- **Reaches beyond the dispatch:** `spec.md:77-100`, decision 3, for the form of the files; the reports of slices 1 and 2 and `.runs/drawing-code/`, for the wolves' outline, shading and palettes; `scripts/png-check.mjs`.
- **Working copies:** `.runs/executor-3/` in the worktree, with edit scripts and previews; removed, and made again and removed for one rerun of `look.sh`, whose three pictures came out the same. The previews were copied first to `.runs/drawing-code/mages/`. `.runs/mage-drafts/` stays, as the slice says.
- **Other places that state what changed:** none; no tracked file changed.
- **Unread material:** `guidelines/styleguide-browser-view.md` — read its headings, the sections "The screen Siedziba" and "The screen Postać" with long lines cut, and lines that name pixels or sprites. D-271 — read with its longest lines cut at 420 to 700 characters. D-315, D-349, D-389, D-445 and D-540 were read whole, but only after the drawings were made; nothing in them asked for a change. `foundations/part_map.md:3-35` was read then too. The handoff's copied passages of the task and the spec were read whole.
- **Searches not found or unclear:** whether the trousers count among the starting clothes of the five-row rule is unclear in the spec; read as the first choice gives.
- **Problems observed:** none
