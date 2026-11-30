# Handoff — the executor of slice 14, task `przedmioty-jako-egzemplarze`

You make one slice of a planned change in a task cycle of the-way, dispatched by the orchestrator
of `implement-task`. The person who requested the cycle delegated every intermediate choice to the
orchestrator; nothing you write is that person's approval. You never ask the human; your questions
go back to the orchestrator in your report.

## Where you work and what you make

- The task's worktree, the root from which you work: `the task's worktree root`
  (branch `task/przedmioty-jako-egzemplarze`). The slice's base commit is `4cff637a`: your range
  runs from it to your head. The branch head when you start is `4cff637acb619ed88204c9bce10647b5c939afec` (for slice 1 it is the commit of the foundation entries, which the slice's range includes); measure on that commit a test that fails when you start. `.the-way` there is pinned at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`;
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
- Your directory for working copies: `.runs/executor-14/`. Your report file:
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/executor-14-report.md`. The report file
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
- The cycle's model for the slice: cheaper (haiku).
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

**Slice 8** (commit `c2aadfba`; code in `src/browser/sim/types.ts`, `wear.ts`, `saved-game.ts`, `data/items.ts`):

- Counts of blows exist only for the weapons counted in pieces (today the stick); the club's count is gone from the character, the map run's character and the combat result. The load refuses as shape a document whose counts, slots and pieces of a kind kept piece by piece disagree, and a club among the counts of blows; the version stays 14.
- **Failing tests until slices 10, 11 and 14** (found by running `tests/view`; none of these is the fault of the slice you make unless its Goal names it): `tests/view/gear-lines.test.mjs` and `tests/view/world-area.test.mjs` (slice 10), `tests/view/character-gear.test.mjs` (slice 11), and `tests/view/chronicle.test.mjs`, the case „a real encounter whose first strike takes a club…" (around line 423), which fails from slice 5 on and is slice 14's by the plan (it gives the club a count of blows the club no longer reads). Slices 9–13 leave it alone.

**Slice 9** (commit `5fb265ad`; code in `balance/engine.mjs`, `progression.mjs`, `campaign.mjs`): the balance instrument carries pieces (`piecesOfKinds(counts)`, `makeState` with `chestPieces`, the stock of the progression with `chestPieces`); the measurement of the mode `progression` on the base `3c608252` and after the change gave identical tables (no reference program takes a club from the chest or brings one out; nothing was tuned; no data file changed). The game's screens and data are unchanged by slice 9.

**Slice 10** (commit `f8806e66`; code in `src/browser/view/gear-lines.ts`): `pieceWords(piece: Piece): string` gives „Tłuk — 16 z 22 ciosów, 14 obrażeń” (the piece's blows left out of its own blows, then its own damage, the noun declined with `countedName`; bought ranks are not added to the damage); `gearLine` also takes `gearPieces` and throws where a kind kept piece by piece is in the main hand with no piece; `wearWords` is now for weapons counted in pieces (the stick) and its only caller, `character-gear.tsx`, still shows count-based words for a club until slice 11 switches it to `pieceWords`. The screen of a map run was not looked at in a browser (slice 13).

**Slice 11** (commits `c0d3a2cb`, `3ebefad0`, `f65137d8`; code in `src/browser/view/character-gear.tsx`, `character-entry.ts`, `character-screen.tsx`, `gear-lines.ts`): the pick of a slot on the screen Postać offers each chest piece of a kind kept piece by piece as a cell of its own (keyed by the piece, with the `place` in the act), with its numbers, in chest order; the numbers of the piece a slot holds stand over its pick („Ręka główna: Tłuk — 14 z 20 ciosów, 12 obrażeń”); the header and the line of the gear read the piece in the hand through `pieceWords`. The screen was not looked at in a browser (slice 13).

**Slice 12** (commits `9e02ca2a`, `70096f0f`; code in `src/browser/view/team-lines.ts`, `headquarters.tsx`): `chestLines(chest, pieces)` lists the counted kinds as before and each piece of a kind kept piece by piece on a line of its own, with the words of `pieceWords` (e.g. „Tłuk — 16 z 22 ciosów, 14 obrażeń”), in the data's order of kinds and, within a kind, in the order the pieces came; the list items are keyed by index; the heading „Skrzynka {pieces}/{cap}” is unchanged (every piece counts as one).

**For slice 13 — what the view slices left to it:** none of the three changed screens (the line of the gear on the screen of a map run, slice 10; the screen Postać with its pick open, slice 11; the chest list of Siedziba, slice 12) was looked at in a browser: the walk and the screen check of `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` for all three are yours, at 1280 × 720 px and 360 px with touch, with a composed state holding clubs of different numbers (two clubs in the chest, one in the hand), and the description of „Mocne wiązanie” on the screen Postać, which slice 1 made longer, must fit at 360 px. The executor of slice 11 read only parts of `guidelines/styleguide-browser-view.md` (lines 1–524 of 2150), `guidelines/coding.md` and `guidelines/testing.md`: you read the styleguide **whole** (in as many reads as it takes) and judge the three screens against its rules for the screen Postać, the body row of a map run and every other rule these screens reach, and report any rule the view slices broke.

**Slice 13** (commits `7223de64`, `4cff637a`; only `guidelines/styleguide-browser-view.md` changed): the styleguide follows the view (the pick cells and the numbers of the piece a slot holds on the screen Postać, the damage of the piece in the line of the gear of a map run, a new rule for the chest list of Siedziba). The three screens were checked in a browser at 1280 × 720 px and 360 px with touch: no text line crosses its frame, `controlsSmallerThan48` is empty, no side scroll; `contentWiderThanItsBox` and `outsideTheWindow` hold the scene, camp and figure pictures and the world-area box and are **the same on the base `3c608252`** (measured), so that part of the slice's *Check* cannot hold on this product, base included. No stylesheet changed.

**For slice 14 — what the reviews found stale in the two guideline files you change:** the review of slice 8 found that `guidelines/testing.md:176` still lists „brak … tłuka wśród liczników” (a missing club count) among the refusals of the load, where a club count among the counts of blows is now what the load refuses, and that `guidelines/coding-saved-game.md:123-127` still bounds the count of „każdej broni” (every weapon): correct both as your Goal says (the counts of blows the load checks are those of the weapons counted in pieces). The review of slice 2 found that the trust-boundary row of `guidelines/testing.md` does not name the cases of `tests/sim/saved-game-pieces.test.mjs`.

## Your slice, copied word for word from the plan

### Slice 14 — the testing and saved-game guidelines name the new refusals

- **Goal:** The table of trust boundaries in `guidelines/testing.md` names, at `src/browser/sim/saved-game.ts`, the refusal cases slices 2 and 8 added — the document of version 13 refused as version, pieces that disagree with their counts, numbers out of their ranges, a wear at or above its blows, a club among the counts of blows — and drops the cases slice 8 removed; at `src/browser/sim/previous-programs.ts` it holds version 14 as the current one where it names versions. `guidelines/coding-saved-game.md` says that the counts of blows the load checks are those of counted weapons, below the limit their data and „Mocne wiązanie” give, and that the wear of a piece stands below the piece's blows, the count of a kind kept piece by piece equal to its pieces in each holder. The case names are read from the test files as they stand. And `tests/view/chronicle.test.mjs`, the case „a real encounter whose first strike takes a club…" (around line 423), which fails from slice 5 on because it gives the club a count of blows that the club no longer reads (a failure that no *Goal* of the first plan named; slice 8's report found it, and the orchestrator gave it to this slice because the slices that make the screens would go over the limit of reading with this file), is made to pass: the club in that case gets its piece in the form of the simulation (`pieceOfKind("club")`, in the hand), the assertions of the chronicle unchanged.
- **Change:** `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `tests/view/chronicle.test.mjs`
- **Read:** `tests/view/chronicle.test.mjs:330-470` · `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md:44-44` To do · `foundations/decisions.md:3918-3970` D-206 · `foundations/decisions.md:7139-7173` D-145 · `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:1378-1387` previous-save-programs-reader · the plan's Foundation entries row 2 and the change of D-145 · `tests/sim/saved-game.test.mjs:4154-4290` · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · for each case name the table gives, `rg -F "<the case name>" tests/sim` finds it in a test file · `npm test -- tests/view/chronicle.test.mjs` (failing on this slice's base, passing after)
- **Depends on:** Slice 13

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Każda liczba, którą dane gry dają rodzajowi trzymanemu egzemplarzami — u broni obrażenia ciosu i wytrzymałość — jest liczbą egzemplarza z wytwórcy i z losu, a zużycie liczy się przy egzemplarzu. — D-471
