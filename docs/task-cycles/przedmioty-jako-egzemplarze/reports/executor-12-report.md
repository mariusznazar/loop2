Status: done with concerns

Slice 12 of task `przedmioty-jako-egzemplarze`: the chest list of Siedziba names each piece of a kind kept piece by piece on a line of its own, with its numbers, in the order the pieces came into the chest; counted kinds stay as they were; the heading counts every piece as one.

## Commits (branch task/przedmioty-jako-egzemplarze, base f65137d8)

- `9e02ca2a` test: the new file `tests/view/chest-pieces.test.mjs` (written first; 123 insertions).
- `70096f0f` feat: `src/browser/view/team-lines.ts` (+11 -3), `src/browser/view/headquarters.tsx` (+5 -2), `tests/view/team-lines.test.mjs` (updated for the new signature, one new case; 32 lines changed in total by `git show --stat`).

Commit author line checked with `git log --format='%h %ae'`: mariusznn@gmail.com. Working tree clean after the commits.

## Files changed

- `src/browser/view/team-lines.ts`: `chestLines(chest, pieces)` now takes the chest's pieces too. A counted kind keeps its line „{name}: {count}” in the data order. A kind kept piece by piece gives one line per piece of that kind in `team.chestPieces` order, each the words `pieceWords` gives (from `src/browser/view/gear-lines.ts`).
- `src/browser/view/headquarters.tsx`: passes `state.team.chestPieces` to `chestLines`; the list's keys are now the line's index (see choice 4).
- `tests/view/team-lines.test.mjs`: the three existing calls pass `[]` as the second argument (their expected values are unchanged); one new case for pieces beside counted kinds.
- `tests/view/chest-pieces.test.mjs`: new, three jsdom cases (see checks).

## Checks (command, exit code)

- `npm test -- tests/view/chest-pieces.test.mjs`, before the code (at the commit's base, failing): exit 1. Log: `.runs/executor-12/chest-pieces-base.log`. Assertion lines:
  - `expected ["patyk: 5","Tłuk — 16 z 22 ciosów, 14 obrażeń","Tłuk — 18 z 18 ciosów, 9 obrażeń"], got ["patyk: 5","tłuk: 2"]`
  - `expected ["Tłuk — 18 z 18 ciosów, 9 obrażeń","Tłuk — 16 z 22 ciosów, 14 obrażeń"], got ["tłuk: 2"]`
  - `expected ["Tłuk — 16 z 22 ciosów, 14 obrażeń","Tłuk — 18 z 18 ciosów, 9 obrażeń"], got ["tłuk: 2"]`
  (This run was before the D-474 comment line and the prettier formatting of the file; the assertions are the same.)
- `npm test -- tests/view/chest-pieces.test.mjs`, after the code: exit 0. Log `.runs/executor-12/chest-pieces.log`.
- `npm test -- tests/view/team-lines.test.mjs`: exit 0.
- `npm test -- tests/view/headquarters-screen.test.mjs`: exit 0 (its chest case reads `patyk: 5`, `mech: 2` unchanged).
- `npm run typecheck`: exit 0.
- Extra, focused: `npm test -- tests/view/account-screen.test.mjs` (reads `.chest-list` and the heading in its own chest cases): exit 0.
- Extra, required by the handoff for a new test file under `tests/`: `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0; `npm test -- tests/quality/test_node_test_selection.py`: exit 0.
- Extra: `npx prettier --check` on the four changed files: exit 0 (after `prettier --write` on the two test files, which changed formatting only); `npx eslint` on the four files: exit 0.

No test that the slice's Checks name fails on the base other than the new test, which was meant to fail first. Full gate `npm test` not run (orchestrator's).

## Own-work check (make-change section 3)

Requirement: D-475 — each piece of a kind kept piece by piece on a line of its own with its numbers, in the order the pieces came; counted kinds unchanged; D-50 and D-184 — the heading counts pieces as one.

Check: the chest-pieces cases give a chest with stick 5 and two clubs of different numbers (one worn by 6 blows) in both orders, and a chest of two clubs alone. Result: all three pass after the change, and the base run failed as quoted above. A mutation I checked in my head: sorting the pieces by their numbers would fail the second case; dropping the pieces and listing the club as a count would fail the first and third.

## Walk of walkthrough.md

Judgment: the change alters what the user sees on the screen Siedziba (the chest list), so the walk applies.

Not performed in the running product. The slice's Goal says the screen is checked after the view slices (slice 13 checks the 360 px layout and the screenshot), and this slice checks the states in code. I did not start the game in a browser. Cases left unchecked, with that reason:
1. Two clubs in the chest, shown on Siedziba in the browser: line text and order as the user reads them (checked only in jsdom).
2. Heading „Skrzynka 2/60” with two clubs, in the browser.
3. The layout of the lines at 360 px (slice 13).

Side observation: none in the running product.

Decision for the orchestrator: whether slice 13 or the request's walk covers the browser case of this list. I did not decide it.

## Choices made where the slice left them open

1. Signature: `chestLines(chest, pieces)` with the pieces as a second argument, rather than a second function the screen calls. Rejected: a separate `chestPieceLines` that the screen joins with `chestLines`, which splits one list into two places. Cost if wrong: the three existing test calls changed to pass `[]`; no other caller exists (checked with grep).
2. Order: the list follows the data order of kinds, and within a kind the arrival order of its pieces. A single arrival order across all kinds is not expressible, since counted kinds keep no arrival order. Cost if wrong: a club put in after a stick still lists after the stick, which is the reading D-474 supports for pieces of one kind only. Please confirm this reading of D-475's "in the order the pieces came into the chest".
3. Words: the existing `pieceWords` form (D-467, D-471), e.g. „Tłuk — 16 z 22 ciosów, 14 obrażeń”. The wear is shown as the blows left out of the piece's own blows, not as a separate number. Rejected: a new label for wear, since D-475 names no words and D-467 already fixes this form. Cost if wrong: a reader has to subtract the wear from the blows to see it.
4. Keys: the list items are keyed by index, not by the line text, because two pieces of one kind with the same numbers give the same line and the text key would repeat. Cost: none for a static list.
5. Heading unchanged: `pieceCount(chest.pieces)` already counts the pieces of every kind, as the counts equal the pieces in the chest (the load and the slices keep that). Rejected: counting `chestPieces.length`; it gives the same number under the invariant and changes nothing the test reads. Cost if wrong: none seen.

## Reach beyond the handoff

- `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`: read whole, because the change alters what a screen shows (the make-change skill names them; the handoff did not). Reason: the own-work check and the walk.
- `foundations/decisions.md`: D-475 whole (lines 13294-13306), D-467 and D-471 whole, D-474 by its first paragraph, to read the words and the order. Reason: choices 2 and 3.
- `src/browser/view/gear-lines.ts` (all 103 lines): for `pieceWords`, which the chest list uses.
- `src/browser/sim/types.ts` (the `Team` type) and `src/browser/sim/trip.ts` (`pieceCount`): to confirm `chestPieces` and the heading count.
- `tests/view/headquarters-screen.test.mjs` (helpers `withChest`, `mount`, `sectionOf`, and the chest case around line 296), `tests/view/page-document.mjs` (`withPage`), `tests/view/account-screen.test.mjs` (lines 3150-3170, the chest cases): to write the new test in the same form and to check the existing cases I did not change.
- `a note in the author's private notes`: read after a hook refused my first commit call; the commit messages and the by-path `git add` follow it.

## Working copies

No worktree, clone or copy was made. `.runs/executor-12/` holds only the run logs listed above; I left them there as evidence and removed nothing. No screenshot was taken.

## Unread material

none — every file the handoff names was read whole (SKILL.md, slice.md, coding.md, coding-browser-module.md, testing.md in two reads, styleguide-browser-view.md in four reads, src/browser/AGENTS.md, part_map.md lines 3-33, task.md lines 36-44, D-50, D-184, D-185 at their current ranges). The plan's Foundation rows 5 and 7 are taken from the handoff's copy, as the handoff gives them.

## Searches not found or unclear

- The handoff's *Read* ranges for D-50 and D-184 differ from the current ones; I used the current ranges (8882-8904, 9016-9030), as the handoff says they hold.
- "in the words the new decision of row 7 gives": D-475 names no words for a piece; I used the words of D-467/D-471 (see choice 3).
- The handoff says the walk comes in the executor's own report; the product's way to a running game (the loop2-play skill) was not used, see the walk section.
