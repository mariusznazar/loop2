# Handoff — foundation agent B (rows 13–23: sending, the characters and the three clicks), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer
the orchestrator gives you is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. You start from the head of the previous foundation agent's work on the branch (`git log` shows its commits); no other agent writes in this worktree while you work.
- Stage: the foundation step of the plan's *Foundation entries*, rows 13–23. Method, read whole: `.the-way/task-cycle/skill/foundation_step.md`; then, for each entry you write, the `SKILL.md` of its element as that file gives (decisions: `.the-way/elements/decisions/skill/SKILL.md`; invariants: `.the-way/elements/invariants/skill/SKILL.md`; glossary: `.the-way/elements/glossary/skill/SKILL.md`), each read as a file, since your agent type has no skill tool, and the files of its steps when the step that names them comes. Write each entry as that `SKILL.md` gives, in `foundations/`. You write no code, no test and no guideline text (those are slices'); where an entry's *Verification* names a test, you write the sentence of it and no test.
- Boundary: you return after your rows. You do not run the product's full gate, and you may run `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` and the focused checks the element skills name. The foundation check listing a quotation in a test that no longer finds its sentence is expected between your step and the slices that re-point it: report the count, and say which listed lines name an entry of your rows.
- Commits: after each entry or small group, `git add <path> …` by path (never `git add -A`, `.` or `commit -a`), messages in English in the style of the log (`git log --oneline -8` shows it: type, an emoji name, what was written), the user's repository email is set; never force-push, never amend a commit you did not make.
- Frozen task, to read as named: `.runs/task-cycles/mapy/task.md` — section *Decisions in play* (the projected wording of each entry you write, quoted under its identifier, lines 258–605), *Settlements to record* (lines 606–629), the *To do* items 14, 16–19 and the sub-item of 18 (lines 61–84). The definition the quotations come from, outside the repository: `the file definicja_projektu_4_loop2.md in the author's private notes` (sha256 f907e34173fe, approved 2026-12-11), where each projected entry stands under its own heading in the part *Projected foundation changes* with its *Verification*, *Rationale* and *Rejected*, which you read under the same heading; read the heading and the part of the definition that bears on your entry, not the whole file (3679 lines). The task quotes the *binding* text only.
- Your directory for working copies: `.runs/foundation-b/`. Report: `.runs/task-cycles/mapy/reports/foundation-b-report.md` (the input of the cycle's scripts; name it exactly so). `cycle.md` and the other files of `.runs/task-cycles/mapy/` are not yours to read except `task.md`, `plan.md` and this handoff.
- The plan, copied: section *Foundation entries* of `.runs/task-cycles/mapy/plan.md`, its paragraph and your rows; the other rows are other agents' and you write none of them, but you read the base log for the entries of yours that link to them.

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

## Reading

- The foundation: the index `.runs/task-cycles/mapy/foundation-index.md` (made by `decision_index.py`) locates the decisions; open whole each entry you write, in the base's `foundations/decisions.md`, with its rationale and *Rejected*, and the invariants and glossary entries your rows name; the part map `foundations/part_map.md` section `browser-view` for the *Scope* of an entry. Every entry you write names its *Scope* by part identifiers (`foundation_check.py` holds it to that).
- The guidelines are the slices' reading, not yours, except `AGENTS.md` and the rules of the decision log the element skill names.

## The plan's section (word for word)

The number before each entry is its place in this table, by which the slices name it. The foundation
step writes every entry before Slice 1, through four agents, each holding the entries of one group:
agent A rows 1-12 (the screen Mapy and the page of a map), agent B rows 13-23 (sending, the
characters and the three clicks), agent C rows 24-34 (the program, the trip plan, the practice and
the judgings), agent D rows 35-47 (the look, written in part, the pictures and the two invariants).
Each agent reads, for each of its entries, the projected wording the task quotes under *Decisions in
play* and the entry as the base's `foundations/decisions.md` holds it. An entry under „Wpisy
rzutowane, które zadanie realizuje i zapisuje” is written whole in its projected wording, with the
sentences the rows of *Settlements to record* named in its row; an entry under „realizuje w części”
only in the part this change makes true. Every writer keeps word for word each sentence that the
cycle of task 2 wrote into D-217, D-287, D-39, D-282, D-40 and D-280 (task To do 18 and 19, with its
sub-item), reading them in the base's log, and each passage a test under `tests/` quotes whose
meaning does not change, adding a new meaning as a sentence of its own beside it or where no quoted
passage spans the place (Choices, „quoted passages”); so the quotations the slices re-point are
those of sentences whose meaning changes: the card of a map that becomes the page, the section „Kto
idzie” that becomes the card „Wyślij na wyprawę”, „Wejdź” that becomes „Wejdź jako {imię} →”, the
catalog's row and views that become the tabs, strips and lists.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 13. D-53, written whole | decision | projected entry | Slices 2, 5, 16, 22 |
| 14. D-330, written whole | decision | projected entry | Slices 2, 3, 22 |
| 15. D-280, written whole, keeping the sentences task 2 wrote | decision | projected entry | Slices 2, 3, 4, 22 |
| 16. D-217, written whole, keeping the two sentences of the plaque task 2 wrote — with the sentence of the line of the tile that takes no pick | decision | projected entry; Settlements to record, row 15 | Slices 1, 3, 4, 17, 18 |
| 17. D-39, written whole, keeping the sentence of the dot task 2 wrote | decision | projected entry | Slices 1, 2, 11, 14 |
| 18. D-279, written whole | decision | projected entry | Slice 2 |
| 19. D-287, written whole, keeping the sentence of the heading of a section in a tab task 2 wrote — with the sentence of the inactive „Wejdź →” of the card | decision | projected entry; Settlements to record, row 6 | Slices 1, 3, 4, 17, 18, 22 |
| 20. D-243, written whole | decision | projected entry | Slices 1, 2, 6, 20 |
| 21. D-244, written whole | decision | projected entry | Slices 3, 4, 17 |
| 22. D-245, written whole (its projected wording is the log's) | decision | projected entry | Slice 20 |
| 23. D-282, in part: the part of the projected wording that names the card „Wyślij na wyprawę” on the page of a map, keeping the sentences task 2 wrote | decision | projected entry (task To do 19) | Slices 1, 2 |

## What the cycle asks of the entries

- An entry under „Wpisy rzutowane, które zadanie realizuje i zapisuje” of the task is written whole in its projected wording, with the sentences the rows of *Settlements to record* named in your row add; an entry under „realizuje w części” only in the part this change makes true. The wording of a row of *Settlements to record* is yours, its meaning the row's (WAY-134).
- Task 2's cycle wrote sentences into D-217, D-287, D-39, D-282, D-40 and D-280 (task *To do* 18 and 19 and the sub-item of 18): read them in the base's log, which is the source, and keep each word for word.
- Tests under `tests/` quote passages of entries by `decision:` lines; keep each passage whose meaning does not change word for word and add a new meaning as a sentence of its own beside it or where no quoted passage spans the place, so that the quotations the slices re-point are those of sentences whose meaning changes. `foundation_check.py` lists a quotation that no longer finds its sentence.
- Your report: for each entry, one sentence of its meaning in English and one in Polish, and its mark `row <n>`, `projected` or `the cycle's` (a part you add that neither row nor projected entry gives makes it `the cycle's`; keep any added pair of examples word for word); the commits; what you read whole and what you did not (**Unread material**); each thing looked for and not found or unclear (**Searches not found or unclear**; `none` is an answer, a missing section is not); the foundation check's result with its command and exit code; the working copies you made and removed. Return your status (`done`, `done with concerns`, `questions`, `blocked`), your commits, a one-line check result and the report path.

## From the earlier agents (the orchestrator)

Agent A wrote rows 1–12 in the commits `232466a0`, `b5d70313`, `5f9e7ac0`, `5794e1d8`. One thing differs from the plan: D-329 with all six rows would hold about 700 words of binding sentences, and `foundation_check.py` reports a changed decision over 600 words as an error, so by the decision template's rule of a part that can change on its own, **row 7 (the card held in the window) is the new D-504 and rows 11 and 16 (the dimmed tile and the words of its line) the new D-505**; D-329 keeps rows 4, 5 and 18. Both are marked `the cycle's` and are listed for the human in the request. The numbers D-504 and D-505 are taken: a new decision of a later agent takes the next free number after the highest in the log (D-506 at the head of agent A). Wherever the plan or a slice below says „a sentence of D-329” for the card held in the window, the dimmed tile or the words of its line, read D-504 or D-505 and quote that entry in a `decision:` line. Agent B must write D-217 so that it agrees with D-505 (row 16 of this table: the line of a tile that takes no pick stands whole in `text-disabled`), or the two collide.

Read what agent A wrote, in the base's log at your head, before you write an entry that links to it; its report is `.runs/task-cycles/mapy/reports/foundation-a-report.md` and is yours to read.
