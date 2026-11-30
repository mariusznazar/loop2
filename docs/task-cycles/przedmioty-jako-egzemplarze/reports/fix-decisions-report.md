done

# Report — the fix of finding I-1 of correction 1's review (stage: fix of a review's findings)

Worktree `the task's worktree root`, branch `task/przedmioty-jako-egzemplarze`, from head `95fcda62a4aba9af09ac200e0dd1428d288a4637`.

## Commits

- `21da0dd7` — `fix: :bug: the putting on of a piece the player chose carries the piece the cell showed beside its place, so that a chest that shifted since the render puts on the touched piece or refuses (D-461, D-474)`

Files (added/removed lines):
- `src/browser/sim/gear.ts` (+35/-19): new exported type `PieceChoice = { piece: Piece; place: number }`; `putOnPiece`'s fifth parameter is now `chosen?: PieceChoice` (was `place?: number`); `placeOfKind` replaced by `placeOfPiece` + `placeOfEqual`.
- `src/browser/view/character-entry.ts` (+2/-2), `src/browser/view/character-gear.tsx` (+9/-5), `src/browser/view/character-screen.tsx` (+2/-1): the view passes `{ piece: option.piece, place: option.place }` for a cell of a piece; the type of `onPutOn` is `(slot, item, chosen?: PieceChoice)`.
- `tests/sim/gear-pieces.test.mjs` (+99/-9), `tests/view/character-gear-pieces.test.mjs` (+8/-5), `tests/view/character-gear-pick.test.mjs` (+40/-0).

## The fix, in what it does

`putOnPiece(state, id, slot, item, chosen?)`: for a kind kept piece by piece with `chosen` given, the piece taken is the chest's piece that equals `chosen.piece` (kind of `item`, `samePiece`): the one at `chosen.place` where that one equals it, otherwise the first equal piece of `team.chestPieces`; where none equals it the act is refused with `notInChest`, nothing is put on, the state returned is the state given, and no gear change is counted. With no `chosen` the first piece of the kind is taken as before (and a chest with none still throws as before). Counted kinds ignore `chosen` (the view does not send one). Callers with no fifth argument (`balance/campaign.mjs`, `tests/sim/gear-transfer.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/weapon-wear-runs.test.mjs`, `tests/view/judging-cache-gear.test.mjs`) are unchanged.

## Finding I-1: fixed

- How: as above. The probe of the reviewer, with its fifth argument changed to the choice the cell gave (`reports/fix-decisions-stale-place-probe.mjs`, a copy of `reports/review-decisions-stale-place-probe.mjs` with that one change; command `node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-decisions-stale-place-probe.mjs`, exit 0) now prints `refusal null`, `hand holds {"kind":"club","numbers":{"damage":15,"blows":18},"wear":3}` (the touched club) and `chest keeps` the third club only. The reviewer's own probe file passes a bare number, which the new signature no longer takes; it is left as it was.
- Tests that show it: `tests/sim/gear-pieces.test.mjs` (the five new cases below) and `tests/view/character-gear-pick.test.mjs` "a club taken from the front of the chest by the reading of the clock before the act leaves the touched club the one the hand gets" (through `createCharacterEntry` and the stand-in store whose `reading` runs inside `act`, as the clock's reading does).

New tests, with the break each catches:
1. sim, "a club taken from the front of the chest before the act leaves the touched club the one that goes on" — chest of three clubs, cell of the second (`gearPick` option 1), the front club removed, the act puts on SECOND, leaves THIRD, counts 1 gear change. Catches: an act that trusts the place alone.
2. sim, "a touched club whose place the chest no longer reaches is found where it stands now" — place 2 in a chest of two. Catches: a place check that refuses or reads out of range.
3. sim, "of two equal clubs the one at the touched place goes on, not the one that came first" — chest [FIRST, SECOND, FIRST], choice place 2: left [FIRST, SECOND]. Catches: an act that always takes the first equal piece (checked by mutation, below).
4. sim, "of two equal clubs, where the touched place holds another club, the first equal one goes on" — the fallback to the first equal piece.
5. sim, "a touched club that no club of the chest equals is refused as not in the chest, and nothing changes" — three choices (another club, the same numbers with other wear, one blow different), each: refusal `notInChest`, the state deep-equal to the one given, `gearChanges` 0.
6. view entry, the stale-reading case above, also reading the cells' faces first as a precondition.

Existing tests changed because the requirement changed the act's signature (cause: this finding's requirement, not a failing test): in `tests/sim/gear-pieces.test.mjs` the calls with a bare place now pass `{ piece, place }`; "a place of the chest that holds no piece of the kind is refused" became "a touched club that the chest lacks, at a place it does not reach, is refused, and nothing moves" (with a bare place 5 and no piece the old case cannot be stated; the piece is now part of the input, and a THIRD the chest lacks is refused); in `tests/view/character-gear-pieces.test.mjs` the expected act is `["putOn", "mainHand", "club", { piece: SECOND_CLUB, place: 1 }]` and the comments say so. No assertion weakened.

## Failing run before the fix

Step: the signature change and the view change were made first, with the act still using `chosen.place` alone (the former behaviour), the new tests written, then:
- `npm test -- tests/sim/gear-pieces.test.mjs` — exit 1; four tests failed on their assertions: cases 1, 2, 4, 5. Case 1: `actual: { kind: 'club', numbers: { damage: 11, blows: 20 }, wear: 0 }` against `expected: { kind: 'club', numbers: { damage: 15, blows: 18 }, wear: 3 }` (the third club in the hand); case 2: `actual 'notInChest'`, `expected null`; case 5: `actual null`, `expected 'notInChest'`. Case 3 passed there, as expected (the place is right). Output kept in `reports/fix-decisions-before-fix.txt`.
- The reviewer's probe (`npm run build`, then `node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-stale-place-probe.mjs`) is the finding's own failing run; its output is in the findings file and I did not rerun it on the fixed code, since it passes a bare place (see above).

## Checks (command, exit code), all after `git add` of the files, on the commit's content

- `npm run typecheck` — 0
- `npm test -- tests/sim/gear-pieces.test.mjs` — 0
- `npm test -- tests/sim/gear-acts.test.mjs` — 0
- `npm test -- tests/sim/gear-state.test.mjs` — 0
- `npm test -- tests/view/character-gear-pieces.test.mjs` — 0
- `npm test -- tests/view/character-gear.test.mjs` — 0
- `npm test -- tests/view/character-gear-pick.test.mjs` — 0
- `npm test -- tests/view/judging-cache-gear.test.mjs` — 0
- `npm test -- tests/quality/test_function_and_file_size.py` — 0
- `npm test -- tests/quality/test_quality_invariants.py` — 0 (Prettier `--write --no-config --no-editorconfig --ignore-path .gitignore` run on the six changed source and test files before the commit)
- `python -B .the-way/elements/common/foundation_check.py` — 0, `0 errors`. (One earlier run gave one error: a `decision:` line I had put on the refusal test quoted a sentence from D-463's *Verification*, not a binding sentence; I removed that line, no assertion changed, and the check passed on rerun.)
- Not run: the full gate (`npm test` with no file) — the orchestrator's. `npm test -- <file>` for `tests/sim/gear-transfer.test.mjs`, `saved-game-pieces.test.mjs`, `weapon-wear-runs.test.mjs` and `balance/campaign.mjs`'s consumers — not in the handoff's list; those callers pass no fifth argument and `npm run typecheck` is green, but I did not run them.

## Own-work check

- Requirement most likely not met: that the act puts on the touched piece also when the chest shifted in a way other than the one of the probe (a club in front removed), and that a refusal changes nothing. Checks: cases 1, 2 (shift down, place out of range), 3 and 4 (equal pieces — the place is kept where it is right), 5 (absent piece refused with nothing changed), and 6 (the same through the real entry whose store's `reading` changes the chest inside `act`).
- Mutations tried by hand and run: (a) `placeOfEqual` taking the place when it is in range (the old behaviour): `tests/view/character-gear-pick.test.mjs` 3 failures, `tests/sim/gear-pieces.test.mjs` 9 failure lines — caught; (b) `placeOfEqual` always taking the first equal piece: `tests/sim/gear-pieces.test.mjs` case 3 fails — caught. The code was restored from a copy and the final runs above are on the restored code (`git diff` of `gear.ts` empty against the commit).
- Mutation not caught: the `listed.kind === item` condition in `placeOfEqual` is redundant with `samePiece` while the game has one kind of piece (`club`), so removing it changes no behaviour a test can observe; I kept it so that a second kind cannot put a piece of one kind on an item of another.
- Mutation tool of the guidelines (StrykerJS) is the reviewer's, not run here.

## What the *Verification* of D-461 should say (for the return step; `foundations/decisions.md` not touched)

Binding sentence unchanged. The clause "…and a touch on the second cell putting that club into the hand while the first stays in the chest;" should be followed by: "the act that a touch on a cell sends carrying the piece the cell showed beside its place, so that where the chest has changed since the pick was drawn — a club taken from its front — the club the cell showed goes into the hand, found at its place where it stands there and otherwise as the first equal club, and where no club of the chest equals it nothing is put on, the act is refused as not in the chest and no gear change is counted;". The pair of examples is not needed. D-474's *Verification* need not change: the order of picking by the game for a kind named alone is unchanged. D-463 needs no change (a refused act already counts none).

## Reach beyond this handoff

- `tests/view/character-gear-pick.test.mjs` (a test file the handoff lists to run, not to write in): the new entry-level case lives there because the stand-in store `standInStore` with its `reading` and the `enter` helper are in that file, and the case needs the real `createCharacterEntry`; `tests/view/character-gear-pieces.test.mjs` has no such helper. Named so that the orchestrator sees the gap.
- Read selectively: `src/browser/sim/data/items.ts` (grep of `PieceKind`, to learn that only one kind of piece exists), `tests/view/character-gear-pick.test.mjs` lines 1-120 and 370-521, `.the-way/elements/common/foundation_check.py` not read (only run).

## Choices

- The act takes one object `{ piece, place }` rather than two more parameters: one value can never carry a piece without its place, and the type is exported for the three view files. Rejected: a sixth positional `piece` parameter beside `place` — a caller could give a place and forget the piece, which would silently bring back the old behaviour. Cost if wrong: one type to rename.
- A choice whose piece is absent is refused, not thrown. Rejected: a throw — the state is the player's input here (a stale pick), not a fault of the caller.
- `placeOfEqual` compares kind and `samePiece`; two equal pieces are told apart only by their place, so the place is tried first.
- No function or file moved out before the change: `gear.ts` is 394 lines before and about 410 after; `tests/quality/test_function_and_file_size.py` passes (exit 0), so it stands under the threshold.

## Working copies

- `.runs/fix-decisions/` (inside the task's worktree) held the outputs of the test runs, a copy of `gear.ts` for the mutation checks and the before-fix output. Removed (`rm -rf` with the full path) before returning; `reports/fix-decisions-before-fix.txt` and `reports/fix-decisions-stale-place-probe.mjs` stay beside this report. No worktree or clone was made.

## Unread material

- `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`: read whole. `guidelines/coding-saved-game.md` not read (no file of that kind changed).
- `foundations/decisions.md`: D-451, D-461, D-463, D-474 read whole (D-463's lines to its end); `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md` not read — the handoff and the findings gave the requirement, and the four decisions the behaviour.
- `.the-way/task-cycle/change/SKILL.md` and `fix.md` read whole.

## Searches not found or unclear

none (the handoff's note that a bare `place` could remain for callers: none outside the tests does; `grep` of `putOnPiece|onPutOn` found the three view files, `balance/campaign.mjs` and tests).
