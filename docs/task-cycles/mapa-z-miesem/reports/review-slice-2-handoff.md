# Handoff — reviewer of Slice 2

Stage: review of a planned slice, method `.the-way/task-cycle/review/SKILL.md` (`review-change`). Read-only on the product.

- Range: 4c1995800..f180135f6 (commit f180135f696d31f7490198216dab112f2d42a1ce).
- The slice touches a trust boundary (`assets/icons/**`, `assets/sprites/**`): check crafted input there.
- The executor's report: `.runs/task-cycles/mapa-z-miesem/reports/executor-2-report.md`; its script `executor-2-sketch.py` lies beside it.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/review-slice-2-report.md`
- Your directory for working copies: `.runs/review-slice-2/`
- The executor's selection follows, as the plan gives it; the section is the slice's.

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 2 — the drawings of the lynxes and the three icons are files

- **Goal:** The files stand, copied pixel for pixel from the sketches the human chose, which are read and never changed: `.runs/refine/mapa-z-miesem/zwierzeta.py` (grids MOTHER 24×27, MOTHER_HUNGRY 27×14, CUB 15×17, CUB_HUNGRY 16×10, the palettes LYNX and PALE and the function that lays them) and `ikony.py` beside it (grids STEW_A, LYNX, WALK 16×16, palette C); the pictures `zwierzeta-do-wyboru.png` and `ikony-do-wyboru.png` there show variant A. `assets/sprites/fed-lynx.png` and `assets/sprites/fed-lynx-kitten.png` hold two frames side by side, fed and then hungry, in the form of `fed-old-man.png`: both frames of one size, wide enough for the wider pose, the rows under the feet such that all reach the same ground line, as the comment of `SCENE_FED` in `src/browser/sim/data/scene.ts` says; no log is drawn. The report gives the size of a frame of each and the column at which each has to stand, so that the mother stands 20 columns right of the kitten as in the sketch: Slice 3 writes them into the data. `assets/icons/stew.svg` is the wooden bowl with meat and mushroom, `assets/icons/lynx.svg` the head of a lynx, and `assets/icons/walk-to-wanderers.svg`, whose name stays because the identifier of the action stays, holds in place of the figure in the blizzard the bowl with an arrow; the green plate comes from the group of the action. The files stand where the README lists the game's own drawings, and `PACK_OF_SPRITE` of the test where it asks for them. This slice makes the two cases that Slice 1 leaves failing for `lynx.svg` pass (the pictures the data name, and "one picture has one meaning") and leaves failing the case of `tests/view/icons.test.mjs` that every file is named by the data, for `stew.svg` alone, until Slice 4: To do, 2 and 9.
- **Change:** `assets/sprites/fed-lynx.png` · `assets/sprites/fed-lynx-kitten.png` · `assets/icons/stew.svg` · `assets/icons/lynx.svg` · `assets/icons/walk-to-wanderers.svg` · `README.md` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-scene-art/SKILL.md:40-193` The order of steps, The three checks · `.claude/skills/loop2-scene-art/SKILL.md:707-757` Icons, Who judges, and the reviewer · `src/browser/sim/data/scene.ts:306-337` SCENE_FED · `.runs/task-cycles/mapa-z-miesem/task.md:31-33` To do, 2 · `.runs/task-cycles/mapa-z-miesem/task.md:49-52` To do, 9 · `foundations/decisions.md:5354-5423` D-27 · `foundations/decisions.md:6234-6249` D-1060 · `foundations/decisions.md:15903-15914` D-1097 · `foundations/invariants.md:329-339` icon-file-content · `foundations/invariants.md:341-351` icon-credits · `foundations/invariants.md:1258-1266` sprite-file-content · `foundations/invariants.md:1358-1366` sprite-credits · `foundations/part_map.md:3-35` browser-view
- **Model:** same — the pixels are given, and only the frames, the rows under the feet and the credits are the agent's; what is judged by eye was judged on the sketches
- **Risk:** trust boundary — `assets/icons/**` and `assets/sprites/**`
- **Checks:** before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/view/icons.test.mjs`; `npm test -- tests/invariants/test_icon_file_content.py`; `npm test -- tests/invariants/test_sprite_file_content.py`; `npm test -- tests/png-check.test.mjs`; the only failing case is the one the Goal names; each new file laid beside its sketch, pixel against pixel, by a script in the agent's directory, and looked at in the sizes the skill gives
- **Depends on:** Slice 1

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:5356-5426 D-27
- foundations/decisions.md:6236-6252 D-1060
- foundations/decisions.md:15965-15977 D-1097

## Common terms of every dispatch of this cycle

- The person who requested this cycle delegated intermediate choices to the orchestrator. Send questions back to the orchestrator; never ask the human.
- Worktree (work from its root, run nothing from the main checkout): ``. The pinned the-way is its `.the-way`. Product rules: its `AGENTS.md`.
- Base of the task: `main` 396d8ab681d781df26b809694cf650bb1ddcce36, branch `task/mapa-z-miesem`.
- Frozen task: `.runs/task-cycles/mapa-z-miesem/task.md`.
- Step 4: trust boundary yes (saved-game reading files of `simulation`, picture and icon files under `assets/`); irreversible operation no; no open design choice; no reserved choice.
- `cycle.md` and the other files of the record directory are not yours to read unless this handoff names them. Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Sketches of the refinement, outside the worktree, read only: `.runs/refine/mapa-z-miesem/` (`zwierzeta-do-wyboru.png` and `zwierzeta.py`: lynx drawings, variant A; `ikony-do-wyboru.png` and `ikony.py`: the icon grids).

### Working copies (word for word from the cycle's skill)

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

### Rules of this computer (from the person who started the cycle; they bind)

- Do not run the whole test set, `npm test`, or the whole directories `tests/sim` and `tests/view` on this computer. Run only the test files that concern your change. A full run is GitHub's: the orchestrator orders it.
- Before every test run and build, check that at least 5 GB of memory is free. Run tests in 2 processes.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result by a loop on a condition, never by a fixed sleep.
- Split a `sweep` or any other replay of many seeds into parts and run them side by side.
- A measurement of a map goes to GitHub (`measure-progression.yml`), not to this computer.
- Break code on purpose only together with the test that must catch it.
- Do not run the full gate locally: the CI run on the request is enough.
- A browser: one at a time, headless, with at least 6 GB free.
- Other sessions work beside this one; session `loop2-przebieg-podrozy` takes save version 49. Where this change needs a new save version it takes 50, raised at the end after `main` is merged.
