# Executor report — slice 8: a gone part in the picks and the pure edits of a rule

**Status:** done

**Worktree:** `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`. Not pushed.

## Commits

- `2087d7d4` feat: take a gone part in the picks and the pure edits of a rule

## Files changed

| File | Change |
|---|---|
| `src/browser/view/rule-picks.ts` | 61 lines changed (picks take a gone part; the group shown is the first) |
| `src/browser/view/program-editor.ts` | 16 lines changed (gone action replaced by a kind; resource and item edits refuse a gone action) |
| `src/browser/view/condition-edits.ts` | 28 lines changed (gone row replaced by a kind; adding a row under a gone part refused) |
| `tests/view/gone-part-edits.test.mjs` | new, 188 lines, 13 tests |

Total over the commit: 266 insertions, 27 deletions.

## Checks, each with command and exit code

1. `npm test -- tests/view/gone-part-edits.test.mjs`: exit 0, 13 of 13 pass.
2. `npm test -- tests/view/condition-edits.test.mjs`: exit 0, 22 of 22 pass.
3. `npm test -- tests/view/rule-picks.test.mjs`: exit 0, 9 of 9 pass.
4. `npm test -- tests/view/program-editor.test.mjs`: exit 0, 61 of 61 pass.
5. Widened types, as the slice's Checks ask. I added a gone part to `JoinedCondition`, to `ProgramRule.action` and to the `TripPlan` entries in `src/browser/sim/types.ts`, then ran `npm run typecheck`: exit 1. The errors name only `src/browser/view/condition-field.tsx` (3), `src/browser/view/rule-panel.tsx` (3) and `src/browser/view/trip-plan.tsx` (25). None of them is in this slice's Change. The edit was taken back with `git checkout -- src/browser/sim/types.ts` before the commit, and `npm run typecheck` on the restored types: exit 0.
6. `npx prettier --write` on the four files, then `npx prettier --check` on the same four: exit 0. Prettier reformatted the new test file once, before the commit.
7. `npx eslint` on the four files: exit 0.
8. Failing run on the base, made after the change as evidence: I put the three source files back from `HEAD` for one run of `npm test -- tests/view/gone-part-edits.test.mjs`, then restored my versions (byte-compared). Exit 1. 7 of 13 fail on the base: the two pick-groups tests, the no-target test, the gone-action resource/item refusal test, the whole-group gone replacement, the gone row in a list replacement, and the row-added-under-gone refusal. The 6 that pass on the base guard behaviour the base already has: the „Zbierz” pick over a gone action, moving, wrapping, deleting, changing the connective, and the field refusals.

Not run, on purpose: the whole gate `npm test` with no file, the full `progression` measurement (both forbidden by the handoff), and `foundation_check.py` (the slice's Checks do not name it).

## Own-work check (section 3)

- Requirement: the groups of a pick of a gone part hold today's choices, none chosen, none the gone name, and the first group shown.
  Check: the first two tests of the new file compare the cell values with the pick of a known held value, check that no cell is chosen, and check that the only shown group is the first.
  Result: pass on the change; fail on the base.
- Requirement: a gone action or condition is replaced by the choice made, and the rule beside it stays as it was.
  Check: „Zbierz” over the first of two gone actions, and a gone row inside a list. Result: pass on the change; the first holds on the base too, the second fails there.
- Requirement: moving, wrapping, deleting and the connective keep a gone part; field edits and adding under a gone part are refused.
  Check: five edit tests and two refusal tests. Result: pass on the change; the refusals of the field edits and of the row added under a gone whole condition are covered on the change, the latter failing on the base.

## Test-first

The code was written before the test file, which breaks the test-first order. The failing run in check 8 is the evidence that the new tests catch the missing behaviour.

## Choices made

1. `actionTargetStep` for a gone action returns `takesTarget: false` with the sentence „Ta czynność nie potrzebuje celu.” (“This action needs no target.”). The other choice was returning `null`, which would change the return type and break the callers outside this slice at the real state. Cost if wrong: that sentence is false for a gone action. Slice 9 must not draw this step for a gone action.
2. Adding a row under a gone whole condition is refused. The other choice was wrapping it into a new list, which moves the gone part into a list it was not in. Cost if wrong: a „+ warunek” on a gone group condition does nothing until the player picks a kind.
3. The collapse of a list with one row stays as it was: it collapses only a row of the closed list. A list left with one gone part stays a list of one. The other choice was collapsing it too. Cost if wrong: unverified; no test covers this shape.
4. A gone row sitting where a list would be is treated as a row, since the tree does not tell a gone list from a gone condition. So the same path replaces both.

## Hazard for later slices (not changed here)

`actionFieldValue`, `actionTime` and `switchItems` in `src/browser/view/program-editor.ts` still take a plain `Action`. Passing them a gone action would fail at `ACTIONS[kind]` with an undefined kind. The callers must check for a gone part first, with `holdsActionOfToday` from `src/browser/sim/gone-parts.ts`. I left them unchanged because this slice's Goal does not name them.

## Walkthrough

The change alters no behaviour a user sees: the existing picks, edits and their tests pass unchanged, and the gone-part cases are not drawn before Slice 9. So `walkthrough.md` was not read.

## Reaches beyond the dispatch (section 1)

- `.the-way/task-cycle/change/SKILL.md` and `slice.md`, read whole, as the method says.
- `src/browser/sim/gone-parts.ts`, read whole, as the handoff says.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, read whole.
- `foundations/decisions.md` D-289 (lines 11223–11295), read whole. D-491 and D-547 read in the ranges the handoff gives.
- `foundations/glossary.md` lines 412–417, read.
- `src/browser/sim/types.ts`, `src/browser/view/program-editor.ts`, `src/browser/view/condition-edits.ts`, `src/browser/view/rule-picks.ts` read whole.
- Test fixtures and heads read for their style: `tests/sim/program-fixture.mjs` lines 1–40, the heads of `tests/view/rule-picks.test.mjs`, `tests/view/condition-edits.test.mjs` and `tests/view/gone-part-lines.test.mjs`.
- Vault rules read because the session's hooks asked for them: `the author's private rule file scripts` and `git.md`.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–1305 of 1765. Lines 1306–1765 are unread. The slice changes no screen, so I judged the rest not to bear on it, but it is unread.
- `walkthrough.md`: not read (see Walkthrough).
- The task file, the plan and the other record files: not opened, as the handoff says.

## Other places that state what changed

Searched: no count, name, list or path that the slice changes is stated anywhere else in the repository, so no place needed a change. Result: `none`.

## Defects left uncorrected

None noticed in the files of this slice. The hazard above is a risk for a later slice, not a defect.

## Searches not found or unclear

None.

## Working copies

- `.runs/executor-8/` (copies of the three source files, made for check 8): removed.
- `.runs/executor-8-types-orig.ts` (copy of `types.ts`): removed.
- Command logs written under `.runs/` during the run: removed.
- The worktree now shows only the commit above and no uncommitted change.
