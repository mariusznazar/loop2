PASS 49b0885fb1ea961f99148a7f8a40951df878b0e1

Range reviewed: 95b5d16d..49b0885f (one commit), the fix of the blocking finding of slice 2.

## Findings of the findings file

**1. The load refuses a well-formed camp because its action under way is off the list in the data: fixed.**

- `campAction` in `src/browser/sim/saved-game.ts` no longer asks `programTakesAction`, and its import is gone. The action still goes through `action()`, so its form, its target and foreign keys stay checked.
- Probe on `DOCUMENT` with the action of character 1 replaced: `wander`, `explore`, `kick` and `eat berry` each load, the camp saves back the same and the earning loop of character 2 stays. An unknown kind, `toString`, a foreign key, the item `__proto__`, a gone part, `null` and a list are each refused as `shape`. The reader carries every one of these documents.
- The new case "an action under way that no camp program may hold loads as it stands" fails on the code before the fix: that code answered `shape` to the same `wander` in my first review. Its `decision: D-213` line quotes the entry word for word.
- Removing the row "an action of no camp program" from `REFUSED` follows from D-213; it asserted the behaviour the finding was about.

## New findings in the fix diff

- Critical: none. Important: none. Minor: none.
- Places that still state the old rule: none in `src`, `guidelines`, `foundations` or `tests`. The comment of `campAction` states the new one.
- No code made only for a test.

The four Minor findings of the first review are not in the findings file and stand as they were.

## Declined to judge

- How the work at the camp bears an action under way that no camp program may hold, one of combat included: no code reads that field yet. The fix report names it for the later slices; the orchestrator has to pass it on.

## Checks run

- `git rev-parse HEAD`: 49b0885f; the tree clean before and after.
- `node --test` on `saved-game-camp`, `saved-game` and `carried-fields`, on the worktree's own build, which is newer than the fixed source and no longer holds the check: 102 of 102 passed.
- The probe above: 11 actions through the load and the reader.
- `npm run -s typecheck`: exit 0. `foundation_check.py`: 0 errors. ESLint and Prettier check on the two changed files: exit 0.

Not run: `carried-save.test.mjs` on the new head (the fix report gives it as passing; my probe covers the reader for this field alone); the full `npm test` and `tests/quality` (left to CI); Stryker (the reviewer of the whole change).

Checks longer than 15 minutes: none.

## Reaches beyond the dispatch

- Search of `src`, `guidelines`, `foundations` and `tests` for `programTakesAction`, "action under way" and "closed list": to look for places that still state the old rule.

## Working copies

`.runs/review-slice-2/` (one probe script): removed.

## Unread material

none

## Searches not found or unclear

none
