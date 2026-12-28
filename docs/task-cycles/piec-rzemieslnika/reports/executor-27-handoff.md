# Handoff: executor of slice 27

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 45b14ce6d8b0453c7f136724628ed0ba91a41b6b
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-27-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-27/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 27 — the map „Zbocze — stary piec”, and the walk of the whole change

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The map `slopeFurnace`, of the region „Zbocze” and the kind `slope`, stands in the data right after `slopeGully2` and before `forestLair`, opened by „Zbocze — żleb” (`slopeGully`), in the new file `src/browser/sim/data/map-rows-furnace.ts`, written literals alone, which `maps.ts` alone reads, since the fingerprint of the balance instrument relies on that. Starting numbers: 5 × 5, entrance drawn, the furnace on the tile (2, 2); step 8 minutes, 7 °C; ore on 0.6 of the tiles by 15, which does not renew; stick 0.5 by 8, one back each 40 minutes; berry 0.4 by 6, each 50; wolf 0.004 a minute with 240 quiet minutes. It asks for a streak of 240 and 1 `sword` made there, keeps out `sword` and `ore`, lets cord in, and is measured by the craftsman. Texts: „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 1 miecz zrobiony na tej mapie, który postać ma w chwili rozwiązania”; „Cztery godziny bez jednej zmiany programu i miecz z rudy, zrobiony w starym piecu, który trzeba rozpalić i podtrzymywać.”; „Zbocze — stary piec rozwiązane”. Its layout is the new `slope8`, of the pictures the kind has, which keeps the room of the props and the place of `SCENE_FURNACE` clear; its pair is the time of day `morning` with the weather `overcast`, free in the kind. First failing test, `tests/sim/furnace-map.test.mjs`: the map with its numbers, opener and place, and a lit furnace on it that comes back from a save. The same file holds that a map run with a lit furnace, brought forward by the game's catching up of time away (`src/browser/sim/loop.ts`), ends in the same state as the same run played minute by minute in the open game. With this map the running product first shows the furnace and the sword, so this slice makes the walk that slices 7, 20, 21, 22, 23, 24, 25 and 26 leave to it, for the requirements of the passages of the task its *Read* names, for the mage and the craftsman, in the computer and the phone layout, on states made by functions of the game, one of them saved and loaded by the game itself. The walk also leaves the screenshots the request shows, in `docs/task-cycles/piec-rzemieslnika/screens/`: both characters with the sword standing, walking and striking, and the furnace cold and burning, each on the computer and on the phone. One headless browser at a time, with at least 6 GB of memory free. A fault in a file outside *Change* is reported and not repaired here. Tests left failing, where they list every map: `tests/sim/data.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/map-run-tiles.test.mjs`, `tests/sim/order-data.test.mjs`, `tests/sim/kept-out-items.test.mjs`, `tests/sim/ore-maps.test.mjs` until slice 31; `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`, `tests/view/map-lines.test.mjs` until slice 32; `tests/view/strip-lines.test.mjs`, `tests/view/maps-scroll.test.mjs`, `tests/view/region-strips.test.mjs`, `tests/view/maps-screen.test.mjs`, `tests/view/scene-frost-contrast.test.mjs`, `tests/view/end-window-lines.test.mjs`, `tests/view/drawings-list.test.mjs` until slice 33; `tests/sim/rule-faults-reference.test.mjs`, where it asks a program for each map, until slice 28. `guidelines/coding-content-data.md` gets, in its table of data files, the rows of the new data files of this change (`furnace.ts`, `map-rows-furnace.ts`, `branches-of-furnace.ts`). The same file holds that the strict load refuses, on a map with a furnace, a furnace on another tile, embers beside a burning furnace, and minutes that are negative or no whole number (no earlier slice had a map to hold it). The full Understanding that the balance instrument and the tests build lists the furnace beside the campfire: `balance/engine.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/invariants/program_fixture.py`; without it a run on a map with a furnace stops at its first minute. The table „Files of this kind” of `guidelines/coding-content-data.md` takes a row for `src/browser/sim/data/furnace.ts` and for `src/browser/sim/data/branches-of-furnace.ts`.
- **Change:** `src/browser/sim/data/map-rows-furnace.ts` · `src/browser/sim/data/maps.ts` · `src/browser/sim/data/landscape-words.ts` · `src/browser/sim/data/landscape-slope.ts` · `src/browser/sim/data/scene-landscape.ts` · `tests/sim/furnace-map.test.mjs` · `guidelines/coding-content-data.md` · `balance/engine.mjs` · `tests/sim/understanding-fixture.mjs` · `tests/invariants/program_fixture.py`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-content-data.md` · `docs/task-cycles/piec-rzemieslnika/task.md:23-44` To do · `foundations/decisions.md:10492-10512` D-187 · `foundations/decisions.md:6775-6794` D-448 · `foundations/decisions.md:6845-6860` D-466 · `foundations/decisions.md:14539-14550` D-621 · `foundations/decisions.md:14552-14569` D-622 · `src/browser/sim/data/map-rows-ore.ts` · `.claude/skills/loop2-scene-art/SKILL.md:537-621` Landscapes, light and weather · `.claude/skills/loop2-balance/SKILL.md:552-582` Adding a rung of the ladder and checking it · `.claude/skills/loop2-play/SKILL.md:31-256` Start the game, Operate the game with Playwright CLI, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:481-698` The look of the scene, Show a screenshot · Foundation entries, rows 5, 26 and 31
- **Model:** strongest — it lays a landscape and walks everything this change shows
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-map.test.mjs` · `npm test -- tests/sim/map-landscapes.test.mjs` · `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/sim/map-run-layout.test.mjs` · `npm run build` · the walk in both layouts
- **Depends on:** Slice 26 · Foundation entries, rows 5, 26 and 31

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Mapa z piecem wymaga też przetrwania określonego czasu. — D-997

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — new: a map with a furnace asks for a time of survival too — entry D-997
- Foundation entries, row 26 — D-466 — the place of „Zbocze — stary piec” in the order — D-466
- Foundation entries, row 31 — D-622 — the place of the furnace, which the layout of a map with a furnace keeps clear — D-622

## Current ranges of the foundation entries (they hold over the ranges above)

- D-187: `foundations/decisions.md:10510-10531`
- D-448: `foundations/decisions.md:6742-6762`
- D-466: `foundations/decisions.md:6812-6830`
- D-621: `foundations/decisions.md:14561-14573`
- D-622: `foundations/decisions.md:14574-14594`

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
