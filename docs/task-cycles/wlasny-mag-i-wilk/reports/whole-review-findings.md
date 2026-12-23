# Findings of the review of the whole change (the reviewer's words)

No blocking finding. The Minor findings within the task:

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
