# Handoff — correction 1 for the human's remarks

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `make-change`, variant "a correction for the human's remarks". Read `.the-way/task-cycle/change/SKILL.md` whole and follow it. A foundation entry or a rule of `guidelines/` that your change turns untrue you correct yourself (the step of the return: `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`, both read whole; write an entry through the element's `SKILL.md` those files name).

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`, head `76ce27af100eebb0e210ebb4637bbcdf422cbf76` (the head of the open request #213; your range starts there). Every file you edit lies inside this worktree: give each edit the worktree's full path. Commit by explicit paths only, with messages in English in the form of `git log`. The process is pinned at `.the-way` (c81d2fa3).

**The remarks.** `docs/task-cycles/wyglad-wspolny/reports/correction-1-remarks.md`, word for word, binding. Of them, two things are yours: **2(b)**, the light frame round a whole screen after a screen is opened by its address, and **2(d)**, the width of the „✕” of a block over the screen. Everything else in the remarks needs no work (items 1, 2(a), 2(c) are let through and 3–10 are accepted). Do the two as the remarks word them, and answer with evidence a point you hold wrong; where the remarks leave a choice (for 2(b), `:focus-visible` in place of `:focus` or `outline: none` for an element with `tabindex="-1"` that receives focus by script), take the smallest reversible one that meets the invariant `browser-view-focus-outline` and D-47 as they stand — prefer a narrowing of the one `:focus-visible` rule over a second rule that sets `outline` — and name it in your report with the way rejected; where only a change of D-47 or of that invariant would let the remark be met, return `returned` with the reason and no code.

**What the two points concern.**
- 2(b): the report of slice 17, finding B (`docs/task-cycles/wyglad-wspolny/reports/executor-17-report.md`, section "Faults outside the files of Change"): the active element is the screen's host element with `tabindex=-1` and the browser counts the programmatic focus as visible; the code that moves the focus is in `src/browser/view/screen-registry.ts` (`focusShown`) and the entry files; the rule is the one `:focus-visible` rule of `src/browser/styles.css`. The focus of a screen container is kept (a screen reader and the keyboard start from the screen); it draws no ring unless the focus came from the keyboard; the ring of a control reached by the keyboard stays as it is. Add the sentence the remarks ask for to the rule of the style guide on focus (found by its heading, „Visible focus” and the one on focus not falling to the page), and a test that checks that the container of a screen draws no ring after an entry by address (a test of the real stylesheet and the real entry code; the browser's own heuristic of `:focus-visible` is seen in the walk).
- 2(d): a button of a sign alone with no frame and no side padding (the `close` variant of the shared button: the „✕” of a hint, of the end-of-run window and of the other blocks over the screen; slices 4 and 10 reports, `reports/executor-4-report.md` and `reports/executor-10-report.md`) is at least as wide as it is high: 40 × 40 px on a computer, 48 × 48 px on a phone, as the „✕” of the item's small window in the mockup of Siedziba (lines 83 and 315 of `siedziba.html`, in the author's notes, outside the repository, a source you may read) is. Add the sentence to the style guide's rule on the button of a sign, and a case on the page of all states (`src/browser/kitchen-sink/`) that shows the „✕” at that size, with a test.

**Foundation to read (whole).** In `foundations/decisions.md`: D-47, D-44, D-396, D-370, D-482, D-265, D-395. In `foundations/invariants.md`: `browser-view-focus-outline`, `browser-view-token-values`, `application-build-kitchen-sink`. `foundations/part_map.md`, `foundations/glossary.md`. **Guidelines (whole):** `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`; the style guide `guidelines/styleguide-browser-view.md` by the rules you change and the rules around them, each rule read whole. `.claude/skills/loop2-play/SKILL.md` for the walk.

**Walk.** Both points change what a user sees: walk them in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, in both layouts: open a screen by its address after a reload (no ring round the screen; then press Tab and see the ring of the first control), and measure the „✕” of a hint and of the end-of-run window (40 × 40 px computer, 48 × 48 px phone). Screenshots shown to the human go where `task-cycle/change/ui_check.md` says.

**Limits on checks.** Never run the full gate (`npm test` with no file): the computer's memory is shared with other work, and the final gate is CI on the request. Run the focused tests of the files you touch and the invariant tests of the browser view (`npm test -- <file>`), Prettier and ESLint on the changed files, `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py`; state each command with its exit code.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/correction-1-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), holds **Defects left uncorrected**, **Unread material** and **Searches not found or unclear**, and names, as the record's item *Return step* gives it, the foundation entries and rules you compared and corrected. `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Working copies.** Your directory is `.runs/correction-1/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
