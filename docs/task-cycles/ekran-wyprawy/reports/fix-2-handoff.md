# Handoff — the fix of the Minor findings of the review of the whole change (make-change, "the fix of a review's findings"), task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`, head `55f03a4d` (the first agent already fixed the five blocking findings in `c7b9e404`, `47143100`, `7cb55f63`, `55f03a4d`; its report: `.runs/task-cycles/ekran-wyprawy/reports/fix-1-report.md`, read it first: the world layout and the tab bar changed). `.the-way` at `389d57f1`.
- You make: the fix of a review's findings, here its Minor findings. Method: read whole `.the-way/task-cycle/change/SKILL.md`, then `.the-way/task-cycle/change/fix.md`; for any walk, `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`. You have no skill tool.
- Findings file (the reviewer's words): `.runs/task-cycles/ekran-wyprawy/reports/fix-1-findings.md`; yours is its section "Minor findings (all within the task)", 18 items. The full review is `reports/review-whole-report.md`.
- Frozen task: `.runs/task-cycles/ekran-wyprawy/frozen-task.md`; the plan `plan.md` beside it (read the Slices and sections that the findings name).
- Guideline files, each whole: `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`; `.claude/skills/loop2-play/SKILL.md` for any walk (sections you need).
- Foundation entries by identifier (each whole, by searching its heading): those the items name (D-130, D-320, D-334, D-335, D-501, D-515, D-509, D-311) and the invariants/glossary where an item points there.
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/fix-2-report.md` (first line = your status). Your directory for working copies: `.runs/fix-2/`.
- Commits: on the task branch, by path (`git add <paths>`; never `-A`, `.`, `-a`), messages in English in the repository's style, no push, a clean tree at the end, no history rewriting. Do not run the full gate; run focused checks, `python -B .the-way/elements/common/foundation_check.py` (0 errors), `python -B .the-way/instruction-files/check_instructions.py`, eslint and prettier on the touched files, and `npm test -- tests/quality/test_function_and_file_size.py` where you touch code.
- `cycle.md` and other record files not named here are not yours to read.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository.

Remove your copies by full path before returning and say in the report where each stood and that it was removed.

## What you return

As `fix.md` gives: status, commits, the checks with commands and exit codes, the walk and its evidence where you changed what a player sees, **Defects left uncorrected** (each item you did not fix, with its reason and place), **Unread material**, **Searches not found or unclear**, the working copies line.

## Decisions of the orchestrator for the Minor findings (autonomous choices, not the human's approval)

Fix each Minor finding, one commit per group of related ones, tests first where behaviour changes. Where an item cannot or should not be fixed, say so in the report with the reason and leave it (it then goes to the request's list):
- 1 (Verification of D-130, D-320, D-334, D-335, D-501, D-515): move the parts the cycle's tests now hold under *tests:* of each decision, by `.the-way/elements/decisions/skill/SKILL.md` (read as a file), naming the real tests; leave a "compare" line only for a part no test holds.
- 2: add the `decision: D-509` lines in `tests/view/body-row-motion.test.mjs` (and wherever D-509's new paragraph's tests stand) quoting the sentence of D-509 as the foundation check requires.
- 3 (main button width): give the main button `min-width` of the mock-up through a token in `src/browser/tokens.css` with its `Source:` (the 96 px of przejscie.html line 194), by the styleguide rule "Every value with its source".
- 4 (2 px gap vs 3 px): leave the nearest step and say it (an agreed step of the scale) unless a token of 3 px already exists in the scale.
- 5: the first fix agent says the tab bar has no frame now, so the overhang may be moot; re-measure, fix only what remains.
- 6 (reading order of the phone tab „Plecak”): the first fix agent changed the layout; re-check; if the markup can follow the visible order with the existing tests kept, do it; otherwise leave and state why.
- 7: draw the open menu sample from `ReactMoreMenu` if it can be opened in a controlled way (an optional initial-open prop is a change of a shared control: only if small and tested); otherwise leave with the reason.
- 8, 9, 10, 11, 12, 13, 14, 15: fix as the findings say (words of the badge sample „{n} × {nazwa}”; no 360 px width in a sheet other than in the allowed places; remove `.backpack-text`; rename `gear-lines.ts`/`body-row.ts` places or move the shared type to where it belongs, keeping the file part map: do not add files that need a part-map entry — if a rename needs one, leave and say so; a shared helper `tests/view/` for `rulesUnder`/`declared` replacing the copies of this task's tests (the older copies may stay); compute `nowAndNext` once; one resize listener cleanup path or a note why none exists; shorten the comments to the "why" within the rule Comments).
- 16 (U+FE0E on Android): cannot be fixed by code; say in your report that it stays unchecked for the request.
- 17: „plakietka przedmiotu” in `guidelines/coding-browser-module.md`.
- 18: make the rounded ends of the tree bar on Postać follow `--bar-width` too, or document the difference in the rule "Bars of the game" in one sentence; whichever is smaller; keep the guideline total within 127 000 tokens (characters ÷ 2.5; now about 125 482): measure it at the end and report the number.
- The first fix agent left these defects uncorrected, which are not yours: the plaques sit under the action on the left where the row's data part wraps (rule-list.tsx), the phone's blocks drawn with a copy of the card look at the end of run-screen.css, the page's menu bar „Konto” on the phone.

