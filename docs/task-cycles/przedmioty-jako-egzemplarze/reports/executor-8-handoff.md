# Handoff — the executor of slice 8, task `przedmioty-jako-egzemplarze`

You make one slice of a planned change in a task cycle of the-way, dispatched by the orchestrator
of `implement-task`. The person who requested the cycle delegated every intermediate choice to the
orchestrator; nothing you write is that person's approval. You never ask the human; your questions
go back to the orchestrator in your report.

## Where you work and what you make

- The task's worktree, the root from which you work: `the task's worktree root`
  (branch `task/przedmioty-jako-egzemplarze`). The slice's base commit is `4890491a`: your range
  runs from it to your head. The branch head when you start is `4890491ada72bafbfec4f22f916b080b52edbf3e` (for slice 1 it is the commit of the foundation entries, which the slice's range includes); measure on that commit a test that fails when you start. `.the-way` there is pinned at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`;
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
- Your directory for working copies: `.runs/executor-8/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/executor-8-report.md`. The report file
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
- The cycle's model for the slice: same (sonnet).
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

Current ranges of the decisions the section's *Read* names (`foundations/decisions.md`, each entry
from its heading to the next heading):

- D-145: `foundations/decisions.md:7152-7197`
- D-206: `foundations/decisions.md:3918-3970`
- D-213: `foundations/decisions.md:688-732`
- D-386: `foundations/decisions.md:4269-4287`

## What the earlier slices settled

From the reports of the slices already made (their code is on the branch; where a name below differs from the code, the code holds and you name the difference in your report):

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

**Slice 3** (commit `930d715c`): `tests/sim/previous-programs.test.mjs` holds version 14 as the current version and 13 among the earlier ones; `src/browser/sim/previous-programs.ts` is unchanged (its ceiling is `SAVED_GAME_VERSION`). No test fails because of the version any more.

**Slice 4** (commit `d371c8f8`; code in `src/browser/sim/pieces.ts`, `run.ts`, `program.ts`, `combat.ts`):

- `pieces.ts` exports `type Carried = Pick<RunCharacter, "backpack" | "backpackPieces" | "gear" | "gearPieces">`; `madeInBackpack(backpack, backpackPieces, item, maker, state)` (count +1 and, for a kind kept piece by piece, a piece drawn by `drawPiece`, put in as the last piece; a counted kind: the count only, the generator state untouched); `putOn(carried, slot, item)` (count and piece together: the first piece of the kind leaves the backpack for the slot, the piece the slot held goes into the backpack as the last; it throws where the counts say a piece is there and the list holds none).
- „Wytwórz” in `run.ts` draws with the skills the map run started with and the run's `pieceRandom`, stored back; `program.ts`'s `equipped` and the refill of an empty slot in `combat.ts` go through `putOn`; a weapon that breaks in `afterBlow` also clears `gearPieces[slot]`.
- **Not yet the piece's (slice 5):** the damage of a strike is still the data's 12 (`combatDamage`) and the wear is still the character's count; the break empties the slot and its piece.
- **Left for slice 6:** `tests/sim/actions.test.mjs`, the case „through the game a buyer of „Naprawa” puts the club on and repairs it …” puts the club's piece into the run's backpack by hand after `send(...)`, because the trip still moves counts only; slice 6 removes that patch when the trip carries the piece.
- A recipe whose `uses` named a kind kept piece by piece would move the count but not the pieces (`without` in `run.ts`); no row of the data does.
- Hand-built holders of a club in tests (counts only, no pieces) now fail with `pieces: the backpack holds no piece of club`; give such a holder the club's pieces with `pieceOfKind("club")` in slice 2's form.

**Slice 5** (commit `a3fd3754`; code in `src/browser/sim/wear.ts`, `program.ts`, `combat.ts`, and two lines each in `judging.ts` and `loop.ts`):

- A strike with a weapon kept piece by piece deals `piece.numbers.damage` of the piece in the slot it strikes from (plus the bought ranks), wears that piece by one blow, and the piece breaks at its own `numbers.blows`, leaving `gear[slot]` and `gearPieces[slot]`; the stick wears and breaks through the character's count as before. The character's count for the club is not read or written by the strike, the break or the repair (it stays in the state, unused, until slice 8). „Napraw — {rzecz}” reads the wear of the piece in the main hand in its refusal and gives the blows back to that piece alone; „Mocne wiązanie” adds nothing at the strike.
- Names: `wear.ts` `struck(character, weapon, slot)` (dispatches to a private `struckPiece`), new `blowsLostIn(character, slot, item)` and `repairedPiece(piece)`; `lostBlows`, `repairedWear`, `sameWear`, `newWear`, `isWeapon`, `weaponItems` keep their names; `blowLimit(skills, weapon)` still adds the binding blows and is now the limit of the character's count only (its callers `saved-game.ts` and the view are for slices 8 and 10). `program.ts`: `combatDamage(action, piece: Piece | null)`; `repaired(character, item)` takes and returns `Pick`s that include `gearPieces`.
- A club in a hand with no piece of it **throws** in the refusal check, the strike and the repair, until slice 8 refuses such a saved game as shape.
- **`judging.ts` and `loop.ts` now pass `character.gearPieces` to `newMapRun`** (the gear's pieces of an earning loop's run and of a judging's runs are carried at their start). The backpack's pieces of the trip are still not carried (slice 6), nor the pieces' return at the end of a run.
- The gear line of the screen Postać and of the screen of a map run still read the club's blows left from the character's count (0 lost), which is wrong for a piece: slices 10 and 11 change it.

**Slice 6** (commit `73b3a41b`; code in `src/browser/sim/pieces.ts`, `trip.ts`, `gear.ts`, `game.ts`, `loop.ts`, `judging.ts`):

- `pieces.ts` also exports `movedToBackpack(chestPieces, taken: TripEntry[]) -> { chestPieces, backpackPieces }`, `movedToChest(chestPieces, backpackPieces, loot: TripEntry[]) -> Piece[]` (the chest's new list), `samePiece(left | null, right | null)` (kind, numbers and wear by value); moved pieces are copied (`copyPiece`).
- `trip.ts`: `takeTrip(plan, chest, capacity, map, chestPieces = [])` returns `{ chest, backpack, chestPieces, backpackPieces }` (the fifth argument is optional: the balance instrument and `tests/sim/judging.test.mjs` call it with four); new `depositTrip(chest, chestPieces, backpackPieces, loot) -> { chest, chestPieces }`, used by `game.ts` and `loop.ts` for a completion.
- `gear.ts`: `teamAtRunEnd(team, characterId, runCharacter: Pick<RunCharacter, "gear" | "gearPieces" | "wear">, taken)` gives the gear's pieces back, puts the piece of a slot the player changed during an earning loop's run into the chest's last place or loses it where there is no room; a kind kept piece by piece in a slot with no piece throws. A death that takes the gear takes its pieces and sets the stick's count to 0; the chest's pieces keep their wear. A judging takes the first pieces of the chest once for all twelve runs and writes nothing into the state.
- **Not changed by slice 6 (slice 7's work):** `putOnPiece` and `takeOffPiece` in `gear.ts` (the player's acts on the screen Postać) still move counts only, so a club put on or taken off there would part the chest's count from its pieces. The balance instrument (`balance/engine.mjs`) calls `takeTrip` with four arguments, so a take list naming the club moves the count and no piece there (slice 9).
- `tests/sim/actions.test.mjs` has no hand patch any more: the chest holds the club's piece (`chestPieces`).

**Slice 7** (commit `4890491a`; code in `src/browser/sim/gear.ts`):

- `putOnPiece(state, characterId, slot, item, place?)`: `place` is the index in `team.chestPieces` of the piece the player chose (without it, the first piece of the kind); a `place` that holds no piece of the kind is refused as `notInChest`; the piece the slot held goes to the chest as the last; a put-on, an exchange and a take-off each count one change of the gear and update `gearPieces` and `chestPieces` with the counts.
- `gearPick` returns options in the data's order of kinds; a counted kind is one option `{ item, count }` as before; a kind kept piece by piece is one option for each chest piece of that kind, in chest order, `{ item, count: 1, piece, place }` (`GearOption` is a union; `count` is 1 for a piece).
- Slice 11 must key the cells of the pick of `src/browser/view/character-gear.tsx` (now `key={item}`, line 160) by the piece (two clubs share the key `club` otherwise).
- `balance/campaign.mjs:199-212` builds the chest from counts and calls `putOnPiece` for each gear item: a `--gear mainHand=club` run throws `pieces: the chest holds no piece of club` until slice 9 gives the instrument its pieces.
- No browser walk or screen check was made at slice 7: the screens are checked after the view slices (slices 11 and 13, `ui_check.md`).

## Your slice, copied word for word from the plan

### Slice 8 — the load refuses pieces that disagree, and the character counts blows of counted weapons only

- **Goal:** The character, the map run's character and the result of combat hold counts of blows for the counted weapons only — the stick — so the club's unused count leaves the state and the document (D-145 change; row 2); the load refuses as shape a document whose count of a kind kept piece by piece differs from the pieces its holder lists, in the chest, the backpack and the gear, whose slot names a kind kept piece by piece with no piece or holds a piece of another kind, and whose stick's count stands at the stick's limit or above (D-206, D-213). The document of version 14 is written anew without another rise of the version, since no saved game of version 14 exists anywhere before this change is merged, and the comment over the document in the test says so (`guidelines/coding-saved-game.md`). States that the game's own functions make — a club made, put on, struck with to its break, repaired, brought out, merged at a loop's end, lost at a death — save and load (D-386). Functions that browser-view calls keep compiling with their present arguments (`npm run typecheck`). The view still reads a club's wear from the character's count, which no longer holds it, so this slice leaves failing `tests/view/gear-lines.test.mjs` and `tests/view/world-area.test.mjs`, which slice 10 makes pass, and `tests/view/character-gear.test.mjs`, which slice 11 makes pass; where `tests/balance/agreement.test.mjs` holds a count of blows of the club, it leaves it failing, and slice 9 makes it pass.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/wear.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/weapon-wear.test.mjs` · `tests/sim/team.test.mjs`
- **Read:** `tests/sim/saved-game.test.mjs:1206-1530` · `tests/sim/saved-game.test.mjs:4154-4290` · `tests/sim/saved-game.test.mjs:4675-4730` · `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:30-31` To do · `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:44-44` To do · `foundations/decisions.md:688-732` D-213 · `foundations/decisions.md:3918-3970` D-206 · `foundations/decisions.md:4269-4287` D-386 · `foundations/decisions.md:7139-7173` D-145 · `foundations/invariants.md:1048-1057` save-version · `foundations/part_map.md:34-65` simulation · the plan's Foundation entries „Which items are single pieces with numbers of their own?”, row 2 and the change of D-145 · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md`
- **Model:** same — it closes the form of pieces at the trust boundary against every holder the earlier slices fill
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game-pieces.test.mjs` with new cases written first and failing (a count of clubs one above and one below the pieces listed, in each holder; a hand naming the club with no piece; a piece of the club under the stick's slot; a count of the club among the counts of blows — each refused as shape; the states of a map run that made, struck with, broke, repaired and brought out a club, of a loop's merge and of a death, saved and loaded back alike) · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/weapon-wear.test.mjs` · `npm test -- tests/sim/weapon-wear-runs.test.mjs` · `npm test -- tests/sim/team.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Każda liczba, którą dane gry dają rodzajowi trzymanemu egzemplarzami — u broni obrażenia ciosu i wytrzymałość — jest liczbą egzemplarza z wytwórcy i z losu, a zużycie liczy się przy egzemplarzu. — D-471
