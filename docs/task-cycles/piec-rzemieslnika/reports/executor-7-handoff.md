# Handoff: executor of slice 7

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 86cd859fd5dfe6bcb837b67e1afc4b8a641eb431
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-7-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-7/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 7 — the sword and the place of work of a recipe, in the data

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The item `sword`, „miecz” („miecza”, „mieczem”, „miecze”, „mieczy”), stands among the items after the last weapon: kept piece by piece, 6 `ore` and 1 `rope`, 40 minutes, for the main hand, damage 18 with the width 4 and the bonus 1, blows 40 with the width 6 and the bonus 2, the widths and the bonuses of the fang knife; it can be enchanted; revealed by the first lighting of a furnace, the event of slice 6; no mark of repair, sharpening or binding, so „Napraw” and „Odnów” do not take it. Its icon is `broadsword`, whose file slice 8 brings. A recipe gets an optional place of work, the furnace, which only the sword names; until slice 14 nothing reads it. „Uderz”, „Rzuć”, „Załóż” and „Wielka odnowa” take the sword as any weapon, by today's functions. First failing test: the item with its numbers and the place of its recipe; then a sword struck, thrown and renewed by „Wielka odnowa”, and refused by „Napraw” and „Odnów”. Tests left failing: `tests/view/icons.test.mjs` and `tests/view/icon-credits.test.mjs` until slice 8, `tests/view/held-things.test.mjs`, `tests/view/weapon-hand.test.mjs` and `tests/ready-hands.test.mjs`, where they break, until slice 17, and `tests/view/standing-figure.test.mjs`, `tests/view/scene-pictures.test.mjs`, `tests/view/drawings-list.test.mjs`, where they break, until slice 19. No map holds a furnace before slice 27, so the running product does not show this change yet: slice 27 walks it, for the requirements To do, item 5.
- **Change:** `src/browser/sim/data/items.ts` · `tests/sim/sword.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-content-data.md` · `docs/task-cycles/piec-rzemieslnika/task.md:31-31` To do, item 5 · `foundations/decisions.md:15262-15283` D-456 · `foundations/decisions.md:15497-15514` D-469 · `foundations/decisions.md:15581-15594` D-472 · `foundations/decisions.md:7847-7918` D-144 · `foundations/decisions.md:15712-15737` D-792 · `foundations/invariants.md:236-245` content-identifiers · `tests/sim/data.test.mjs:1293-1560` the items of the data and their draws · `tests/sim/data.test.mjs:1839-1930` the words and the places of the items · Foundation entries, rows 4, 15, 16, 17, 18 and 19
- **Model:** same — raised by the orchestrator: the slice reads close to the window of the cheaper model
- **Risk:** none
- **Checks:** `npm test -- tests/sim/sword.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6 · Foundation entries, rows 4, 15, 16, 17, 18 and 19

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — new: the sword — its ingredients, damage and blows, what acts on it and what does not — entry D-996
- Foundation entries, row 15 — D-456 — the sword fits the main hand — D-456
- Foundation entries, row 16 — D-469 — the sword is kept piece by piece — D-469
- Foundation entries, row 17 — D-472 — the draw of the sword's numbers and the bonus of the maker's level from „Praca przy piecu” — D-472
- Foundation entries, row 18 — D-144 — the sword among the weapons „Uderz” names — D-144
- Foundation entries, row 19 — D-792 — the sword among the weapons that can be enchanted, where the entry lists them — D-792

## Current ranges of the foundation entries (they hold over the ranges above)

- D-144: `foundations/decisions.md:7854-7883`
- D-456: `foundations/decisions.md:15309-15331`
- D-469: `foundations/decisions.md:15544-15564`
- D-472: `foundations/decisions.md:15630-15644`
- D-792: `foundations/decisions.md:15761-15787`
- invariant content-identifiers: `foundations/invariants.md:236-246`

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
