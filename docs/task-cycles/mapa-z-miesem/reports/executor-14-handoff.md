# Handoff — executor of Slice 14

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: fd07acd5365dbcd221817f8a1cb838c526e440ed.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-14-report.md`
- Your directory for working copies: `.runs/executor-14/`

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 14 — the skills name the new map, the two programs and the new words

- **Goal:** Both copies of the skill `loop2-balance`, which stay equal byte for byte, name `forestUprooted` in the list of maps after `forestPack3`, say that the cook measures „Las — wykrot” and „Las — wataha” beside „Las — rozstaje” and „Las — głębiej”, describe the two new programs of the cook of Slice 13, with the counts of maps and programs right, and write the condition as „Sytość podopiecznych”. Numbers of a measurement stand there only as the measurement gave them. Both copies of `loop2-scene-art` read „Idź — podopieczni” in the movements and say, where they speak of those fed, that the log belongs to the wanderers alone. The agent edits one copy and lays it over the other. An instruction describes the present and no history: To do, 5 and 10.
- **Change:** `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md`
- **Read:** `tests/sim/reference-programs.mjs:2745-3140` the tables of the programs · `src/browser/sim/data/map-rows-cook.ts` · `.runs/task-cycles/mapa-z-miesem/task.md:41-42` To do, 5 · `.runs/task-cycles/mapa-z-miesem/task.md:53-53` To do, 10 · `foundations/part_map.md:152-171` agent-workflow
- **Model:** cheaper
- **Risk:** none
- **Checks:** before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`; `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py`; `git diff --no-index .claude/skills/loop2-balance .agents/skills/loop2-balance` and the same of `loop2-scene-art` print nothing; `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slices 6 and 13

## What earlier slices and `main` left

- `reports/executor-13-report.md`, section „Other places that state what changed”, lists the places of `loop2-balance` to change (counts of programs and maps, who the cook measures); its shares are sweeps on an assumed stock, not a measurement, so they do not go into the skill.
- `loop2-balance` near lines 61, 244 and 309 and `loop2-scene-art` near line 302 carry the old words; keep „Idź — obóz” (added by `main`). `main` has since been merged twice, so find passages by name.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).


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
