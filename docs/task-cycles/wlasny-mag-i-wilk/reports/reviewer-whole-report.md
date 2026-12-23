PASS 6aa75d70356c04982d4d3288dd98bf4eb3793959

Review of the whole change, range `706b2019..6aa75d70`: nine commits, 71 files, phase 1 of the spec. HEAD was the head given and the tree was clean at the start and at the end.

## Findings

### Critical

None.

### Important

None.

### Minor, within the task: fix before the human sees the drawings

**1. The tail of wolf 3 is cut off by the right edge of the frame in 12 of its 15 frames** (slice 2, 30ab62b6). `assets/sprite-variants/creatures/wolf/3/run.png` frames 1-5, `bite.png` frames 2, 4 and 5, `death.png` frames 1-4.
- What: rows of the tail that stand on column 63: `run` 6, 7, 6, 5, 7; `bite` 0, 8, 0, 5, 5; `death` 4, 6, 6, 8. The tail ends in a straight vertical line. In `bite` frame 2 it is a square stump and its dark tip is gone. Wolf 1 has 0 rows everywhere, wolf 2 at most 2, today's wolf at most 4.
- Why it matters: the full tail is a named feature of style 3, and the human compares this wolf with others whose tails are whole. After the drawings are shown, a correction also needs a new label (spec decision 4). The task asks that a figure in the game is cut off on no screen, so the chosen wolf would need this repair anyway.
- Fix: in those poses end the tail about 3 or 4 columns further left, in the wolf's own drawing.
- Evidence: my count over the committed files; `reports/reviewer-2-tail-probe.py` counts the same.

**2. Mage 2 grows taller in the half bend than it stands** (slice 6, 2f6c9cd8). `assets/sprite-sources/mage-2/frames.json`, `bend`, frames 2 and 4.
- What: the top row of the hat over the loop is 34, 29, 30, 29, so the hat rises one row before the mage goes down.
- Why it matters: the loop plays through the whole gathering, and the hat bobs the wrong way.
- Fix: give the head a shift of `[0, 1]` in frames 2 and 4, then run the script. I tried it in a copy: the script accepts it and the top rows become 34, 30, 30, 30. A shift of 2 is also allowed. I did not judge the look of the result.
- Evidence: `sheet-frames.mjs measure` on `2/bend.png`, before and after.

**3. One pixel of the bare torso shows below the kaftan of mage 3** (slice 7, 6aa75d70). `assets/sprite-sources/mage-3/kaftan.png`, cell [2,3], pixel 18,32.
- What: it shows in `3-kaftan` in `bend` frame 1 and `death` frames 4 and 5.
- Why it matters: spec decision 2 has the worn item drawn over the body, and the kaftan is the one thing these variants are to prove. The pixel is hard to see.
- Fix: one more pixel of the kaftan's edge shade in that cell, then the script.
- Evidence: `reports/reviewer-whole-wear-probe.mjs`, lines "shows body.torso 1". It lists no other bare torso and no starting robe under any kaftan.

### Minor, within the task: may stay

**4. The two steps in the run of mage 1 differ in length** (slice 5). `assets/sprite-sources/mage-1/frames.json`, `run`, frames 1 and 3: the figure is 26 and 29 columns wide. The gait may look like a slight limp. All four frames still read as a step with opposite arms and legs. A repair means other leg drawings or hip points, which is more than polish is worth unless the look on the page shows the limp.

**5. The full bend of mage 1 hardly lowers it** (slice 5). `bend`, frame 1: the hat's top is on row 34, against 33 standing. The lean and the bowed head carry the bend, and it reads.

**6. The bare `bowed` head of mage 2 is barely tilted** (slice 6). `assets/sprite-sources/mage-2/body.png`, cell [1,4]. No sheet of this task shows it without the hat. It matters once a cap replaces the hat.

**7. In its last frame of the fall the head of mage 3 stands well above the body** (slice 7). `death`, frame 6, 22 rows high. It lies, falls to the right and stays inside the frame. Mage 1 is 24 rows high there and mage 2 is 22.

**8. A materials directory `mage-<label>-kaftan` would have its output mixed with the kaftan variant of `mage-<label>`, with no refusal** (slice 4). `scripts/mage-sprites.mjs`, `labelsOf` and `makeVariants`.
- What: with `mage-1` and `mage-1-kaftan` side by side the script reports 20 written files, 15 of them distinct, and ends well.
- Why it is small: spec decision 4 gives no such label, decision 5 does not list the refusal, and the case of the committed variants would fail on the doubled name.
- Evidence: my crafted input, below.

### Out of scope

**9. The table of trust boundaries in `guidelines/testing.md` has no row for `assets/sprite-variants/`,** while the part map lists the directory as a trust boundary of `browser-view`. This goes beyond the task: both stood so at the base, 706b2019, and the boundary is task 2's. Its refusal is held by the invariant `sprite-file-content`.

## Asked by spec decision 8

I drew nothing. Every variant was laid beside and over today's figure, frame by frame. The overlap is that of the standing silhouettes at the best small offset; 1.00 is the same shape.

### (a) Traced or not

| Variant | Traced? | From what |
|---|---|---|
| Mages `1`, `1-kaftan` | not traced | Overlap with today's mage 0.76 and 0.77, the closest of the mages because both have a wide hat and a white beard. Head, beard, arms and visible legs are of other shapes, and in the bend and the fall the poses part altogether |
| Mages `2`, `2-kaftan` | not traced | 0.72 and 0.72. Another hat, a face in profile, a dark beard, long legs |
| Mages `3`, `3-kaftan` | not traced | 0.71 and 0.72. A soft hood with no brim, a grey beard, legs apart |
| Wolf `1` | not traced | 0.75 with today's wolf. Other head, tail, paws and belly line, and other leg positions in every motion |
| Wolf `2` | not traced | 0.76. Thinner legs, narrow muzzle, hanging tail |
| Wolf `3` | not traced | 0.76. Mane, ragged belly, thick tail |

- No colour of any variant occurs in any picture of `assets/sprites/`, so no pixel was taken unchanged from there. The packs' own sheets are outside the repository; I compared only with the pictures the game has.
- Pixels cannot prove how a drawing was made. The differences above speak against tracing, and nothing I found speaks for it.

### (b) Where the other clothes and things would go

The places are the same in all three mages:

| Thing | Place |
|---|---|
| Cap | a new layer on the three head drawings, gear place `head`; it hides the starting hat |
| Leggings | a new layer on the four drawings of each leg, gear place `legs`; they hide the trousers, the boots stay |
| Carrier | a new layer on the three torso drawings, behind the back. It lies over the far arm and under the head and the near arm, and turns with the torso |
| Weapon | `nearArm.hand`, just behind the near arm, so that the fist covers the grip |
| Shield | `farArm.hand`, or a layer on the far arm's four drawings |

Room kept round the bare drawings in their cells, at the least over the drawings of a part: head 14, 15 and 14 pixels on the sides and 18, 20 and 20 above it for mages 1, 2 and 3 (4 needed); behind the torso 17, 19 and 17 (8 needed). The frame leaves at least 13 free columns left of every figure.

What each motion gives:

| Motion | Mage 1 | Mage 2 | Mage 3 |
|---|---|---|---|
| Standing | cap and carrier free; leggings in 5 and 6 rows of the legs; near hand seen in all 4 frames; far hand behind the robe's edge or a leg, so the shield shows past the body on the right | leggings in 8 rows or more; both hands seen in all 4 | leggings in 7 rows; near hand seen; far hand partly behind the robe in frames 1 and 4 |
| Running | both hands seen but in frame 3, where the far hand is behind the near arm; leggings seen in all 6 | the same, frame 3 | the same, frame 3 |
| Bending | both hands seen in all 4; the carrier lies on the bent back; leggings show least in the full bend, 3 or 4 rows of a leg | the same; 4 and 6 rows | the same, but in the half bend the robe or kaftan covers all but the boots and their tops, so leggings hardly show there |
| Falling | near hand seen in all 6; far hand behind the head from frame 4, so the shield is mostly hidden; a leg shows in every frame, the trousers in none of frames 3 and 4 | near hand seen in all 6; far hand hidden in frames 5 and 6; torso turned in the last frame, so the carrier turns with it; the trousers are covered in frame 5 without the kaftan | near hand seen in all 6; far hand hidden in frames 5 and 6; torso turned in the last frame |

- So each of the five has its place in every motion of every mage.
- One limit for whoever draws them: in the full bend and in parts of the fall the hands lie on rows 58-61 of 64. A shield centred on the hand, or a weapon pointing down, would reach below the frame, and today's script refuses a pixel outside it. Such a thing has to be drawn upward from the hand there.
- Hand points: `nearArm.hand` lies on a seen pixel of the hand in all 20 frames of each mage, plain and in the kaftan. `farArm.hand` does too wherever nothing covers it; where it is covered, the probe names what covers it.
- Kaftan: no robe, coat, mantle, cape or starting sleeve shows in any of the 60 kaftan frames, and the hat is in all of them. The leg clothes are still worn; they are out of sight only in `death` frames 3 and 4 of mage 1 and in `bend` frames 2 and 4 of mage 3, where the torso covers them.

### (c) Silhouettes and styles

- **Mages against the craftsman:** they differ. Overlap 0.60 for `1`, 0.70 for `2`, 0.64 for `3`; in the kaftan 0.61, 0.74 and 0.66. The kaftan takes the cape off mage 2, which makes it the nearest, and its tall hat with the wide brim still tells it apart at once.
- **Mages against each other:** 0.68 (`1` and `2`), 0.73 (`1` and `3`), 0.70 (`2` and `3`): a low broad block under a wide brim; a narrow figure under a tall thin hat; broad shoulders under a hood with no brim.
- **Wolves against the bear and the fox:** they differ. Bear 0.33, 0.31, 0.33 and fox 0.59, 0.57, 0.58 for wolves `1`, `2`, `3`. The bear is higher and rounder; the fox is small with a long level tail.
- **Wolves against each other:** 0.67 (`1` and `2`), 0.77 (`1` and `3`), 0.77 (`2` and `3`).
- **The three styles differ at first sight,** in proportions, outline and detail. The outline rule is shared by the mage and the wolf of a number: every edge pixel of mage 1 and wolf 1 is `#15161d`; those of number 2 are dark shades of the enclosed colour; number 3 has no outline. Each mage reads as a mage. Neither kaftan nor style is a recolouring of another.

## The task and the plan

- *To do* 1 to 3: met. Three mages and three wolves have the motions, sizes and frame counts the scene's data give today (4, 6, 4, 6 and 1, 5, 5, 4). The bounds of decision 6 hold in all 165 frames by my own measuring.
- *To do* 4: the places and labels are met. The page itself is slice 8 and stays unchecked, as the handoff says.
- *To do* 5 to 10 and all four rows of *Settlements to record*: phase 2 or the orchestrator's, as the plan gives. No foundation entry of phase 2 was written early.
- Phase 1's one foundation entry, the part map of `build-tools`, says what the code does. `tests/node-script-support.mjs` is claimed there too.

**Slice 3 (drafts), judged here:** done as asked, nothing committed. The first standing frames of mage 1 equal the drafts pixel by pixel, those of mage 2 differ in 2 and 16 pixels, mage 3 was reworked within its style. Its two readings, trousers as a leg in sight and boots as part of the body, are sound: the first is what lets leggings show. Its own-work check names the right weak place.

**Slice 4 (script), judged here:** meets spec decisions 2, 3 and 5. The three units are there, the reading module alone knows the files, all variants join before anything is written, and the build does not run it. Its own-work check, that a worn item hides only its own gear place, is the right one, and my probe confirms it on the real mages. Its walk covers its requirements and gives a reason for what it left. The last commit moves test helpers into a shared file; no check of the craftsman's or the forest's tests was weakened, and the three lines `decision:` of the craftsman's test still stand.

**Tests:** they fail when the behaviour breaks. Of nine faults put into a copy, all nine were caught. Ignoring the rule that the kaftan hides the robe is caught only by the comparison with the committed sheets, as spec decision 8 intends. No code is made for a test. One invariant test changed: `tests/invariants/test_node_script_rules.py` lists the new module, as the guideline asks.

**Reserved choice:** none taken. **Screenshots in the commits:** none.

**Structure:** no function or file is over a threshold. The largest new files are `tests/mage-sprites.test.mjs` 500 lines, `scripts/mage-materials.mjs` 277 and `scripts/mage-sprites.mjs` 234; the two older tests shrank by 38 and 13. No code is left without a user. The label pattern stands in two scripts, as one line each. No comment breaks the rule of comments.

## Declined to judge

- Which drawing is better, or whether any convinces: the human's choice.
- The look on the drawings page, at 360 px and by night: slice 8, not made.
- `assets/sprite-variants/README.md`, wrong in two points: task 2 corrects it.
- D-271 and D-539, which do not yet name our own drawings or this script: phase 2 changes them, and no variant is in the game.
- The refusals of the script whose limit only the spec holds, such as the shift over 2 pixels, while D-82 lets a test expect only what the foundation holds: spec decision 8 settles that these cases stand in the test.

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=3 tests/mage-sprites.test.mjs tests/craftsman-sprites.test.mjs tests/drawing-variants.test.mjs` | 65 pass, 0 fail |
| `node --test tests/forest-scene.test.mjs` | 5 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK, 2 tests, on the head. Not run on the base: it names nothing on the head, so nothing was pushed over |
| `npm test -- tests/invariants/test_node_script_rules.py` | OK, 1 expected failure, older than the change |
| `npm test -- tests/invariants/test_cross_part_imports.py` | OK, 11 tests |
| `npx eslint` and `npx prettier --check` on the six changed `.mjs` files | exit 0 both |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 errors; test citations left unchecked, as the handoff gives |
| `python -B .the-way/task-cycle/change_file_sizes.py 706b2019 6aa75d70` | numbers above |
| `git diff --check 706b2019..6aa75d70` | exit 0 |
| `node docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-whole-wear-probe.mjs` | exit 0; section (b), finding 3 |
| `python -B docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-whole-sheets.py <directory>` | exit 0; frame boxes, overlaps, colours, and the pictures laid side by side and over each other |
| Edge colours, rows on the last column, drafts against committed frames, wolves against bear and fox | exit 0; findings 1 and section (c) |
| Nine faults put into a copy of the two scripts | each made the test fail, the untouched copy passed |
| Crafted input to the page's reader | refused: a text chunk, bytes after `IEND`, HTML named `.png`, an extra file, a wrong count, a stray `X.PNG`; the untouched copy accepted, 9 variants |
| Crafted input to the mage's script | refused with nothing written: HTML as a layer, a cell of 10^9, a fraction, an own `__proto__`, `toString` as a drawing, `constructor` as a part, `null`, a base far outside. Accepted: a text chunk or an extra file in the materials, which reach no output; and finding 8 |
| Looked at, enlarged: all frames of the nine variants beside today's, the silhouettes, the overlays, the bare bodies | as above |

Not run, by the handoff: the full gate and any browser, so no motion was seen moving. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- Commit 79135d51, `src/browser/sim/data/figure-parts.ts`: the shared names of the drawings and how a held thing lies.
- `src/browser/sim/data/scene.ts`: today's motions and frame counts.
- `.runs/mage-drafts/`: slice 3's product, which I judge.
- `reports/reviewer-5-fix-report.md`, `reports/reviewer-7-bare-probe.mjs`, `reports/reviewer-5-figure-probe.mjs`: the state of earlier findings.

## Working copies

All stood in `.runs/review-whole/`: an extract of the head commit in `copy/` (no git worktree), crafted inputs, scripts, pictures and shortened copies of guidelines. Removed. Kept in `reports/`: `reviewer-whole-wear-probe.mjs` and `reviewer-whole-sheets.py`.

## Unread material

- **Decisions:** the index of my selection holds 103 decisions in full; I read 6 of them whole in the log (D-82, D-271, D-273, D-539, D-600, D-601), with a few of the longest lines cut.
- Read in part in the log: D-315, D-317, D-322, D-349, D-415, D-425, D-537, D-540, D-550. Read only as the index gives them, binding sentences and scope: D-18, D-83, D-84, D-272, D-316, D-319, D-320, D-351, D-364, D-389, D-445, D-554.
- The rest of the index I ran through by its questions alone, and I did not run through the questions of the decisions outside its sections. I saw none among the questions I read that bears on the change and stayed unread.
- **Guidelines:** `guidelines/styleguide-browser-view.md` not read whole: its headings, every line that names sprites, frames or pixels, and the section "The screen of a map run". `coding.md`, `coding-node-script.md`, `coding-python-script.md` and `testing.md` were read whole. The kind files of `browser-view` code were not opened, since no code of that part changes.
- **Reports:** those of the slices' reviewers were read whole. The executors' reports of slices 1, 2, 5, 6 and 7 were not; the handoff does not name them.

## Searches not found or unclear

None.
