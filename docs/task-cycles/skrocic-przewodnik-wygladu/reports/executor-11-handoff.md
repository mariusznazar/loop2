# Handoff — executor of slice 11

You execute one slice of a task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator: your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make slice 11 below, commit it on the current branch, stop. No other slice, no push.
- Base of the slice: 26986573880e82c1957d4ef1790457294a4ec96f. Frozen task: `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md` (read the passages your Read names). Plan: `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md` (your section is copied below; do not read the rest unless it sends you there). No spec.
- Trust boundary: no. Operation that cannot be undone: no. No slice of this plan changes what a user sees: walk nothing and start no browser.
- Your directory for working copies: `.runs/executor-11/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/executor-11-report.md`. It is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other agents' handoffs and reports (the list of removed sentences, where your section names it, is yours to search and extend).
- Dependencies are installed (`npm ci` done).
- Git: add files by path, never `git add -A`; commit message in English, in the form of the repository's commits (type, gitmoji code, subject), ending with a line `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`.

## Limits on running checks

- Before every test run, at least 5 GB of memory must be free.
- At most 2 test processes at once.
- Tests under `tests/quality` and larger packs always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- No full gate on this computer.

## Current ranges in `foundations/decisions.md`

These hold now and replace the ranges of the copied section where they differ: D-38 5412-5426 · D-45 5545-5559 · D-425 919-937

Ranges of `guidelines/styleguide-browser-view.md` in the section are those of the plan's base 238c6ce5; earlier slices moved lines, so find your rules by their headings.

## Your section of the plan, word for word

### Slice 11 — the rule „What a general rule holds”, the limit of D-931 and its test

- **Goal:** The styleguide has, right after „Sections of screens”, the last rule the template requires, a general rule headed `What a general rule holds`, with *Decision* D-931 and *Invariant* `none`. It says when a sentence of a general rule may be removed, as item 4 of the task's *To do* gives it, and what may be added: only a requirement that stands in none of those places and lists no state of the code, while a rule a second screen takes still moves to the general rules (WAY-422). It gives none of the numbers of the limit and points to D-931. This carries Settlements to record, row 2.
  A new test in `tests/quality/` runs in `npm test` and fails when the length of the whole `guidelines/styleguide-browser-view.md` passes the limit, counted in Unicode characters with an end of line as one character. It names the sentence of D-931 with a line `decision:` and no invariant. Its message gives the length and the limit and says what to do: first remove what is repeated, by the rule „What a general rule holds”, and only when no repetition is left raise the limit by a change of D-931, with a reason; it forbids moving rules out of the repository. A control case on made-up text shows that a file at the limit passes, a file one character over fails, a letter outside ASCII counts as one and CRLF as one. The test is written first and seen failing with a limit below the length.
  D-931, which the foundation step wrote as Foundation entries, row 1, with the limit of 170 000 characters, agrees with the finished file: where the finished file leaves fewer than 7000 characters below 170 000, the limit in D-931, in the quoted sentence and in the test is the finished length plus 7000. The *Verification* of D-931 no longer gives for an agent to compare the part the test now holds.
  The slice closes the shortening of slices 2 to 9, which kept in `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md` each removed sentence with the place it stands in now: every place in the styleguide that the list names still stands in the finished file with the same cases, and a sentence whose place has gone comes back. The report gives, for the description of the request, the length in Unicode characters of the general rules (the whole file but the sections whose heading begins with "The screen " or "The list of accounts"), of the whole styleguide and of the five files `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md` and `guidelines/coding-browser-api-client.md`, at the base 238c6ce5657765d2bdbc53707fd464b41335db56 and finished.
- **Change:** `guidelines/styleguide-browser-view.md` · `tests/quality/test_styleguide_length.py` · `foundations/decisions.md`
- **Read:** `guidelines/styleguide-browser-view.md:331-344` States of shared controls, its opening ·
  `guidelines/styleguide-browser-view.md:807-914` The kitchen-sink page, The drawings page, Sections of screens ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-47` items 4 to 6 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:78-83` the question on the growth of the styleguide ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:123-124` Settlements to record, rows 1 and 2 ·
  Foundation entries, row 1 ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `.the-way/foundations/decisions.md:10260-10339` WAY-168 ·
  `.the-way/foundations/decisions.md:10536-10583` WAY-422 ·
  `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/template.md` ·
  `foundations/decisions.md:5331-5334` the section Look of the browser view ·
  `foundations/decisions.md:5412-5425` D-38 ·
  `foundations/decisions.md:5545-5558` D-45 ·
  `foundations/decisions.md:919-936` D-425 ·
  `guidelines/testing.md` ·
  `guidelines/coding.md` ·
  `tests/quality/test_function_and_file_size.py` ·
  `foundations/part_map.md:79-131` build-tools ·
  `foundations/part_map.md:144-161` agent-workflow
- **Model:** same — writes a binding rule and checks every place the removed sentences rely on
- **Risk:** none
- **Checks:** the new test, seen failing first, then passing: `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_styleguide_length.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_quality_invariants.py`, for the form of the new Python file, each in the background, with at least 5 GB of memory free and at most 2 test processes at once · `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · the headings of the styleguide at the base and now compared by a script: the new one alone is added, none is gone
- **Depends on:** Slice 1 · Slice 9 · Slice 10 · Foundation entries, row 1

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
