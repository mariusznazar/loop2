# Handoff — review of the whole change (review-change), task `ekran-wyprawy`

You review the whole change of a task cycle of the-way as an agent that made none of it. The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go to the orchestrator in your answer.

- Worktree (read-only for you; work only here): `the task's worktree`, branch `task/ekran-wyprawy`.
- Range: base `13b1327b` (tip of `main` at the start) to head `4dd6f99c6ac61f370de71527238cda6f7322e9bd`. Confirm `git rev-parse HEAD` first. 54 commits, 86 files changed (`git diff --shortstat 13b1327b..HEAD`). The list of commits is in `.runs/task-cycles/ekran-wyprawy/reports/commit-list.txt`.
- Method: read whole `.the-way/task-cycle/review/SKILL.md` (variant: the whole change) and follow it, including `.the-way/task-cycle/review/whole_change.md` and the way it has you select your own foundation and guidelines (WAY-150, WAY-213). The pin is `389d57f1` and did not move.
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/review-whole-report.md` (its first line is `PASS <sha>` or `FAIL <sha>`). It is the input of the cycle's scripts; the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/review-whole/` (directly under `.runs/` of the worktree); remove your copies by full path before returning and say so in the report.
- `cycle.md` and the files of the record directory other than those named here are not yours to read.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository.

## What you review against

- The frozen task, whole: `.runs/task-cycles/ekran-wyprawy/frozen-task.md` (sha256 d980c9460250): its *To do* 1–24, *Acceptance criteria*, answered questions Q1–Q19, *Decisions in play*, and the 19 rows of *Settlements to record* (1–5, 7–20). Coverage of every item, row and projected entry, and source fidelity (the projected entries live in `the approved definition of project 4 in the author's notes`, read-only; the mock-up `makiety_interfejsu/przejscie.html` beside it).
- The plan, whole: `.runs/task-cycles/ekran-wyprawy/plan.md` (31 slices; the orchestrator changed the Model of several slices and added to the Goal or Change of slices 7, 11b, 15a, 18, 19, 20, 22, 23 at their reviews; the plan's *Coverage* and *Choices* sections are claims to verify). The change was made in this order: the foundation entries (commit `33778b83`), then slices 1–28 (1, 2, 3, 4, 5, 6, 7, 8a, 8b, 9, 10, 11a, 11b, 12, 13, 14, 15a, 15b, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28).
- NO slice had a review of its own (all Risk: none; no trust boundary; no irreversible operation), so you judge every slice. Each slice's range is in the commit list (the commits between its base and head; the plan's Slice headings and the reports below name them). The reports of the executors, each a set of claims to verify, not evidence: `.runs/task-cycles/ekran-wyprawy/reports/foundation-entries-report.md`, `slice-1-report.md`, `slice-2-report.md`, `slice-3-report.md`, `slice-4-report.md`, `slice-5-report.md`, `slice-6-report.md`, `slice-7-report.md`, `slice-8a-report.md`, `slice-8b-report.md`, `slice-9-report.md`, `slice-10-report.md`, `slice-11a-report.md`, `slice-11b-report.md`, `slice-12-report.md`, `slice-13-report.md`, `slice-14-report.md`, `slice-15a-report.md`, `slice-15b-report.md`, `slice-16-report.md`, `slice-17-report.md`, `slice-18-report.md`, `slice-19-report.md`, `slice-20-report.md`, `slice-21-report.md`, `slice-22-report.md`, `slice-23-report.md`, `slice-24-report.md`, `slice-25-report.md`, `slice-26-report.md`, `slice-27-report.md`, `slice-28-report.md` (all in `.runs/task-cycles/ekran-wyprawy/reports/`). Slices with a walk through the running product (take the walk's findings as claims): 5, 6, 7, 8a, 9, 10, 11a, 11b, 13, 17, 18, 19, 20, 21, 22, 23, 24, 25.
- No Minor or out-of-scope findings of slice reviews exist (no slice review ran).
- The task's *Acceptance criteria* include a size limit of 127 000 tokens (characters ÷ 2.5, as `.the-way/task-cycle/slice_size.py` counts) for the five guideline files `guidelines/styleguide-browser-view.md`, `testing.md`, `coding.md`, `coding-browser-module.md`, `coding-browser-api-client.md`; the last slice measured 125 484.8 (`313712` characters). Re-measure it.

## Things the orchestrator asks you to check besides the method

1. Executor of slice 7 left unread `guidelines/coding.md`, `coding-browser-module.md`, `testing.md`, D-40, D-42, D-343, D-509 although its handoff named them: judge slice 7 against them with extra care (the cards of the body row, the filter pills, the description of a tab, the name of a part; changes in `src/browser/styles.css`, kitchen-sink samples, tests).
2. Differences from the mock-up that the task does not name as agreed: the acceptance criterion says the screen differs from the mock-up only where the task names a difference or the approved definition gives it. The executors report these differences; judge each: the two-line break of the right text of „Teraz” at 360 px (slice 20); the two sections of the backpack/gear and the map drawing framed with no `card` class (slice 21, the task says two cards); the clock text (data-driven); the main button width (90/98 px vs the mock-up's min-width 96 px, slice 8a); gap 2 px for the mock-up's 3 px (slice 23).
3. The phone layout (slices 16–18, 22): one tree for both layouts, `page-layout.ts` store; the order of the tab „Plecak”; keyboard/screen-reader order against visible order (slice 22 report names it); the focus rules of the menu „⋯” (slices 3, 8b, 18); the counter of „Kronika” (a send leaves „Program” picked so the first entry counts +1 right after the send, slice 16); `scrollToRule` with a rule group open for editing (slice 18).
4. Tests edited outside a slice's planned Change by the orchestrator's decision (slices 8a, 10, 15a, 18, 19): confirm each edit changed only lookup or helper and no expectation.
5. `decision:` quotations: the foundation step changed ~97 lines in 28 test files; verify no assertion changed there (`git diff 13b1327b..33778b83 -- tests` should be comment lines only).
6. D-467 was written only in its map-run part (the Postać part left to the plan of project 4, as a gap of task 2); D-274, D-44, D-499 not edited because the current entries already state the part; judge whether the foundation entries are faithful to the projected wording and to the task's rows.
7. Dead or inert code and repeats the reports name (inert `grid-template-columns` declaration in the phone block of `.run-screen-areas` kept because slice 21's test asserts it; `backpackText`/`gearLine` removed; repeated helpers).
8. The full gate was NOT run on your range (the final gate is CI on the request). Run the focused checks you need yourself; do not run the whole `npm test` unless you judge it necessary and tell the orchestrator why.

## What you return

As the method gives: the first line of the report `PASS <sha>` or `FAIL <sha>`, the graded findings (blocking: Critical and Important; Minor listed apart; outside the task's scope marked as such; each blocking finding naming the slice it comes from or that it comes from none; the mark of contradiction with the settlements as the method gives it), the checks you ran with command and exit code, how many decisions of your index you read whole, your reaches beyond this handoff, **Unread material**, **Searches not found or unclear**, and the working copies line.
