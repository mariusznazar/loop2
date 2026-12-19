# Handoff — Foundation entries, part A (D-482, the two new decisions, the decisions of the settlements, two glossary terms)

You write foundation entries of one task cycle of the-way (the foundation step). The orchestrator has
delegated the intermediate choices of the cycle; nothing here is the human's approval of a choice.
Your answers to every question come from the task, its sources and the foundation; where none gives one, return `questions` or `blocked` as `task-cycle/skill/foundation_step.md` gives.

## Where you work
- Worktree (your working directory and the root of relative paths): `the worktree of the task (the repository root)`, branch `task/samouczek`, base `31b454d725190b758055dc05fa42faeade186e1d`, pinned the-way `.the-way` at `0a0ec260`. Dependencies are installed. 
- Stage: the foundation step of the plan's *Foundation entries*, `task-cycle/skill/foundation_step.md` (read it whole), by the pinned `SKILL.md` of each element: `.the-way/elements/decisions/skill/SKILL.md`, `.the-way/elements/invariants/skill/SKILL.md`, `.the-way/elements/glossary/skill/SKILL.md`, `.the-way/elements/part-map/skill/SKILL.md`. You have no skill tool: a skill a file names by name alone is the `SKILL.md` whose frontmatter `name:` is that name, read as a file under `.the-way`. Method of commits: `.the-way/task-cycle/change/SKILL.md` section on foundation entries only where `foundation_step.md` sends you there; you take none of its variant rows.
- Boundary: you write only the entries assigned below, in the files of `foundations/` (and, where the assignment says so, the lines `// decision:` of tests), commit them, and return. You write no product code.
- `cycle.md` and the other files of `.runs/task-cycles/samouczek/` are not yours to read, except the files named here.
- Commits: only your files, explicitly by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`); messages in English in the repository's style (`docs: :card_file_box: …`); never skip hooks; do not push.
- Your directory for working copies: `.runs/foundation-a/`. Report: `.runs/task-cycles/samouczek/reports/foundation-a-report.md` — its first line is yours; it is the input of `task-cycle/remarks_check.py` (the case the note on report file names leaves open).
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
- row 1 — D-482 replaced whole by the projected D-482 (heading "D-482 — How does the game teach a new player?"); the current D-482 is replaced in place, keeping the number.
- row 2 — the new decision "How does the game show the player how a character picks a program rule?" (projected), carrying with it the sentences of rows 42 (task row 19) and 47 (task row 24).
- row 3 — the new decision "Which map run the player starts begins paused?" (projected).
- rows 22 and 23 — the glossary terms "hint of the tutorial" and "step of the tutorial" (projected terms; read how the definition words them).
- rows 25–33, 36, 37, 39, 40, 41, 43, 44, 45, 46 (task rows 1–9, 12, 13, 16, 17, 18, 20, 21, 22, 23): each is written as a new decision of the cycle, one per matter (task text: "D-482's binding sentences stand at 596 of 600 words"), marked `the cycle's` where no row/projected entry carries it whole. Move from D-482 into them the part that concerns the same matter, with its rationale and rejected ways, as `elements/decisions/template.md` "Binding sentences" gives, dropping no meaning. Task row 7 (plan row 31) is not a new decision: it takes the sentence of task 5 off D-288.
- rows 42 and 47 (task rows 19 and 24) go into the decision of row 2; rows 35 (task row 11, the texts in the data) and 38 (task row 14, the styleguide) write no entry; task row 15 was rejected.
- Rows 34 (task row 10, a sentence of D-272) and 24 (secondary action) belong to the next writer, not to you.
Number new decisions with the next free numbers of the log; record in your report each number and the row(s) it carries, since the next writers cite them.


## Report
Full report to the path above: for each entry its identifier, its mark (`row <n>`, `projected` or `the cycle's`), one sentence of its meaning in English and one in Polish, the pair of examples you added word for word if any; each question you took to the human's side as a recommendation; **Unread material** (what this handoff names that you did not read whole or in part, or `none`); **Searches not found or unclear**; each reach beyond the handoff; working copies. Return: status (`done`, `done with concerns`, `questions`, `blocked`), your commits, a one-line check result with the command and exit code of each check you ran, and the report path.
