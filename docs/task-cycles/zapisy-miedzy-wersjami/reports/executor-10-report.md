# Executor report — slice 10 (a gone thing in the trip plan)

**Status:** done

**Commit:** `db5c613b` on `task/zapisy-miedzy-wersjami` — `feat: show a gone thing in the trip plan with its marked text`. Not pushed.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/trip-plan.tsx` | 69 | 56 |
| `src/browser/view/trip-editor.ts` | 40 | 4 |
| `src/browser/view/trip-lines.ts` | 7 | 3 |
| `src/browser/view/program-panel.css` | 4 | 2 |
| `tests/view/gone-part-trip.test.mjs` (new) | 211 | 0 |

Line counts from `git show --stat db5c613b`.

## What the slice does

- A gone thing in a trip list is drawn in its place, folded (marked text, then its count) and unfolded. Its select list holds the marked text, `nie działa w tej wersji: {name}` (from `goneWords` in `rule-sentence.ts`), as the present value, then the items the list does not hold. Its count field, „↑”, „↓” and „Usuń” work as for any position. Choosing an item replaces the gone thing in its place and keeps the count.
- „Dodaj przedmiot” never offers the marked text (`tripChoices` counts only working positions).
- `emptyLoopMark` counts only working positions (`workingEntries`), so a bring list of gone things alone shows „Pętla nic nie zarobi do skrzynki”.
- „Wejdzie:”/„Wyniesie:” already leave gone things out, because the simulation reads them through `workingEntries` (`sim/trip.ts:58`, `sim/game.ts:222`, `sim/loop.ts:377`). I did not change them and have no direct test of them in this slice.
- The gone row's `warning` colour reuses the class already in `program-panel.css` (`.rule-gone`, now also `.trip-gone`).

## Checks

- `npx prettier --check` on the five changed files: pass (after `prettier --write`, which only reformatted my own edits).
- `npx eslint` on the changed TS and the new test: exit 0.
- `npm run typecheck` on the committed tree: exit 0.
- Probe, as the slice's Checks ask: `src/browser/sim/types.ts` temporarily got a gone part in `JoinedCondition`, in `ProgramRule.action` and in `TripPlan` entries. `npm run typecheck` exited 0 and named no file. The script runs `tsc` (`scripts/build.mjs`), so the probe was a real typecheck. `types.ts` was restored with `git checkout --`; `git status` shows no change to it.
- `npm test -- tests/view/gone-part-trip.test.mjs`: 6 of 6 pass.
- `npm test -- tests/view/trip-plan.test.mjs`: 14 of 14 pass.
- `npm test -- tests/view/trip.test.mjs`: 8 of 8 pass.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, 2 tests OK. This covers the `TripPlanView` threshold; I did not count its lines by hand.
- Not run: the full gate `npm test` with no file (forbidden by the handoff), the full `progression` measurement (not needed), the foundation check (not in this slice's Checks).

Failing runs seen: one. The first run of the new test had a wrong harness step (a count typed with no focus and blur, so no commit). I fixed the test to the same focus, type, blur pattern the existing `trip-plan.test.mjs` uses. The test was written against the finished code, not seen failing first; this slice has no invariant, so the test-first rule for invariants does not apply.

## Own-work check (section 3)

- Requirement most likely missed: a gone position must keep its place and identity after a move or a choice, and must never be offered as a choice for another field.
- Check: the new test `unfolded, a gone position's select holds ...` (asserts `other.options` has no marked text) and `gone positions move and are removed in their order` (asserts order after move and remove).
- Showed: both pass.

## Choices made

1. Gone rows are keyed by place (`gone/{index}`), items by item. As the handoff asks.
2. The count-field messages of gone rows are cleared on any move or removal in their list (`clearGoneRejects`). Reason: place keys do not follow a row, so a kept message would land under another row. Cost: an invalid draft count of a gone position disappears after a move or removal in that list. Items are unaffected (item keys follow the item).
3. The select value of a gone row is its row key (`gone/{index}`), which cannot collide with an item id.
4. `chooseItem` replaces by index and writes `{ item, count }`, so a gone entry's `gone` field is not carried into an item.
5. `Positions = TripPlan[Side]` in the view, so the code compiles both now and after Slice 11 widens the type.
6. Text: `goneWords` from `src/browser/view/rule-sentence.ts`, not the simulation's `goneRuleReason`. Reason: `goneRuleReason` takes a rule, and `gone-parts.ts` is outside this slice's Change.

## Other places that state what changed

- Searched: `nie działa w tej wersji` and `Pętla nic nie zarobi do skrzynki`, whole repo, `git grep`.
- Found, unchanged by me:
  - `src/browser/sim/gone-parts.ts:52` and `src/browser/view/rule-sentence.ts:41` both hold the literal `nie działa w tej wersji: ${name}`. Two copies, from earlier slices. Named for a later merge; I only reuse the view copy.
  - `foundations/decisions.md` D-326 (around line 11693) says „Where the bring list of the program picked is empty …”. With gone things it now means "no working position". D-547 already says D-326 holds for such a list ("A trip plan whose list of what comes out holds nothing but such elements earns nothing, so D-326 holds for it as for an empty list"). The D-326 text is not changed by this slice; named only.
  - `tests/view/send-card.test.mjs` and `tests/view/trip.test.mjs` assert the mark on empty lists; they still pass.
- Other decisions and tests quoting the texts (D-181 Verification, D-547 Verification, `tests/sim/gone-parts.test.mjs:49`) are unchanged and still true.

## Reaches beyond the dispatch

- `src/browser/view/rule-sentence.ts` (`goneWords`): found by grep; reused.
- `tests/view/page-document.mjs`: read the helper signatures (`typeInto`, `press`, `assert`) to write the test.
- `scripts/build.mjs`: read to confirm that `npm run typecheck` runs `tsc`.
- `src/browser/sim/gone-parts.ts`, `guidelines/*` and the styleguide: read whole as the handoff asks. The foundation entries were read from the ranges the handoff gives (`decisions.md` 10074-10097 and 9668-9686, `glossary.md` 412-417). `spec.md` and `plan.md` were not opened; the copied passages were used.

## Unread material

- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: not read. Reason: this slice changes what a screen shows only for a gone thing in a trip list, and the product holds no such thing before Slice 22 (the handoff's own words, "the product shows none before Slice 22"). So no user-visible change in the running product, and no walk is due. This is my reading; the orchestrator may want to confirm it.
- `src/browser/sim/understanding.ts`: not read.

## Searches not found or unclear

- none

## Working copies

- None made. No screenshot. The worktree is the cycle's own; nothing to remove.

## Process notes

- A PreToolUse hook blocked the first commit attempt with the user's git rules; I repeated the commit with separate `-m` paragraphs, English message. No other rule issue.
- The first Edit to `program-panel.css` used the main checkout path by mistake; it failed on a string mismatch and changed nothing. The rest of the work used the worktree path.
