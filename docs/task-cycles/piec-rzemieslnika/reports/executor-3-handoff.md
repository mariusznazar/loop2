# Handoff: executor of slice 3

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice f34f99de4a9738a4fa66e84e9818e1acf3c932b2
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-3-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-3/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 3 — a map can hold a furnace, which burns, warms and leaves embers

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. In the data: a map's data hold the optional field `furnace`, the place of its tile as `col` and `row`; a rung may not write it and takes it from its opener; its tile must lie on the map, held by a check where the maps are composed. The new `data/furnace.ts` holds `FURNACE` in the way of `data/campfire.ts`: identifier, name „piec”, a description, the event that reveals it (slice 6 brings the events, so until then the field is left out), lighting with 2 sticks, 60 minutes of burning, 0.5 °C a minute, 60 minutes of embers, the icon `furnace` and its title from its page. In the map run: the map run holds `furnace`, null on a map without one, else its tile, `minutesLeft` and `emberMinutesLeft`, both 0 at the start. Each game minute takes one from the minutes left as the campfire's; embers are kept at every going out, 60 minutes, whether or not the branch „Żar pod popiołem” is bought, and only „Rozdmuchaj — piec” reads them, and they count down each minute the furnace does not burn. A burning furnace warms the character on its tile, together with a campfire that burns there; embers warm nothing. The tile under it is revealed as any other. A run stays a pure function of its data and seed, and a map without a furnace plays as today. First failing test, on a map composed in the test: a furnace with minutes left warms its tile alone, goes out, leaves 60 minutes of embers that run down. Nothing lights it before slice 12. So that the build passes, the strict load of a saved map run takes the new field as absent or null alone; slice 4 gives it its whole check and the new version. Tests left failing, where they break: `tests/sim/saved-game.test.mjs` until slice 5; `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-versions.test.mjs` until slice 4.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/furnace.ts` · `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/maps.ts` · `src/browser/sim/run.ts` · `src/browser/sim/world.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/furnace.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-content-data.md` · `docs/task-cycles/piec-rzemieslnika/task.md:28-28` To do, item 2 · `docs/task-cycles/piec-rzemieslnika/task.md:29-29` To do, item 3 · `foundations/decisions.md:6236-6280` D-24 · `foundations/decisions.md:6996-7036` D-58 · `foundations/decisions.md:7506-7523` D-68 · `foundations/decisions.md:6308-6360` D-71 · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:296-306` map-run-tiles · `foundations/invariants.md:226-234` simulation-inputs · `src/browser/sim/data/campfire.ts` · Foundation entries, rows 1, 2, 8, 11 and 12
- **Model:** same — the shape of the data and of the state every later slice reads
- **Risk:** trust boundary — the saved game, `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/furnace.test.mjs` · `npm test -- tests/sim/world.test.mjs` · `npm test -- tests/sim/campfire.test.mjs` · `npm test -- tests/sim/map-run-tiles.test.mjs` · `npm test -- tests/sim/map-run-repeatability.test.mjs` · `npm test -- tests/sim/body.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries, rows 1, 2, 8, 11 and 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Piec stoi na stałym kafelku mapy i gracz widzi go od wejścia, bez odkrywania. — D-993
- Settlements to record, row 2 — Piec trzeba rozpalić i podtrzymywać, a rzeczy z pieca powstają tylko przy palącym się; ruda idzie do nich wprost, bez osobnego żelaza. — D-994

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new: a furnace stands on one fixed tile of its map, the same in every map run, and the player sees it from the entry without revealing the tile — entry D-993
- Foundation entries, row 2 — new: the furnace must be lit and kept, its things are made only at a burning one, ore goes straight into them with no iron; lighting, fuel, burning, warmth and the refusals — entry D-994
- Foundation entries, row 8 — D-24 — a map's data may hold one furnace with its tile — D-24
- Foundation entries, row 11 — D-71 — where the burning of the furnace and its embers stand in a game minute — D-71
- Foundation entries, row 12 — D-58 — the furnace warms its tile, together with a campfire there; „Ciepły posiłek” at a campfire alone — D-58

## Current ranges of the foundation entries (they hold over the ranges above)

- D-24: `foundations/decisions.md:6238-6277`
- D-58: `foundations/decisions.md:6995-7019`
- D-68: `foundations/decisions.md:7488-7506`
- D-71: `foundations/decisions.md:6304-6328`
- invariant map-run-repeatability: `foundations/invariants.md:165-175`
- invariant map-run-tiles: `foundations/invariants.md:296-307`
- invariant simulation-inputs: `foundations/invariants.md:226-235`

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
