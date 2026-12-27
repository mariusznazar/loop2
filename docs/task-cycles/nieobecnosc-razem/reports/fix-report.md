# Report — the fix of the whole-change review's findings, task nieobecnosc-razem

**Status:** `done`

**Commit:** 2ce4316c, from the reviewed head 306f1e11. One file: `foundations/invariants.md`, 1 line added, 1 removed.

## Findings

### I1 — fixed

`catch-up-state` was false while a manual map run goes on. I ended its sentence with the condition the finding proposes. This changes words the human is to accept, so the request names it.

- On the base (7f5d6658): "For the same starting game state and real-time inputs, a character whose team's chest and resurrection no other character's map run reaches during a span of game minutes has the same character, chest and resurrection state after catch-up as after the game runs without a break over that span."
- Before the fix (306f1e11): "For the same starting game state and real-time inputs, every character, the chest and the resurrection have the same state after catch-up as after the game runs without a break over the same game minutes."
- After the fix: "For the same starting game state and real-time inputs, every character, the chest and the resurrection have the same state after catch-up as after the game runs without a break over the same game minutes with no manual map run going on."

Meaning (en): After an absence every character, the chest and the resurrection are as they would be had the game run all along, as long as no map run started by hand was under way, since such a map run waits paused for the player.

Znaczenie (pl): Po nieobecności każda postać, skrzynka i wskrzeszenia są w takim stanie, jakby gra cały czas działała, o ile nie trwało wtedy przejście mapy uruchomione ręcznie, bo ono czeka na gracza zatrzymane.

These two sentences replace the ones for `catch-up-state` in `author-report.md`. The other fields are unchanged: *Derives from* stays D-190 · D-240, *Violated* `no`. The condition stands in the sentence, so D-212 needs no link.

What shows it: probe 2 of the review has a manual map run going on, which the sentence now leaves out. The five citing tests all start from states with no manual map run and hold the new wording unchanged; no invariant test was altered in this fix.

### M1 — fixed in the description, not measured again

The table "An ordinary reading of the open game" of `author-report.md` needs this in place of the claim that all tables share one starting state:

> Starting state of this table: the same as for the catch-up, except that the uses of the resurrection never run out (in memory only: a count of spent uses far below zero), as in the table of the 12 loops that never stop. So no loop stops during the 1000 readings, and every reading passes all 1, 3 or 12 loops. Before and after use the same state.

"All 3 uses of the resurrection left" therefore holds for the table of the catch-up (8 hours to 30 days), the browser table and no other. I did not measure again: both sides use the same state, and with loops that cannot stop the time belongs to the number of loops its row names.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py`: 0 errors | 0 |
| `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 tests/sim/catch-up.test.mjs tests/sim/gear-transfer.test.mjs tests/sim/weapon-wear-runs.test.mjs`, the files that cite the invariant: 65 pass | 0 |

Not run: the full `npm test` (CI's). No test was written, since no code changed; no check ran long.

**Own-work check.** Most likely missed: a citing test whose state the new condition would leave out, so that the invariant is held by less than it seems. I read the citing places in the three files; each starts loops alone, with no manual map run.

**Reaches beyond the dispatch:** D-212 and D-240 whole, to set the new condition against them; the three citing test files at their citations.

**Other places that state what changed:** searched "catch-up-state", "without a break", "same state after catch-up", "what the open game would". Named, not changed: the comment of `catchUp` in `src/browser/sim/loop.ts`, which says in its next sentence that the manual map run is not read; the *Rationale* of D-240 ("time away gives what the open game would have given"), of D-212 and of the decision at `foundations/decisions.md:11099`.

**Working copies:** none in `.runs/author/`. One test log in the session's scratchpad outside the repository, `a file in the session's scratch directory`, removed.

**Defects left uncorrected:** `none`

**Choices:** the condition as the finding words it. Rejected: naming D-212 in the sentence, and going back to the base's qualification, which would leave out the characters that meet, the point of this task. Cost if wrong: one sentence to reword.

**Unread material:** `none`

**Searches not found or unclear:** `none`

**Problems as observed:** `none`
