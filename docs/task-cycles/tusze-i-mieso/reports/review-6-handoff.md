# Handoff — reviewer of Slice 6

The person who requested this cycle has delegated intermediate choices to the orchestrator. You are an agent that did not make the change. Review the code of one slice.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso.
- Method: `.the-way/task-cycle/review/SKILL.md`, read-only on tracked files.
- Range: ac2173278..5f6cf1983 (Slice 6).
- Executor's report: `docs/task-cycles/tusze-i-mieso/reports/executor-6-report.md`. Frozen task: `docs/task-cycles/tusze-i-mieso/task.md`, passages below.
- Trust boundary: the slice touches `assets/icons/**`; check crafted input at that boundary (the content of the SVG files).
- Report: `docs/task-cycles/tusze-i-mieso/reports/review-6-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/review-6/`. `cycle.md` and other files of the record are not yours unless named here.
- Checks on this machine: at least 5 GB free before a test run; tests in 2 processes; no full gate.

## Your section of the plan, word for word

### Slice 6 — the four waiting drawings and the cleaver are icon files

- **Goal:** `assets/icons/` holds the drawings that wait in the list of reserved icons, copied pixel for pixel as `wolf-carcass.svg`, `bear-carcass.svg`, `meat.svg` and `dried-meat.svg`, and a new drawing of a cleaver, `cleaver.svg`, for „Opraw”, in the style and by the three checks of the section "Icons" of the skill of the scene's art. The four entries leave `reserved_icons.md` in both copies of the skill, `.claude/skills/` and `.agents/skills/`, which stay equal byte for byte. The test that names the reserved drawings says that none waits, and its control compares with a drawing of its own. „Opraw”, whose action of the kind `dress` Slice 12 makes, will stand on the plate of „Ogień i jedzenie” beside „Ugotuj”: the group of plates in the same test names it here. This slice leaves one test failing, `tests/view/icons.test.mjs`, in the case that each file is named by the data and in that of the plates, until Slice 12, which names the last file and makes the action; Slice 9 names the other four. The report shows the cleaver, for the description of the request.
- **Change:** `assets/icons/wolf-carcass.svg` · `assets/icons/bear-carcass.svg` · `assets/icons/meat.svg` · `assets/icons/dried-meat.svg` · `assets/icons/cleaver.svg` · `.claude/skills/loop2-scene-art/reserved_icons.md` · `.agents/skills/loop2-scene-art/reserved_icons.md` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-scene-art/SKILL.md:1-193` The order of steps, The three checks · `.claude/skills/loop2-scene-art/SKILL.md:707-757` Icons, Who judges, and the reviewer · `docs/task-cycles/tusze-i-mieso/task.md:62-62` To do, 10 · `docs/task-cycles/tusze-i-mieso/task.md:102-107` Questions to settle, 18 · `foundations/decisions.md:6215-6230` D-1060 · `foundations/decisions.md:5354-5423` D-27 · `foundations/invariants.md:329-339` icon-file-content · `foundations/invariants.md:341-351` icon-credits · `foundations/part_map.md:3-36` browser-view · `foundations/part_map.md:152-172` agent-workflow
- **Model:** strongest — the cleaver is drawn anew, and its look is judged by eye
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** written first, failing: the case that no drawing is reserved; before each build or test at least 5 GB of memory free; `npm test -- tests/view/icons.test.mjs`; `npm test -- tests/invariants/test_icon_file_content.py`; the only failing cases of the first are those the Goal names; `diff .claude/skills/loop2-scene-art/reserved_icons.md .agents/skills/loop2-scene-art/reserved_icons.md` prints nothing; `python -B .the-way/instruction-files/check_instructions.py`; the drawings looked at in their sizes, as the skill's section says
- **Depends on:** Slice 5

## Rows of the plan's *Foundation entries* that your section names

none

## Passages of the task that your *Read* names

### task.md:62-62 To do, 10

10. **Ikony.** Tusza wilka, tusza niedźwiedzia, mięso i suszone mięso dostają gotowe rysunki, które czekają w `.claude/skills/loop2-scene-art/reserved_icons.md`; ich wpisy znikają z tej listy. „Opraw” dostaje nowy rysunek tasaka według zasad tego skilla, na polu „Ogień i jedzenie”, jak „Ugotuj”.
### task.md:102-107 Questions to settle, 18

- Czy kucharz, który oprawia zwierzę na miejscu, też musi mieć tuszę na liście „Wynieś”?
  - Answer: Tak, bo tusza wpada do plecaka tylko z tej listy, a wyjątku dla kucharza nie ma.
  - Source: `plan_projektu_6_loop2.md`, „Open questions”; `definicja_projektu_6_loop2.md`, D-480

Odpowiedzi Mariusza, przekazane przez doradcę dnia:


## Copied word for word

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
