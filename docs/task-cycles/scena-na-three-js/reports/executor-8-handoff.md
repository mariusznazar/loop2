# Handoff: executor of slice 8 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: c53aa48a, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-8-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-8/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

This slice's *Change* alters what a user sees and you walk through it: the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives. The limits below on checks do not hold back the walk or its browser.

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

### Slice 8 — the script of the still picture and the colour of the sky

- **Goal:** `scripts/forest-scene.mjs` draws `assets/sprites/forest-scene.png`, 336 × 152 px, from the built game: the data of the forest (`scene-landscape.ts`) and the far scale (`scene-depth.ts`) that Slice 7 brought, and the colour of the sky from the token file. It takes the nearest pixel of each source picture, writes pixels alone, and adds no light, shadow, fog, tint, prop or fire. The token `--scene-sky` enters `src/browser/tokens.css`, with its source as the maker's choice under this task; its first value is near the designer's picture, and Slices 30 and 33 may change it. Whoever changes the forest, the far scale or that token runs the script `npm run build` and then `node scripts/forest-scene.mjs` and commits its output, which is never edited by hand; this slice does so too. The failing test comes first: `tests/forest-scene.test.mjs` runs the script into a temporary directory and compares pixels with the committed file, as `tests/craftsman-sprites.test.mjs` does. The part `build-tools` of the part map gets the test and the words that it draws the still picture; the script falls under its pattern. The coding guidelines of Node scripts and the lists of integration tests in the testing guidelines get the new files. The old scene shows the new still picture from now on, and the slice looks at it once in the running game, at both sizes.
- **Change:** `scripts/forest-scene.mjs` · `assets/sprites/forest-scene.png` · `src/browser/tokens.css` · `tests/forest-scene.test.mjs` · `foundations/part_map.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `scripts/craftsman-sprites.mjs` · `tests/craftsman-sprites.test.mjs` · `.the-way/elements/part-map/skill/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:234-247` The still picture, and what was rejected · `.runs/task-cycles/scena-na-three-js/task.md:55-55` To do, item 12 · `src/browser/tokens.css:1-12` head of the file · `src/browser/tokens.css:206-222` the tokens of the scene · `foundations/part_map.md:72-111` build-tools · `foundations/invariants.md:1217-1225` sprite-file-content · `foundations/invariants.md:507-515` design-token-sources · `foundations/invariants.md:1517-1525` node-script-rules · `foundations/invariants.md:1257-1265` cross-part-imports · Foundation entries, rows 2, 4 and 7
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/forest-scene.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_node_script_rules.py` · `npm test -- tests/invariants/test_cross_part_imports.py` · `npm test -- tests/view/icons.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 7 · Foundation entries, rows 2, 4 and 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Kolory i siła światła sceny stoją w pliku tokenów; dane gry nie podają koloru.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — What does the player see where the browser cannot draw the scene? — D-551
- Foundation entries, row 4 — Where do the colours and strengths of the scene's light stand? — D-553
- Foundation entries, row 7 — D-271 — D-271

## Current ranges, where they differ from the plan's

- `foundations/part_map.md:72-112` build-tools (the plan gives 72-111)
- `foundations/invariants.md:1217-1226` sprite-file-content (the plan gives 1217-1225)
- `foundations/invariants.md:507-516` design-token-sources (the plan gives 507-515)
- `foundations/invariants.md:1517-1526` node-script-rules (the plan gives 1517-1525)
- `foundations/invariants.md:1257-1266` cross-part-imports (the plan gives 1257-1265)

## Foundation entries of your *Read*

- row 2: D-551, `foundations/decisions.md:14081-14097`
- row 4: D-553, `foundations/decisions.md:14115-14129`
- row 7: D-271, `foundations/decisions.md:5481-5619`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 234-247 — The still picture, and what was rejected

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

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 55-55 — To do, item 12

12. Nieruchomy obraz pokazuje ten sam las co nowa scena: te same drzewa w tych samych miejscach i tej samej wielkości, w pełnym świetle i bez odcienia passy. Światło daje tylko scena, więc w pliku nie ma cieni, mgły, poświaty ani rozmycia (D-315); nie ma w nim też rekwizytów ani ogniska. To jeden plik dla obu rozmiarów sceny. Zastępuje dzisiejszy `forest-scene.png`, który też jest w pełnym świetle i bez cieni.

