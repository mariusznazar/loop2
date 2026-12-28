# Report of the planner — Piec rzemieślnika

- Status: done with concerns
- Plan: `docs/task-cycles/piec-rzemieslnika/plan.md`, 35 slices, 33 foundation entries (5 new decisions, 28 changed), no invariant
- Size report: `docs/task-cycles/piec-rzemieslnika/plan-size.md`; `slice_size.py` ended with exit code 0. Slices 9, 23, 25 and 33 fit by the ranges of one file each, every other fits whole.

**Checks:** `slice_size.py` was run and passed. A script of mine held that each test a *Goal* names as left failing exists, stands in the *Checks* of the slice that repairs it and in no slice between. No test, build or measurement was run; the plan is unproven by them. The lists of tests left failing are read from the code and from the cycle of the ore, so several say "where they break".

**Order against the styleguide example:** the data and the state come first, then the rules, then the drawings and the screens, then the map with the walk, the program, the tuning and last the tests that write out every map. The order leaves the walk of eight slices to slice 27, since no map holds a furnace before it.

**Guidelines missing or uncertain:** none missing. Uncertain: `loop2-scene-art/SKILL.md` gives no rule for a standing thing of one tile that is neither a prop nor the campfire; slice 18 sets the first and slice 35 writes it into the skill.

## Concerns

1. Slices 8, 9, 17, 18 and 19 read 146 000 to 150 000 estimated tokens, just under the limit of 150 000, since `guidelines/styleguide-browser-view.md` alone is 143 000 characters. The orchestrator may raise the class of model of the ones named `cheaper` (8 and 19).
2. `balance/progression.mjs` stands at 778 code lines of 800; slice 1 may add 15. If it needs more, the slice stops and a move goes first.
3. The gully gave 12 ore only in 6 runs, that is 180 runs with the supplies. The task asks for 6 ore within 100 runs, which passes either way of counting (30 with the supplies). I keep the bound on the runs for the ore and report the sum; it is under *Choices*.
4. The names of the actions' icons and movements, the words of the refusals, the numbers of the branches and of the map are mine, since the task leaves them open; all stand under *Choices* as starting values.
5. The human's approval of Settlements 3, 4 and 5 is, by the task itself, the adviser's and not confirmed by the human. The plan records them as the task gives them; the request should say so.

**Reaches beyond the dispatch:** I read, only to look, the plan and the trial scripts of the cycle of the ore from the commit 8b0b7309, the orchestrator's trial under `.runs/trial/`, the commits 811d82d9 and 4139884d of the pickaxe's drawing, and `piec-do-wyboru.png` with the list of files of its directory in the main checkout. Listing the record directory showed me the name of `cycle.md`; I did not open it.

**Working copies:** `.runs/planner/probe/` of the worktree held a copy of `src/`, `tsconfig.browser.json` and `package.json`, in which I added the new kinds of actions and conditions to see what the compiler asks; removed. `.runs/planner/` held my helpers `lines.mjs`, `size.mjs`, `ranges.txt`, `ore-plan.md` and `gen.py`; removed whole. No git worktree was made and nothing was committed.

**Unread material:**

- `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-balance-instrument.md`: sizes and single passages only; `guidelines/coding.md` read for the most part.
- `.claude/skills/loop2-balance/SKILL.md`: the headings, "The short check of a new or changed map" and "A rebuild of the simulation"; `.claude/skills/loop2-scene-art/SKILL.md`: the headings, "What a layout keeps clear" and "A new layout or a new kind"; `.claude/skills/loop2-play/SKILL.md`: the headings.
- `src/browser/AGENTS.md`: not read.
- The foundation entries of *Decisions in play* and those the slices name: first paragraphs as the task quotes them. Read whole or nearly: D-425, D-466, D-620, D-621, D-622, D-956, D-988, D-989 and most of D-380 and D-290. The invariants the slices name: headings and ranges only.
- The chosen drawings: the picture of the three furnaces seen, the sizes of the others measured; `miecz-w-rece.png` and `rzeczy-do-wyboru.png` not opened by me now.

**Searches not found or unclear:** whether the reason „Idź — ognisko” gives on the campfire's own tile has words of its own — not looked up, so slice 11 says only "a reason in the way" of it.

**Questions still open:** none that stop the work.
