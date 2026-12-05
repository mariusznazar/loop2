# Handoff: executor of slice 3, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 3 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `6a64482a39cb0394a39b5a3da37a23bb3e9c50c7` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-3-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-3/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 3 — The tests that pin the version and the reader of previous programs know version 18

- **Goal:** Every test that pinned version 17 holds version 18 for the reason of Slice 2 (the hints in the saved game, D-206): `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` expect 18 and refuse version 17 among the earlier versions they list; `tests/sim/previous-programs.test.mjs` reads a document of each version from 1 to 18, 18 being the current one, and its case of the current version holds the version-18 document; each case keeps what it checked, its name and comment saying the current version. In `guidelines/testing.md`, the table of trust boundaries says, in the row of `src/browser/sim/saved-game.ts`, „od wersji 18 także przypadek „the document of version 17 is refused as version, whatever its game holds”” after the case of version 16, and names the case of the crafted hints Slice 2 wrote, found by its name in `tests/sim/saved-game.test.mjs`; in the row of `src/browser/sim/previous-programs.ts` „po dokumencie każdej wersji od 1 do 18, a 18 jest bieżącą”. `src/browser/sim/previous-programs.ts` is not changed: it reads up to `SAVED_GAME_VERSION`.
- **Change:** `tests/sim/previous-programs.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `.runs/task-cycles/samouczek/task.md:35-35` To do · `foundations/decisions.md:3918-3969` D-206 · `foundations/decisions.md:4320-4337` D-401 · `foundations/invariants.md:1048-1056` save-version · `foundations/invariants.md:1378-1386` previous-save-programs-reader · `foundations/part_map.md:34-65` simulation · `tests/sim/previous-programs.test.mjs:1-140`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/coding.md`
- `guidelines/coding-saved-game.md`
- `tests/sim/previous-programs.test.mjs:1-140`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/decisions.md:3928-3980` D-206
- `foundations/decisions.md:4338-4356` D-401
- `foundations/invariants.md:1048-1057` save-version
- `foundations/invariants.md:1378-1387` previous-save-programs-reader
- `foundations/part_map.md:34-66` simulation

#### Task, To do (`.runs/task-cycles/samouczek/task.md:35-35`)

3. Podpowiedź stoi od początku swojej chwili do jej końca, a gracz może zamknąć ją wcześniej przyciskiem „✕”. Pokazana raz nie wraca w tej grze, na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry; raz na grę, nie na postać, tak jak Zrozumienie jest jedno dla gracza (D-119). Zmiana kształtu zapisanego stanu gry podnosi wersję zapisu, więc gra odrzuca każdy zapis wcześniejszej wersji i zaczyna od nowa (D-206, niezmiennik `save-version`) (pytanie 4). Podpowiedź liczy się jako pokazana, gdy kończy się jej chwila albo gracz ją zamknie, i tylko wtedy, gdy choć raz stała na ekranie; do tego czasu gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu. Chwila, która minęła, zanim podpowiedź stanęła na ekranie — przy szybkim tempie albo gdy w minucie odkrycia przejście się kończy i okno końca stoi zamiast paska odkrycia (D-122) — podpowiedzi nie zużywa; tak samo chwila, przez którą miejsce podpowiedzi było cały czas zakryte, na przykład przez okno końca przejścia.

## Working copies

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
