# Handoff: executor of slice 7 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 3618723b, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-7-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-7/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

## Limits on checks

- Run the focused checks of your section. Never run the full gate (`npm test` with no file) or the balance measurement `progression`.
- Node tests may run in the background without asking, one run at a time. Long runs go in the background.
- The trial `(the trial's worktree)` is not saved in git: read only, change and delete nothing there, run nothing that writes there.
- Another session of this computer may run its own start of the game or its tests; stop no process you did not start.

## Working copies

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

## Your section of the plan

### Slice 7 — the forest as data, and the one place of far scale

- **Goal:** `src/browser/sim/data/scene-landscape.ts` holds the forest as data and names no colour: the files of the trees and of the snow (the `forest-*.png` files Slice 6 brought), and for each tree its file, its foot point in scene pixels and whether it is mirrored, with no size and no scale. `src/browser/view/scene-depth.ts` is the one place of far scale: a setting with the values *perspective* and *equal*, the horizon on line 80, the distance of a line of the ground, the size of a tree on its line, and the point of the snow pattern at a place of the frame. The numbers are the spec's. The designer's list of 22 trees in the probe is the starting point; the maker sets them a little irregularly, since the advisor found them too even and too symmetrical with a big pine at each edge, keeps every one of the six pictures, a wall with no wide gap, the tallest pines at the sides and sky above every crown. In the designer's layout the least visible tree shows 12 %, close to the limit of a tenth: leave more room. `SCENE_MOMENTS` in `src/browser/sim/data/scene.ts` is fitted to conditions 5 and 6; number, shades and delays of the specks stay. The new `tests/view/scene-landscape.test.mjs`, written first, holds conditions 1 to 7 of the spec at both values, condition 7 (a plaque of a discovery and the badge do not overlap, for one plaque and for the most a discovery shows, at every place the character stands), which nobody has checked, among them; where today's places already overlap, return with the numbers. The case of `tests/view/scene-picture.test.mjs` that ties the files of the data to `assets/sprites/`, which `loop2-container-sprites` rests on, reads the files of the landscape too, and its cases of the specks and plaques take the new places. The old scene, still drawn, shows those places over the old picture until Slice 8; that is expected. A picture of the layout at both values, made with a probe in the maker's own directory, goes beside the report.
- **Change:** `src/browser/sim/data/scene-landscape.ts` · `src/browser/sim/data/scene.ts` · `src/browser/view/scene-depth.ts` · `tests/view/scene-landscape.test.mjs` · `tests/view/scene-picture.test.mjs` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:199-247` The forest in perspective · `.runs/task-cycles/scena-na-three-js/spec.md:373-377` Settled by the orchestrator after the review of the spec · `.runs/task-cycles/scena-na-three-js/reports/designer-forest-wall-probe.mjs` · `foundations/decisions.md:300-324` D-18 · `tests/view/scene-picture.test.mjs:1-54` imports · `tests/view/scene-picture.test.mjs:568-613` the case of the files the data name · `tests/view/scene-picture.test.mjs:1236-1481` the cases of plaques and specks · `foundations/invariants.md:214-224` simulation-isolation · Foundation entries, rows 8 and 11
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · `npm test -- tests/invariants/test_simulation_type_check.py` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change*
- **Depends on:** Slices 2, 3 and 6 · Foundation entries, rows 8 and 11

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-314 — D-314
- Foundation entries, row 11 — D-349 — D-349

## Current ranges, where they differ from the plan's

- `foundations/decisions.md:301-326` D-18 (the plan gives 300-324)
- `tests/view/scene-picture.test.mjs:1-58` imports (the plan gives 1-54)
- `tests/view/scene-picture.test.mjs:571-616` the case of the files the data name (the plan gives 568-613)
- `tests/view/scene-picture.test.mjs:1239-1484` the cases of plaques and specks (the plan gives 1236-1481)
- `foundations/invariants.md:214-225` simulation-isolation (the plan gives 214-224)

## Foundation entries of your *Read*

- row 8: D-314, `foundations/decisions.md:13418-13441`
- row 11: D-349, `foundations/decisions.md:12671-12753`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 199-247 — The forest in perspective

### 5. The forest in perspective

The look follows the trial, as the day's advisor ruled for Mariusz on 2026-12-23 after seeing pictures of both ways: the horizon inside the frame, a tall dense wall of trees, fog between them and sky above the crowns. A smaller clearing behind the characters is accepted.

**Camera.** It is the trial's. It looks straight ahead and is not tilted, so upright pictures keep their shape. The plane of the ground line (line 136 of the frame), where the characters stand, keeps today's scale. The camera stands 56 scene pixels above the ground and 240 in front of that plane, so the **horizon lies on line 80**. The scale of what stands on the ground falls evenly from 1 at line 136 to 0 at line 80.

**Size of the trees.** A tree standing in the plane of the characters would have twice the size of its picture. On line *y* it has 2 × (*y* − 80) / 56 of it: 1.39 at line 119, 1.14 at line 112, 0.82 at line 103. The nearest pines are then about 105 of the frame's 152 lines high, more than twice the character, and the farthest about 60. Without this factor the wall could not be tall: the trees have to stand behind the berry bush and the clearing, where the plain perspective gives them at most three quarters of their picture. The trial enlarged its trees too, by 1.1 to 1.6.

**Bands of trees**, as the probe has them:

- far, foot lines about 103 to 104: tall pines in the gaps of the next band, pale with fog;
- middle, about 107 to 109: tall pines and snowy trees, which make the wall;
- near, behind the clearing, up to line 112: low pines and small trees;
- near, at the two sides, up to line 119: the tallest pines.

**Sky.** Above the horizon the canvas shows one flat colour, a new token of the scene. The fog has the same colour, so the snow and the farthest trees fade into the sky and no line of the horizon is seen. There is no file, no gradient and no cloud. The tint, the cold layer and the blur work on the sky as on the rest.

**Data of a tree.** File, foot point in scene pixels, mirrored or not. The data holds no size and no scale. Every one of the six pictures stands at least once. The number and places of trees are the maker's, within the conditions below.

**The one place of far scale.** `scene-depth.ts` holds one setting with two values, *perspective* and *equal*. The size of trees and the pattern of the snow both come from it. At *equal* every tree has the size of its picture and the snow has even pixels. The horizon, the sky, the foot points, the fog, the shadows and the order do not depend on it. Props, fire and figures do not pass through it: wherever they stand, they keep their full size.

**Conditions on the data**, held by tests at *both* values:

1. Every tree lies whole inside the frame of 336 × 152, its crown below the top edge, so sky stands above it.
2. Every foot line is between the horizon and line 136, so a tree always stands behind the characters.
3. A tree stands farther than a prop or the fire, or its box does not touch the box of that prop or fire. Together with the drawing order of decision 1 this is what "no tree covers" means, also with cropped sides, because cropping moves nothing.
4. Of every tree at least a tenth of its opaque pixels is visible, so none vanishes behind others. The wall may be dense, so the share is low.
5. The path of every speck, from its start to its highest point, lies on snow and touches no box of a tree. The clearing is columns 104 to 248 from line 113 down; today it begins at line 100, so the specks start lower and rise less.
6. The place each plaque of a discovery comes from lies in the crown of a tree: in the upper half of the box of a tall pine.
7. The plaques of a discovery and the badge do not overlap, as today.

No requirement had to be bent for this look. `SCENE_MOMENTS` is adjusted to meet 5 and 6. The number, colours by role and timing of the specks stay.

**Equal pixels.** A prop stands on a line above 136 and thus farther away, and its card is enlarged so that it takes today's place and size. The place of a moving figure is rounded to whole pixels of the canvas in each frame. The canvas has CSS size × density of the screen pixels, so at a whole density every pixel of a figure is equal. At a fractional density, such as 1.25, pixels are uneven today too, and this spec does not change that.

**The still picture.** A script in `scripts/` draws `assets/sprites/forest-scene.png`, 336 × 152 px, from the built game: the data of the forest and `scene-depth.ts`, and the colour of the sky from the token file. It takes the nearest pixel of each source picture and adds no light, shadow, fog, tint, prop or fire. The name and size stay, so `preview.mjs` of the skill `loop2-scene-art` keeps working. After a change of the forest, of the scale or of the sky's colour the script runs again; a test fails while the file differs from the data. The six trees and the tile of snow come unchanged from the predecessor game into `assets/sprites/`.

The request shows a screenshot of the scene at equal scale. It is made by changing the one setting and running the script, and is not committed.

Rejected:

- *A horizon on the top edge of the frame* — the first form of this spec. More open snow and no sky, but the forest is seen from above, as small trees on a plain, and does not resemble the trial.
- *The trial's places of trees* — some stand in front of the berry bush, which the task forbids.
- *A picture file of the sky* — a drawing nobody made, for one flat colour.
- *A size written for each tree* — the return to equal scale would mean editing every tree, and task 3 would repeat it eleven times.
- *Trees placed by a seeded random number* — repeatable, but no condition could be fixed by moving one tree.
- *A screenshot of the scene as the still picture* — it would carry light, and it would depend on the computer that made it.

Cost if wrong: horizon and size of the trees are two numbers in one file, but the places of the trees are chosen for them, so a change means choosing the places again and a new still picture. That is why the picture is shown before any code.

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 373-377 — Settled by the orchestrator after the review of the spec

### Settled by the orchestrator after the review of the spec

- **Wording of D-315 for the flying icon** (the day's advisor for the human, 2026-12-23, as approved in the definition of project 5): „The badge over the character's head, the plaques of a discovery and the icon that flies to the character after a gathering, on its plaque, stay outside them on their solid `panel` background (D-320, D-322, D-365), and so do the specks of light after a completion and the frost on the edges of the frame, which keep their own colours; the cold layer after a death of cold (D-322) lies over the light, under the frost.” The rest of the new D-315 stays as the frozen task quotes it. Today's D-315 says the opposite of the icon in its *Verification* and *Rationale* too: both are corrected. In *Rationale*: the signs the player reads, the flying icon on its plaque among them, keep their colours; in *Rejected*: the flying icon in the light, as before — its plaque takes the hue of the light.
- **Trees** (the advisor, on the picture of the layout): in the designer's layout they stand too evenly and almost symmetrically, with a big pine at each edge. The maker places them a little irregularly, within every condition of decision 5; no second showing is needed.
- **The request** shows the finished scene beside the screenshot of the trial.

