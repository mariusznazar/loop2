# Handoff — executor of Slice 3

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: f180135f696d31f7490198216dab112f2d42a1ce.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-3-report.md`
- Your directory for working copies: `.runs/executor-3/`

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 3 — those fed carry what they eat, and „Nakarm” gives raw meat

- **Goal:** The data know „Rysica” (feminine, „zjadła”, „głodna”) and „Rysiątko” (neuter, „zjadło”, „głodne”), identifiers `lynx` and `lynxKitten`. Each person names its group of `FED_GROUPS` (Slice 1), and the group says in the data what it eats: the wanderers everything the character eats, with the satiety it gives the character, dishes and dried meat too, and no raw meat; the lynxes „mięso” and „suszone mięso” alone, 50 satiety each. One function of `fed.ts` gives the group of a map and one what a portion of a thing gives it; no other place asks. The check of the maps refuses a map whose people belong to two groups. „Nakarm” takes „mięso” as a target beside food: its targets stay a matter of properties of the things (D-443), so the row of „mięso” gets a property that only „Nakarm” reads and the row of the action names it as a second property beside `food`, while every reader of `itemTargets.property` keeps working. No character eats raw meat (D-1310). A feeding takes 5 minutes and goes to the hungriest; at equal satiety to the one first in the map's data, which is the lynx. A thing that those on the map do not eat gives the new reason „tego tu nie jedzą”, after „nie ma tu podopiecznych” and before the lack of a portion. `SCENE_FED` gets the two places of the lynxes with the files, the frame sizes and the columns that the report of Slice 2 gives, within columns 192 to 241, which the wanderers take, and says of the log that it belongs to the wanderers alone; that the scene leaves it out for lynxes is Slice 6. No map has lynxes yet: tests lay one over the data as `tests/sim/laid-map.mjs` does. Where `tests/sim/data.test.mjs` fails for the new target of „Nakarm”, it does so until Slice 10. Where `tests/view/scene-pictures.test.mjs` fails for the two files of the lynxes that the data now name, it does so until Slice 6. Slices 5 and 17 walk it: To do, 2 and 3.
- **Change:** `src/browser/sim/data/fed-people.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/item-rows-meat.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/action-targets.ts` · `src/browser/sim/fed.ts` · `src/browser/sim/data/map-checks.ts` · `src/browser/sim/data/scene.ts` · `tests/sim/feed.test.mjs` · `tests/view/fed-pictures.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `tests/sim/laid-map.mjs` · `tests/view/action-coverage.test.mjs` · `balance/craftwork.mjs:268-280` canEnchant · `.runs/task-cycles/mapa-z-miesem/task.md:31-33` To do, 2 · `.runs/task-cycles/mapa-z-miesem/task.md:34-36` To do, 3 · `.runs/task-cycles/mapa-z-miesem/task.md:207-224` Settlements to record · `foundations/decisions.md:7952-7967` D-1091 · `foundations/decisions.md:10262-10289` D-380 · `foundations/decisions.md:10291-10308` D-443 · `foundations/decisions.md:7906-7921` D-1310 · `foundations/decisions.md:7924-7935` D-1311 · `foundations/decisions.md:15903-15914` D-1097 · `foundations/decisions.md:14881-14916` D-344 · `foundations/invariants.md:227-235` simulation-inputs · `foundations/invariants.md:1618-1626` simulation-import-cycles · `foundations/invariants.md:374-383` program-closed-lists · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:1368-1376` scene-picture-coverage · `foundations/glossary.md:454-459` those fed · `foundations/part_map.md:37-57` simulation · `foundations/part_map.md:3-35` browser-view · Foundation entries, rows 1, 2, 13, 24 and 27
- **Model:** same — the slice reads much code and rules at once, and a wrong word or rule here shows only in a later slice
- **Risk:** none
- **Checks:** written first, failing: cases in `feed.test.mjs` of raw and dried meat to lynxes, of a dish and of berries refused with „tego tu nie jedzą” with and without a portion in the backpack, of raw meat refused by the wanderers, of the tie; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/sim/feed.test.mjs`; `npm test -- tests/sim/fed.test.mjs`; `npm test -- tests/sim/fed-goal.test.mjs`; `npm test -- tests/sim/fed-program-kept.test.mjs`; `npm test -- tests/sim/program-closed-lists.test.mjs`; `npm test -- tests/sim/import-cycles.test.mjs`; `npm test -- tests/view/fed-pictures.test.mjs`; `npm test -- tests/view/action-coverage.test.mjs`; `npm test -- tests/view/chronicle-fed.test.mjs`; `npm test -- tests/balance/craftwork.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 1 and 2 · Foundation entries, rows 1, 2 and 13

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Druga mapa kucharza karmi rysicę z młodym, według tych samych zasad co wędrowców; wilki ich nie atakują. — D-1090
- Settlements to record, row 2 — Dane karmionych mówią, co jedzą: rysie tylko surowe i suszone mięso, po 50 sytości; gulaszu nie. — D-1091

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-1090 — D-1090
- Foundation entries, row 2 — 2. D-1091 — D-1091
- Foundation entries, row 13 — 13. D-380 — D-380
- Foundation entries, row 24 — 24. D-443 — D-443
- Foundation entries, row 27 — 27. those fed — the glossary entry "those fed"

## What Slice 2 reports for your data

| File | Frame (w x h) | Sheet | Column (`place.x`) | Rows under the feet |
|---|---|---|---|---|
| `assets/sprites/fed-lynx.png` | 27 x 28 | 54 x 28, 2 frames, fed then hungry | 210 | 1 |
| `assets/sprites/fed-lynx-kitten.png` | 16 x 17 | 32 x 17, 2 frames, fed then hungry | 192 | 0 |

`place.y` is `SCENE.groundLine` for both, `frames: 2`, no log. The two take columns 192 to 237.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:7977-7995 D-1091
- foundations/decisions.md:10297-10327 D-380
- foundations/decisions.md:10328-10346 D-443
- foundations/decisions.md:7931-7948 D-1310
- foundations/decisions.md:7949-7962 D-1311
- foundations/decisions.md:15965-15977 D-1097
- foundations/decisions.md:14943-14979 D-344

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
