# Handoff — slice 3

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 6176eba4. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-3-report.md
- Your directory for working copies: .runs/executor-3/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 3 — the mage has arms and a body without them

- **Goal:** `assets/sprites/mage-bodies.png` holds seven cells of 64 × 64 px with no arm, hand or sleeve: `upright`, `leaning` and `stooped`, each for any legs, and `leaning` with the four leg pairs of a walk (near leg `ahead > straight > behind > bent`, far leg `behind > bent > ahead > straight`). `assets/sprites/mage-arms.png` holds eight cells: `straight`, `slanted`, `bent` and `folded` for the near arm and for the far arm, each with a closed hand, the far one in the darker tones of the character's far side. The pictures are finished files, made with the steps of the skill the agent reads — a frame cut, reworked as text, written as PNG — in colours the character's own sheets hold and no other, checked against those sheets by a one-time script. The agent looks at both pictures enlarged, and at the figure composed of them beside the character's own standing frame, before it commits. Today's sheets are not touched. The figure of the mage stands in `src/browser/sim/data/figures.ts`, made in the slice before, with points and boxes read from the finished pictures; `tests/view/scene-figure.test.mjs`, also made there, checks every figure of the data. The list of `README.md` and the table of `tests/view/icons.test.mjs` name the two files as made by hand from the pack Pixel Crawler. The game shows none of it: the look at the figure in motion on the drawings page is left to Slice 13, the first that shows it, with item 2 of the task's To do and its second acceptance criterion. If the branch already holds the own mage of task 4 when this slice starts, the slice stops and reports it, since the arms are then drawn for the craftsman alone.
- **Change:** `assets/sprites/mage-bodies.png` · `assets/sprites/mage-arms.png` · `src/browser/sim/data/figures.ts` · `README.md` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md:1715-1758` The screen of a map run · `.claude/skills/loop2-scene-art/SKILL.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:104-126` 3. A figure says how it draws the names · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:127-147` 4. Arms and armless bodies of today's characters · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:36-40` To do, item 2 · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:62-64` Acceptance criteria · `src/browser/sim/data/figure-parts.ts` · `src/browser/sim/data/scene.ts:68-100` SCENE_MAGES · `tests/view/png-pixels.mjs` · `foundations/decisions.md:5540-5682` D-271 · `foundations/decisions.md:14137-14153` D-415 · `foundations/decisions.md:12764-12843` D-349 · `foundations/invariants.md:1337-1346` sprite-credits · `foundations/invariants.md:1237-1246` sprite-file-content · Foundation entries, rows 2 and 5
- **Model:** strongest — pixel drawing by hand that is judged by eye and sets the pattern for the craftsman
- **Risk:** trust boundary — assets/sprites/**
- **Checks:** first `npm test -- tests/view/scene-figure.test.mjs`, failing for the points and boxes until the picture and the data agree · `npm test -- tests/view/icons.test.mjs` · a one-time script in the agent's directory that prints 0 colours of the two pictures outside the mage's own sheets · `npm run build`, which checks each PNG · `git diff --stat` shows no sheet of today changed · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck`
- **Depends on:** Slice 2 · Foundation entries, rows 2 and 5

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Dopóki w grze stoi obecny rzemieślnik, jego ręcznie dorysowany strój jest jedynym wyjątkiem od reguły, że do postaci z paczki dorysowuje się tylko brakujący ruch. — D-271

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-711 — how the scene draws a described movement — D-711
- Foundation entries, row 5 — D-271 — D-271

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
