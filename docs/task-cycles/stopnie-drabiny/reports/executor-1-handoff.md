# Handoff: the executor of Slice 1 of the task `stopnie-drabiny` (the heading Kto idzie clears the frame of hint 1)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `aa7584bf`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-1/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-1-report.md`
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

### Slice 1 — the heading „Kto idzie” clears the frame of hint 1

- **Goal:** On the screen Mapy, with hint 1 standing over the first character of „Kto idzie” and the keyboard's focus on the heading „Kto idzie” (given to it by „Wejdź — wybierz postać”), the focus outline of the heading stands wholly above the frame of hint 1 in the phone layout at a page area 360 px wide, and still does at 1280 × 720 in the computer layout (task To do 7.1). It rests on Choice „heading space”, copied: "The space under the heading „Kto idzie” in the rule `.maps-who-heading` of `src/browser/maps-screen.css` takes the step of the spacing scale that clears the focus outline, `--space-l` where that clears it, as the review of the tutorial's fix named; one rule for both layouts, no new token and no `@media` block." The comment above the rule says why the space stands. Walk the change in the running game in both layouts, as the walk and the screenshot of your method give.
- **Change:** `src/browser/maps-screen.css`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:35-39` To do, item 7 ·
  `foundations/decisions.md:14061-14163` D-482 · `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/hints-maps-screen.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py`
- **Depends on:** none

## Walk

Your slice changes what a user sees in the running product, so you walk the change in the running game: this walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives, together with the skill `.claude/skills/loop2-play/SKILL.md` (it lies in your Read). Held back are only the full gate and nothing that the walk needs.
