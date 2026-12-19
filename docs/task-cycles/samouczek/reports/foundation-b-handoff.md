# Handoff — Foundation entries, part B (the look and the controls: D-501, D-40, D-42, D-44, D-274, D-275, D-272, D-447, D-329, D-513, D-509, D-499, a glossary term)

You write foundation entries of one task cycle of the-way (the foundation step). The orchestrator has
delegated the intermediate choices of the cycle; nothing here is the human's approval of a choice.
Your answers to every question come from the task, its sources and the foundation; where none gives one, return `questions` or `blocked` as `task-cycle/skill/foundation_step.md` gives.

## Where you work
- Worktree (your working directory and the root of relative paths): `the worktree of the task (the repository root)`, branch `task/samouczek`, base `31b454d725190b758055dc05fa42faeade186e1d`, pinned the-way `.the-way` at `0a0ec260`. Dependencies are installed. The branch already holds the commits of agent A (entries D-482 and new decisions).
- Stage: the foundation step of the plan's *Foundation entries*, `task-cycle/skill/foundation_step.md` (read it whole), by the pinned `SKILL.md` of each element: `.the-way/elements/decisions/skill/SKILL.md`, `.the-way/elements/invariants/skill/SKILL.md`, `.the-way/elements/glossary/skill/SKILL.md`, `.the-way/elements/part-map/skill/SKILL.md`. You have no skill tool: a skill a file names by name alone is the `SKILL.md` whose frontmatter `name:` is that name, read as a file under `.the-way`. Method of commits: `.the-way/task-cycle/change/SKILL.md` section on foundation entries only where `foundation_step.md` sends you there; you take none of its variant rows.
- Boundary: you write only the entries assigned below, in the files of `foundations/` (and, where the assignment says so, the lines `// decision:` of tests), commit them, and return. You write no product code.
- `cycle.md` and the other files of `.runs/task-cycles/samouczek/` are not yours to read, except the files named here.
- Commits: only your files, explicitly by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`); messages in English in the repository's style (`docs: :card_file_box: …`); never skip hooks; do not push.
- Your directory for working copies: `.runs/foundation-b/`. Report: `.runs/task-cycles/samouczek/reports/foundation-b-report.md` — its first line is yours; it is the input of `task-cycle/remarks_check.py` (the case the note on report file names leaves open).
- No agent of the cycle runs the full gate (`npm test`). You may run focused checks: `python -B .the-way/elements/common/foundation_check.py` (and `--skip-test-citations` where a test of the same task is still to come, as WAY-321 gives) and `npm test -- <one test file>`.

## Working copies (copied word for word from the cycle's skill)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.

Before you return remove your copy (a worktree with `git worktree remove --force`, then `git worktree prune`), by its path written out in full, never through a shell variable, and state in the report where each stood and that it was removed.

## Sources
- Frozen task (whole, binding): `.runs/task-cycles/samouczek/task-frozen.md` — read *To do* items 11–14, *Decisions in play*, *Settlements to record* and the answered questions the rows cite.
- Plan (only its section *Foundation entries* and the note under it): `.runs/task-cycles/samouczek/plan.md` lines 7–59. Row numbers below are the numbers of that table; "task row n" is a row of the task's *Settlements to record*.
- The approved project definition holds each projected entry in full, whole as the human approved it: `the approved project definition in the author's private notes` (approved 2026-12-19, fingerprint `ad7c9e91`). **Find each entry by its heading, never by the line numbers of the task** (they moved by about 17–19 lines); read the whole entry there. It is in the author's private notes: copy nothing of its path into the repository.
- The current log `foundations/decisions.md`, `foundations/invariants.md`, `foundations/glossary.md`, `foundations/part_map.md`. Read each decision you change or replace whole, its *Rejected* included, and run the search of the whole foundation of "2. Search the foundation" in `.the-way/elements/common/way_of_working.md` (read that file's sections 1–3).
- The decision index of the orchestrator's selection: `.runs/task-cycles/samouczek/reports/decision-index.md` (large; use it to find entries, not as a substitute for reading the entries you change).
- Mind: a decision's binding sentences have at most 600 words in all (`.the-way/elements/decisions/template.md`, "Binding sentences"); current D-482 stands at 596; a row the named decision cannot hold is written as a new decision marked `the cycle's`.

## Your assignment
Entries (row numbers of the plan's table *Foundation entries*):
- row 4 — D-501: the paragraph on the step and the window (heading "(new) — Which shared controls besides the button, the fields and the pick cell do the screens build on?" in the definition; D-501 in the log); keep its paragraph on „⋯” and „Objaśnienia”.
- row 5 — D-40 (a block over the screen: a step and a window of the tutorial), keeping the paragraph on `on-accent` on `selected` and the paragraphs on the bracket of a condition as the task's *Decisions in play* gives.
- row 6 — D-42: the paragraph on what lies dimmed under a step or a window; the single-place sentences move to D-447, D-322, D-513, D-509; keep the `on-accent` on `selected` threshold and the bracket's background and frame sentences; the example „Opisy” becomes „Objaśnienia”.
- row 7 — D-44: the hint-frame sentence goes; keep in the test of `positive` the words "and as the plain button in all else"; the rationale sentence on actions shown as text refers to D-275.
- row 8 — D-274: the button that leads on in a step or a window is a main button; its paragraph on the page of a map and on „Wybierz mapę →” moves to D-329 and D-447.
- row 9 — D-275: „Pomiń” and „Pomiń samouczek” are secondary actions; keep „Autorzy grafiki” with its test, its example and the rationale sentences, as in the log at the base.
- row 10 and row 34 (task row 10) — D-272: a picture at the top of a window of the tutorial that opens a new part of the game; its second paragraph stays in the log's wording; the picture of the window is the middle of the band of Siedziba under an amber layer of 12 %.
- row 15 — D-447: „Wybierz mapę →” from D-274 as a link on each character card at the camp, `narrows D-274`, the 3:1 of the green frame from D-42.
- row 16 — D-329: the test of „Wejdź jako {imię} →” and „Wejdź →” from D-274, `narrows D-499`.
- row 17 — D-513: the 2:1 of the track from D-42.
- row 18 — D-509: its paragraph on the body row (it holds it already); the sentence leaves D-42.
- row 19 — D-499: only the part on the step and the window framed in `accent` and the small heading of a window in `accent`; the rest is task 7's.
- row 24 — the glossary term "secondary action": the skip of the steps added, „Autorzy grafiki” kept.
The writer before you (agent A, commits on this branch) wrote D-482, the two new decisions and the new decisions of the task rows; read them in the log before you write, so that the references agree. Agent A's numbers: D-518 the animation of the pick (+ task rows 19, 24), D-519 the paused first map run, D-520 task rows 1 and 18, D-521 row 2, D-522 row 16, D-523 rows 3 and 4, D-524 row 5, D-525 row 6, D-526 row 9, D-527 rows 8 and 23, D-528 rows 13 and 17, D-529 rows 20, 21, 22, D-530 row 12; D-517 is withdrawn. D-482 stands whole as projected. Read the decisions you cite whole (A read D-308, D-199, D-501, D-447, D-329, D-122, D-51 only through the task's quotations). Your own new numbers, if any, go into your report.


## Report
Full report to the path above: for each entry its identifier, its mark (`row <n>`, `projected` or `the cycle's`), one sentence of its meaning in English and one in Polish, the pair of examples you added word for word if any; each question you took to the human's side as a recommendation; **Unread material** (what this handoff names that you did not read whole or in part, or `none`); **Searches not found or unclear**; each reach beyond the handoff; working copies. Return: status (`done`, `done with concerns`, `questions`, `blocked`), your commits, a one-line check result with the command and exit code of each check you ran, and the report path.
