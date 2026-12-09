# Handoff — the review of the fix of the review's Minor findings

You are the reviewer of the whole change, resumed (`review-change`, a review of a fix; read
`.the-way/task-cycle/review/fix.md` for what it reads and what bounds it). Read-only. Send questions to the
orchestrator.

- Worktree: `the task's worktree (the repository root)`, branch
  `task/drobiazgi-czytelnosci-nowego-gracza`.
- Range of the fix to review: `f34b0d7a24d930e2a95f276449a7ea535359ee7a..7dade0a9` (three commits: `bd62ba37`,
  `5ec5741f`, `7dade0a9`); confirm `git rev-parse HEAD` is the head of that range (give the full sha in your
  report's first line).
- Findings file the fix was given: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/fix-findings.md`
  (your Minor findings 1-7 of the review of the whole change, in your words).
- The fix report: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/author-fix-report.md` (claims to verify).
  Finding 7 was a correction in the author's report `reports/author-report.md` (not committed): check the
  corrected *Before* column of the table "What "Wytwórz" now changes in the course of the game" against the
  data and the probe, as you did in the first review.
- Bound of this review: whether each finding is fixed, whether the fix itself brings a new finding (only a new
  Critical or Important finding fails it; a Minor one is listed and blocks nothing), and — as the fix's range
  holds foundation entries — whether the edited entries (D-447 *Rejected*, D-280 *Rationale*, D-40's pair, the
  styleguide rule) keep the meaning their binding sentences give and the 600 words of D-40; run
  `python -B .the-way/elements/common/foundation_check.py`.
- Do not run the full `npm test`. Run the focused checks the fix affects (the changed test files, ESLint and
  Prettier on the changed files, and where cheap the mutant of finding 1 again).
- Report: `.runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/review-fix-report.md`, first line
  `PASS <sha>` or `FAIL <sha>`; the report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it). Working copies in `.runs/review-fix/`.
- Files of the record other than those named here are not yours to read.

## Working copies (word for word from the cycle's skill)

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
