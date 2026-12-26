# Handoff — executor of slice 1

You execute one slice of a task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator: your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make slice 1 below, commit it on the current branch, stop. No other slice, no push.
- Base of the slice: 8967570412cd331eca5628c0cc1bf1a79f9480fa. Frozen task: `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md` (read the passages your Read names). Plan: `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md` (your section is copied below; do not read the rest unless it sends you there). No spec.
- Trust boundary: no. Operation that cannot be undone: no. No slice of this plan changes what a user sees: walk nothing and start no browser.
- Your directory for working copies: `.runs/executor-1/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/executor-1-report.md`. It is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other agents' handoffs and reports (the list of removed sentences, where your section names it, is yours to search and extend).
- Dependencies are installed (`npm ci` done).
- Git: add files by path, never `git add -A`; commit message in English, in the form of the repository's commits (type, gitmoji code, subject), ending with a line `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`.

## Limits on running checks

- Before every test run, at least 5 GB of memory must be free.
- At most 2 test processes at once.
- Tests under `tests/quality` and larger packs always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- No full gate on this computer.

## Current ranges in `foundations/decisions.md`

These hold now and replace the ranges of the copied section where they differ: D-32 542-556 · D-433 953-969

Ranges of `guidelines/styleguide-browser-view.md` in the section are those of the plan's base 238c6ce5; earlier slices moved lines, so find your rules by their headings.

## Your section of the plan, word for word

### Slice 1 — tables of the guidelines without padding, and a test that keeps them so

- **Goal:** In every table of `guidelines/*.md` outside fenced code no cell carries spaces that align its column: one space stands between the content of a cell and `|`, and the line under the header holds `---` in every column. The content of no cell changes, no line moves, and the indentation before a table inside a list item stays as it is (two spaces in the two tables of colours of „The style of the mage and of the wolf”). A throwaway script in the slice's directory for working copies does it as one unit over the pattern `guidelines/*.md`; it is not committed and the files are not edited by hand. Nine files change; the other eight, whose separator line reads `|---|---|`, are already without padding and stay as they are, so the test accepts a separator with and without spaces around `---`.
  At the root stands `.prettierignore` with the single entry `guidelines/`, claimed in the part map by `build-tools` beside `prettier.config.mjs`. The gate's Prettier run reads `.gitignore` alone (D-32) and is not changed.
  A new test in `tests/quality/` runs in `npm test` and fails when padding returns to a table of a file `guidelines/*.md` outside fenced code. Its message names the file and the line and says that the guidelines are not formatted with Prettier. A control case on made-up text shows that it finds a padded cell, a padded separator and a padded table indented in a list, and passes a table in fenced code, a table without padding and both forms of the separator. The test is written first and seen failing on the padded files. This carries Settlements to record, row 3.
  The copies in `.runs/guidelines-lite/` are for reading only, never a source to copy from: they lost one space of indentation in those two tables of colours.
- **Change:** `guidelines/*.md` · `.prettierignore` · `foundations/part_map.md` · `tests/quality/test_guideline_tables.py`
- **Read:** `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:31-33` items 1 to 3 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:61-65` the question on the padding of tables ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:92-93` Prettier and the trial of the ignore file ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:125-125` Settlements to record, row 3 ·
  `.runs/guidelines-lite/testing.md` ·
  `.runs/guidelines-lite/coding.md` ·
  `tests/quality/test_function_and_file_size.py` ·
  `tests/quality/test_quality_invariants.py` ·
  `foundations/part_map.md:79-131` build-tools ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:542-555` D-32 ·
  `foundations/decisions.md:953-968` D-433 ·
  `foundations/invariants.md:437-446` prettier-source-format
- **Model:** same — a script over nine files and a test that guards them; the class below the orchestrator's is too weak for it
- **Risk:** none
- **Checks:** first the new test, failing on the padded files, then passing: `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_source_tool_scope.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_quality_invariants.py`, each in the background, with at least 5 GB of memory free and at most 2 test processes at once · a script that compares every line of the seventeen files with the base after runs of spaces and hyphens inside the lines of tables are made one, finding no other difference · `node node_modules/prettier/bin/prettier.cjs --check guidelines/testing.md`, which now skips the file · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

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
