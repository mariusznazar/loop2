# Handoff: the executor of Slice 2 of the task `stopnie-drabiny` (the styleguide and the kitchen-sink page say what D-482 says of the close button)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `c2af248f`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-2/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-2-report.md`
  (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it). It holds,
  as your method gives, your checks with command and exit code, **Unread material**, **Searches not found
  or unclear**, **Other places that state what changed**, and the own-work check.
- `cycle.md` and the other files of `.runs/task-cycles/stopnie-drabiny/` are not yours to read unless
  this handoff names them.
- Held back: the product's full gate (`npm test` with no file) is the orchestrator's; run only the
  focused checks of your slice. A held-back check does not hold back a walk of the running product
  where your slice asks for one.
- A full `progression` run takes 20-25 minutes (estimate) on this computer; no gate runs beside it, so
  it may use the default threads. Run it in the background and name its start, end and time in the
  report; a run you stop at 30 minutes is a check that did not run.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.


## Current ranges of the foundation (the foundation step moved the log; these hold, not the plan's)

- D-482: `foundations/decisions.md:14076-14180`
- D-485 (new, written by the foundation step: a line of rungs has from one to three rungs): find it by its heading.


## Your slice (copied word for word from the plan)

### Slice 2 — the styleguide and the kitchen-sink page say what D-482 says of „✕”

- **Goal:** In the rule "States of shared controls" of `guidelines/styleguide-browser-view.md`, the entry of the frame of a hint of the tutorial (`src/browser/view/controls/react-hint.tsx`), which reads today "Disabled nie dotyczy, bo stojącą podpowiedź zawsze da się zamknąć", says what D-482 says: the frame's „✕” is out of the reach of the keyboard and the mouse where a window of a program rule or of a rule group covers it whole (task To do 7.2), and gives the state disabled with its look or the reason it has none, as the rule's list of states asks of every shared control. The sentence of the kitchen-sink page for the same state, in `src/browser/kitchen-sink/hint-samples.tsx` ("Wyłączony: nie dotyczy, stojącą podpowiedź zawsze da się zamknąć (D-482)."), says the same as the styleguide. No other rule of the styleguide changes.
- **Change:** `guidelines/styleguide-browser-view.md` · `src/browser/kitchen-sink/hint-samples.tsx`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:35-39` To do, item 7 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:68-72` Questions to settle, question 4 ·
  `foundations/decisions.md:14061-14163` D-482 · `guidelines/coding.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git ls-files -z | xargs -0 rg -U -n "zawsze\s+da\s+się\s+zamknąć"` finds nothing · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py`
- **Depends on:** none

## Note from the orchestrator

The executor of Slice 1 read only the first 509 lines of `guidelines/styleguide-browser-view.md` and reports that as a gap. You read the file whole (it has about 2430 lines; use `offset` and `limit` until you have read every line); a guideline file goes to an agent whole.
