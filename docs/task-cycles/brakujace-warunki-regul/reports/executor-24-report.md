# Slice 24 — the entries say which tests check them

**Status:** done

## Files and commits

- `foundations/decisions.md`: +45 / -53.
- Commit `a9af897f` — `docs: :memo: say which parts of the condition decisions the tests check now`. Not pushed. Worktree clean.

## What changed

Only *Verification* parts. Each lost the claim that a test of this change now disproves, and the examples of that part (the template keeps a pair only for a part nothing checks).

| Entry | Claim removed | Test that checks it |
|---|---|---|
| D-549 | a successor with a direction | `tests/sim/former-names.test.mjs`, `tests/sim/carried-programs.test.mjs` |
| D-143 | no „Zdrowie” after the moss | `tests/sim/condition-discovery.test.mjs` |
| D-151 | „co najmniej” of the health conditions; „Zdrowie przeciwnika co najmniej” false outside combat | `tests/sim/condition-directions.test.mjs` |
| D-121 | „Zdrowie” by the first moss; „Wolne miejsca w plecaku” by the first full backpack | `tests/sim/condition-discovery.test.mjs`, `tests/sim/free-places.test.mjs` |
| D-128 | a thing revealed by more than one event | `tests/sim/condition-discovery.test.mjs` |
| D-376 | „co najmniej”; nothing to ask about; „Wolne miejsca w plecaku” | `tests/sim/condition-directions.test.mjs`, `tests/sim/free-places.test.mjs` |
| D-491 | reversing a single condition and no list | `tests/view/condition-direction-switch.test.mjs` |
| D-288 | the place of the switch of the direction | `tests/view/condition-direction-switch.test.mjs` |
| D-305 | the mark at conditions other than „Zapas” | `tests/sim/condition-contradictions.test.mjs` |
| D-423 | the first known item without Patyk; one „Zapas” starting with 8 | `tests/view/item-at-least-editor.test.mjs`, `tests/sim/item-at-least.test.mjs` |
| D-306 | the switch of the direction; the direction a condition starts in | `tests/view/condition-direction-switch.test.mjs`, `tests/sim/data.test.mjs` |
| D-459 | the direction „zajęte” | `tests/sim/condition-directions.test.mjs` |

**Old names of conditions:** none changed. The lines the section listed, and a search of the log for the former labels, show them only in *Rejected*, in *Rationale* (D-288, the measurement of „Temperatura poniżej”), or as today's name with its direction („Zapas poniżej” in D-305 and D-151).

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors`.
- No test or build ran: the slice changes prose of the log only. The tests named above were read, not run.

## Own-work check

- Requirement: no *Verification* of the twelve entries still says that no test checks something a test of this change checks.
- Check: a script printing, for every entry of the log, the "no test checks" clause that mentions a direction, „Zapas”, „Zdrowie”, „zajęte” or „Wolne miejsca”; its hits read against the tests.
- Result: the hits left in D-151, D-376 and D-423 name parts that no test added or rewritten by this change checks, as far as I read. D-300, D-309 and D-553 also matched, on claims unrelated to this change.
- Observed, not changed: D-151 still says nothing checks "the world conditions in combat", while `tests/sim/conditions.test.mjs` (about line 79) carries a `decision: D-151` line quoting "ordinary world conditions keep their meaning in combat". I did not read that test, and this change only requoted lines around it (a guess from the commit titles).

## Walk

The change alters no behaviour a user sees: it edits the decision log only.

## Choices (rejected way, cost if wrong)

- **Examples of checked parts removed** (rejected: edit only the claim and keep the examples). The template allows a pair only for an unchecked part. Cost if wrong: some examples to restore from git.
- **Three examples written anew, for the human to see at the merge:**
  - D-549 *complies*: "an element removed from the data with its entry among the former names, the data keeping nothing of it" (its only *complies* was about the checked part).
  - D-376 *complies*: "the number field of „Wolne miejsca w plecaku” taking 0 to 50 places".
  - D-423 *violates*: "an item added at the start of the data, a new „Zapas” starting with that item".
  - Cost if wrong: one line each.
- **D-151, „Zdrowie przeciwnika” false outside combat, counted as checked** (rejected: keep the claim). The test of both directions there quotes D-376, not a sentence of D-151; the section says this claim no longer holds. Cost if wrong: D-151 reads as checked where no line `decision: D-151` holds that half.
- **D-288, the place of the switch, counted as checked.** The test checks document order (under the list, above the number) on jsdom and quotes D-306, not D-288; the position on screen is left to the browser check. Cost if wrong: one phrase and one pair to restore.
- **Beyond the claims the section names by hand** (its general sentence): D-128, D-491, D-288, D-459, the start direction in D-306, and the first known item in D-423.

## Reach beyond the dispatch

- `tests/sim/condition-discovery.test.mjs`, `condition-contradictions.test.mjs`, `item-at-least.test.mjs`, `condition-direction-check.test.mjs`, `tests/view/condition-direction-switch.test.mjs`, parts of `tests/view/item-at-least-editor.test.mjs` and `tests/sim/data.test.mjs`, the diff of `former-names` and `carried-programs` tests: the section says to open the tests.
- The *Verification* parts and neighbouring text of D-549, D-143, D-128, D-491, D-288, D-305, D-423, D-306 in `foundations/decisions.md`: the section's general sentence names them.

## Working copies

`.runs/executor-24/` held two search scripts, one edit script and their outputs; removed. No worktree or clone.

## Other places that state what changed

Searched the whole decision log for "no test" claims on the subjects above (see own-work check). No other place found that needed a change; none named outside *Change*.

## Unread material

none

## Searches not found or unclear

none
