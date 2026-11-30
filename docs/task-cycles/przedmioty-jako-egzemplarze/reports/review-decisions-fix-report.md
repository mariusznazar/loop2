PASS 8f1981f92811128aff0635996618f3fc5f279ce4

# Review of the fix of I-1 and of the second return step

Reviewer: the reviewer of correction 1's decisions (`reports/review-decisions-report.md`), reviewing the fix
of its own blocking finding, once, as `.the-way/task-cycle/review/fix.md` gives.
Range: `95fcda62a4aba9af09ac200e0dd1428d288a4637..8f1981f92811128aff0635996618f3fc5f279ce4`, two commits:
`21da0dd7` (the code fix) and `8f1981f9` (the *Verification* of D-461 and D-439). `git rev-parse HEAD` =
`8f1981f92811128aff0635996618f3fc5f279ce4`, the head given. Read: `fix.md`, `reports/fix-decisions-findings.md`,
`reports/fix-decisions-handoff.md`, `reports/fix-decisions-report.md`, `reports/return-step-2-report.md`,
and the whole diff and log of the range.

## The findings file

**I-1 (Important; contradiction with D-461): fixed.**

- What changed: `putOnPiece` (`src/browser/sim/gear.ts:188-…`) takes `chosen?: PieceChoice`
  (`{ piece, place }`, exported type at `gear.ts:55-59`) in place of a bare `place`. `placeOfEqual`
  (`gear.ts:169-176`) takes the piece at the place where it equals the chosen piece by kind and `samePiece`
  (kind, numbers and wear), otherwise the first equal piece of the chest, otherwise none, and `putOnPiece`
  then refuses with `notInChest` and returns the very state. With no `chosen` the first piece of the kind is
  taken, as D-474 gives. The view sends `{ piece: option.piece, place: option.place }`
  (`src/browser/view/character-gear.tsx:271-275`), and `character-entry.ts:51-54` passes it through
  `store.act` unchanged.
- The defect no longer exists on the head. My probe of the finding, rewritten for the new act
  (`reports/review-decisions-fix-probe.mjs`; command after `npm run build`:
  `node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-fix-probe.mjs`, exit 0), draws
  the pick of a chest of four clubs A, B, C, D, takes the cell's choice, changes the chest with the game's
  own `takeTrip` as a loop start does, and acts:
  - shifted by one, the second cell (B) touched: B goes on, the chest keeps 2, one gear change;
  - shifted by two, the third (C) and the fourth (D) touched: C and D go on;
  - the touched club taken (A, shift by one): `notInChest`, nothing put on, the very state returned,
    0 gear changes;
  - equal clubs `[A, B, A, C]`, the third cell (A) touched, with a shift of one and with none: an A goes on
    (equal pieces can't be told apart by the player, so any equal one is the one the cell showed);
  - no shift: the touched club goes on; the chest emptied: `notInChest`, the very state.
  The fixer's probe (`reports/fix-decisions-stale-place-probe.mjs`, exit 0) prints the touched club in the
  hand. My first probe (`reports/review-decisions-stale-place-probe.mjs`) now throws a `TypeError`, since it
  passes the bare place the act no longer takes (see M-1).

## Review of the fix diff

- **Callers.** `grep putOnPiece` finds the view entry (`character-entry.ts:53`), `balance/campaign.mjs:215`
  and tests. Every caller outside the view passes four arguments, so it takes the first piece of the kind,
  as before. `npm run typecheck` is 0; `tests/balance/campaign.test.mjs`, `tests/sim/gear-acts.test.mjs`
  and `tests/sim/gear-transfer.test.mjs` pass.
- **Hostile or stale input.** A stale choice (chest shifted, touched club gone, chest emptied) is handled by
  a refusal that changes nothing (probe above). A wild place — `NaN`, `-1`, `1e9`, `"__proto__"` — falls
  back to the search by equality and puts on the touched club; a `null` piece is refused as `notInChest`.
  Two malformed choices throw instead: a bare number (the former signature) and a piece without `numbers`
  (M-1). Neither reaches the act from the game: the only sender is the view, which passes a copy of a piece
  `gearPick` made, and the TypeScript type forbids both. The act's input is no trust boundary of the part
  map.
- **Tests fail when the behaviour breaks.** Independently of the fixer's mutations, I ran four mutations of
  the compiled `placeOfEqual` in a worktree of the head against `tests/sim/gear-pieces.test.mjs`,
  `tests/view/character-gear-pick.test.mjs` and `tests/view/character-gear-pieces.test.mjs` (30 tests,
  all passing unmutated). All four were caught:
  - the place is trusted when it is in range and holds the kind (the former behaviour): 4 failures,
    among them the sim case "a club taken from the front of the chest before the act…" and the view case
    "…by the reading of the clock before the act…";
  - the first equal piece is always taken: 1 failure ("of two equal clubs the one at the touched place goes
    on…");
  - a choice with no equal piece falls back to the first club: 2 failures (the two refusal cases);
  - wear is left out of the comparison: 1 failure (the refusal case with a worn twin).
  The view case's precondition reads the faces of the three cells, and `character-gear-pieces.test.mjs`
  pins the exact payload `{ piece: SECOND_CLUB, place: 1 }`, so a view that sends a place alone fails there.
  The changed existing tests weaken no assertion: the bare place became `{ piece, place }`, and the former
  refusal of a place with no piece of the kind became a refusal of a club the chest lacks, which still
  holds that nothing moves (`assert.deepEqual(result.state, state)`).
- **Decisions (commit `8f1981f9`).** No binding sentence, *Rationale*, *Rejected* or *Relations* changed.
  - D-461 *Verification*: each part of the added clause is held by a test at the head. The cell's act
    carries the piece and its place: `character-gear-pieces.test.mjs`. A club taken from the front of the
    chest still lets the touched club go on: the sim case and the view case. It is found at its place, or
    as the first equal club: "of two equal clubs…" (both cases) and "a touched club whose place the chest no
    longer reaches…". Where none is equal, it is refused as not in the chest with no gear change counted:
    "a touched club that no club of the chest equals…", which checks the refusal, the deep-equal state and
    `gearChanges` 0. The binding sentence "choosing a cell moves that piece" is now true also after a shift.
    The fallback to the first equal club agrees with D-474, which takes the first where the game picks.
  - D-439 *Verification* (my M-1 of the previous review): it now reads that the runs start from the
    character's counts and from the club piece of its gear with its wear, a club piece one blow from its own
    blows breaking at its first strike, and the judging changing neither. That is held by
    `tests/sim/weapon-wear-runs.test.mjs:444-488`, where a club piece is worn to one blow below its blows and
    the state before and after is deep-equal. D-439's binding sentences stay true: the counts sentence for
    the stick, the gear sentence for the club piece. **M-1 of the previous review: fixed.**
  - D-463 (a refused change counts none), D-451 and D-474 are unaffected and stay true.

## Findings

### Critical / Important

none

### Minor

**M-1. A malformed choice throws out of `putOnPiece` instead of being refused.**

- Place: `src/browser/sim/gear.ts:169-176` (`placeOfEqual` destructures the choice and calls `samePiece`,
  which reads `right.kind` and `right.numbers[...]`).
- What: a bare number as the fifth argument (the signature before this fix) and a piece without
  `numbers` throw a `TypeError` ("Cannot read properties of undefined"). Evidence: the probe above,
  lines "bare number 1" and "piece without numbers", and my first probe, which throws at that place.
- Why Minor: no caller of the game sends either — the TypeScript type forbids both, the view sends copies
  of pieces `gearPick` made, and the JavaScript callers (`balance/campaign.mjs`, the tests) pass four
  arguments. A future JavaScript caller written for the former signature would fail loudly, not put on a
  wrong club. That is the safer way to fail.

## Declined to judge

- What the screen says when the act is refused as `notInChest` after a shift. The pick closes and the
  re-drawn pick no longer shows the club. D-461 asks nothing more, and the refusal words are a part of the
  screen this fix did not change.

## Checks run

- `npm run build`, then `node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-fix-probe.mjs`: exit 0, results above.
- `node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-decisions-stale-place-probe.mjs`: exit 0, the touched club in the hand.
- `node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-stale-place-probe.mjs`: exit 1, `TypeError`, since it passes the former bare place (M-1).
- Mutations: four `sed` mutations of `dist/browser/sim/gear.js` in a worktree of the head, each run with
  `node --test --test-reporter=tap tests/sim/gear-pieces.test.mjs tests/view/character-gear-pick.test.mjs tests/view/character-gear-pieces.test.mjs`.
  Unmutated: 30 pass, exit 0. M-place: 4 fail. M-first: 1 fail. M-fallback: 2 fail. M-wear: 1 fail.
  The file was restored and checked identical with `cmp`, and the final run had 30 passing.
- `npm run typecheck`: exit 0.
- `npm test -- tests/sim/gear-pieces.test.mjs`: exit 0 (14 pass).
- `npm test -- tests/view/character-gear-pick.test.mjs`: exit 0 (12).
- `npm test -- tests/view/character-gear-pieces.test.mjs`: exit 0 (4).
- `npm test -- tests/sim/gear-acts.test.mjs`: exit 0 (27).
- `npm test -- tests/sim/gear-transfer.test.mjs`: exit 0 (17).
- `npm test -- tests/sim/weapon-wear-runs.test.mjs`: exit 0 (9).
- `npm test -- tests/balance/campaign.test.mjs`: exit 0 (19).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, "0 error, 0 warn, 119 info".
- Not run: the full gate (the dispatch excludes it).

## Reach beyond the dispatch

- `tests/balance/campaign.test.mjs` was run, and `balance/campaign.mjs:215` was read, to see that the balance
  instrument's caller of `putOnPiece` still agrees.
- The compiled `dist/browser/sim/gear.js` was read to aim the mutations.

## Working copies

- `.runs/review-decisions-fix/` held the probe, the
  saved copy of `gear.js` and the TAP output.
- `.runs/review-decisions-fix/wt` was a detached
  worktree of the head, with a copy of `dist/` and a junction to the worktree's `node_modules`.
- The junction was removed with `rmdir`, and its target was checked intact (269 packages,
  `typescript/package.json` present). The worktree was removed with `git worktree remove --force`, then
  `git worktree prune`.
- The directory was then removed. The paths no longer exist, `git worktree list` holds no such worktree, and
  `git status --short` is empty.
- The probe is kept as `reports/review-decisions-fix-probe.mjs`.

## Unread material

none. The two commits' diffs, the four reports, the findings file and the handoff were read whole. D-461 and
D-439 had been read whole in the previous review, and their changed clauses were read again in the diff. The
test files were read where the range changed them (`tests/sim/gear-pieces.test.mjs:100-292`, the added
view cases).

## Searches not found or unclear

none
