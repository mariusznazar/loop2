# Handoff — fix of the finding of the review of correction 1

You are the one author, resumed. Variant of your method: "the fix of a review's findings".

- Worktree: `the task's worktree`; the fix's range runs from the reviewed head `8880a4bfb51732df06c2cc0a67d968c5476ca64d`.
- Method: `.the-way/task-cycle/change/SKILL.md` and `fix.md` beside it.
- Findings file: `reports/correction-1-findings.md` (under `.runs/task-cycles/potem-po-czynnosci/`). One finding.
- Make the fix as small as the finding asks: change only the clause of D-309's *Rationale* after the semicolon, so that it restates nothing of D-335. The shortest wording the reviewer offered is „outside them „Potem” follows D-335”. Change nothing else.
- Report path: `.runs/task-cycles/potem-po-czynnosci/reports/fix-2-report.md`. This report file is the input of the cycle's scripts, so writing it is required.
- Run `python -B .the-way/elements/common/foundation_check.py`, reported with its exit code. No full `npm test`.
- Commit by path; message in English in the form of the repository's log. Push nothing.
- The report holds, under their own headings: **Status** (`done` or another of the method's list); the finding as fixed or contested; files changed with added and removed line counts, and the commit; each check with command and exit code; the own-work check; working copies; reaches beyond the dispatch; **Other places that state what changed**; **Defects left uncorrected**; **Unread material**; **Searches not found or unclear**; choices with the way rejected and its cost.
