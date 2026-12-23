# Handoff — slice 5

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: e7acee11. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-5-report.md
- Your directory for working copies: .runs/executor-5/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 5 — the stage draws a figure of layers as one

- **Goal:** The scene's description of an instant can hold, beside a thing of one picture, a thing of layers — the layers `src/browser/view/scene-figure.ts` returns, a module of an earlier slice the agent reads too — and it says which of its things is the character. `src/browser/view/stage-things.ts` draws both: a thing of one picture as today, and a figure of layers in one plane, on the line the figure stands on, a raised layer lifted in that plane and never set farther away; the figure's frame rounded to a pixel of the canvas once and its layers at whole pixels of the scene from it; a quarter turn made by which corner of the cell goes to which corner of the card, so a turned cell keeps its size in pixels, also mirrored; a shadow from every layer. The glow of Otulina lies right under the thing the description names as the character; the search by `CHARACTER_HREFS` goes. The badge and the glow are measured from the character's frame of 64 × 64 px. The timeline names the character in every scene it gives, still of one picture, and the drawings page's own description of a cell gives the new field too. No picture of the game changes; the one-time comparison of pixels is Slice 9. The rule for a thing of one picture above the ground line stays, since dust and props rely on it.
- **Change:** `src/browser/view/scene-timeline.ts` · `src/browser/view/stage-things.ts` · `src/browser/view/stage-light.ts` · `src/browser/drawings/drawing-unit.ts` · `tests/view/scene-stage-figure.test.mjs` · `tests/view/scene-marks.test.mjs` · `tests/view/drawings-unit.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1715-1758` The screen of a map run · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:39-52` Constraints · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:55-70` 1. The scene composes a figure from several pictures · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:188-188` 6. A thing in the hand has two drawings and quarter turns, the quarter turn · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:308-308` 12. What is tested, on the stage · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:41-44` To do, item 3 · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:113-116` Context, what the stage counts on today · `src/browser/view/stage-camera.ts` · `foundations/decisions.md:12764-12843` D-349 · `foundations/decisions.md:460-476` D-550 · Foundation entries, rows 2 and 6
- **Model:** same — the change reaches the timeline, the stage and the page's drawing unit at once
- **Risk:** none
- **Checks:** first a failing `npm test -- tests/view/scene-stage-figure.test.mjs`: the layers of a figure with a raised arm in one plane at the line of its feet, the glow under all of them, a turned and a mirrored cell of the same size in pixels, no gap between layers at a place that is no whole pixel · `npm test -- tests/view/scene-marks.test.mjs` · `npm test -- tests/view/drawings-unit.test.mjs` · `npm test -- tests/view/scene-timeline-moments.test.mjs`, its expected values unchanged · `npm test -- tests/view/scene-timeline-effects.test.mjs`, its expected values unchanged · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 2 · Foundation entries, rows 2 and 6

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-711 — how the scene draws a described movement — D-711
- Foundation entries, row 6 — D-550 — D-550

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
