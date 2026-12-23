# Handoff — slice 14

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: b8793f85. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-14-report.md
- origin/main (with task 2) is merged into this branch up to b8793f85; line ranges may have moved: find passages by their names. The trial movement of slice 13 is src/browser/drawings/trial-movement.ts.
- Stage files by explicit paths, never `git add -A`; temporary files only under your directory.
- Your directory for working copies: .runs/executor-14/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 14 — the skill and the styleguide tell how to add a movement

- **Goal:** Both copies of the skill `loop2-scene-art`, equal byte for byte, say in its own form: how to add a movement and its play by a change of data alone, for an action, a target and a state; how to put a thing in a hand, with its two drawings and its grip, and how a play gives another thing; what a new figure must have to take the movements, and what an animal takes; that a drawing a figure lacks leaves it as today and shows as a gap on the page; that the page shows each new movement by itself; and that whichever of tasks 6, 7 and 8 first gives both characters a real movement removes the trial, its files, the place that hands it to the page and the copying of its picture. The sources are `src/browser/sim/data/movements.ts`, `src/browser/sim/data/figures.ts`, `src/browser/view/scene-movement.ts`, `src/browser/view/scene-figure.ts` and `src/browser/drawings/trial-movement.ts`, made in earlier slices and read too. The rule "The screen of a map run" of the styleguide says of the layers of the scene, in its language, that the character may be a figure of layers in one plane, with the glow under all of them. Two places left stale by slice 7 are mended too: the sentence of `guidelines/styleguide-browser-view.md` (near line 176) saying that the times of the scene's movements stand in `scene-timeline.ts`, while the length of a walk now stands in `src/browser/view/scene-movement.ts`; and the comment at `tests/view/scene-picture.test.mjs:123` saying that the scene draws no figure yet. The slice ends with the check of the task's third acceptance criterion: the list of the spec's decision 11 against the actions of the built data; an action it lacks is reported with the row it would get, so that the orchestrator adds it to the cycle record, and one the description cannot say stops the slice.
- **Change:** `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `guidelines/styleguide-browser-view.md` · `tests/view/scene-picture.test.mjs`
- **Read:** `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:71-103` 2. A described movement is a list of images that name part drawings · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:104-126` 3. A figure says how it draws the names · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:148-178` 5. One place picks the movement, from the data · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:179-197` 6. A thing in the hand has two drawings and quarter turns · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:198-205` 7. The game loads part pictures only when a movement of its data needs them · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:206-224` 8. The trial movement lives with the drawings page · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:259-303` 11. Checked list · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:335-338` Foundation entries, other places that must say the same · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:58-58` To do, item 6 · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:62-64` Acceptance criteria · `src/browser/sim/data/figure-parts.ts` · `.runs/task-cycles/ruch-osobno-od-rysunku/reports/parts-coverage.mjs` · Foundation entries, rows 1 and 2
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` · `npm run build`, then `node .runs/task-cycles/ruch-osobno-od-rysunku/reports/parts-coverage.mjs` with exit code 0 and 0 problems · `python -B .the-way/instruction-files/check_instructions.py` · `python -B .the-way/elements/common/foundation_check.py` · each path and name the new text gives found in the code
- **Depends on:** Slice 13 · Foundation entries, rows 1 and 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Ruch postaci jest opisany w danych gry osobno od rysunku, więc jeden opis porusza każdą postacią, a nowa postać przejmuje go bez pisania ruchu od nowa. — D-710

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-710 — how a character's movement is described — D-710
- Foundation entries, row 2 — D-711 — how the scene draws a described movement — D-711

## Working copies (word for word from the cycle's rules)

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
