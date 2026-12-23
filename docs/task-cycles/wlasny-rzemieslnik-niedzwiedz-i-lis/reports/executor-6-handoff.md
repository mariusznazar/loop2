# Handoff: executor-6, slice 6

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. Stage: a slice of the plan. Variant of the method: "a slice, or the retry of
a slice".

- Worktree (work from its root): `.runs/executor-6/wt`
- Method: `.runs/executor-6/wt/.the-way/task-cycle/change/SKILL.md` if present there, else
  `.the-way/task-cycle/change/SKILL.md`. Read it whole.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-6-report.md`. The report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it).
- Directory for working copies: `.runs/executor-6/`.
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

## Notes

- Your worktree is a detached checkout of the base made for this slice alone, because other slices
  write at the same time. It is not a working copy you remove: the orchestrator takes your commits and
  removes it. Commit there, and give the commits in your report.
- Draw the code under the task worktree's ignored `.runs/drawing-code/fox/` (absolute path under the
  task worktree root), writing the pictures into your own worktree's `assets/`. It is kept, not removed.
- Do not run Node test files; this slice has none.


## The slice's section of the plan, word for word

### Slice 6 — foxes 1, 2 and 3

- **Goal:** Three own foxes, labels `1`, `2` and `3`, stand in `assets/sprite-variants/creatures/fox/`, each with the motions `idle`, `run`, `bite` and `death` and a `variant.json` that gives the frames and `sink` 16. They share one style, that of wolf 3 by the style note: broadened by fur, tufts that break the outline and move with the body, no outline, every edge pixel in the darkest shade of its own material, four or more shades, far legs darker, a paler muzzle, chest and paws. They differ in build and colours, not in style: `1` is the winter fox, a thick ruff and a bushy tail held level; rust red with black stockings, a white chest and a white tail tip. `2` is the slender one, long thin legs, tall ears, a narrow body and the tail raised in a curve; ochre and sand with brown stockings and a dark tail tip. `3` is the stalker, low on bent legs, the head stretched forward below the line of the back, the largest tail, hanging; dark brown back and legs over rust flanks, a white tail tip. Each reads as a fox at a glance, never as a small wolf: a thin pointed muzzle, large pointed ears, thin legs, a tail about as long as the body and no mane over the shoulders; its silhouette differs from wolf 3 in `assets/sprite-variants/creatures/wolf/3/` and from a bear. No pixel is taken, moved or recoloured from any picture of a pack, today's figure included, whose files serve only to measure and compare. A picture holds pixels alone, each opaque or clear, with no shadow on the ground, glow or time of day. No variant is childish: no large head on short limbs, no round soft shapes, no big eyes. Bounds, columns and lines of pixels counted from 0 in the 64 × 64 frame: `idle` 1 frame, `run` 4, `bite` 4, `death` 4, facing left. The feet stand on line 47, 16 lines above the lower edge as today, which is what the sink of 16 says; the lowest visible pixel is on line 47 in every frame. Standing: 27 to 33 lines high and 51 to 57 columns wide, the nose on columns 6 to 9, where today's fox has it. No visible pixel on columns 0 and 63 in any frame, so nothing is cut by the frame. What frames must do: `run` closes into a loop that reads as a light gallop; `bite` is a movement of its own and no walk frame rearranged, its first frame the `idle` frame, then the fox crouches, springs with open jaws and draws back, in a loop; `death` is a fall of its own, no frame turned upside down, and the last frame lies on its side or belly, eyes closed. The finished frames are the drawing, so there are no separate materials. The agent draws by code of its own under the ignored `.runs/drawing-code/fox/`, one command of which writes the five files of each label as a unit; after every change of that code it runs the command, handles any obsolete output in the three directories and commits all of the output, never edited by hand. The three are three drawings, not one drawing with other numbers: each has its own body, head and gait. A label is committed as soon as it is finished, so that a finished one stands if the slice has to stop. The report gives the measured numbers of every frame for the request, and what was compared to see that the silhouettes differ. The product shows the change only on the drawings page; slice 7 takes over its walk there: *To do* 4 and the night of *To do* 5.
- **Change:** `assets/sprite-variants/creatures/fox/1/*` · `assets/sprite-variants/creatures/fox/2/*` · `assets/sprite-variants/creatures/fox/3/*`
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:27-46` To do 1 to 3 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/style.md` · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/task-4-spec.md:28-36` Constraints · `.runs/style-reference/wolf-3/fur.mjs` · `.runs/style-reference/wolf-3/lib.mjs` · `.runs/style-reference/wolf-3/own.mjs` · `.runs/style-reference/wolf-3/wolf3.mjs` · `.runs/style-reference/wolf-3/build.mjs` · `.runs/style-reference/wolf-3/sheet.mjs` · `scripts/drawing-variants.mjs` · `src/browser/sim/data/scene.ts:103-169` SCENE_CREATURES and SCENE_FIGHT · `.claude/skills/loop2-scene-art/SKILL.md` · `guidelines/styleguide-browser-view.md` · `foundations/part_map.md:3-35` browser-view · `foundations/decisions.md:5524-5660` D-271 · `foundations/decisions.md:5754-5767` D-273 · `foundations/decisions.md:13517-13557` D-315 · `foundations/decisions.md:13559-13692` D-316 · `foundations/decisions.md:13694-13783` D-317 · `foundations/decisions.md:13935-14009` D-322 · `foundations/decisions.md:12743-12821` D-349 · `foundations/decisions.md:6068-6083` D-601 · `foundations/invariants.md:1237-1245` sprite-file-content
- **Model:** strongest — the slice designs three figures the human chooses from and draws 13 frames of each.
- **Risk:** trust boundary — `assets/sprite-variants/**`
- **Checks:** `node --input-type=module -e "import { readDrawingVariants } from './scripts/drawing-variants.mjs'; for (const v of readDrawingVariants('assets/sprite-variants', { characters: { elementalMage: ['idle', 'run', 'bend', 'death'], craftsman: ['idle', 'run', 'bend', 'death'] }, creatures: { wolf: ['idle', 'run', 'bite', 'death'], bear: ['idle', 'run', 'bite', 'death'], fox: ['idle', 'run', 'bite', 'death'] }, things: {}, props: [], landscapes: {} })) if (v.identifier === 'fox') console.log(v.label, v.sink ?? '', v.files.map((f) => [f.part, f.width, f.height, f.frames].join(' ')).join(', '))"` prints `1`, `2` and `3`, each with the sink 16, frames 64 × 64 and the counts idle 1, run 4, bite 4, death 4 · `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprite-variants/creatures/fox/1/idle.png#64 assets/sprite-variants/creatures/fox/1/run.png#64 assets/sprite-variants/creatures/fox/1/bite.png#64 assets/sprite-variants/creatures/fox/1/death.png#64` and the same with `2` and `3`, compared by hand with the bounds of *Goal*; the tool prints the lower and right edge one past the last pixel, so the line of feet reads 48 · a script kept under `reports/` that finds no edge pixel outside the darkest shade of its material and no visible pixel on columns 0 and 63 in the twelve sheets · a preview of every sheet, and of the three standing foxes and their silhouettes beside each other, wolf 3 and today's fox, on a snow colour and on a dark one, looked at · `git status --short` lists only the files of *Change*
- **Depends on:** none
