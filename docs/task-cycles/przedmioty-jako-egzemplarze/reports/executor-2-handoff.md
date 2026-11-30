# Handoff — the executor of slice 2, task `przedmioty-jako-egzemplarze`

You make one slice of a planned change in a task cycle of the-way, dispatched by the orchestrator
of `implement-task`. The person who requested the cycle delegated every intermediate choice to the
orchestrator; nothing you write is that person's approval. You never ask the human; your questions
go back to the orchestrator in your report.

## Where you work and what you make

- The task's worktree, the root from which you work: `the task's worktree root`
  (branch `task/przedmioty-jako-egzemplarze`). The slice's base commit is `34472dad`: your range
  runs from it to your head. The branch head when you start is `34472dad8943b9bcd9198e7209b35071b27a9408` (for slice 1 it is the commit of the foundation entries, which the slice's range includes); measure on that commit a test that fails when you start. `.the-way` there is pinned at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`;
  scripts run from that root as `.the-way/<path>`. `node_modules` is already installed in the worktree.
- Your stage: **a slice** of the plan. Read whole `.the-way/task-cycle/change/SKILL.md`, and, as its
  table of variants says for "a slice, or the retry of a slice", `.the-way/task-cycle/change/slice.md`;
  a file those name, one beside them included, only when the step that names it comes. You have no
  skill tool.
- Commit on the task branch, adding files by path (`git add <path> …`, never `git add -A`); commit
  messages in English in the style of the repository's log (`feat: :sparkles: …`, `test: :white_check_mark: …`,
  `refactor: :recycle: …`). Read `guidelines/coding.md` and the kind files below before you write code, and
  `guidelines/testing.md` before you write a test.
- **You run no full gate**: `npm test` with no file belongs to the orchestrator. Run the slice's
  *Checks* below, each as written (one file per `npm test -- <file>`), and any other focused check
  your change needs. Report each with its command and exit code; a failing test of the slice's *Checks*
  that fails on the slice's base too is measured on the base as `slice.md` gives.
- Your directory for working copies: `.runs/executor-2/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/executor-2-report.md`. The report file
  is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where your harness refuses
  the write all the same, return the report whole as your answer. The report's first line is yours
  alone: your status (`done`, `done with concerns`, `questions`, `returned`, `reserved` or `blocked`);
  it holds your commits, each check with its command and exit code, the names of the fields and
  functions you chose where the slice leaves the choice to you, your own-work check, the reach beyond
  this handoff (each file, entry or guideline you opened that it did not name, and why),
  **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and
  **Searches not found or unclear** (or `none`).
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports
  and findings — are not yours to read unless this handoff names them.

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

## The user's delegation and the answers of step 4

- The change touches a trust boundary (the load of a saved game, `src/browser/sim/saved-game.ts`,
  and the reader of previous programs, `src/browser/sim/previous-programs.ts`): **yes** — a change of
  either file is written to withstand crafted input and tested with it, as `guidelines/coding-saved-game.md`
  and `guidelines/testing.md` give. It holds no operation that cannot be undone. No spec was written.
- The cycle's model for the slice: strongest (opus).
- The task, whole, is `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md` (the source where the plan
  and the code disagree; `slice.md` says what to do then). The plan is
  `.runs/task-cycles/przedmioty-jako-egzemplarze/plan.md`, of which you are given your slice's section
  below word for word and nothing else of it except the *Foundation entries* the section names.

## The foundation entries the slice's plan section names

The foundation entries of the plan were written before the slices, at commit `a3512c15` of the
branch (`foundations/decisions.md`). The plan names them by the task's words; here is where they
stand now, by number, and their current line ranges in the log (a range may differ from the one the
section's *Read* gives: the ones here hold):

| Settlements row or projected entry | The decision that holds it |
|---|---|
| projected „Which items are single pieces with numbers of their own?" | D-469 |
| projected „Where do the numbers of an item's piece come from?" | D-470 |
| row 2 | D-471 |
| row 3 (with question 8) | D-472 |
| row 4 | D-473 |
| row 5 | D-474 |
| row 6 | sentence of D-461 (changed) |
| row 7 | D-475 |
| row 8 | sentences of D-311 and D-467 (changed) |
| row 9 | D-476 |
| row 1 | data, no entry |

Current ranges of the decisions the section's *Read* names (`foundations/decisions.md`, each entry
from its heading to the next heading):

- D-22: `foundations/decisions.md:5664-5726`
- D-206: `foundations/decisions.md:3918-3970`
- D-213: `foundations/decisions.md:688-732`
- D-386: `foundations/decisions.md:4269-4287`
- D-451: `foundations/decisions.md:12996-13010`

## What the earlier slices settled

From the reports of the slices already made (their code is on the branch; where a name below differs from the code, the code holds and you name the difference in your report):

**Slice 1** (commit `34472dad`; code in `src/browser/sim/pieces.ts`, `src/browser/sim/data/items.ts`, `src/browser/sim/random.ts`):

- The mark on every row of `ITEM_ROWS` / `ItemDef`: `keeping: "counted" | "piece-by-piece"`; only the club is `"piece-by-piece"`. The type `PieceKind` is the ids whose row carries that mark.
- The club's row also carries `drawn: { damage: { width, bonus }, blows: { width, bonus } }` (`NumberDraw = { width; bonus }`, `width` the full span of the interval, an even whole number; `bonus` the move up for each level above the first). Starting values chosen by the slice, with no measurement: club damage `width 4, bonus 1`; club blows `width 6, bonus 2`; „Mocne wiązanie” adds 5 blows a rank after the draw.
- `src/browser/sim/random.ts`: `Stream` gains `"piece"` (constant `0x50494543`); the five earlier streams are unchanged.
- `src/browser/sim/pieces.ts` exports `type PieceNumbers = Record<"damage" | "blows", number>`; `type Piece = { kind: PieceKind; numbers: PieceNumbers; wear: number }` (`wear` = the blows the piece has lost); `keptPieceByPiece(item): item is PieceKind` (reads the mark only); `pieceOfKind(item): Piece` (the kind's numbers, wear 0); `drawPiece(item, maker: CharacterSkills | null, state: number): { piece: Piece; state: number }` (`maker === null` is a won piece; a made piece passes the maker's skills at the moment of making; two steps of the stream whatever the maker holds, damage first, then blows; the maker's level is that of the first skill of the data whose pairs cover `craft` with the kind).
- The description of „Mocne wiązanie” in `src/browser/sim/data/skills.ts` is now „Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu”; it is longer than before (slice 13 checks how the line wraps at 360 px).
- Slice 1 left no failing test.

## Your slice, copied word for word from the plan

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
