# Handoff — the human's decision on B2 written into D-504 and the styleguide, task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator. The decision below is **the human's** (the day advisor on behalf of Mariusz, with his authorization, 2026-12-12), not the orchestrator's.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`, head `104363e1`. Work from its root. No other agent writes in this worktree while you work.
- Stage: the fix of the blocking finding B2 of the review of the whole change by the human's decision. Method: `.the-way/task-cycle/skill/foundation_step.md` for the entry, read with `.the-way/elements/decisions/skill/SKILL.md` as a file; the styleguide sentence by `.claude/skills/the-way-maintain-styleguide/SKILL.md` as far as a change of one sentence needs it.
- The finding, in the reviewer's words: `.runs/task-cycles/mapy/reports/review-whole-report.md`, „B2”, and the review of the fix, `reports/review-whole-fix-report.md`. The fixer's measurement: `reports/fix-whole-report.md` (B2) and `reports/fix-whole-b2-measure.txt`.
- The human's words, in Polish, the source of the change: „start a — układ zostaje, D-504 dostaje zdanie, że karta trzyma się okna po przewinięciu do niej; przegląd, uzgodnienie fundamentu, potem wypchnięcie i CI jako pełna bramka. W opisie PR-a nazwij wprost słaby punkt (przy większej drużynie w oknie 1280 × 720 „Wejdź jako {imię} →” bez przewinięcia jest ucięty) i drogę b jako możliwą późniejszą zmianę — decyzję o niej Mariusz podejmie po zobaczeniu ekranu.” Way a, as the question put it: the layout stays (the card under the picture of the region, as D-327 and mockup M place it), and D-504 gets a sentence that the card is held in the window from the moment the page has scrolled to it. Way b, which the human did not choose now and may choose after seeing the screen: the card beside the picture from the top, which reopens D-327.
- What to write: D-504 (`foundations/decisions.md`, the entry headed „D-504 — …”; it is this change's own entry) gets the sentence of the human's decision in its binding text, in plain words that are true of the code: at the opening of the page the card stands under the picture of the region in the flow of the page; it is held from the moment the page has scrolled it to the top of the window, and its upper part stands whole in the window then (where the page scrolls less than that, say what the measurement shows at the end of the scroll, and write no promise the code does not keep). Keep the rest of its meaning (Settlements to record row 7). Bring its *Verification* examples, its *Rationale* (what was accepted: with a larger team in a window of 1280 × 720 px the main button is below the lower edge at the opening until a scroll) and its *Rejected* (the card beside the picture, way b, and why it was not taken now) in line, as the skill gives. Change the sentence of the rule „The screen Mapy” of `guidelines/styleguide-browser-view.md` about the card held in the window (around line 1458) to say the same. Change no code and no test; where a test quotes a sentence of D-504 that you change, keep the quoted words standing or say in your report which quotation breaks.
- Check: `python -B .the-way/elements/common/foundation_check.py` (0 errors expected) and `python -B .the-way/instruction-files/check_instructions.py` (0 errors, 0 warnings expected). The full gate is not yours to run.
- Commit by path, message in English in the style of the log. Your directory for working copies: `.runs/decision-b2/`. Report: `.runs/task-cycles/mapy/reports/decision-b2-report.md` (input of the cycle's scripts; name it exactly so): the entry's meaning in one English and one Polish sentence, its mark `the cycle's` with the source „the human's decision, way a”, the commit, the checks with exit codes, **Unread material**, **Searches not found or unclear** (`none` is an answer), working copies removed.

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
