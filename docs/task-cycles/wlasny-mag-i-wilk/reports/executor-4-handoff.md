# Handoff — executor of slice 4 (make-change: a slice, or the retry of a slice)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk. The slice's base is the head you find there.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Stage boundary: this slice only; return before review.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/executor-4-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is required.
- Your directory for working copies: `.runs/executor-4/`.

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

`cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

## Answers of the start of the cycle

- Trust boundary: yes — `assets/sprites/**`, `assets/sprite-variants/**` (files from outside). Irreversible operation: no.
- Run no full test gate and no browser; focused checks only, one Node test run at a time (memory is short, nine sessions work). Node and mutation tests in at most 3 processes side by side (--test-concurrency=3, Stryker --concurrency 3); a background command killed for lack of memory is no test failure, run it again later; before any run of a browser or the whole test set check free memory and below 6 GB wait. Run long commands in the background rather than letting them time out.
- Commit by path (`git add <file> ...`, never `-A` or `.`), message in English in the form of the repository's commits (type, gitmoji, text). Do not push.

## Notes

- The split of a figure into parts is fixed by commit 79135d51abb87277137b945ea0e932a89f65509d of another cycle (branch task/ruch-osobno-od-rysunku): read it with `git show 79135d51:src/browser/sim/data/figure-parts.ts` (whole file, 154 lines) before you start. It names the parts, their points and the drawings of each part: torso upright/leaning/stooped, head level/bowed/raised, arm straight/slanted/bent/folded, leg straight/ahead/behind/bent. Every hand is a closed fist; turning the torso moves the points it carries and turns no part on them; a held thing lies just behind its arm; a torso is placed by its base. That session leaves the form of the files (parts.json and the rest) to this task, so spec decision 3 stands as agreed and its "to be agreed" notice is settled.
- The commit of the split is not on this branch and is not merged by you; your script takes the names of parts and drawings from the materials, as your section says.
- Another agent draws the drafts of the mages under `.runs/mage-drafts/` at the same time; it commits nothing and runs no test. Leave that directory alone.
- Walk: the change alters a command in the terminal only for a developer; no screen changes.


## Your section of the plan (word for word)

### Slice 4 — the script that joins a mage's parts

- **Goal:** `node scripts/mage-sprites.mjs` makes, from every directory `assets/sprite-sources/mage-<label>/`, the four sheets of the plain mage and of the mage in the kaftan with their `variant.json`, in `assets/sprite-variants/characters/elementalMage/<label>/` and `<label>-kaftan/`, and writes nothing unless all of them join. It has the three units of spec decision 5; the reading unit is a module of its own, `scripts/mage-materials.mjs`, and alone knows the form of the files. That form follows the split commit named in the handoff, the commit of another cycle that records the parts, their points and the names of their drawings: where it differs from spec decision 3 in form, the commit holds; where it differs in what spec decision 2 requires, stop and report. The script takes the names of the drawings from the materials and lists none itself. The permanent test holds the joining on small figures made in the test, each refusal with nothing written, and the committed variants equal pixel by pixel to what the script makes from the committed materials. That last case also fails when no materials are committed, so **this slice leaves `tests/mage-sprites.test.mjs` failing in that one case, and slice 5, which commits the first mage, makes it pass**. The slice writes Foundation entries, row 1, through the project skill `the-way-update-part-map`, and names the new files in `README.md` (what the materials are, whose drawing, how the script is run), in the table of `guidelines/coding-node-script.md`, in the integration tests of `guidelines/testing.md` and, for the module, in `MODULES` of `tests/invariants/test_node_script_rules.py`. No rule of a guideline changes.
- **Change:** `scripts/mage-sprites.mjs` · `scripts/mage-materials.mjs` · `tests/mage-sprites.test.mjs` · `tests/invariants/test_node_script_rules.py` · `README.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `foundations/part_map.md`
- **Read:** `docs/task-cycles/wlasny-mag-i-wilk/spec.md:28-36` Constraints · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:40-48` 1. A script makes the frames beforehand; the game draws finished sheets · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:50-76` 2. What a mage's materials hold · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:78-94` 3. The form of the materials' files — provisional · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:96-109` 4. Where everything lies · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:111-126` 5. The script and its units · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:128-150` 6. Every variant keeps today's frame, line of feet and frame counts · `docs/task-cycles/wlasny-mag-i-wilk/spec.md:169-193` 8. Order of phase 1, and what is checked · `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `foundations/part_map.md:79-123` build-tools · `foundations/part_map.md:3-35` browser-view · `.the-way/elements/part-map/skill/SKILL.md` · `scripts/measure-passwords.mjs` · `scripts/craftsman-sprites.mjs` · `tests/craftsman-sprites.test.mjs` · `scripts/drawing-variants.mjs` · `.claude/skills/loop2-scene-art/image.mjs` · `.claude/skills/loop2-scene-art/cli.mjs` · `foundations/decisions.md:1147-1160` D-82 · `foundations/decisions.md:5766-5779` D-273 · `foundations/decisions.md:914-931` D-425 · `foundations/decisions.md:993-1006` D-537 · `foundations/decisions.md:6044-6059` D-539 · `foundations/decisions.md:6080-6095` D-601 · `foundations/invariants.md:1547-1555` node-script-rules · `foundations/invariants.md:1237-1245` sprite-file-content
- **Model:** same — the slice writes a foundation entry and fixes the form of the files three later slices draw into.
- **Risk:** none
- **Checks:** first, before the script exists, the case of the parts' order in `tests/mage-sprites.test.mjs`, seen to fail · `npm test -- tests/mage-sprites.test.mjs`: every case passes but the one of the committed variants · `node scripts/mage-sprites.mjs surplus` ends with code 2 and a line starting with `usage:`, and `node --input-type=module -e "await import('./scripts/mage-sprites.mjs'); await import('./scripts/mage-materials.mjs')"` ends with 0 and no output; these stand beside the next check because its rule case is an expected failure and hides a new break · `npm test -- tests/invariants/test_node_script_rules.py` · `npm test -- tests/invariants/test_cross_part_imports.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npx eslint scripts/mage-sprites.mjs scripts/mage-materials.mjs tests/mage-sprites.test.mjs` · `npx prettier --check scripts/mage-sprites.mjs scripts/mage-materials.mjs tests/mage-sprites.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** the split commit

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. Part map, `build-tools`: claims the test file of the mage's script and says that the part joins the mage's parts into finished frames — no entry

## Passages of the task and the spec that your Read names

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:28-36` — Constraints

## Constraints

- **Drawings page and its reader** (`scripts/drawing-variants.mjs` at fe5dce56). A label's directory holds only `<motion>.png` and `variant.json`; anything else stops `npm run drawings`. `variant.json` gives the frames of every motion present. The reader may still change; the committed variants follow it at the time of each merge of task 2's branch. `assets/sprite-variants/README.md` is wrong in two points and task 2 corrects it, so this task leaves that file alone.
- **One picture everywhere** (D-550). Siedziba, the screen Postać and the scene show a figure from the same files, and "a figure of the scene put together in code while Siedziba shows it from a file" is a violation. The band of Siedziba and the figure of Postać move by CSS over a finished idle sheet (D-389, D-445).
- **Where materials may lie.** The build copies every picture of `assets/sprites/`; every extra file in `assets/sprite-variants/` stops the page; `assets/sprite-sources/` is read by no build (D-539).
- **The game's pixels stay equal** (D-349), and a PNG holds pixels alone (D-271, D-273).
- **Today's numbers.** Mage: frames 64 × 64, feet on the bottom row, 4 frames standing, 6 running, 4 bending, 6 falling. Wolf: frames 64 × 32, feet on the bottom row, 1, 5, 5 and 4 frames. The band of Siedziba gives a character 32 columns (`CAMP.cell`), the figure of Postać shows columns 16–47 and rows 30–63 (`CHARACTER_FIGURE`), the small pictures cut about columns 11–52 and rows 22–63 for a sheet of four 64 px frames, and the badge stands 0.56 of the frame, almost 36 rows, above the feet.
- **The parts are shared.** The cycle of "ruch osobno od rysunku" will move this mage. The requirement passed on by the orchestrator, from the day advisor answering for the human: the parts are the head, the torso, two arms and two legs; each arm has a recorded hand point; each arm and leg has a recorded pivot; no arm is painted onto the torso.
- The drawings are made by an agent writing pixels by code: no drawing program, no new pack.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:40-48` — 1. A script makes the frames beforehand; the game draws finished sheets

### 1. A script makes the frames beforehand; the game draws finished sheets

The mage's parts are joined into finished sheets of standing, running, bending and dying before the commit, by a script run by hand. The drawings page shows those sheets, and after the choice Siedziba, Postać, the small pictures and the scene take the same ones.

- *Why:* it satisfies D-550 with no change in four places of the game. The scene also recognises a character by the address of its sheet (`CHARACTER_HREFS`), which keeps working. It is the way the craftsman's sheets are already made (D-539).
- *Rejected: the game composes the mage.* Composing would be needed in the scene, in the CSS band of Siedziba, on Postać and in three small pictures, and the page needs finished frames all the same.
- *Rejected: frames drawn one by one, parts cut out afterwards.* What lies under an arm would never have been drawn, so a described movement or a kaftan would show holes.
- *Left open on purpose:* how a movement described in the data is drawn in the scene, by composing there or by joining first. The other cycle settles that; the parts serve both answers.
- *If wrong:* the script and its frame recipe go, and the parts stay.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:50-76` — 2. What a mage's materials hold

### 2. What a mage's materials hold

These requirements are firm; the form of the files is decision 3.

- **Six parts:** head (face, hair, beard), torso, near arm, far arm, near leg, far leg. "Near" is the side turned to the viewer when the mage faces right. Each is drawn whole, including what another part normally hides, and no part holds pixels of another.
- **Drawings of a part.** A part has a few drawings, one for each distinct direction or bend it needs: at most four for an arm or a leg and three for the torso or the head. A joint is changed by taking another drawing, never by turning pixels through a free angle.
- **Points.** All are whole pixels, and every drawing of a part records its own:

  | Part | The point it is placed by | Other points it records |
  |---|---|---|
  | torso | its base, the pixel in the middle between the hips | neck, near and far shoulder, near and far hip |
  | head | the pixel that sits on the neck | none |
  | arm | its pivot, at the shoulder | the hand point, where a held thing is gripped |
  | leg | its pivot, at the hip | none |

- **Placing.** For each frame the recipe gives the torso's base a place in the 64 × 64 frame. The torso's points then place everything else: the head's point falls on the neck, each arm's pivot on its shoulder and each leg's pivot on its hip. When the torso takes a quarter turn, its points turn with it. A frame may shift a head, an arm or a leg from its point by at most 2 pixels across and 2 down or up; the first standing frame shifts nothing. A wrong point therefore shows in the sheets instead of passing unseen to the other cycle.
- **A point is misplaced** when it lies outside its drawing's cell or on a pixel that is transparent in that drawing's *body* layer.
- **Three layers, each registered to the same drawings:**
  - *body* — the figure without its starting clothes, hat included;
  - *start* — the clothes the mage begins in, divided by the gear places `head`, `torso` and `legs`; sleeves belong to `torso`;
  - *kaftan* — the fibre kaftan, which belongs to `torso` and so covers the torso and both arms.
- **What wearing means.** A worn item hides the *start* pieces of its gear place and is drawn over the body there. A cap therefore replaces a wide hat, which a cap laid over the hat could not cover.
- **Room for the other clothes.** The space kept around each drawing lets a later layer reach at least 4 pixels beyond the bare head on every side and at least 8 pixels behind the torso, for a carrier. In the standing frame at least 5 rows of each leg stay visible below the starting clothes and below the kaftan, so that leggings can be seen.
- *Rejected: clothes painted over the finished frames,* as the craftsman's outfit is. That is a drawing for each of 20 frames and for every later movement, which Q1 rules out.
- *Rejected: body and starting clothes in one layer.* It is less drawing, but a cap or a short kaftan would leave the starting hat or robe sticking out.
- *Rejected: the recipe gives every part its own place, and the script compares it with the torso's points.* The same place would be written twice, and the points would serve only the comparison.
- *If wrong:* a missing point is added as a number; a missing layer means drawing that layer for three mages.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:78-94` — 3. The form of the materials' files — provisional

### 3. The form of the materials' files — provisional

> **To be agreed before it is written.** The cycle of "ruch osobno od rysunku" records the split into parts in its first commit and gives that commit's number. No file of the mage's parts is committed until the orchestrator has that number and the form below has been compared with it. If the two differ in form, this task takes the other cycle's; if they differ in what decision 2 requires, the orchestrator settles it. The wolves, and drafts of the mages' look under `.runs/`, do not wait.

Proposed form, one directory for each mage:

- one PNG for each layer (`body.png`, `start.png`, `kaftan.png`), all of one size, with each drawing of each part in the same cell in every layer;
- `parts.json`, which names for each cell its part, its drawing and its points, the usual order of the parts from back to front, and the gear place each layer or piece belongs to;
- `frames.json`, which gives for each frame of the four sheets the place of the torso's base, the drawing taken for each part, an optional quarter turn, an optional shift within the limit of decision 2, and an order of its own where the usual one does not serve. It is only the recipe for these four sheets. It is no description of movements for the game, and nothing in `src/` reads it.

A later piece of clothing is then one more PNG of the same size.

**Kept easy to change:** one unit of the script alone knows the files (decision 5), `parts.json`, the part shared with the other cycle, stands apart from the recipe, and the drawings lie in regular cells that can be recut mechanically without drawing anything again.

- *The source of a drawing* is the PNG layer. The agent writes and edits it as a text grid under `.runs/` with the skill's `grid.mjs`, the route the skill already gives, and commits only the PNG.
- *Rejected: text grids committed as the source.* D-539 rejected them for needing a second format.
- *Rejected: drawing code committed as the source.* The pixels would be readable only by running it.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:96-109` — 4. Where everything lies

### 4. Where everything lies

| What | Before the choice | After the choice |
|---|---|---|
| Materials of a mage | `assets/sprite-sources/mage-<label>/` | the chosen one's in `assets/sprite-sources/mage/`, the kaftan with them; the others removed |
| Finished frames of a mage | `assets/sprite-variants/characters/elementalMage/<label>/` and `<label>-kaftan/` | `assets/sprites/mage-*.png`; the kaftan's frames removed |
| Finished frames of a wolf | `assets/sprite-variants/creatures/wolf/<label>/` | `assets/sprites/wolf-*.png` |

- A wolf has no separate materials: its finished frames are the drawing, edited through `grid.mjs`.
- The labels are `1`, `2` and `3`, and `1-kaftan`, `2-kaftan` and `3-kaftan`; the wolf of a style carries the mage's number. The number names the style, for good: a new style takes the next unused number, and no number passes to another style while the choice is open.
- A corrected version keeps its style's number and takes the next letter: the correction of mage `1` is `1b` with `1b-kaftan`, the next one `1c`, and wolf `1` stays the wolf of all of them. A wolf corrected alone becomes `1b` in the same way; the letters of the mage and of the wolf are counted apart and pair nothing. A letter is never used twice for the same figure of a style. On the page `1b` stands after `1-kaftan` and before `2`.
- A new label is due only once the variants have been shown to the human, by the draft request or in any other way. Until then a correction, whether after the look on the page, the night check or the review, changes the drawing under the label it has.
- The chosen files take today's names (`mage-idle.png` and the rest). *Why:* the data and the tests that name the files stay as they are. *Rejected: new names,* which change those places and give the player nothing.
- The script and its test live only as long as a mage of parts does: if the human keeps today's mage, they go with the variants.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:111-126` — 5. The script and its units

### 5. The script and its units

A new command, `scripts/mage-sprites.mjs`, with three units:

| Unit | What it does | Depends on |
|---|---|---|
| reading | turns one materials directory into a figure in memory: parts, drawings, points, layers and recipe; refuses a bad one | the skill's `image.mjs`, the file form of decision 3 |
| joining | from a figure and a choice of what is worn, gives the four sheets as pictures and, for each frame, where the two hand points fall; touches no file | the figure in memory only |
| command | makes every `mage-<label>` directory's plain and kaftan variant with their `variant.json`, and writes only after all of them have joined | the two units above |

- It takes no argument; any argument is refused with a `usage:` line and code 2, and importing it does nothing (`node-script-rules`). The build never runs it.
- Joining places the parts as decision 2 gives and moves drawings by whole pixels and quarter turns only.
- It refuses, naming the directory and the place: a missing file or part; layers of different sizes; a missing point, or a misplaced one as decision 2 defines it; a shift over its limit; an unknown name; a partly transparent pixel; a visible pixel that would leave the frame.
- In phase 2 the chosen mage's directory `mage` is written to `assets/sprites/`. Phase 1 does not build that.
- `scripts/craftsman-sprites.mjs` stays as it is: it joins frame-wide layers, this joins parts, and the craftsman is task 5's.
- *Rejected: widening the craftsman's script.* The two share only the laying of one opaque pixel over another.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:128-150` — 6. Every variant keeps today's frame, line of feet and frame counts

### 6. Every variant keeps today's frame, line of feet and frame counts

| | Mage | Wolf |
|---|---|---|
| Frame | 64 × 64 | 64 × 32 |
| Frames | `idle` 4, `run` 6, `bend` 4, `death` 6 | `idle` 1, `run` 5, `bite` 5, `death` 4 |
| Direction | right | left |
| Lowest visible pixel | the bottom row, in every frame | the bottom row, in every frame; `sink` left out |
| Standing size | 29–34 rows high, 21–29 columns wide | 27–32 rows high, 57–64 columns wide |
| Place in the frame | standing: inside columns 16–47 and rows 30–63, its middle within one column of column 32, in the kaftan too; running and bending: no higher than row 29 | the nose within three columns of the left edge in `idle` and `bite` |

What single frames must do:

- `run`, mage: the first four frames read as a whole step by themselves, since the game shows only those in 640 ms; the six close into a loop for the page.
- `bend`: full bend, half bend, standing, half bend. The first frame is the full bend, on which the mage stands under reduced motion.
- `death`: the figure falls to the right and lies inside the frame; the last frame lies.
- `bite`: the first frame is the wolf's `idle` frame.

**The crop:** the chosen mage needs no other crop on the small pictures. Standing inside columns 16–47 and rows 30–63 of a sheet of four 64 px frames puts it whole inside every crop, in the band and on Postać, and the craftsman's numbers stay untouched.

- *Rejected: own sizes and counts for each variant.* The task allows them, but they change shared numbers of the scene, and on the page a shorter loop would stand still while the longest one finishes.
- *Accepted with it:* the six-frame run shows only four frames in the game, as today.
- *If wrong:* a mage outside these bounds needs numbers of its own in the scene data, which *To do* 6 provides for.

### From `docs/task-cycles/wlasny-mag-i-wilk/spec.md:169-193` — 8. Order of phase 1, and what is checked

### 8. Order of phase 1, and what is checked

1. The three wolves, and drafts of the three mages' look under `.runs/`. Neither waits for anything.
2. The agreement of decision 3; then the mages' materials, the script, its test and the six mage variants.
3. Once the drawings page works on this branch: every variant looked at on it, at both sizes and at 360 px width; and, where a map with night exists on `main` or on `task/krajobrazy-map`, the night check as *To do* 5 gives it.
4. The review by an agent that drew nothing; then the draft request; then the stop.

Permanent test of phase 1, `tests/mage-sprites.test.mjs`. Its expectations are relations written out by hand on small figures, or a comparison of two files, so none of them needs an entry of the foundation (D-82):

- joining, on small figures made in the test: the order of the parts; each part's point landing on the torso's point, also after a shift and after a quarter turn of the torso; the place of the hand points;
- each refusal of the script, with nothing written;
- the committed mage variants equal, pixel by pixel, to what the script makes from the committed materials.

Two things stay out of the permanent test, because only this spec holds them and a test may expect only what the foundation holds (D-82):

- *The bounds of decision 6,* for mages and wolves alike, are measured once for every variant with `sheet-frames.mjs measure`, and the numbers go into the request.
- *That a worn item hides the starting clothes of its gear place, and only those,* is checked in phase 1 by the reviewing agent on the kaftan's frames. Its permanent case comes in phase 2, with the decision that then holds the rule.

The agent that did not draw reports on each variant:

- that it is not traced, from laying it beside and over today's figure;
- for each mage, where a cap, leggings, a shield, a carrier and a weapon would go in every motion, naming the layer place or hand point;
- for each mage, that both hand points lie on the hand in every frame, seen on a picture with the points marked, since no sheet shows a wrong one;
- for each mage in the kaftan, that nothing of the starting clothes of the torso and the arms shows, and that the hat and the leg clothes are still there;
- that the silhouettes differ as decision 7 asks.

## The other things your Read names (read them in the worktree)

- `guidelines/coding.md`
- `guidelines/coding-node-script.md`
- `guidelines/testing.md`
- `foundations/part_map.md:79-123` build-tools
- `foundations/part_map.md:3-35` browser-view
- `.the-way/elements/part-map/skill/SKILL.md`
- `scripts/measure-passwords.mjs`
- `scripts/craftsman-sprites.mjs`
- `tests/craftsman-sprites.test.mjs`
- `scripts/drawing-variants.mjs`
- `.claude/skills/loop2-scene-art/image.mjs`
- `.claude/skills/loop2-scene-art/cli.mjs`
- `foundations/decisions.md:1147-1160` D-82
- `foundations/decisions.md:5766-5779` D-273
- `foundations/decisions.md:914-931` D-425
- `foundations/decisions.md:993-1006` D-537
- `foundations/decisions.md:6044-6059` D-539
- `foundations/decisions.md:6080-6095` D-601
- `foundations/invariants.md:1547-1555` node-script-rules
- `foundations/invariants.md:1237-1245` sprite-file-content
