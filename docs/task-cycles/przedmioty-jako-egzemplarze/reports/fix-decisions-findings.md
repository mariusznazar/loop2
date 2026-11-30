# Findings of correction 1's review of the decisions (head 95fcda62) — the blocking finding, in the reviewer's words

Review: `reports/review-decisions-report.md`, first line `FAIL 95fcda62a4aba9af09ac200e0dd1428d288a4637`. The probe the reviewer kept: `reports/review-decisions-stale-place-probe.mjs`. The Minor findings of this review are not yours to fix.

### Important

**I-1. The pick of the screen Postać puts on another club than the cell touched when the chest's pieces
shift between the last render and the touch.**

- Place: `src/browser/view/character-gear.tsx:271` passes `option.place`, the index of the touched piece in
  `team.chestPieces` as it stood at the last render; `src/browser/view/character-entry.ts:51-54` sends
  `putOnPiece(store.get(), …, place)` inside `store.act`, and `src/browser/view/state-store.ts:173-176`
  (`act`) runs `clock.flush()` first, which passes real time and the earning loops before the act;
  `src/browser/sim/gear.ts:146-161` (`placeOfKind`) accepts any index that holds a piece of the same kind.
- What is wrong: where the clock's reading inside `act` starts the next map run of another character's
  earning loop whose take list names clubs, `takeTrip` → `movedToBackpack` removes the first clubs of the
  chest (D-474), every later index moves down, and the act puts on the piece that now stands at the old
  index — another club, with other numbers and wear — with no refusal. With one kind kept piece by piece,
  the kind check of `placeOfKind` never catches it.
- Why it matters: D-461, which this change rewrote, says "Of an item kept piece by piece the pick holds a
  cell for each piece of the chest … and choosing a cell moves that piece." In this case it moves another
  piece. The player chose the cell by its numbers (the reason the cells exist, D-461 *Rationale*: "the
  player chooses the piece and the numbers it has before the piece goes on") and gets a different club
  in the hand; the act counts a gear change (D-463) and erases the character's judgings, so undoing it
  costs the player those too. For counted items the act names a kind and cannot pick a wrong one, so the
  race is new with this change. The window is short — the clock ticks every 200 ms
  (`src/browser/view/clock.ts:62`) and renders after each changed reading — so the case is rare; it is
  graded Important by WAY-263 (the change's files fail to do what an entry it changes requires), not by
  its frequency.
- Evidence: the probe
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-stale-place-probe.mjs`
  (command: `npm run build`, then from the worktree root
  `node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-stale-place-probe.mjs`,
  exit 0) builds a chest of three clubs, takes the cell of the second (`place 1`, damage 15, wear 3), lets
  `takeTrip` take one club as a loop start does, and calls `putOnPiece` with `place 1`. Output:
  `refusal null`, `hand holds {"kind":"club","numbers":{"damage":11,"blows":20},"wear":0}` — the third
  club — and the chest keeps the touched one.
- A fix the orchestrator may weigh: the act carries the piece the cell showed beside its place, and
  `putOnPiece` refuses (or finds that piece by `samePiece`) where the piece at the place is not that one.
- Contradiction: yes — D-461 ("choosing a cell moves that piece"), and through it D-474 (the order the
  player reads in the pick is the order the act takes).

