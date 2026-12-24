# Handoff: foundation entries

Method: read `.the-way/task-cycle/skill/foundation_step.md` whole and follow it; you are the agent of the plan's *Foundation entries* (stage `make-change`: read `.the-way/task-cycle/change/SKILL.md` as that file names it). Read the `SKILL.md` of an element, at the path `foundation_step.md` gives, when you write an entry of that element. A skill a method names by name alone is read as a file.
Stage and boundary: write the 30 rows of the plan's *Foundation entries* (below), commit them by path, return. No product code, no tests.
Base of your work: 6f6a61a5. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/foundation-report.md`
Your directory for working copies: `.runs/foundation/`.

Frozen task (read whole): `.runs/task-cycles/galezie-nie-liczbowe/task.md` — its *Settlements to record*, *Decisions in play*, *Questions to settle* and *To do* are your sources.
The plan: `.runs/task-cycles/galezie-nie-liczbowe/plan.md`, section *Foundation entries* (copied below) and section *Choices* (the identifiers of the new kinds).

Report, for each entry, the row of the plan it comes from. Where the report names places outside your entries' files that still state what you altered, say so.
Rows that name tests not made yet in *Verification*: name the test files the plan names for them.
Guideline files: none beyond those the element skills give.

## Foundation entries

The entries are written before Slice 1. New decisions take D-770 to D-775 in the order below, none above D-789. No entry passes 600 binding words. A sentence that a test quotes stays as it is; each addition is a sentence of its own.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-770 „Does every tree of a character skill have a branch that is no number?”, beside D-493 | new decision | Settlements, row 1 | Slices 4 to 12 |
| 2. D-771 „What does „Kopnij w łapę” do in combat?” | new decision | Settlements, row 4; To do, point 4 | Slice 7 |
| 3. D-772 „What do the branches that are no number give in the seven trees, and at what prices?”, as D-498 | new decision | Settlements, row 8; To do, point 1 | Slices 4 to 12, 22, 25 |
| 4. D-773 „What does „Wielka odnowa” mend, and at what price?”, with the limit of its own that enchanting has too, and its practice | new decision | Settlements, rows 10, 13, 16, 17; Q1 and Q12 with *Not chosen* | Slice 5 |
| 5. D-774 „What does „Rzuć” do with a weapon?” | new decision | Settlements, rows 11, 14; Q2 and Q13 with *Not chosen* | Slice 8 |
| 6. D-775 „What does „Przywołaj” bring, from where and at what price?”, with its practice | new decision | Settlements, rows 12, 15, 17; Q3 and Q14 with *Not chosen* | Slice 6 |
| 7. D-68: until the character takes it apart | changed decision | Settlements, row 2 | Slice 4 |
| 8. D-58: the warm meal under the shared cap | changed decision | Settlements, row 3 | Slice 12 |
| 9. D-71: clothing in the step of the body, the minute of the meal, the loot before the completion; *Verification* with the three tests | changed decision, separate sentences | Settlements, row 18; To do, point 17 | Slices 12, 24 |
| 10. D-480 and D-481, *Relations* „derives from D-71”; D-481 also „Wielka odnowa” at the wear of a shield | changed decisions | Decisions in play | Slice 5 |
| 11. D-119, D-120, D-195: a condition opened by a branch | changed decisions | Settlements, row 5; Decisions in play | Slices 10, 20 |
| 12. D-376: the range of the condition and what it says | changed decision | Settlements, row 6 | Slice 9 |
| 13. D-495, two thresholds in seven trees; D-496, tier 4 of seven branches | changed decisions | Settlements, row 7 | Slices 4 to 8, 10, 12, 17 |
| 14. D-379: its title names D-772 | changed decision | Decisions in play | Slice 25 |
| 15. D-479, „Rozbierz — ognisko”; D-150, „Kopnij w łapę” and „Rzuć” | changed decisions | Settlements, row 17 | Slices 4, 7, 8 |
| 16. D-147: the throw names its weapon | changed decision | Settlements, row 19 | Slice 15 |
| 17. D-140, an effect with no number of turns; D-141, the minutes of the meal stand; D-309, „Kopnij w łapę” | changed decisions | Decisions in play | Slices 7, 12 |
| 18. D-143, what the first attack brings; D-121, the summoned thing reveals as a gathered one | changed decisions | Decisions in play | Slices 6, 10, 19, 20 |
| 19. D-144, D-145, D-451: the pointers to D-774 and D-773; D-144 has 13 words left for two tasks, so its pointer may stand in *Relations* alone | changed decisions | Decisions in play; To do, point 12 | Slices 5, 8 |
| 20. D-25: the pointer to D-775 | changed decision | Decisions in play | Slice 6 |
| 21. D-289, D-300, D-310: the condition of a branch not bought; the greyed „Rzuć” and „Przywołaj” | changed decisions | Decisions in play | Slices 10, 16 |
| 22. D-290, the groups; D-306, the notes at targets; D-363, the price of „Rzuć” | changed decisions | Decisions in play | Slices 16, 18, 21 |
| 23. D-318: „Rozbierz — ognisko”; *Verification* for „Wielka odnowa” and „Przywołaj” | changed decision | Decisions in play | Slice 14 |
| 24. D-365, D-367: „Przywołaj” as a gathering, „Rozbierz” shuts the effect out | changed decisions | Decisions in play | Slice 14 |
| 25. D-380: the reason of the place before „plecak pełny” | changed decision | Decisions in play | Slices 4, 6 |
| 26. D-450: the sentence of the meal | changed decision | Decisions in play | Slice 15 |
| 27. D-443, *Verification* alone | changed decision | Decisions in play | Slice 18 |
| 28. `game-icons-crowbar-title`, `game-icons-foot-trip-title`, `game-icons-anvil-impact-title`, `game-icons-thrown-knife-title`, `game-icons-magnet-title` | environment facts | To do, point 11 | Slice 13 |
| 29. `icon-credits`: *Rests on* gains the five facts of row 28 | invariant; its check is `tests/view/icon-credits.test.mjs` | To do, point 11 | Slice 13 |
| 30. `program-closed-lists` | invariant, stands already; its check is `tests/sim/program-closed-lists.test.mjs` | Decisions in play | Slice 17 |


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


## Rules of this cycle that bind every agent

- Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator in your return, never to the human.
- Worktree: `the worktree of the task`, branch `task/galezie-nie-liczbowe`. Work from its root. Every other worktree and checkout of this repository is read-only for you; other cycles work in them now. Never run `git stash`.
- The files of `.runs/task-cycles/galezie-nie-liczbowe/` other than those this handoff names are not yours to read.
- Memory of the computer is nearly full. Before every test run and every build check the free physical memory and go on only with at least 5 GB free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB`); if it is less, wait and check again. Tests run with at most 2 processes at once (`node --test --test-concurrency=2 <files>`). Do NOT run `npm test` or any other run of the whole gate: CI on the request is the gate. Run focused tests of what you change.
- Browser: at most one at a time, only with at least 6 GB free, headless (no window). Close it when done.
- Do not run a `progression` measurement of the balance instrument; the human gives its start signal later.
- New decisions of this task are numbered D-770 to D-789, and no other number. D-790 and above belong to other tasks.
- After this task `src/browser/sim/data/skills.ts` must keep at least 40 free lines of code under the limit of 800.
- The version of the saved game is one higher than the one on `main` today (29); it is checked again just before the merge, since parallel cycles raise it too.
- The pinned the-way is `.the-way` in the worktree. Name of the other parallel cycles: enchanting (`task/zaklinanie`, merges after this one) and hints of program errors (`task/podpowiedzi-bledow-programu`). Their shared behaviour is written by the cycle merged second, not by this one.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required; write it at the report path given.
