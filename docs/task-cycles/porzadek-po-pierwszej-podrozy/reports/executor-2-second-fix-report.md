# Second fix of the review's findings — report

**Status:** done

**Commit:** `74cc2f4ac` on `task/porzadek-po-pierwszej-podrozy` (on `629c72ab7`), not pushed. No game code changed; the one source file touched changes a comment.

## Findings

- **N1, fixed.** D-128's sentence now reads: "An action or a condition that no event reveals and the journeys teach has none there either: it stands on the list of what the journeys teach, and the Understanding of a new game does not hold it." The `decision:` line in `tests/sim/camp-walk.test.mjs` quotes it, and the test "what a list of the journeys names and no event reveals waits for the journeys" in `tests/sim/journey-opening.test.mjs` now carries the same line. My earlier report was wrong that D-128 still held.
- **N2, fixed.** The comment on a condition's `revealedBy` in `src/browser/sim/data/conditions.ts` names the journeys' case, as the one in `data/actions.ts` does.

## D-128, beyond the sentence

The template asks that *Rationale* and *Rejected* describe the decision as it stands, so the same entry also changed in two places. The orchestrator should check that this is within "the sentence of D-128" that was allowed; reverting them leaves the sentence fix intact but the *Rejected* clause speaking of the old rule.

- *Rationale*, one sentence added: "What the journeys teach and no event reveals has nothing to name in its data, so the one list that teaches it also keeps it out of a new game."
- *Rejected*, the clause "for an action that no event reveals yet, what was weighed is unknown" replaced by: "for an action or a condition that no event reveals and the journeys teach, a mark in its row of the data beside the list of what the journeys teach — one entry would stand in two places, and one added to the list alone would be held by a new game."

No new decision number; no new decision was needed. *Scope*, *Relations* and *Verification* are unchanged.

## Foundation entry

D-128, marked `the cycle's` (a changed binding sentence that no row gives, as far as my dispatch shows), so the human accepts it at the merge.

- EN: what only the journeys teach, actions and conditions alike, stands on their list instead of carrying a mark in the data, and a new game does not hold it.
- PL: czynność albo warunek, których nic nie ujawnia, a uczą ich podróże, stoją na liście tego, czego uczą podróże, zamiast mieć znak w danych, i nowa gra ich nie zna.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `npm run build` exit 0; `node --test --test-concurrency=2 tests/sim/camp-walk.test.mjs tests/sim/journey-opening.test.mjs`: 19 of 19 pass.
- Prettier `--check` and ESLint on the three changed code files: exit 0.

## Other places that state what changed

Searched `src`, `tests`, `foundations`, `guidelines` and `.claude` for "no event reveals", "marked so", "is marked" and `notRevealed`, and the log for `D-128`. The old sentence was in D-128 and the `camp-walk` line only, both changed; the other hits for "marked" are about other things, and the other entries naming D-128 speak of revealing events.

## Defects left uncorrected

none

## Working copies

none in the repository; two edit scripts in the session's scratchpad.

## Unread material

none of the findings file. Of the decisions element: `decide_entry.md` whole, of `template.md` "Changing a decision", "Binding sentences" and "Relations and precedence" (and "Verification", read for the first fix).

## Searches not found or unclear

none
