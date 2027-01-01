# Handoff: executor of slice 19

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-19
Method: .runs/wt-19/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-19/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-19.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

## Working copies (copied from the cycle's rules)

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

## Constraints of the person who requested the cycle

- Never run the whole tests/sim or tests/view directory or the whole suite locally; only the test files of this change. No full gate.
- Before any test or build: at least 5 GB of memory and of disk free (wait in a loop, not a fixed sleep), tests in 2 processes. Wait for results with a loop, not a fixed sleep.
- tests/quality and larger batches of tests: in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`.
- Your worktree has no packages: before the first build or test run `python .runs/heavy/heavy.py -- npm ci` in it, in the background, and wait for it.
- Break code on purpose only with the test meant to catch it. One headless browser at a time, at least 6 GB free. A short map measurement goes to GitHub, not to this machine.
- New decisions take numbers from D-1350 to D-1369 only. Commit messages in English.
The request needs screenshots of both new maps from a computer and from a phone (360x740), with those fed fed and hungry: keep them where the product settles screenshots (.the-way/task-cycle/change/ui_check.md) and give in your report a table of their addresses with one line on what each shows. Never put a path of a private note or an absolute path into anything pushed (the repositories are public). The browser-walk covers the newest main merged in (the journey screen of PR 335).

## Your slice (copied from the plan)

### Slice 19 — the whole change is walked

- **Goal:** The agent walks the running game in both layouts, at a computer's window and at a phone's, from its own cases drawn from the task, on a game composed as the skill of playing gives and on one saved before the change, after the merge of `main`, and covers what no slice before could show whole: a cook on „Zbocze — chata” from the entrance through the cooking of both dishes and the feeding to the end, with the chronicle and „Poznano przepis: pemikan.”; the cooking of „pemikan” at the camp from meat and berries; the sending to „Pustkowie — rozbity wóz” with each of the six dishes and with a berry, which stays out; the feeding there to the end and the recipe of „polewka ziołowa”; „polewka ziołowa” on a map with an attacker, in a fight and after it; „Las — rozstaje” and „Las — wykrot” with the look they had; the three icons in the sizes the game shows them. A fault it finds goes back to the orchestrator with the slice that owns it. It publishes the screenshots for the description of the request where the skill of playing says, and its report gives their links and what each shows: both maps, each in the computer's and in the phone's layout, each fed and hungry, eight at least, and the icons. It makes no file of the product: To do, 1 to 11.
- **Change:** `tests/view/scene-look.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · `docs/task-cycles/kolejne-mapy-kucharza/task.md:18-69` Need, To do, Acceptance criteria · `foundations/decisions.md:7973-7990` D-1091 · `foundations/decisions.md:13664-13675` D-1094 · `foundations/decisions.md:15963-15974` D-1097 · `foundations/decisions.md:14596-14611` D-1027 · `foundations/part_map.md:3-35` browser-view · Foundation entries, rows 8 and 10
- **Model:** same — the walk crosses every screen the change touches
- **Risk:** none
- **Checks:** before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/sim/hut-and-wreck-maps.test.mjs`; `npm test -- tests/view/scene-fed.test.mjs`; `npm test -- tests/view/broth-and-pemmican.test.mjs`; one headless browser at a time with at least 6 GB of memory free, closed at the end; `npm test -- tests/view/scene-look.test.mjs`, which fails since Slice 7: „no case holds Zbocze — chata”; this slice adds the cases of both new pairs of time and weather
- **Depends on:** Slices 8, 9, 10, 11, 12, 13, 16, 18 and 20

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Okno chaty gaśnie, gdy ktokolwiek z mieszkańców jest głodny. — D-1097

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — 8. D-1097: each group has background pictures of its own, and the window of the hut goes dark when any resident is hungry — D-1097
- Foundation entries, row 10 — 10. D-1027: „pemikan {n} min” under satiety, „polewka {n} min” under health, and the sentence of the explanation — D-1027

## Foundation entries of your Read, ranges as they stand now

- D-1027: foundations/decisions.md:14677-14699
- D-1091: foundations/decisions.md:8030-8048
- D-1094: foundations/decisions.md:13741-13753
- D-1097: foundations/decisions.md:16055-16071
