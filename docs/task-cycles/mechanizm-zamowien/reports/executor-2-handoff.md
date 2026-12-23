# Handoff: executor of slice 2

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: fb76470a
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-2-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-2/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks, set by the person who started the cycle: do not run the full gate (`npm test` with no argument). One test file is `npm test -- <path>`. Run one test run at a time and at most 3 test processes (`--test-concurrency=3` where you call `node --test` yourself); run long commands in the background. No `progression` measurement. A browser only one at a time, headless, with at least 6 GB of memory free. Never run anything that opens a window on the screen.
- `node_modules` is installed in the worktree. Commit your work by path, in English, in the form of the repository's history.
- Other agents and sessions work in other worktrees: write only in yours.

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

## Your slice

### Slice 2 — a map's list keeps the listed items of a trip plan out at every entry

- **Goal:** Slice 1 gave a map's data the optional list `keepsOut` and the tests the helper `tests/sim/laid-map.mjs`, which lays a changed map for the time of a callback. Now the take list of a trip plan is read for an entry without the items of that list: in `sendTake` before the stock, the cap and the room are counted, and in the total `tripEntryCut` compares with the entry cap, so that a listed item takes no place in the cap or in the backpack. No caller filters by itself. The gear and the list „Wynieś” are not touched; a map without a list behaves as today. `src/browser/sim/trip.ts` also gets a function that says whether a working entry of a take list names an item of the map's list, whatever the chest holds; the view's warnings of slice 11 read it. The new `tests/sim/kept-out-items.test.mjs`, which starts red, lays a map with a list and shows: a manual start, „Restart”, an earning loop and the judging on 12 seeds enter without the listed items, which stay in the chest, and with the others cut by the cap as if the listed were absent; a listed hatchet and a listed piece of clothing in the gear go in; a gone position of the plan (D-547) is passed over; the list has the same effect on a rung of the map. The tests of the take list cite the invariant `trip-transfer` as the tests of `tests/sim/trip.test.mjs` do.
- **Change:** `src/browser/sim/trip.ts` · `tests/sim/kept-out-items.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `docs/task-cycles/mechanizm-zamowien/task.md:37-37` To do, point 2 · `docs/task-cycles/mechanizm-zamowien/task.md:66-66` Acceptance criteria, the trip plan · `docs/task-cycles/mechanizm-zamowien/task.md:193-193` Context, a gone position · `docs/task-cycles/mechanizm-zamowien/spec.md:59-66` Decision 3 · `foundations/decisions.md:10091-10111` D-179 · `foundations/decisions.md:10261-10285` D-187 · `foundations/decisions.md:10287-10307` D-188 · `foundations/decisions.md:14385-14422` D-439 · `foundations/decisions.md:9740-9755` D-547 · `foundations/invariants.md:977-985` trip-transfer · `foundations/invariants.md:226-234` simulation-inputs · `src/browser/sim/gone-parts.ts` · `src/browser/sim/judging.ts:54-149` judgeOnSeeds · `tests/sim/trip.test.mjs:1-80` the setup of the trip tests · `tests/sim/trip.test.mjs:223-306` tests of the caps and of the warning · `tests/sim/judging.test.mjs:40-105` the setup of the judging tests · `tests/sim/judging.test.mjs:268-325` the take list of a judging
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/kept-out-items.test.mjs` · `npm test -- tests/sim/trip.test.mjs` · `npm test -- tests/sim/judging.test.mjs` · `npm test -- tests/sim/loop.test.mjs` · `npm test -- tests/sim/gone-parts.test.mjs` · `npm test -- tests/sim/simulation-inputs.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Foundation entries, rows 4, 5, 6, 10 and 15

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-179: what the map's list keeps out does not go into the backpack — D-179
- Foundation entries, row 5 — D-187: a map's list of items that do not go in; *Rationale* and *Rejected* on the entry cap — D-187
- Foundation entries, row 6 — D-188: the clipped plan counted without the listed items; the sentence of the list — D-188
- Foundation entries, row 10 — D-439: a judging's take list is cut by the map's list too — D-439
- Foundation entries, row 15 — invariant `trip-transfer`: the take list passes over the items kept out; check: `tests/sim/trip.test.mjs`, `tests/sim/loop.test.mjs`, `tests/sim/catch-up.test.mjs` and the new `tests/sim/kept-out-items.test.mjs` — trip-transfer

## Current ranges of the foundation entries

- D-179: `foundations/decisions.md:10109-10130`
- D-187: `foundations/decisions.md:10279-10305`
- D-188: `foundations/decisions.md:10306-10328`
- D-439: `foundations/decisions.md:14407-14445`
- D-547: `foundations/decisions.md:9758-9774`
- trip-transfer: `foundations/invariants.md:977-986`
- simulation-inputs: `foundations/invariants.md:226-235`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:37-37 — To do, point 2

2. Dane mapy mogą wymienić rzeczy, których postać nie wniesie na nią ze skrzynki (Q12). Lista jest ustawieniem mapy, nie zasadą zamówień; dzisiejsze mapy jej nie mają, a szczebel, czyli odmiana mapy, która zmienia tylko jej liczby, bierze ją z mapy, z której wyrasta. Szczebel zamówienia zmienia liczbę sztuk, nie przedmiot, jak dziś przy sztukach w plecaku (D-464). Działa w przejściu ręcznym, w pętli i w ocenie na 12 ziarnach (D-439). Rzeczy założone na postać wchodzą zawsze, także gdy są na liście (D-187). Rzecz z listy nie zajmuje miejsca w limicie wejścia ani w plecaku.
### docs/task-cycles/mechanizm-zamowien/task.md:66-66 — Acceptance criteria, the trip plan

- Postać, której plan wyprawy wymienia rzecz z listy mapy, wchodzi bez niej, a gracz czyta o tym przed wysłaniem. Ubranie i toporek założone na postać wchodzą.
### docs/task-cycles/mechanizm-zamowien/task.md:193-193 — Context, a gone position

- Plan wyprawy może trzymać rzecz, której gra już nie ma (D-547), a wejście na mapę i ostrzeżenie o przyciętym planie ją pomijają (`workingEntries`). Lista rzeczy, których mapa nie wpuszcza, działa na tym, co zostaje.
### docs/task-cycles/mechanizm-zamowien/spec.md:59-66 — Decision 3

### 3. The list of items that do not go in

`MapDef` gets an optional field `keepsOut`, a non-empty list of item identifiers, each once; a map without a list has no field. Its order is the order in the sentence „Na tę mapę nie wniesiesz: …”. It says nothing of the solving condition, so a map that is no order can have it.

The take list is filtered where the working entries of the trip plan are read for an entry: in `sendTake`, before stock, cap and room are counted, and in the total `tripEntryCut` compares with the cap. `sendTake` already serves the manual start, „Restart”, the loop, the judging and „Wejdzie: …”, so no caller filters by itself. Gear is not in the take list and is not touched. „Wynieś” is not touched: the list is about entry.

- Rejected: a filter in each caller — five places, and one forgotten gives a judging that differs from the loop. A refusal in the trip plan's editor — the plan belongs to the program, which goes to many maps. A zero cap per item — a number where the need is yes or no.
- Cost if wrong: low.
