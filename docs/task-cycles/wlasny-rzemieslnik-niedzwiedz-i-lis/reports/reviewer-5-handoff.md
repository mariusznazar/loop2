# Handoff: reviewer-5, review of slice 5

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. You did not make this change. Read-only.

- Range to review: `2b5ba7a0..f281e812`, in `.runs/executor-5/wt`.
- Method: `.the-way/task-cycle/review/SKILL.md` (read whole).
- The author's report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-5-report.md`.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/reviewer-5-report.md`.
- Directory for working copies: `.runs/reviewer-5/`.
- `cycle.md` and the other files of `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/` are not yours to read unless named here or in the
  slice's *Read*. Paths of the plan that start with `.runs/` stand under ``.
- Both answers at start: trust boundary yes (`assets/sprite-variants/**` are files from outside:
  check crafted input at that boundary); irreversible operation no.
- Run no product gate.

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

## What to judge (decision 8 of task 4's spec, for animals)

For each variant report: that it is not traced, from laying it beside and over today's figure; that
the silhouettes differ from each other, from wolf 3, today's bear and today's fox, and from the new
foxes of `assets/sprite-variants/creatures/fox/` on the task branch (in the task worktree); that each
reads as its animal at a glance, is not childish, and that every motion reads and closes; the bounds
of *Goal*. The author says bears 1 and 2 are the closest pair (17 % of their area). The human
rejected wolf 1 as looking like a shark and wolf 2 as hard to read. The style's authority is the
section "The style of the mage and of the wolf" of `guidelines/styleguide-browser-view.md`. The look
in motion on the drawings page is a later slice's.


## The slice's section of the plan, word for word (your selection is its *Read*)

### Slice 5 — bears 1, 2 and 3

- **Goal:** Three own bears, labels `1`, `2` and `3`, stand in `assets/sprite-variants/creatures/bear/`, each with the motions `idle`, `run`, `bite` and `death` and a `variant.json` that gives the frames and `sink` 4. They share one style, that of wolf 3 by the style note: broadened by fur, tufts that break the outline and move with the body, no outline, every edge pixel in the darkest shade of its own material, four or more shades, far legs darker, a paler muzzle, chest and paws. They differ in build and colours, not in style: `1` is the high-shouldered one, a tall hump over the forelegs, the back falling to the rump, the head carried low; warm dark brown with a straw muzzle. `2` is the heavy one, a deep belly near the ground, a thick neck, short strong legs, a level back; brown-black with a pale crescent on the chest. `3` is the rangy one, long legs, a long neck with a ruff, the head raised, the belly drawn up; grey-brown with silver tips on the back and dark legs. Each reads as a bear at a glance, with the short tail of a bear, small round ears and broad paws with claws, where the style note gives the wolf a full tail; its silhouette differs from wolf 3 in `assets/sprite-variants/creatures/wolf/3/` and from a fox. No pixel is taken, moved or recoloured from any picture of a pack, today's figure included, whose files serve only to measure and compare. A picture holds pixels alone, each opaque or clear, with no shadow on the ground, glow or time of day. No variant is childish: no large head on short limbs, no round soft shapes, no big eyes. Bounds, columns and lines of pixels counted from 0 in the 64 × 64 frame: `idle` 1 frame, `run` 5, `bite` 3, `death` 4, facing left. The feet stand on line 59, 4 lines above the lower edge as today, which is what the sink of 4 says; the lowest visible pixel is on line 59 in every frame. Standing: 47 to 54 lines high and 55 to 61 columns wide, the nose on column 1, 2 or 3. No visible pixel on columns 0 and 63 in any frame, so nothing is cut by the frame. What frames must do: `run` closes into a loop that reads as a heavy gallop; the first frame of `bite` is the `idle` frame, the second gathers and the third strikes with open jaws, and the three close into a loop; `death` sinks and falls, and the last frame lies, eyes closed. The finished frames are the drawing, so there are no separate materials. The agent draws by code of its own under the ignored `.runs/drawing-code/bear/`, one command of which writes the five files of each label as a unit; after every change of that code it runs the command, handles any obsolete output in the three directories and commits all of the output, never edited by hand. The three are three drawings, not one drawing with other numbers: each has its own body, head and gait. A label is committed as soon as it is finished, so that a finished one stands if the slice has to stop. The report gives the measured numbers of every frame for the request, and what was compared to see that the silhouettes differ. The product shows the change only on the drawings page; slice 7 takes over its walk there: *To do* 4 and the night of *To do* 5.
- **Change:** `assets/sprite-variants/creatures/bear/1/*` · `assets/sprite-variants/creatures/bear/2/*` · `assets/sprite-variants/creatures/bear/3/*`
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:27-46` To do 1 to 3 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/style.md` · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/task-4-spec.md:28-36` Constraints · `.runs/style-reference/wolf-3/fur.mjs` · `.runs/style-reference/wolf-3/lib.mjs` · `.runs/style-reference/wolf-3/own.mjs` · `.runs/style-reference/wolf-3/wolf3.mjs` · `.runs/style-reference/wolf-3/build.mjs` · `.runs/style-reference/wolf-3/sheet.mjs` · `scripts/drawing-variants.mjs` · `src/browser/sim/data/scene.ts:103-169` SCENE_CREATURES and SCENE_FIGHT · `.claude/skills/loop2-scene-art/SKILL.md` · `guidelines/styleguide-browser-view.md` · `foundations/part_map.md:3-35` browser-view · `foundations/decisions.md:5524-5660` D-271 · `foundations/decisions.md:5754-5767` D-273 · `foundations/decisions.md:13517-13557` D-315 · `foundations/decisions.md:13559-13692` D-316 · `foundations/decisions.md:13694-13783` D-317 · `foundations/decisions.md:13935-14009` D-322 · `foundations/decisions.md:12743-12821` D-349 · `foundations/decisions.md:6068-6083` D-601 · `foundations/invariants.md:1237-1245` sprite-file-content
- **Model:** strongest — the slice designs three figures the human chooses from and draws 13 frames of each.
- **Risk:** trust boundary — `assets/sprite-variants/**`
- **Checks:** `node --input-type=module -e "import { readDrawingVariants } from './scripts/drawing-variants.mjs'; for (const v of readDrawingVariants('assets/sprite-variants', { characters: { elementalMage: ['idle', 'run', 'bend', 'death'], craftsman: ['idle', 'run', 'bend', 'death'] }, creatures: { wolf: ['idle', 'run', 'bite', 'death'], bear: ['idle', 'run', 'bite', 'death'], fox: ['idle', 'run', 'bite', 'death'] }, things: {}, props: [], landscapes: {} })) if (v.identifier === 'bear') console.log(v.label, v.sink ?? '', v.files.map((f) => [f.part, f.width, f.height, f.frames].join(' ')).join(', '))"` prints `1`, `2` and `3`, each with the sink 4, frames 64 × 64 and the counts idle 1, run 5, bite 3, death 4 · `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprite-variants/creatures/bear/1/idle.png#64 assets/sprite-variants/creatures/bear/1/run.png#64 assets/sprite-variants/creatures/bear/1/bite.png#64 assets/sprite-variants/creatures/bear/1/death.png#64` and the same with `2` and `3`, compared by hand with the bounds of *Goal*; the tool prints the lower and right edge one past the last pixel, so the line of feet reads 60 · a script kept under `reports/` that finds no edge pixel outside the darkest shade of its material and no visible pixel on columns 0 and 63 in the twelve sheets · a preview of every sheet, and of the three standing bears and their silhouettes beside each other, wolf 3 and today's bear, on a snow colour and on a dark one, looked at · `git status --short` lists only the files of *Change*
- **Depends on:** none
