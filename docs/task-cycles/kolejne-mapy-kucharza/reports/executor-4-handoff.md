# Handoff: executor of slice 4

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-4
Method: .runs/wt-4/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-4/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-4.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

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
- Packages are installed in the worktree ; a directory nested below it resolves them from there. Do not run npm ci unless a command fails for a missing package (then through the queue).
- Break code on purpose only with the test meant to catch it. One headless browser at a time, at least 6 GB free. A short map measurement goes to GitHub, not to this machine.
- New decisions take numbers from D-1350 to D-1369 only. Commit messages in English.


## Your slice (copied from the plan)

### Slice 4 — the drawings of the hut, the wagon, their people and the three icons are files

- **Goal:** The files stand, copied pixel for pixel from the drawings the human chose, which are read and never changed: the directory the drawings folder of the mockups in the author's private notes. `assets/sprites/fed-grandfather.png`, `fed-mother.png`, `fed-daughter.png`, `fed-standing-trader.png` and `fed-sitting-trader.png` hold two frames side by side, fed and then hungry, in the form of `fed-old-man.png`: both frames of one size, wide enough for the wider pose, every pose standing on one line of feet, the sitting trader with his crate. They come from `dziadek-`, `matka-`, `corka-`, `handlarz-stojacy-` and `handlarz-siedzacy-` with `najedzony` and `glodny` in the ending. `assets/sprites/fed-hut.png` holds two frames, the window lit (`chata-okno-swieci.png`) and dark (`chata-okno-ciemne.png`); `assets/sprites/fed-wagon.png` one (`woz-z-plandeka.png`). `assets/icons/pemmican.svg`, `assets/icons/herb-broth.svg` and `assets/icons/residents.svg` come from `ikona-pemikan.png`, `ikona-polewka.png` and `ikona-mieszkancy.png`, 16 by 16; an icon whose colour no icon file holds yet takes the nearest one held, and the report says which. The sheet `wybrane.png` one directory above shows the whole, and the scripts `wybrane.py`, `pole.py` and `woz.py` in `.runs/refine/kolejne-mapy-kucharza/` say where each stood: the hut from column 196 with its foot 8 lines above the line of the figures, the residents from columns 196, 220 and 244, the traders from 194 and 216. The report gives the size of a frame of each and its first column, so that the whole stands as on the sheet: Slice 7 writes them into the data. The files stand where the README lists the game's own drawings, and in `PACK_OF_SPRITE` of the test. The list of reserved pictures of the skill loses an entry that one of these takes, if one stands there. This slice leaves failing the cases of `tests/view/icons.test.mjs` that every file is named by the data, until Slice 7. The dishes' icons are walked in Slice 8, the rest in Slice 7: To do, 3, 4 and 11.
- **Change:** `assets/sprites/fed-*.png` · `assets/icons/pemmican.svg` · `assets/icons/herb-broth.svg` · `assets/icons/residents.svg` · `README.md` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-scene-art/SKILL.md:111-193` The three checks · `.claude/skills/loop2-scene-art/SKILL.md:707-757` Icons, Who judges, and the reviewer · `src/browser/sim/data/scene.ts:306-352` SCENE_FED · `docs/task-cycles/kolejne-mapy-kucharza/task.md:43-46` To do, 3 and 4 · `docs/task-cycles/kolejne-mapy-kucharza/task.md:59-59` To do, 11 · `foundations/decisions.md:6230-6245` D-1060 · `foundations/decisions.md:15963-15974` D-1097 · `foundations/invariants.md:329-339` icon-file-content · `foundations/invariants.md:1258-1266` sprite-file-content · `foundations/invariants.md:1358-1366` sprite-credits · `foundations/part_map.md:3-35` browser-view
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/**` and `assets/sprites/**`
- **Checks:** before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/view/icons.test.mjs`; `npm test -- tests/invariants/test_icon_file_content.py`; `npm test -- tests/invariants/test_sprite_file_content.py`; `npm test -- tests/png-check.test.mjs`; the only failing cases are those the Goal names; each new file laid beside its drawing, pixel against pixel, by a script in the agent's directory, and looked at in the sizes the skill gives
- **Depends on:** none

## Foundation entries of your Read, ranges as they stand now

- D-1060: foundations/decisions.md:6230-6246
- D-1097: foundations/decisions.md:15963-15975
