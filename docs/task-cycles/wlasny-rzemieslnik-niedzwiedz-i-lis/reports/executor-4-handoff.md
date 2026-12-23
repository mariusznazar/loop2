# Handoff: executor-4, slice 4

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. Stage: a slice of the plan. Variant of the method: "a slice, or the retry of
a slice".

- Worktree (work from its root): `.runs/executor-4/wt`
- Method: `.runs/executor-4/wt/.the-way/task-cycle/change/SKILL.md` if present there, else
  `.the-way/task-cycle/change/SKILL.md`. Read it whole.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-4-report.md`. The report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it).
- Directory for working copies: `.runs/executor-4/`.
- Record directory: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/`. `cycle.md` and the other files there are not yours to read unless
  named here or in the slice's *Read*.
- Paths of the plan that start with `.runs/` stand under ``.
- Do not run the product's gate (`npm test` with no file). Run Node tests only as the slice's *Checks*
  name them, one run at a time, at most 3 processes. Commit by naming paths, never `git add -A`; commit
  messages in English in the style of `git log`. Do not push.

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

## Notes (they hold over the slice's section where they differ)

- Your worktree is a detached checkout made for this slice alone (at 3a34c0f8), because the other
  craftsman is drawn at the same time. It is not a working copy you remove: the orchestrator takes
  your commit and removes it. Commit there and give the commit in your report.
- The command that joins a craftsman is `node scripts/craftsman-variants.mjs`, not
  `mage-sprites.mjs`; its test runs as `node --test --test-concurrency=3 tests/craftsman-variants.test.mjs`
  (no `npm test`: your worktree has no `node_modules`). Do not change `mage-sprites.mjs`,
  `mage-materials.mjs` or their test.
- The style: the section "The style of the mage and of the wolf" of
  `guidelines/styleguide-browser-view.md` is the authority.
- Craftsman 1 stands finished. Reuse the general helpers `kit.mjs`, `shared.mjs` and `look.sh` of
  `.runs/drawing-code/craftsman/`; do not edit those shared files (copy one if you must change
  it). Put your own drawing code in `.runs/drawing-code/craftsman-3/`, writing into your own
  worktree's `assets/`. Craftsman 1's report: `reports/executor-2-report.md`.
- The other of craftsmen 2 and 3 is being drawn by another agent now, so compare with craftsman 1,
  mage 2 and today's craftsman; keep strictly to the build and colours your slice gives, so that the
  two cannot come out alike.


## The slice's section of the plan, word for word

### Slice 4 — craftsman 3 in parts, plain and in the kaftan

- **Goal:** Craftsman `3` stands in the repository as materials and as two finished variants, `3` and `3-kaftan`. He is the old leatherworker: the shortest of the three craftsmen by two or three lines, wiry, the shoulders slightly rounded and the head a little ahead of them; grey hair tied at the nape and a long moustache, no beard; a short belted coat with a raised collar and a line of stitching; slate blue and tan leather. He reads as a craftsman at a glance, and his silhouette with the colours removed differs from mage 2's: no wide brim, no pointed hat, no robe or cape. Craftsman `1`, made by slice 2, is a broad bearded smith in a leather apron, and craftsman `2`, made by slice 3, a tall lean carpenter in a flat cap and a green vest; the three differ in silhouette, in the kaftan too, not in colour alone. His style is that of mage 2, by the style note: slender and adult, about four heads high, an outline of one pixel in a dark shade of the colour it encloses, three shades of a material, a few accents. He is built as mage 2 is: six parts, each drawn whole, in the layers body, start and kaftan, with the points and limits of decision 2 of task 4's spec, in the form of file `scripts/mage-materials.mjs` states and `assets/sprite-sources/mage-2/` shows. The drawings bear the common names: torso upright, leaning, stooped; head level, bowed, raised; arm straight, slanted, bent, folded; leg straight, ahead, behind, bent; all of them are drawn, and no further one. What each name means stands in the file figure-parts.ts of commit 79135d51, read with git show 79135d51:src/browser/sim/data/figure-parts.ts. The fists are closed and empty, and no tool or bag is painted on: the hand points, the back and the arms stay free for a weapon, a shield and a carrier. The kaftan is the garment of mage 2, the same cut and the same colours (straw-coloured plant fibre, to the hip, long sleeves, a cord at the waist), redrawn on this build; it hides the starting clothes of torso and arms whole, and no pixel of the bare torso shows under it. No pixel is taken, moved or recoloured from any picture of a pack, today's figure included, whose files serve only to measure and compare. A picture holds pixels alone, each opaque or clear, with no shadow on the ground, glow or time of day. No variant is childish: no large head on short limbs, no round soft shapes, no big eyes. Bounds, columns and lines of pixels counted from 0 in the 64 × 64 frame: `idle` 4 frames, `run` 6, `bend` 6, `death` 8, facing right, the lowest visible pixel on line 63 in every frame. Standing, in all four frames of `idle`: 28 to 33 lines high, 13 to 19 columns wide and at most 21 in the kaftan, inside columns 16 to 47 and lines 30 to 63, the middle within one column of column 32; at least 5 lines of each leg with trouser colour seen below the clothes and below the kaftan. `run` and `bend`: nothing above line 29, and no frame of `bend` higher than the standing figure. What frames must do: the first four of `run` read as a whole step by themselves, since the game shows only those, and the six close into a loop; the first of `bend` is the full bend with the hands at the ground, on which the figure stands under reduced motion, the six close into a loop that works low and rises once; `death` falls to the right inside columns 1 to 62, and frames 7 and 8 lie, eyes closed, as one clear shape with no gaps of one pixel between the limbs. After every change of a material the agent runs `node scripts/mage-sprites.mjs`, which slice 1 taught to join a craftsman's directory `assets/sprite-sources/craftsman-<label>/` into `assets/sprite-variants/characters/craftsman/<label>/` and `<label>-kaftan/`, each with its `variant.json`; it handles any obsolete output there and commits all of the output, never edited by hand. Everything made before, mages included, stays unchanged. The directory `assets/sprite-sources/craftsman/` and `scripts/craftsman-sprites.mjs` belong to today's craftsman and stay untouched. The drawing code goes to the ignored `.runs/drawing-code/craftsman/`; it is a product for the next craftsman, not a working copy, and is not removed. The report gives the measured numbers of every frame for the request, and a picture under `reports/` with both hand points marked in every frame, for the reviewer. The product shows the change only on the drawings page; slice 7 takes over its walk there: *To do* 4 and the night of *To do* 5.
- **Change:** `assets/sprite-sources/craftsman-3/body.png` · `assets/sprite-sources/craftsman-3/start.png` · `assets/sprite-sources/craftsman-3/kaftan.png` · `assets/sprite-sources/craftsman-3/parts.json` · `assets/sprite-sources/craftsman-3/frames.json` · `assets/sprite-variants/characters/craftsman/3/*` · `assets/sprite-variants/characters/craftsman/3-kaftan/*`
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:27-46` To do 1 to 3 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/style.md` · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/task-4-spec.md:28-36` Constraints · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/task-4-spec.md:50-76` 2. What a mage's materials hold · `scripts/mage-materials.mjs` · `scripts/mage-sprites.mjs` · `assets/sprite-sources/mage-2/parts.json` · `assets/sprite-sources/mage-2/frames.json` · `.runs/style-reference/mage-2/build.mjs` · `.runs/style-reference/mage-2/parts.mjs` · `.runs/style-reference/mage-2/heads.mjs` · `.runs/style-reference/mage-2/frames.mjs` · `.claude/skills/loop2-scene-art/SKILL.md` · `guidelines/styleguide-browser-view.md` · `foundations/part_map.md:3-35` browser-view · `foundations/decisions.md:5524-5660` D-271 · `foundations/decisions.md:5754-5767` D-273 · `foundations/decisions.md:13517-13557` D-315 · `foundations/decisions.md:13694-13783` D-317 · `foundations/decisions.md:12743-12821` D-349 · `foundations/decisions.md:11893-11966` D-389 · `foundations/decisions.md:5120-5142` D-445 · `foundations/decisions.md:6032-6047` D-539 · `foundations/decisions.md:14127-14140` D-540 · `foundations/decisions.md:6068-6083` D-601 · `foundations/invariants.md:1237-1245` sprite-file-content
- **Model:** strongest — the slice designs a figure the human chooses from: six parts, three layers and 24 frames that must move well.
- **Risk:** trust boundary — `assets/sprite-variants/**`
- **Checks:** `node scripts/mage-sprites.mjs`, then `git status --short` lists only the files of *Change* · `npm test -- tests/mage-sprites.test.mjs` passes whole · `node --input-type=module -e "import { readDrawingVariants } from './scripts/drawing-variants.mjs'; for (const v of readDrawingVariants('assets/sprite-variants', { characters: { elementalMage: ['idle', 'run', 'bend', 'death'], craftsman: ['idle', 'run', 'bend', 'death'] }, creatures: { wolf: ['idle', 'run', 'bite', 'death'], bear: ['idle', 'run', 'bite', 'death'], fox: ['idle', 'run', 'bite', 'death'] }, things: {}, props: [], landscapes: {} })) if (v.identifier === 'craftsman') console.log(v.label, v.sink ?? '', v.files.map((f) => [f.part, f.width, f.height, f.frames].join(' ')).join(', '))"` prints `3` and `3-kaftan` with frames 64 × 64 and the counts idle 4, run 6, bend 6, death 8 · `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprite-variants/characters/craftsman/3/idle.png#64 assets/sprite-variants/characters/craftsman/3/run.png#64 assets/sprite-variants/characters/craftsman/3/bend.png#64 assets/sprite-variants/characters/craftsman/3/death.png#64` and the same with `3-kaftan`, compared by hand with the bounds of *Goal*; the tool prints the lower and right edge one past the last pixel, so the line of feet reads 64 · `npx prettier --check assets/sprite-sources/craftsman-3/parts.json assets/sprite-sources/craftsman-3/frames.json` · a preview of every sheet, plain and in the kaftan, and of the standing figure and its silhouette beside mage 2, craftsman 1 and craftsman 2 and today's craftsman, looked at
- **Depends on:** Slice 1 · Slice 3
