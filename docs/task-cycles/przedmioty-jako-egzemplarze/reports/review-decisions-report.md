FAIL 95fcda62a4aba9af09ac200e0dd1428d288a4637

# Review of correction 1, remark 3: the decisions of the change read whole

Reviewer: a fresh `review-change` reviewer, bounded by the human's remark 3 of
`reports/correction-1-remarks.md` ("Do poprawy w tej prośbie", item 3), as `fix.md` gives for a correction.
Range: `3c6082520d005283aaf40288ee8897cdc3d1dccd..95fcda62a4aba9af09ac200e0dd1428d288a4637`;
`git rev-parse HEAD` = `95fcda62a4aba9af09ac200e0dd1428d288a4637`, the head given;
`.the-way` at `45802dc28321ccc76a17e2e80d97bf14d3d5a0c1`, the pinned commit.

## The remark

- Remark 3 (a fresh reviewer reads whole the decisions this change concerns and looks for contradictions
  between them and the change): **made by this review.** All 46 decisions of the handoff's list were read
  whole, from heading to the next heading, with *Rationale*, *Rejected*, *Relations*, *Based on* and
  *Verification* (see **Unread material**), and compared with the code and tests at the head, with each
  other and with the four guideline files the change wrote. Result: one blocking finding (Important, a
  contradiction with D-461), one Minor finding within the task, two Minor findings beyond the task about
  what the next tasks meet, and four checks for the next tasks with no finding.

## Findings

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

### Minor (within the task)

**M-1. D-439's *Verification* still names a club's wear among "the counts of blows of the character".**

- Place: `foundations/decisions.md:12865-12866`, D-439 *Verification*: "each of the twelve runs starting
  from the counts of blows of the character, a club one blow from its limit breaking at its first strike,
  and the judging changing none of the counts."
- What is wrong: after this change a club has no count of the character; its wear stands at its piece
  (D-145: "The wear of a weapon kept piece by piece counts at the piece …"; D-471 *Verification*: "a new
  character holding a count for the stick alone"). The test that carries the sentence,
  `tests/sim/weapon-wear-runs.test.mjs:444-488`, was rewritten to start the judging from a club *piece*
  worn one blow from its own limit, so the behaviour is right and held; only the clause of the unchanged
  decision reads as if the club's wear were a count of the character. A reader of task 12 (the repair
  spell on a piece's wear) may look for a club count there.
- Why Minor: the code and the test agree with D-145 and D-471, and D-145 states the rule plainly; the
  departure is a stale clause of an entry the task named "bez zmiany".

### Minor (beyond the task: what the next tasks meet)

**M-2 (out of scope — task 11, the catalogue of items). A second kind kept piece by piece is added by data
alone only if it is a weapon; one with no damage number needs code.**

- Place: `src/browser/sim/data/items.ts` (`PieceNumberName = "damage" | "blows"`, centres read from
  `weapon`), `src/browser/sim/pieces.ts:45-54` (`rowOfKind` throws for a kind kept piece by piece with no
  `weapon`), `src/browser/sim/saved-game.ts` (`piece` reads exactly the keys `damage` and `blows` of every
  piece), `tests/sim/data.test.mjs:927-951` (every kind kept piece by piece must draw exactly `damage` and
  `blows` from `weapon`), `src/browser/view/gear-lines.ts` (`pieceWords` gives blows and damage) and
  `src/browser/view/character-gear.tsx:111-116` (`slotLine` gives a piece's numbers above the pick of the
  main hand alone).
- What it means: D-471 reads "Every number the game's data give a kind kept piece by piece is a number of
  the piece", D-461 "Above the pick of a slot that holds a piece stand the numbers of that piece", and the
  task's *To do* 1 "Kolejny rodzaj trzymany egzemplarzami — w zadaniu 11 — dochodzi samą zmianą danych".
  For a weapon (the knife from a fang) that holds: `tests/sim/pieces.test.mjs:271-280` lays such a kind in
  the data and draws it by its row. For the clothing and covers that task 11 brings as pieces
  ("odzież i osłony są sztukami z własnymi liczbami jak broń", task *Context*), the numbers of a piece,
  their draw, their load, their words and the header of a pick in another slot are all fixed to the
  weapon's two numbers, so that task changes code here and not data alone. No contradiction today: D-18
  promises data alone only for "a kind the simulation already handles", and the game has the club alone.
- Why Minor and out of scope: nothing of the game today is wrong; the note tells task 11 what it meets.

**M-3 (out of scope — task 11). A weapon counted in pieces that the data mark for binding gets nothing
from „Mocne wiązanie”.**

- Place: `src/browser/sim/wear.ts:104-113` (`blowLimit` of a counted weapon reads the data's blows and no
  rank) and `src/browser/sim/pieces.ts:105` (the ranks are added only to a drawn piece).
- What it means: D-379 says „Mocne wiązanie” gives "+5 blows that a weapon the game's data mark for
  binding withstands" and that "a later item of this tree gets them by a row of data". A row of a counted
  weapon with `binding: true` would get no blows at all, silently; no data test forbids the pair
  "counted" and "binding" (`tests/sim/data.test.mjs` checks the club's mark only). D-379's *Rejected*
  ("„Mocne wiązanie” for the stick as well … the branch then acts by two rules") shows the intent that the
  mark goes with pieces alone, but no sentence or test binds it.
- Why Minor and out of scope: today only the club carries the mark, and it is kept piece by piece.

### Checked for the next tasks, no finding

- **„Odnów” on the wear of a piece (task 12).** `repairedPiece` (`src/browser/sim/wear.ts:93-97`) repairs
  any piece it is given; only „Napraw” is tied to the main hand (`repairRefusal`, `repaired` in
  `src/browser/sim/program.ts`), as D-145 and D-380 say. A spell that gives blows back to a club **not in
  the hand** would meet D-451's second sentence, "An action that uses a piece of a kind kept piece by
  piece uses the piece the gear holds", so task 12 either keeps „Odnów” on the gear's piece or changes or
  qualifies D-451 in its own cycle. Nothing of this change contradicts either way.
- **A piece won, not made.** `drawPiece(item, null, state)` (`src/browser/sim/pieces.ts:89-110`) draws
  it at the first level with no rank, from the map run's generator of pieces, as D-470, D-476 and D-22
  say; `tests/sim/pieces.test.mjs:246` holds it. A win outside a map run would have no generator: D-22
  seeds the draw by the map run, so such a win would need a decision of its own.
- **A tool piece whose wear a gathering or a making takes (task 26).** The wear of a piece is "the blows
  it has already borne" (D-471) and only `struck` wears it (`src/browser/sim/wear.ts:124-176`); a tool's
  wear by use is new code there. D-455 lists „Wytwórz” among the actions that *take* pieces from the
  backpack and take none from the gear; a making that *uses* a tool of the gear is not what that sentence
  forbids, but task 26 should read D-451 and D-455 together when it settles which action wears the tool.
- **A second piece kind in the order of arrival.** `movedToBackpack`, `movedToChest`, `putOn` and
  `chestOptions` work by kind and keep one list of pieces for all kinds, so the order of D-474 holds per
  kind for any number of kinds.

### Earlier Minor findings

The Minor findings the request already lists (the damage noun of D-467, the example of D-467's first
sentence, the test comment at `tests/sim/weapon-wear.test.mjs:184-200`, the `tests:` clauses naming parts
held by tests that carry another decision's line, the row of `pieces.ts` in the simulation guidelines, the
name of the test at `tests/view/character-gear.test.mjs:314`, the glossary decision for "piece") were not
graded again; the head does not show them worse.

## What was compared and agreed

Between decisions of the list, no binding sentence of one contradicts another's: D-22, D-470, D-472,
D-473 and D-476 agree on one draw from the map run's own generator, the maker's level above the first
and the ranks at the making; D-200's "the map run going on keeps the skills of its start" agrees with
D-470's "at the moment the piece is made" (the run's maker holds the skills of its start, and
`madeInBackpack` is called with them, `src/browser/sim/run.ts:376-382`); D-474 agrees with D-23, D-179,
D-183, D-457, D-458, D-460 and D-461 on the order of arrival, the last place for a piece that comes in
and the first piece taken; D-145, D-190 and D-183 agree on what a death and the other ends take; D-181
and D-475 keep the trip lists by kind (D-451 *Rejected*, D-26); D-439, D-463 and D-462 hold for pieces;
D-206, D-386 and D-401 agree with version 14 and with a load that does not compare a piece's numbers with
the interval (the saved-game guideline says so too). The code at the head does what each of them says
for the club, apart from I-1. The four guideline files the change wrote agree with the decisions; their
examples' numbers lie within the intervals the data give (damage 10-17, blows 17-44 with the ranks).

## Declined to judge

- The balance measurement of *To do* 11 and its tables — the remark bounds this review to the decisions;
  the earlier reviews and the request hold it.
- The walk in the browser of the fight with a made club and the repair — the human let it pass to task 12
  ("Przepuszczone" 1).
- A mutation run of the new rules — the human let it pass ("Przepuszczone" 2).

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, "0 error, 0 warn, 119 info".
- `npm test -- tests/sim/pieces.test.mjs` — exit 0, 11 pass.
- `npm test -- tests/sim/weapon-wear-runs.test.mjs` — exit 0, 9 pass.
- `npm test -- tests/sim/gear-pieces.test.mjs` — exit 0, 9 pass.
- `npm test -- tests/sim/judging.test.mjs` — exit 0, 20 pass.
- The probe of I-1, `node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-stale-place-probe.mjs`
  — exit 0, the output quoted under I-1.
- Not run: the full gate (the handoff excludes it).

## Reach beyond the handoff

- `.the-way/task-cycle/review/fix.md` — how a review bounded by remarks reads.
- `src/browser/view/state-store.ts`, `src/browser/view/clock.ts` — to see whether the clock reads time
  before the act of the pick (I-1).
- `tests/sim/data.test.mjs:880-951`, `tests/sim/pieces.test.mjs` (by search) — whether the data tests
  bind the mark of keeping, the draw and the mark of binding (M-2, M-3).
- `tests/sim/weapon-wear-runs.test.mjs:440-488` — the test that carries D-439's clause (M-1).
- `balance/engine.mjs`, `balance/progression.mjs`, `balance/campaign.mjs` (diff) — that the instrument
  starts map runs with the chest's pieces as the game does (D-22, invariant `instrument-game-agreement`).

## Working copies

- `.runs/review-decisions/` held the probe script;
  removed (checked: the path no longer exists). The probe is kept beside this report as
  `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-stale-place-probe.mjs`.
- The focused runs rebuilt `dist/`, which the product's own build makes; no tracked file changed
  (`git status --short` empty).

## Unread material

46 of the 46 decisions of the list read whole:
the eight new D-469, D-470, D-471, D-472, D-473, D-474, D-475, D-476; the thirteen changed D-22, D-23,
D-144, D-145, D-179, D-311, D-379, D-380, D-451, D-457, D-458, D-461, D-467; the unchanged ones of
*Decisions in play* D-64, D-50, D-181, D-183, D-462, D-184, D-185, D-439, D-463, D-206, D-200, D-18, D-26,
D-438, D-448, D-449; and those *To do* names besides D-190, D-401, D-340, D-386, D-452, D-453, D-455,
D-456, D-460. None unread. The four guideline files were read in the change's diff (the changed rules
and sections whole), not each file whole.

## Searches not found or unclear

- A data test or a sentence that binds the mark of binding to kinds kept piece by piece — not found (M-3).
- A re-render or a check between the last render of the pick and the act that would keep the touched
  piece's index valid — not found (I-1).
