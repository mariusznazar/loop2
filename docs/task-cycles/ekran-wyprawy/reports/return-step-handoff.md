# Handoff — the return step (make-change, the return step), task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`, head `fedf2d12aab33b54884f17cc44e4528d36f470a0`; the change under return: `13b1327b..fedf2d12` (the review of the whole change passed on it: `reports/review-whole-report.md` FAIL and its fix, `reports/review-fix-1-report.md` PASS). `.the-way` at `389d57f1`.
- Stage: the return step of a planned change. Method: read whole `.the-way/task-cycle/change/SKILL.md` (no row of its table: the return step) and whole `.the-way/task-cycle/skill/return_step.md`; the foundation step's file `.the-way/task-cycle/skill/foundation_step.md` and, for each entry you write, the `SKILL.md` of its element (`.the-way/elements/decisions/skill/SKILL.md` etc., read as files; you have no skill tool). Section 1 of `change/SKILL.md` gives the search for "other places that state what changed".
- Frozen task: `.runs/task-cycles/ekran-wyprawy/frozen-task.md`; plan: `.runs/task-cycles/ekran-wyprawy/plan.md` (*Foundation entries*, *Coverage*).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/return-step-report.md` (first line = status; the input of the cycle's scripts; writing it is expected). Your directory for working copies: `.runs/return-step/`.
- Guideline files, each whole: `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`. The size limit: the five guideline files (the four above and `guidelines/coding-browser-api-client.md`) must stay at 127 000 tokens or below, characters ÷ 2.5 (measured now: 125 592.0 on the head; grow them by as little as possible, shorten where you can).
- Commits: on the task branch, by path (`git add <paths>`, never `-A`, `.`, `-a`), messages in English in the repository's style, no push, clean tree at the end, no history rewriting. Do not run the full gate; run `python -B .the-way/elements/common/foundation_check.py` (0 errors, without `--skip-test-citations`), `python -B .the-way/instruction-files/check_instructions.py`, and the focused checks of what you touch.
- `cycle.md` and other record files not named here are not yours to read.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository.

Remove your copies by full path before returning and say in the report where each stood and that it was removed.

## What to compare, besides your own search (the orchestrator's list from the slice and review reports)

Compare each against the code and correct the foundation or the stale text in the same change, as `return_step.md` gives:
1. D-321's *Verification* says the scene holds "no text" while D-320 now gives the badge words; D-365 compares its icon with the badge over the mage's head, which now has words beside it (reads looser).
2. D-450's *Verification* says the explanation opens "between the four cells and the backpack"; the backpack left the body row.
3. D-515 says „Pauza” is drawn "by its icon alone" while the header draws the sign as text („❚❚”, „▶︎”); keep the entry faithful to the accepted projected wording unless the code makes it false — if false, correct it and record why.
4. D-178 was changed by this cycle (the number of the energy in `text-strong`) and its *Rejected* kept an old line; the decision template gives `unknown` for an entry marked `the cycle's` (reviewer's note).
5. Stale statements named in reports: `src/browser/run-screen.css` and `src/browser/styles.css` comments about the badge having no text beside its icon (`run-screen.css` about line 1245, `styles.css` about line 1449), `src/browser/view/status-row.ts` comment on `setPace`, `src/browser/view/body-row-cells.tsx` line 6 comment (the row wraps by width), `guidelines/styleguide-browser-view.md` places about the badge icon size being a layout dimension in run-screen.css, `guidelines/coding-browser-module.md` (the table "Files of this kind" has no row for the new control files: a file added after the last audit takes no row, so only check).
6. The decisions' *Verification* clauses `tests:` for the parts the cycle's tests hold (the second fixer moved D-130, D-320, D-334, D-335, D-501, D-515); check the others the change touched (D-311, D-509, D-308, D-276, D-346, D-368, D-370, D-62, D-64, D-343, D-467, D-40, D-42, D-43) for parts a pair of examples still carries and a test now holds, and whether `foundation_check.py` lists `design-token-contrast` as a sentence changed with its test unchanged (its test changed in slice 1: verify).
7. The glossary entry „badge of an item” and the part map: the part map's *Files* patterns must cover the new files (`src/browser/view/controls/react-joined-switch.tsx`, `react-item-badge.tsx`, `react-more-menu.tsx`, `src/browser/view/page-layout.ts`, `backpack-badges.ts`, `tests/view/stylesheet-rules.mjs` and the new tests) — check with the foundation check; add nothing unless it reports a file claimed by no part.
8. The skill `.claude/skills/loop2-play/SKILL.md` (and its `.agents/skills/` copy): the first fixer already removed one stale line; the planner found others that become untrue with this change (the note that the tile table stands under the tab „Teren” — on the phone it moves to „Plecak”; the chronicle-saving script that presses buttons whose `textContent` is exactly „Kronika” — the tabs now carry a counter or description and the phone has its own „Kronika”; its expected measure line). This is outside the task's *To do*, but the return step corrects "every other place that states as what holds today what the change altered": fix those places in both copies with the least text (the skill has a test that keeps its two copies equal; run it: `npm test -- tests/agent_workflow/` focused on the file for the skill).
9. The decisions this change wrote or changed carry the identifiers D-515 (new) and the changes of D-21, D-40, D-42, D-43, D-62, D-64, D-130, D-132, D-178, D-276, D-282, D-308, D-311, D-320, D-322, D-324, D-334, D-335, D-343, D-346, D-368, D-370, D-455, D-456, D-467, D-471, D-474, D-501, D-509 and the invariants `design-token-contrast`, `rule-state-from-pick`, the glossary term; list in your report which of them you wrote or changed *now*, and which row of *Settlements to record* went to which place (row 1 → D-515 etc.; rows 2, 4, 5, 10, 14, 15 → styleguide).

## What you return

Per `return_step.md` and the record's *Return step*: status, commits, the checks with commands and exit codes, for each of: foundation compared with code (what no longer matched and its correction, or none), decisions written or changed, invariants written or changed (each with the task, decision or human that sets its rule), environment facts, glossary terms, part-map changes, projected entries written whole or in part, rows of *Settlements to record* written with their place; your questions and concerns, **Other places that state what changed**, **Unread material**, **Searches not found or unclear**, the working copies line.
