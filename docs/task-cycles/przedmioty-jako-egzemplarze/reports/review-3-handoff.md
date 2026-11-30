# Handoff — the reviewer of slice 3, task `przedmioty-jako-egzemplarze`

You review one planned slice of a change in a task cycle of the-way, as an agent that did not make
it, dispatched by the orchestrator of `implement-task`. The person who requested the cycle delegated
every intermediate choice to the orchestrator; nothing you write is that person's approval. You never
ask the human; your questions go back to the orchestrator in your report. You are read-only: you
change no tracked file and make no commit.

## Where you work and what you review

- The task's worktree: `the task's worktree root` (branch
  `task/przedmioty-jako-egzemplarze`); `.the-way` there is pinned at
  `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`; scripts run from that root as `.the-way/<path>`.
  `node_modules` is installed.
- Your stage: **the review of a slice** (`review-change`). Read whole `.the-way/task-cycle/review/SKILL.md`
  and follow it, with its section 2 (review), 3 (grades) and the report form it gives; a file it names
  only when the step that names it comes. You have no skill tool.
- The range to review: base `a978acfb`, head `930d715c` — compute `git diff a978acfb..930d715c` and
  `git log a978acfb..930d715c` yourself and confirm that `git rev-parse HEAD` is `930d715c` before you
  go on. The executor of slice 3 returned head 930d715c (one commit, tests/sim/previous-programs.test.mjs only; src/browser/sim/previous-programs.ts is unchanged by design). The slice fixes a test that slice 2 left failing.
- **This slice's risk: a trust boundary** — `src/browser/sim/previous-programs.ts`. Check crafted input at that boundary:
  a document or a piece with a missing, extra, wrongly typed, negative, non-integer, unsafe-large,
  `__proto__`-like or otherwise hostile value, a count beyond a cap, and a version number of the old
  shape must each be refused as the guidelines give and never thrown or accepted. Run the focused
  tests of the slice's *Checks* yourself where a claim needs it (one file per `npm test -- <file>`);
  **you run no full gate** (`npm test` with no file belongs to the orchestrator).
- Your directory for working copies: `.runs/review-3/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-3-report.md`. The report file is the
  input of the cycle's scripts; where your harness refuses the write all the same, return the report
  whole as your answer. The report's first line is `PASS <head sha>` or `FAIL <head sha>` (or `questions`),
  as `review-change` gives; it holds the checks you ran with command and exit code, the graded findings,
  each blocking finding with the mark of contradiction with the settlements as `review-change` gives,
  your reach beyond this handoff, **Unread material** and **Searches not found or unclear** (`none` where
  none).
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and
  findings — are not yours to read unless this handoff names them.

## Working copies (word for word from the cycle)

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

## The answers of step 4

- The change touches a trust boundary (the load of a saved game and the reader of previous programs): yes.
  It holds no operation that cannot be undone. No spec was written.
- The task, whole, is `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`; you judge the slice against the
  passages of it that its *Read* names below and against the foundation entries below, not the plan alone.
- The executor's report, a set of claims to verify, not evidence:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/executor-3-report.md`.

## The foundation entries

The entries the plan wrote before the slices stand at commit `a3512c15` of the branch
(`foundations/decisions.md`), by number:

| Settlements row or projected entry | The decision that holds it |
|---|---|
| projected "Which items are single pieces with numbers of their own?" | D-469 |
| projected "Where do the numbers of an item's piece come from?" | D-470 |
| row 2 | D-471 |
| row 3 (with question 8) | D-472 |
| row 4 | D-473 |
| row 5 | D-474 |
| row 6 | sentence of D-461 (changed) |
| row 7 | D-475 |
| row 8 | sentences of D-311 and D-467 (changed) |
| row 9 | D-476 |
| row 1 | data, no entry |

Current ranges of the decisions the section's *Read* names (`foundations/decisions.md`):

- D-206: `foundations/decisions.md:3918-3970`
- D-401: `foundations/decisions.md:4320-4338`

## What the earlier slices settled

**Slice 1** (commit `34472dad`; code in `src/browser/sim/pieces.ts`, `src/browser/sim/data/items.ts`, `src/browser/sim/random.ts`):

- The mark on every row of `ITEM_ROWS` / `ItemDef`: `keeping: "counted" | "piece-by-piece"`; only the club is `"piece-by-piece"`. The type `PieceKind` is the ids whose row carries that mark.
- The club's row also carries `drawn: { damage: { width, bonus }, blows: { width, bonus } }` (`NumberDraw = { width; bonus }`, `width` the full span of the interval, an even whole number; `bonus` the move up for each level above the first). Starting values chosen by the slice, with no measurement: club damage `width 4, bonus 1`; club blows `width 6, bonus 2`; „Mocne wiązanie” adds 5 blows a rank after the draw.
- `src/browser/sim/random.ts`: `Stream` gains `"piece"` (constant `0x50494543`); the five earlier streams are unchanged.
- `src/browser/sim/pieces.ts` exports `type PieceNumbers = Record<"damage" | "blows", number>`; `type Piece = { kind: PieceKind; numbers: PieceNumbers; wear: number }` (`wear` = the blows the piece has lost); `keptPieceByPiece(item): item is PieceKind` (reads the mark only); `pieceOfKind(item): Piece` (the kind's numbers, wear 0); `drawPiece(item, maker: CharacterSkills | null, state: number): { piece: Piece; state: number }` (`maker === null` is a won piece; a made piece passes the maker's skills at the moment of making; two steps of the stream whatever the maker holds, damage first, then blows; the maker's level is that of the first skill of the data whose pairs cover `craft` with the kind).
- The description of „Mocne wiązanie” in `src/browser/sim/data/skills.ts` is now „Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu”; it is longer than before (slice 13 checks how the line wraps at 360 px).
- Slice 1 left no failing test.

**Slice 2** (commit `89770a37`, with the fix of its review after it; code in `src/browser/sim/types.ts`, `saved-game.ts`, `run.ts`, `game.ts`, `character.ts`, `combat.ts`):

- The chest's pieces stand on the team **beside** the chest, not inside it: `Team.chestPieces: Piece[]`. `Character.gearPieces` and `RunCharacter.gearPieces` are `GearPieces = Record<GearSlot, Piece | null>`; `RunCharacter.backpackPieces: Piece[]`; `CombatResult.backpackPieces` and `CombatResult.gearPieces`; `MapRun.pieceRandom: number` (started `streamState(seed, "piece")` in `newMapRun`). `character.ts` has `newGearPieces()`, `copyPiece(piece)`, `copyGearPieces(pieces)`. `newMapRun(map, seed, program, ids, traits?, skills?, backpack?, gear?, wear?, backpackPieces = [], gearPieces = newGearPieces())`.
- `SAVED_GAME_VERSION` is 14; the load reads each piece strictly (exactly `kind`, `numbers` with `damage` from 0 and `blows` from 1, `wear` below the blows), each list without hole and up to its capacity, each gear's pieces by the slots of the data (`null` or a piece that fits the slot). The load does **not** yet compare the item a gear slot names with the piece the same slot holds, nor the counts with the pieces: slice 8 does both (the review of slice 2 asks for it: a stick in the hand with a club piece in the hand, an empty hand with a piece, and a club in the hand with no piece must each be refused as shape).
- A hand-built holder with counts alone and no `backpackPieces` or `gearPieces` makes combat throw; no game path builds one.
- Not yet carrying pieces (work of slices 4–6): `loop.ts` and `judging.ts` start a run without the gear's pieces; `gear.ts` (`teamAtRunEnd`, `teamAtRunStop`) gives the run's gear back without its pieces; `trip.ts` and the deposit in `game.ts` move counts only; a refill or a break inside a fight moves the count but not the piece.
- `tests/sim/previous-programs.test.mjs` fails at two cases until slice 3.
- **A rule that every slice keeps (the review of slice 2 found it broken):** every new file `tests/sim/*.test.mjs` is listed in the `tap.testFiles` of `stryker.config.json` (invariant `mutation-test-selection`, D-94); run `npm test -- tests/quality/test_mutation_test_selection.py` and `npm test -- tests/quality/test_node_test_selection.py` before you return, whenever your slice adds a test file under `tests/`.

## The slice, copied word for word from the plan

### Slice 3 — the reader of previous programs reads documents of version 14

- **Goal:** `src/browser/sim/previous-programs.ts` reads documents of every version from 1 up to the game's current one, now 14 (D-401 unchanged), and its tests hold version 14 as the current one and version 13 among the earlier ones, so `tests/sim/previous-programs.test.mjs`, which slice 2 left failing, passes again; nothing else of the reader changes.
- **Change:** `tests/sim/previous-programs.test.mjs` · `src/browser/sim/previous-programs.ts`
- **Read:** `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:44-44` To do · `foundations/decisions.md:4320-4338` D-401 · `foundations/decisions.md:3918-3970` D-206 · `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:1378-1387` previous-save-programs-reader · `foundations/part_map.md:34-65` simulation · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/previous-programs.ts`
- **Checks:** `npm test -- tests/sim/previous-programs.test.mjs` (failing on this slice's base, passing after) · `npm test -- tests/view/previous-save.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2
