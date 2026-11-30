# Handoff — the fix of the red CI run, task `przedmioty-jako-egzemplarze`

You fix the failure of the final gate (the CI run on the request) in a task cycle of the-way, as a fresh
agent of the type that makes a change, dispatched by the orchestrator of `implement-task`. The person who
requested the cycle delegated every intermediate choice to the orchestrator; nothing you write is that
person's approval. You never ask the human; your questions go back to the orchestrator in your report.

## Where you work and what you make

- The task's worktree: `the task's worktree root`, branch
  `task/przedmioty-jako-egzemplarze`. The head is `c7cf42ad` (the commit that removes the cycle's record
  from the branch); your fix range runs from it. `.the-way` is pinned at
  `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`; scripts run from the root as `.the-way/<path>`;
  `node_modules` is installed.
- Your stage: **the fix of a failed gate** (`make-change`, the variant „the fix of a review's findings”):
  read whole `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/fix.md`.
- The findings file (the failure, written by the cycle from the CI log):
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-ci-findings.md`. Read it whole.
- What to do: make the three files named there pass the formatter exactly as the product's test runs it.
  The test is `tests/quality/test_quality_invariants.py`, `test_prettier_source_format`: find the
  flags and patterns it passes (`PRETTIER_FLAGS`, `PRETTIER_PATTERNS`, in that file or the module it
  imports) and the rule `### Formatter` of `guidelines/coding.md` (read it whole), then run the
  formatter's `--write` on those three files only, with the same flags, from the root. Change nothing
  else: no code, no test body. If the formatter's output changes more than layout (it must not), say so
  and stop.
- Checks (no full gate; `npm test` with no file belongs to the orchestrator): the formatter's `--check`
  (the same command with `--check`) on the three files, exit 0; then
  `npm test -- tests/quality/test_quality_invariants.py` (all the quality invariants, which includes the
  formatter's check of every source file the product lists), exit 0; and, one file per `npm test -- <file>`,
  the three test files themselves (`tests/view/gear-lines.test.mjs`, `tests/view/hand-piece-words.test.mjs`,
  `tests/view/world-area.test.mjs`), exit 0. Report each with its command and exit code.
  Also run, for what the CI also checks in `tests/quality`, `npm test -- tests/quality/test_source_tool_scope.py`
  and `npm test -- tests/quality/test_function_and_file_size.py`.
- Commit by path (`git add <paths>`), one commit, message in English (`style: :art: …`).
- Your directory for working copies: `.runs/fix-ci/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-ci-report.md`; its first line is your status;
  it holds your commit, each check with command and exit code, your own-work check, the reach beyond this
  handoff, **Unread material** and **Searches not found or unclear** (`none` where none). Where your
  harness refuses the write, return the report whole as your answer.
- `cycle.md` and the other files of the record directory are not yours to read unless this handoff names
  them.

## Working copies (word for word from the cycle)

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
