# Handoff — slice 2

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 892dda94. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-2-report.md
- Your directory for working copies: .runs/executor-2/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 2 — a figure turns an image into layers

- **Goal:** `src/browser/sim/data/figures.ts` holds the form of a figure as decision 3 of the spec gives it, the form of a held thing with its two drawings and their grips as decision 6 gives it, the table of things, empty, and one figure, the wolf's, from its sheets of today: `upright` from the standing frame and `leaning` from the bite, drawn facing left, with their points and boxes read from the pictures. The table of the archetypes' figures is there with no row yet, in a type that allows a missing row; Slice 3 brings the mage and Slice 4 the craftsman and closes the type. A new pure module of the view, `src/browser/view/scene-figure.ts`, takes a figure, an image, the things in the hands and the way the figure faces, and returns the layers from back to front — picture, cell, whole-pixel place from the figure's frame, quarter turns, mirrored — and holds a second function that names the drawings a movement asks for and the figure lacks. It holds the rules of decision 3 in one place: a cell of the asked posture of the legs first, counted from the torso's own turn, then the cell with no legs named; a cell facing left mirrored before anything else counts; the base of the torso over one column; the lowest filled row of torso and legs on the line, then the shift. A thing lies just behind its arm with its grip on the hand. It reads an image in the form of `src/browser/sim/data/movements.ts`, made in the slice before, which the agent reads too. Nothing in the game uses the module yet. Both new files get their rows in the tables of the guidelines.
- **Change:** `src/browser/sim/data/figures.ts` · `src/browser/view/scene-figure.ts` · `tests/view/scene-figure.test.mjs` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:39-52` Constraints · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:55-70` 1. The scene composes a figure from several pictures · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:104-126` 3. A figure says how it draws the names · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:179-197` 6. A thing in the hand has two drawings and quarter turns · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:304-311` 12. What is tested, and on what · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:339-346` Left to the maker · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:26-35` To do, item 1 · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:50-57` To do, item 5 · `src/browser/sim/data/figure-parts.ts` · `src/browser/sim/data/scene.ts:1-170` ScenePicture to SCENE_FIGHT · `src/browser/view/scene-sprite.ts` · `tests/view/png-pixels.mjs` · `foundations/decisions.md:12764-12843` D-349 · `foundations/decisions.md:14154-14168` D-540 · `foundations/invariants.md:214-225` simulation-isolation · `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:37-54` simulation · Foundation entries, rows 1 and 2
- **Model:** strongest — the geometry of turns, mirroring and the standing line is designed once here for every figure and thing
- **Risk:** none
- **Checks:** first a failing `npm test -- tests/view/scene-figure.test.mjs`: a figure of six parts and one of body cells, both made in the test; feet on the line in each, also kneeling and lying; a thing's grip on the hand in both drawings, every turn, and mirrored; a body cell for a kick that leaves standing as it was; the order of an image; the shift going the way the figure faces; what a figure lacks; the torso part of the same description moving the wolf, right and left; and, for every figure of the data, every point on a filled pixel, every box fitting its cell and every file in `assets/sprites/` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 1 · Foundation entries, rows 1 and 2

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
