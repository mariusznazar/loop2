# Handoff: executor of slice 34

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 9295c83beea3a97628eba1f9a73ae95485f70119
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-34-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-34/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 34 — the entries hold the final numbers, and the skill of the balance tells what changed

- **Goal:** Where the tuning of slice 30 moved a number that an entry of this change states, the entry states the final one; `trial/results.md` in `docs/task-cycles/piec-rzemieslnika/` lists them. The skill of the balance instrument tells, in both copies word for word alike, the map „Zbocze — stary piec” (`slopeFurnace`) in the order of the maps, its reference program, the supplies with which the mage's runs for ore start and how their runs are counted, and that a sword is made from the stock only on maps after the first with a furnace. No other sentence changes. The skill of the scene's art is brought up to date by slice 35. The list of what an overlay of the instrument takes names `FURNACE` too. In the paragraph on the ore of the mage’s stock, the sentence that such a map is fed only by a supplier that the same archetype alone measures is made true again: that way stays only where the map’s own stock was not complete.
- **Change:** `foundations/decisions.md` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `foundations/decisions.md:8765-8782` D-495 · `foundations/decisions.md:8784-8801` D-496 · `foundations/decisions.md:14991-15008` D-956 · `foundations/decisions.md:14857-14878` D-477 · Foundation entries, rows 2, 3, 4, 5, 7, 20 and 33
- **Model:** same — raised by the orchestrator: the slice reads close to the window of the cheaper model
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md`
- **Depends on:** Slice 33 · Foundation entries, rows 2, 3, 4, 5, 7, 20 and 33

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Piec trzeba rozpalić i podtrzymywać, a rzeczy z pieca powstają tylko przy palącym się; ruda idzie do nich wprost, bez osobnego żelaza. — D-994
- Settlements to record, row 4 — Przejścia po rudę dla maga zaczynają się z zapasem z własnego pomiaru mapy z rudą, a raport dolicza przejścia na ten zapas; zmienia D-956.
- Settlements to record, row 5 — Mapa z piecem wymaga też przetrwania określonego czasu. — D-997

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — new: the furnace must be lit and kept, its things are made only at a burning one, ore goes straight into them with no iron; lighting, fuel, burning, warmth and the refusals — entry D-994
- Foundation entries, row 3 — new: the skill „Praca przy piecu” — its tree, the effects of its five branches, the embers and „Przekucie” — entry D-995
- Foundation entries, row 4 — new: the sword — its ingredients, damage and blows, what acts on it and what does not — entry D-996
- Foundation entries, row 5 — new: a map with a furnace asks for a time of survival too — entry D-997
- Foundation entries, row 7 — D-956 — the runs for the mage's ore start each time with the stock of the ore map's own measurement, and the report adds the runs for that stock — D-956
- Foundation entries, row 20 — D-495 — the curve of the new skill — D-495
- Foundation entries, row 33 — D-477 — the instrument makes a sword from the stock only on maps that stand after the first map with a furnace — D-477 — entry D-1001

## Current ranges of the foundation entries (they hold over the ranges above)

- D-477: `foundations/decisions.md:14883-14905`
- D-495: `foundations/decisions.md:8735-8755`
- D-496: `foundations/decisions.md:8756-8778`
- D-956: `foundations/decisions.md:15017-15037`

## Running things on this computer

Memory is short. Before any tests or build check that at least 5 GB is free; run tests in 6 processes where at least 10 GB is free, else in 2. `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes). Wait for a result by a loop, not by a fixed sleep. Never run the full gate (`npm test` with no file named) locally. One browser at a time, headless, with at least 6 GB free.

Where your section leaves the walk through the running product to slice 27, make no walk. Where your slice changes what a user sees and leaves no part of that walk to a later slice, make it as `.the-way/task-cycle/change/walkthrough.md` gives.

## Working copies (copied word for word)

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
