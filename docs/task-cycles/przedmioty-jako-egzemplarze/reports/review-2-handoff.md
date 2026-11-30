# Handoff — the reviewer of slice 2, task `przedmioty-jako-egzemplarze`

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
- The range to review: base `34472dad`, head `89770a37` — compute `git diff 34472dad..89770a37` and
  `git log 34472dad..89770a37` yourself and confirm that `git rev-parse HEAD` is `89770a37` before you
  go on. The executor of slice 2 returned head 89770a37 (one commit). Tests it adapted outside the slice's Change list: tests/sim/flow.test.mjs, tests/sim/team.test.mjs, tests/sim/death.test.mjs.
- **This slice's risk: a trust boundary** — `src/browser/sim/saved-game.ts`. Check crafted input at that boundary:
  a document or a piece with a missing, extra, wrongly typed, negative, non-integer, unsafe-large,
  `__proto__`-like or otherwise hostile value, a count beyond a cap, and a version number of the old
  shape must each be refused as the guidelines give and never thrown or accepted. Run the focused
  tests of the slice's *Checks* yourself where a claim needs it (one file per `npm test -- <file>`);
  **you run no full gate** (`npm test` with no file belongs to the orchestrator).
- Your directory for working copies: `.runs/review-2/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-2-report.md`. The report file is the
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
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/executor-2-report.md`.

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

- D-22: `foundations/decisions.md:5664-5726`
- D-206: `foundations/decisions.md:3918-3970`
- D-213: `foundations/decisions.md:688-732`
- D-386: `foundations/decisions.md:4269-4287`
- D-451: `foundations/decisions.md:12996-13010`

## What the earlier slices settled

**Slice 1** (commit `34472dad`; code in `src/browser/sim/pieces.ts`, `src/browser/sim/data/items.ts`, `src/browser/sim/random.ts`):

- The mark on every row of `ITEM_ROWS` / `ItemDef`: `keeping: "counted" | "piece-by-piece"`; only the club is `"piece-by-piece"`. The type `PieceKind` is the ids whose row carries that mark.
- The club's row also carries `drawn: { damage: { width, bonus }, blows: { width, bonus } }` (`NumberDraw = { width; bonus }`, `width` the full span of the interval, an even whole number; `bonus` the move up for each level above the first). Starting values chosen by the slice, with no measurement: club damage `width 4, bonus 1`; club blows `width 6, bonus 2`; „Mocne wiązanie” adds 5 blows a rank after the draw.
- `src/browser/sim/random.ts`: `Stream` gains `"piece"` (constant `0x50494543`); the five earlier streams are unchanged.
- `src/browser/sim/pieces.ts` exports `type PieceNumbers = Record<"damage" | "blows", number>`; `type Piece = { kind: PieceKind; numbers: PieceNumbers; wear: number }` (`wear` = the blows the piece has lost); `keptPieceByPiece(item): item is PieceKind` (reads the mark only); `pieceOfKind(item): Piece` (the kind's numbers, wear 0); `drawPiece(item, maker: CharacterSkills | null, state: number): { piece: Piece; state: number }` (`maker === null` is a won piece; a made piece passes the maker's skills at the moment of making; two steps of the stream whatever the maker holds, damage first, then blows; the maker's level is that of the first skill of the data whose pairs cover `craft` with the kind).
- The description of „Mocne wiązanie” in `src/browser/sim/data/skills.ts` is now „Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu”; it is longer than before (slice 13 checks how the line wraps at 360 px).
- Slice 1 left no failing test.

## The slice, copied word for word from the plan

### Slice 2 — every holder carries its pieces, and the saved game is of version 14

- **Goal:** The game state holds pieces (slice 1's type in `src/browser/sim/pieces.ts`): the chest keeps, beside its counts, the pieces of the kinds kept piece by piece in the order they came; the backpack of a map run likewise; the gear of a character and of a map run keeps, beside the item each slot names, the piece of a slot that holds a kind kept piece by piece; the result of combat carries the backpack's and the gear's pieces as its turns left them; the map run holds the state of the generator of a piece's numbers, started from its seed at its start with slice 1's stream (D-22 change). Counts stay where they are and are read as today, so a holder built by hand with counts alone — as tests build them — keeps working for counted kinds; the field names and types are this slice's choice and its report names them. Every function that makes a holder makes it with no piece (new game, new character, new map run with parameters that default to none). `src/browser/sim/saved-game.ts` writes the new fields and reads them strictly as its guidelines give (each key present, each piece of a kind the data mark as kept piece by piece, its numbers whole numbers in their types' ranges, its wear from 0 and below its blows, the generator state an uint32), and `SAVED_GAME_VERSION` rises to 14, so a document of version 13 is refused as version (*To do* 9, D-206). The load does not yet compare the counts with the pieces: slice 8 adds that. This slice leaves `tests/sim/previous-programs.test.mjs` failing where it holds version 13 as the current one; slice 3 makes it pass.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/run.ts` · `src/browser/sim/game.ts` · `src/browser/sim/character.ts` · `src/browser/sim/combat.ts` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/weapon-wear.test.mjs`
- **Read:** `tests/sim/saved-game.test.mjs:1206-1530` · `tests/sim/saved-game.test.mjs:1978-2000` · `tests/sim/saved-game.test.mjs:4154-4290` · `tests/sim/saved-game.test.mjs:4675-4730` · `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:27-44` To do · `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:186-189` Questions carried to cycle · `foundations/decisions.md:688-732` D-213 · `foundations/decisions.md:3918-3970` D-206 · `foundations/decisions.md:4269-4287` D-386 · `foundations/decisions.md:5664-5715` D-22 · `foundations/decisions.md:12947-12961` D-451 · `foundations/invariants.md:165-186` map-run-repeatability · simulation-randomness · `foundations/invariants.md:226-235` simulation-inputs · `foundations/invariants.md:1048-1057` save-version · `foundations/part_map.md:34-65` simulation · `foundations/glossary.md:338-343` gear · the plan's Foundation entries „Which items are single pieces with numbers of their own?”, row 2 and the change of D-22 · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md`
- **Model:** strongest — it sets the form of pieces in the game state that every later slice builds on, at the trust boundary
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game-pieces.test.mjs` written first and failing (a document of version 14 with pieces in the chest, the backpack, the gear and a combat result loads into the same state; a document of version 13 is refused as version; a crafted piece of a counted kind, a number that is no whole number, a wear at or above its blows, a missing key and a foreign key are each refused as shape; no such value throws) · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/weapon-wear.test.mjs` · `npm test -- tests/sim/loop-record.test.mjs` · `npm test -- tests/invariants/test_map_run_repeatability.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm run typecheck`
- **Depends on:** Slice 1

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Każda liczba, którą dane gry dają rodzajowi trzymanemu egzemplarzami — u broni obrażenia ciosu i wytrzymałość — jest liczbą egzemplarza z wytwórcy i z losu, a zużycie liczy się przy egzemplarzu. — D-471
