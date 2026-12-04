# Handoff: reviewer of slice 6, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the review of one slice, which you did not make. Change nothing in the worktree.

- Worktree: `the task's worktree` — work from its root.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of a planned slice.
- Slice 6. Range to review: `63f61170..29ba6cee`.
- The executor's report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-6-report.md`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Spec: none.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks this slice: trust boundary — `src/browser/sim/saved-game.ts` Check crafted input at that boundary.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/review-6-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/review-6/`.
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless this handoff names them.
- This computer is low on memory. Run only focused checks, one command at a time; never the whole suite (`npm test` with no file).

## Notes of the orchestrator to the slice's executor

- Slices 1 to 5 are made. The toporek's row stands in `src/browser/sim/data/items.ts` under the identifier `stoneHatchet` (its icon is `hatchet`): kept piece by piece, a tool with the numbers `shortening` and `uses`.
- Slice 2 added the load's bounds of a tool's numbers (`PIECE_NUMBER_BOUNDS`) and two cases of a tool to `tests/sim/saved-game-pieces.test.mjs`, which lay a tool row on the data in a fixture of their own; the toporek of the data now stands for it.
- The version rose to 16 in the last task merged before yours; read the rows of `guidelines/testing.md` and the cases of the earlier versions as they stand, and rewrite no document of an earlier version.
- At the head you start from, `python -B .the-way/elements/common/foundation_check.py` exits 1 with 6 errors, quotations in tests of slices 7 and 8; they are not yours. The case of the targets of „Załóż” of `tests/sim/gear-wear.test.mjs` fails until slice 7.

## What the executor did after its first return, and mismatches the orchestrator passes to you

- The executor returned a second turn: `reports/executor-6-report-2.md` under the record directory; read both reports. In its first turn it renamed the case of a version 16 document with a verb without target to the current version; it was sent back so that the case holds a version 16 document again, as D-401 and D-443 name it.
- The range changes `tests/sim/saved-game-spells.test.mjs`, which the slice's *Change* does not name.
- Neither turn walked the running product for the discard of a save of another version.

## The slice's section of the plan, word for word (from `plan.md`)

### Slice 6 — the version of the saved game state rises to 17

- **Goal:** `SAVED_GAME_VERSION` in `src/browser/sim/saved-game.ts` is 17 (Choices, row 6), since the row of the toporek changes the shape of the backpack (D-206; `guidelines/coding-saved-game.md`, rule „Wersja podnoszona razem z kształtem”).
  - **`tests/sim/saved-game.test.mjs`:**
    - the document of the current version becomes version 17, with the toporek in its backpack and, where a holder of pieces stands, a piece of the toporek with its two numbers and its wear;
    - the document of version 16 stays in the test;
    - a case „the document of version 16 is refused as version, whatever its game holds” is added beside the case of version 15.
  - **`tests/sim/previous-programs.test.mjs`:** its table reads a document of each version from 1 to 17, 17 being the current one.
  - **`tests/sim/saved-game-pieces.test.mjs`** holds the pieces of the toporek:
    - they load at the edges of their numbers: shortening 1, uses 1, wear below the uses;
    - a piece of the toporek with the numbers of another kind, a number outside its bounds or a wear at its uses is refused whole as shape, at each place.
  - **`guidelines/testing.md`:** the rows of `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` in the table of trust boundaries name the new cases and the new current version.
  - **Result:** the tests of the load that fail since Slice 3 pass.
  - **Places the foundation step left:** `guidelines/testing.md` (about line 176) names the numbers of a piece by kind in the table of trust boundaries, which do not yet hold the numbers of a tool (D-469).
  - **Places a slice left:** slice 2 added tests of refusal of a piece of a tool to `tests/sim/saved-game-pieces.test.mjs`; the row of `saved-game.ts` in the table of trust boundaries of `guidelines/testing.md` does not yet name them.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/previous-programs.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:37-37` To do ·
  `foundations/decisions.md:3918-3970` D-206 · `foundations/decisions.md:4269-4287` D-386 · `foundations/decisions.md:4320-4338` D-401 · `foundations/decisions.md:13715-13733` D-471 ·
  `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:1378-1387` previous-save-programs-reader ·
  `tests/sim/saved-game.test.mjs:1730-2010` · `tests/sim/saved-game.test.mjs:2505-2545` · `.the-way/product-guidelines/testing/SKILL.md`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-game-suppression.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

Rows of the task's *Settlements to record* that the section above names:
- row 6 — Gdy kieszenie trzymają kilka toporków, „Zbierz — Patyk” bierze toporek z kieszeni najbliżej początku, która go trzyma, w kolejności kieszeni, w jakiej „Załóż” je wypełnia, także wtedy, gdy nowy toporek trafił do kieszeni bliżej początku niż kieszeń starszego; pozostałe czekają jako zapasowe i działają same, gdy pierwszy pęknie.

Where your section writes „Choices, row N” (N: 6), it means that row of the plan's *Choices* below, not the row of *Settlements to record* with the same number; the check adds the words of a settlement row by the number alone.

## The plan's *Choices* your section names, word for word

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| 6. The version of the saved game state rises to 17 | leaving it at 16 | saves of version 16 are refused as shape instead of version |

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `guidelines/coding.md` — whole
- `guidelines/coding-saved-game.md` — whole
- `src/browser/AGENTS.md` — whole
- `foundations/decisions.md:3918-3969` D-206
- `foundations/decisions.md:4269-4286` D-386
- `foundations/decisions.md:4320-4337` D-401
- `foundations/decisions.md:13745-13763` D-471
- `foundations/invariants.md:1048-1056` save-version
- `foundations/invariants.md:1378-1386` previous-save-programs-reader
- `tests/sim/saved-game.test.mjs:1730-2010`
- `tests/sim/saved-game.test.mjs:2505-2545`
- `.the-way/product-guidelines/testing/SKILL.md` — whole

## Passages of the task, word for word (from `task.md`)

### `task.md:37-37` To do

11. Gdy zmiana zmienia kształt zapisanego stanu gry, wersja zapisu rośnie, a gra odrzuca zapis innej wersji (D-206; `guidelines/coding-saved-game.md`).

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
