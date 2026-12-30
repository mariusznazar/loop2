# Handoff — executor of slice 4

You are the executor of one planned slice of a task cycle of the-way. The person who requested this cycle delegated the intermediate choices to the orchestrator.

- Worktree (work from its root): `the worktree of the task`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read the `SKILL.md` whole and each file it names when its step or variant comes.
- Stage and boundary: make slice 4 below and nothing of another slice; commit by path on the current branch; push nothing.
- Frozen task: `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`. Plan: `.runs/task-cycles/naprawy-po-mapie-kucharza/plan.md` (only the passages named here). Spec: none. Base of this slice: `39ead79af`.
- Answers of step 4: trust boundary: no; irreversible operation: no.
- The version of the saved game is not raised. New decisions, if any, are D-1180 to D-1189.
- Directory for your working copies: `.runs/executor-4/`
- Report path: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/executor-4-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the record directory not named here are not yours to read.
- Where the change needs a question answered, return it with the status `questions`.

## Your slice (word for word from the plan)

### Slice 4 — długa nazwa programu na telefonie

- **Goal:** Point 7 of the task holds, on the task branch with `main` and its functions in programs merged: the screen of a map run fits a window 360 px wide also with a long program name, the clock and „⋯” staying on screen; the screen Programy, with the same column, is checked too. A test in the browser, written first, measures the screen of a map run in the phone layout with a long program name and fails on today's column. The suspected cause is `grid-template-columns: 1fr` of `.screen` in `src/browser/styles.css`; `minmax(0, 1fr)` was tried only on a sample page, not in the game.
- **Change:** `src/browser/styles.css` · `tests/browser/screen-layout.test.mjs`
- **Read:** `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:46-46` To do, point 7 · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:53-59` Acceptance criteria · `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md:82-82` Context, point 7 · `foundations/decisions.md:5990-6010` D-396 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/styles.css:250-300` .screen
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/browser/screen-layout.test.mjs`, in the background through the shared queue with at least 6 GB free, the new case seen failing before the style changes · `npm test -- tests/invariants/test_browser_view_token_values.py` · the walk of the two screens in one headless browser in the phone layout
- **Depends on:** none

## Passages of the task that *Read* names

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 46-46:

7. **Długa nazwa programu na telefonie.** Ekran przejścia mapy mieści się w oknie o szerokości 360 px także wtedy, gdy program ma długą nazwę; zegar i „⋯” zostają na ekranie. Sprawdzić też ekran Programy, który ma ten sam zapis kolumny.

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 53-59:

### Acceptance criteria

- Poza punktami 4, 7 i 8 gra zachowuje się tak samo: przejście z tego samego ziarna daje ten sam wynik i te same zdarzenia, a postać stoi na scenie w tych samych miejscach.
- Zapis gry nie dostaje nowej wersji.
- W `landing.ts` i `run.ts` nie ma warunku ani kosztu karmienia, a `made-here.ts` nie zna czasu najedzonych.
- Zmiana reguły kopii, „Porzuć zmiany” i zamiana programu zerują te same liczniki co dziś.
- Test w przeglądarce mierzy ekran przejścia w układzie telefonu z długą nazwą programu i pada na dzisiejszym zapisie kolumny.

From `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`, lines 82-82:

- Punkt 7: przyczyną jest `grid-template-columns: 1fr` w `.screen` (`src/browser/styles.css:270`), bo taka kolumna nie może być węższa niż jej treść. Na stronie próbnej z arkuszami gry, przy 360 px, długa nazwa dała stronę szeroką na 664 px, a po zmianie na `minmax(0, 1fr)` na 360 px; samo `min-width: 0` na liście programów nie pomogło. W samej grze poprawki nie sprawdzono. Ten sam zapis ma ekran Programy (linia 292). Pomiar ekranów stoi w `tests/browser/screen-layout.test.mjs`.

## Limits of this computer (set by the user, they hold for you)

- Before every test run and every build, check that at least 5 GB of memory is free.
- Tests run in 2 processes. Wait for a result by a loop on a condition, never by a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of this computer> -- <command>`.
- Never run the whole directories `tests/sim` or `tests/view` locally, only named files. All tests run on GitHub, which the orchestrator orders.
- Break code on purpose (a mutation probe) only together with the test that is to catch it.
- Never run the full gate locally.
- One browser at a time, headless, and only with at least 6 GB of memory free.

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

## What changed since the plan was written

`main` with the functions in programs (PR 308) is merged into the task branch; the base above holds it. Line numbers of the task and the plan no longer hold: find places by content. The current ranges: D-396 `foundations/decisions.md:5999-6019` · part map browser-view `foundations/part_map.md:3-36`.

## The walk

The slice changes what a user sees, so your walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives; `.claude/skills/loop2-play/SKILL.md` says how to run the game and operate it in a browser. A screenshot goes where `task-cycle/change/ui_check.md` says.
