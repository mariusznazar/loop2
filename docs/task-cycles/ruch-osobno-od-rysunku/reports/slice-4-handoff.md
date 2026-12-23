# Handoff — slice 4

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 78ba19ef. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-4-report.md
- Your directory for working copies: .runs/executor-4/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 4 — the craftsman has arms too, and one description moves both

- **Goal:** `assets/sprites/craftsman-bodies.png` and `assets/sprites/craftsman-arms.png` hold for the craftsman the same cells the slice before made for the mage: seven bodies of 64 × 64 px with no arm, hand or sleeve (`upright`, `leaning`, `stooped`, each for any legs, and `leaning` with the four leg pairs of a walk) and eight arms (`straight`, `slanted`, `bent`, `folded`, near and far, each with a closed hand, the far one in the darker tones of the far side). The pictures are finished files, made with the steps of the skill the agent reads — a frame cut, reworked as text, written as PNG — in colours the character's own sheets hold and no other, checked against those sheets by a one-time script. The agent looks at both pictures enlarged, and at the figure composed of them beside the character's own standing frame, before it commits. Today's sheets are not touched. The mage's two pictures and its row in `src/browser/sim/data/figures.ts` are the pattern. The craftsman's figure stands beside it, and the table of figures now has to hold one for every archetype. `tests/view/scene-figure.test.mjs` gets two cases: one description written in the test moves the mage, the craftsman and the six-part figure of the test, the thing on the hand in each also facing left and the feet on the line; and no play of the game's data lacks a drawing at any archetype. The list of `README.md` and the table of `tests/view/icons.test.mjs` name the two files. The look in motion is left to Slice 13, the first that shows it, with item 2 of the task's To do and its second acceptance criterion.
- **Change:** `assets/sprites/craftsman-bodies.png` · `assets/sprites/craftsman-arms.png` · `src/browser/sim/data/figures.ts` · `tests/view/scene-figure.test.mjs` · `README.md` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `guidelines/styleguide-browser-view.md:1715-1758` The screen of a map run · `.claude/skills/loop2-scene-art/SKILL.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:104-126` 3. A figure says how it draws the names · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:127-147` 4. Arms and armless bodies of today's characters · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:306-307` 12. What is tested, and on what · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:36-40` To do, item 2 · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:50-57` To do, item 5 · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:62-64` Acceptance criteria · `src/browser/sim/data/figure-parts.ts` · `src/browser/sim/data/scene.ts:68-100` SCENE_MAGES · `tests/view/png-pixels.mjs` · `foundations/decisions.md:5540-5682` D-271 · `foundations/decisions.md:14137-14153` D-415 · `foundations/decisions.md:12764-12843` D-349 · `foundations/decisions.md:14154-14168` D-540 · `foundations/invariants.md:1337-1346` sprite-credits · `foundations/invariants.md:1237-1246` sprite-file-content · Foundation entries, rows 2 and 5
- **Model:** strongest — pixel drawing by hand that is judged by eye
- **Risk:** trust boundary — assets/sprites/**
- **Checks:** first the failing cases of `npm test -- tests/view/scene-figure.test.mjs` · `npm test -- tests/view/icons.test.mjs` · a one-time script that prints 0 colours of the two pictures outside the craftsman's own sheets · `npm run build` · `git diff --stat` shows no sheet of today changed · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck`
- **Depends on:** Slice 3 · Foundation entries, rows 2 and 5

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
