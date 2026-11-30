done

# Return step, second pass — task `przedmioty-jako-egzemplarze`

Worktree `the task's worktree root`, from head `21da0dd7` (range of the correction `95fcda62..21da0dd7`).

## Commit

- `8f1981f9` `docs: :memo:` — `foundations/decisions.md`, the *Verification* of D-461 and of D-439 (4 lines added, 4 removed). No binding sentence, *Relations*, *Rationale* or *Rejected* changed.

## Compared with the code

- **D-461** (binding: „choosing a cell moves that piece”; the pick holds a cell for each piece, in the order of arrival): still true, and the correction makes it true also where the chest shifted after the render. Not false, so no binding sentence changed. Its *Verification* lacked the act that carries the piece the cell showed; added, as the fixer's report says, after checking each part against the tests:
  - the chest shifted by a club taken from its front, the touched club goes on and the other stays (`tests/sim/gear-pieces.test.mjs`, "a club taken from the front of the chest before the act leaves the touched club the one that goes on"; and through the real entry `tests/view/character-gear-pick.test.mjs`, "a club taken from the front of the chest by the reading of the clock before the act leaves the touched club the one the hand gets");
  - found at its place where it stands there (the same sim cases; "of two equal clubs the one at the touched place goes on, not the one that came first") and otherwise as the first equal club ("a touched club whose place the chest no longer reaches is found where it stands now"; "of two equal clubs, where the touched place holds another club, the first equal one goes on");
  - refused as not in the chest with nothing put on and no gear change counted where no club equals it ("a touched club that no club of the chest equals is refused as not in the chest, and nothing changes": refusal `notInChest`, the state deep-equal, `gearChanges` 0).
  Each of these cases carries a line `decision:` that quotes D-461's second paragraph up to „moves that piece”. No pair of examples is needed or written. One honest note: the refusal is a reading of „moves that piece” (it moves that piece, or none), not a sentence of its own; I did not add a binding sentence, since the sentence is not false.
- **D-474** (the game takes the first where it picks): unchanged in meaning — the player's choice is no pick of the game, and a kind named alone still takes the first piece (`gear-pieces.test.mjs`, "putting a club on by its kind alone takes the club that came first to the chest", passes). No change.
- **D-463** (a refused change counts none): the correction's refusal counts none, held by the refused case above. No change.
- **D-451**: the piece the gear holds is unaffected by the correction. No change.
- **D-439**, Minor finding M-1 of `reports/review-decisions-report.md`: the *Verification* said the twelve runs start „from the counts of blows of the character, a club one blow from its limit breaking at its first strike, and the judging changing none of the counts”, which reads as if the club's wear were a count of the character. Now: „from the counts of blows of the character and from the club piece of its gear with the wear it holds, a club piece one blow from its own blows breaking at its first strike, and the judging changing none of the counts and none of the piece”. Held by `tests/sim/weapon-wear-runs.test.mjs` ("a judging starts each of its twelve runs from the character's counts and changes none of them": a club piece one blow from its blows, the state before and after deep-equal). D-439's binding sentence („the counts of blows the character holds (D-145) as they stand … changes none of them”) stays true for the stick's count, and the gear sentence of D-439 covers the club piece; not false, not changed.

## Checks (command, exit code)

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors` (before the commit, same content).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, `0 error, 0 warn, 119 info`.
- `npm test -- tests/sim/gear-pieces.test.mjs` — exit 0 (14 pass); `tests/sim/weapon-wear-runs.test.mjs` — exit 0 (9); `tests/sim/gear-transfer.test.mjs` — exit 0 (17; holds D-439's gear sentence); `tests/view/character-gear-pick.test.mjs` — exit 0 (12); `tests/view/character-gear-pieces.test.mjs` — exit 0 (4). No full gate.

## Own-work check

Requirement most likely missed: every part of the new `tests:` clause is held by a case as it stands. Check: I read the diff of `95fcda62..21da0dd7` for the two test files and `gear.ts` (`placeOfPiece`, `placeOfEqual`, `PieceChoice`) and matched each part of the clause to a case, as listed above; all five test files pass. The weak point is that I matched by reading, not by mutation; the fixer's report records its own mutations of `placeOfEqual`.

## Record lines

- *Foundation compared with code*: D-461, D-474, D-463, D-451 and D-439 against `src/browser/sim/gear.ts` and the five tests above; the part map and the glossary need nothing from this correction (no file added, no word new).
- *Decisions written or changed*: the *Verification* of D-461 and D-439.
- *Invariants written or changed*: none. *Environment facts*: none. *Glossary terms*: none. *Part-map changes*: none.
- *Projected entries written whole or in part*: none. *Rows of Settlements to record written*: none.

## Reach beyond this handoff

- Read `reports/fix-decisions-report.md` (whole), lines 55-80 of `reports/review-decisions-report.md`, the diff of the correction in `src/browser/sim/gear.ts`, `tests/sim/gear-pieces.test.mjs` and `tests/view/character-gear-pick.test.mjs`, D-461, D-463 and D-439 in `foundations/decisions.md`, and `tests/sim/weapon-wear-runs.test.mjs` lines 440-495.

## Working copies

Scripts and outputs in `.runs/return-step/` (ignored by git); no worktree, clone or screenshot. Remainder: none.

## Unread material

- `reports/review-decisions-report.md`: read lines 55-80 only. `src/browser/view/*` of the correction: not read (only its tests). D-451 and D-474 *Verification*: not re-read whole, since neither is touched.

## Searches not found or unclear

- none
