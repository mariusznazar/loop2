# Handoff — Foundation entries, part C (D-334, D-322, D-442, D-440, an invariant, the re-pointing of test quotations)

You write foundation entries of one task cycle of the-way (the foundation step). The orchestrator has
delegated the intermediate choices of the cycle; nothing here is the human's approval of a choice.
Your answers to every question come from the task, its sources and the foundation; where none gives one, return `questions` or `blocked` as `task-cycle/skill/foundation_step.md` gives.

## Where you work
- Worktree (your working directory and the root of relative paths): `the worktree of the task (the repository root)`, branch `task/samouczek`, base `31b454d725190b758055dc05fa42faeade186e1d`, pinned the-way `.the-way` at `0a0ec260`. Dependencies are installed. The branch already holds the commits of agents A and B.
- Stage: the foundation step of the plan's *Foundation entries*, `task-cycle/skill/foundation_step.md` (read it whole), by the pinned `SKILL.md` of each element: `.the-way/elements/decisions/skill/SKILL.md`, `.the-way/elements/invariants/skill/SKILL.md`, `.the-way/elements/glossary/skill/SKILL.md`, `.the-way/elements/part-map/skill/SKILL.md`. You have no skill tool: a skill a file names by name alone is the `SKILL.md` whose frontmatter `name:` is that name, read as a file under `.the-way`. Method of commits: `.the-way/task-cycle/change/SKILL.md` section on foundation entries only where `foundation_step.md` sends you there; you take none of its variant rows.
- Boundary: you write only the entries assigned below, in the files of `foundations/` (and, where the assignment says so, the lines `// decision:` of tests), commit them, and return. You write no product code.
- `cycle.md` and the other files of `.runs/task-cycles/samouczek/` are not yours to read, except the files named here.
- Commits: only your files, explicitly by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`); messages in English in the repository's style (`docs: :card_file_box: …`); never skip hooks; do not push.
- Your directory for working copies: `.runs/foundation-c/`. Report: `.runs/task-cycles/samouczek/reports/foundation-c-report.md` — its first line is yours; it is the input of `task-cycle/remarks_check.py` (the case the note on report file names leaves open).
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
Entries and work (row numbers of the plan's table *Foundation entries*):
- row 11 — D-334: „Czeka — pauza” added; keep the sentences of task 4 on the bar „Teraz” rising smoothly and on the plaque of a rule in a folded group.
- row 12 — D-322: the pause of the first map run and of the animation of the pick; keep the sentence of task 4 on the icon of the plaque of a discovery; the threshold of the frame of that plaque comes from D-42.
- row 13 — D-442: the rule the step of the first rule writes counts among the content changes.
- row 14 — D-440: *Verification* gets that rule among the changes that erase a judging.
- row 20 — the invariant `rule-state-from-pick`: the marks of the animation, the exception „Czeka — pauza”, *Derives from* the decision of row 2; method: review (read the invariants' element skill for the form of each field).
- row 21 — `loop2-container-sprites`: stands in the log word for word already; check it, write nothing if it does.
- The re-pointing of lines `decision:` (the task's *To do* item 12 and the note under the plan's table): in every test file that no slice of the plan deletes or rewrites, re-point each line `// decision: D-nnn` (or its equivalent) that quotes a sentence the entries of agents A, B and yours move, change or drop, to the new wording or decision — including the four lines of D-275 the task names (`tests/view/account-screen.test.mjs`, `accounts-screen.test.mjs`, `headquarters-screen.test.mjs`, `shared-controls.test.mjs`; the line of `headquarters-screen.test.mjs` that quotes „Autorzy grafiki” stays). Find them with `git grep` for "decision: D-482", "D-274", "D-42", "D-40", "D-44", "D-275", "D-447", "D-329", "D-322", "D-334", "D-501" and the numbers agent A and B wrote. Files that slices 2, 3, 6, 9 and 11 of the plan delete (the tests of the old tutorial) keep their quotations; files that slices 4, 5, 8, 11 and 20 rewrite in part are the slices' to adjust — leave the quotations in the parts those slices change. Then run `python -B .the-way/elements/common/foundation_check.py` and report every remaining listing with its cause (listings that are quotations of the old tutorial's sentences in files a later slice deletes or rewrites are expected; any other listing you fix).
Agent B reports that D-42 no longer holds the 3:1 threshold of the frame of the plaque of a discovery nor its rationale sentence: D-322 must take them (they are named in plan row 12) - take the wording from the projected D-322 and from the D-42 of the log at the base (`git show 31b454d7:foundations/decisions.md`). Agent A's numbers: D-518..D-530 (D-518 animation of the pick, D-519 paused first run); D-517 withdrawn; D-518's *Verification* names `rule-state-from-pick`, so its *Derives from* must name D-518. Agents A and B read some decisions only through the task's quotations; read each you change whole. The writers before you (agents A and B, commits on this branch) wrote the other entries; read them in the log before you write, so the references agree.


## Report
Full report to the path above: for each entry its identifier, its mark (`row <n>`, `projected` or `the cycle's`), one sentence of its meaning in English and one in Polish, the pair of examples you added word for word if any; each question you took to the human's side as a recommendation; **Unread material** (what this handoff names that you did not read whole or in part, or `none`); **Searches not found or unclear**; each reach beyond the handoff; working copies. Return: status (`done`, `done with concerns`, `questions`, `blocked`), your commits, a one-line check result with the command and exit code of each check you ran, and the report path.
