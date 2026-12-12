# Handoff — foundation agent A (rows 1–12: the screen Mapy and the page of a map), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer
the orchestrator gives you is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. You start from the base `d88545cf`; no other agent writes in this worktree while you work.
- Stage: the foundation step of the plan's *Foundation entries*, rows 1–12. Method, read whole: `.the-way/task-cycle/skill/foundation_step.md`; then, for each entry you write, the `SKILL.md` of its element as that file gives (decisions: `.the-way/elements/decisions/skill/SKILL.md`; invariants: `.the-way/elements/invariants/skill/SKILL.md`; glossary: `.the-way/elements/glossary/skill/SKILL.md`), each read as a file, since your agent type has no skill tool, and the files of its steps when the step that names them comes. Write each entry as that `SKILL.md` gives, in `foundations/`. You write no code, no test and no guideline text (those are slices'); where an entry's *Verification* names a test, you write the sentence of it and no test.
- Boundary: you return after your rows. You do not run the product's full gate, and you may run `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` and the focused checks the element skills name. The foundation check listing a quotation in a test that no longer finds its sentence is expected between your step and the slices that re-point it: report the count, and say which listed lines name an entry of your rows.
- Commits: after each entry or small group, `git add <path> …` by path (never `git add -A`, `.` or `commit -a`), messages in English in the style of the log (`git log --oneline -8` shows it: type, an emoji name, what was written), the user's repository email is set; never force-push, never amend a commit you did not make.
- Frozen task, to read as named: `.runs/task-cycles/mapy/task.md` — section *Decisions in play* (the projected wording of each entry you write, quoted under its identifier, lines 258–605), *Settlements to record* (lines 606–629), the *To do* items 14, 16–19 and the sub-item of 18 (lines 61–84). The definition the quotations come from, outside the repository: `the file definicja_projektu_4_loop2.md in the author's private notes` (sha256 f907e34173fe, approved 2026-12-11), where each projected entry stands under its own heading in the part *Projected foundation changes* with its *Verification*, *Rationale* and *Rejected*, which you read under the same heading; read the heading and the part of the definition that bears on your entry, not the whole file (3679 lines). The task quotes the *binding* text only.
- Your directory for working copies: `.runs/foundation-a/`. Report: `.runs/task-cycles/mapy/reports/foundation-a-report.md` (the input of the cycle's scripts; name it exactly so). `cycle.md` and the other files of `.runs/task-cycles/mapy/` are not yours to read except `task.md`, `plan.md` and this handoff.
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
| 1. D-325, written whole: the title, the search, the tabs „Krainy”, „Co daje” and „Postęp”, the page in place of the catalog — with the sentences of the vertical places, of the dimmed circle and of the two lines of a row of „Co daje” | decision | projected entry; Settlements to record, rows 8, 9 and 17 | Slices 1, 11, 12, 13, 14, 16, 26 |
| 2. D-327, written whole: the page of a map — with the sentence of „Odbiera” under the pair | decision | projected entry; Settlements to record, row 10 | Slices 1, 15, 16, 26 |
| 3. D-329, written whole: the card „Wyślij na wyprawę” — with the sentences of the pick that passes on, of the card with no pick, of the card held in the window, of the dimmed tile, of the words of the dimmed tile and of no dot before its line | decision | projected entry; Settlements to record, rows 4, 5, 7, 11, 16 and 18 | Slices 1, 17, 18, 19, 20, 21 |
| 4. D-331, written whole: the strip of a region and its circles — with the sentence of where a strip stands and opens | decision | projected entry; Settlements to record, row 2 | Slices 1, 9, 11, 12, 13 |
| 5. D-149, written whole: the padlock — with the sentence of the strip of padlocks dimmed by a darker layer on its picture | decision | projected entry; Settlements to record, row 12 | Slices 1, 7, 9, 11, 14 |
| 6. D-133, written whole | decision | projected entry | Slices 1, 3, 15, 16 |
| 7. D-134, written whole | decision | projected entry | Slices 1, 5, 9, 11, 14, 16 |
| 8. D-328, written whole | decision | projected entry | Slices 15, 16 |
| 9. D-333, written whole | decision | projected entry | Slices 15, 16 |
| 10. D-464, written whole | decision | projected entry | Slices 14, 15 |
| 11. D-466, written whole | decision | projected entry | Slices 9, 14 |
| 12. new term „page of a map” | glossary term | projected entry | Slices 1, 16 |

## What the cycle asks of the entries

- An entry under „Wpisy rzutowane, które zadanie realizuje i zapisuje” of the task is written whole in its projected wording, with the sentences the rows of *Settlements to record* named in your row add; an entry under „realizuje w części” only in the part this change makes true. The wording of a row of *Settlements to record* is yours, its meaning the row's (WAY-134).
- Task 2's cycle wrote sentences into D-217, D-287, D-39, D-282, D-40 and D-280 (task *To do* 18 and 19 and the sub-item of 18): read them in the base's log, which is the source, and keep each word for word.
- Tests under `tests/` quote passages of entries by `decision:` lines; keep each passage whose meaning does not change word for word and add a new meaning as a sentence of its own beside it or where no quoted passage spans the place, so that the quotations the slices re-point are those of sentences whose meaning changes. `foundation_check.py` lists a quotation that no longer finds its sentence.
- Your report: for each entry, one sentence of its meaning in English and one in Polish, and its mark `row <n>`, `projected` or `the cycle's` (a part you add that neither row nor projected entry gives makes it `the cycle's`; keep any added pair of examples word for word); the commits; what you read whole and what you did not (**Unread material**); each thing looked for and not found or unclear (**Searches not found or unclear**; `none` is an answer, a missing section is not); the foundation check's result with its command and exit code; the working copies you made and removed. Return your status (`done`, `done with concerns`, `questions`, `blocked`), your commits, a one-line check result and the report path.
