# Slice 11 — a carried condition keeps its direction and its name

**Status:** done

## Commits and files

- `1159e688` feat: :sparkles: carry a condition in the direction of its successor and name it with it (not pushed)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/carried-programs.ts` | 28 | 4 |
| `src/browser/sim/data/former-names.ts` | 4 | 2 |
| `src/browser/sim/former-names-lookup.ts` | 12 | 4 |
| `tests/sim/carried-programs.test.mjs` | 36 | 1 |
| `tests/sim/former-names.test.mjs` | 39 | 1 |
| `tests/sim/saved-game-pieces.test.mjs` | 2 | 2 |
| `tests/sim/saved-game-spells.test.mjs` | 8 | 3 |

- `FormerEntry` `became` takes `opposite?: true`; `formerIdentifier` answers it, and each row of a chain that names a direction turns it once.
- The reader turns the condition's `opposite` by the successor's direction, and names a condition it cannot keep with the word of its direction from `directions` of the data. The table gained no entry.
- The saved-game tests state version 34 and also refuse a document held under version 33.

## Checks

All test runs went through `python ../../heavy/heavy.py -- ...`.

On the base (`73e3caa5`, before any edit), `npm test -- tests/sim/<file>.test.mjs`:

| File | Exit | Failed |
|---|---|---|
| `former-names` | 0 | none |
| `carried-versions` | 0 | none |
| `carried-programs` | 1 | "a condition the check refuses is named with its label, its number and its target" (`Zapas 8 szt. · Maczuga`, direction missing) |
| `saved-game-pieces` | 1 | version 13 case (states 33) |
| `saved-game-spells` | 1 | version 14 case and the turns of „Iskra” case (state 33) |

These four failures are the ones this slice repairs, by its *Goal* and *Checks*.

Tests written first, run before the code:

- `npm test -- tests/sim/former-names.test.mjs`: exit 1; the two new lookup cases failed.
- `npm test -- tests/sim/carried-programs.test.mjs`: exit 1; the naming case and the new successor case failed.

After the code:

- `npm run typecheck`: exit 0.
- `npm test -- tests/sim/former-names.test.mjs`: exit 0, 19 pass (run again on the committed file).
- `npm test -- tests/sim/carried-programs.test.mjs`: exit 0, 23 pass.
- `npm test -- tests/sim/carried-versions.test.mjs`: exit 0, 47 pass.
- `npm test -- tests/sim/saved-game-pieces.test.mjs`: exit 0, 27 pass.
- `npm test -- tests/sim/saved-game-spells.test.mjs`: exit 0, 16 pass.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `npx eslint` on the seven changed files: exit 0 (`former-names.test.mjs` again after its last edit, exit 0).
- `npx prettier --check` on the seven changed files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 68 errors, the same output on a worktree of the base (exit 1, empty diff). Not this slice's fault.

One command failed for a reason of its own: a `prettier --check` over `tests/sim/*.test.mjs src/browser/sim/*.ts` stopped with "The command line is too long", so the test chained after it did not run. Both were run again on the changed files, with the results above.

Not run: the full suite (the cycle's or CI's), the other quality tests, StrykerJS (the reviewer's).

## Own-work check

Requirement most at risk: a condition the reader cannot keep is named as the program's lines write it (name, direction, number, target). A probe compared the reader's name with `conditionParts` of `view/rule-sentence.ts` for every condition in each of its directions: 26 compared, 2 differ. Both are `emptyPlace` with a made-up place `nowhere`: the reader keeps an unknown identifier as it stands, where the probe's expectation capitalised it. That is the probe's error and the reader's existing rule.

## Walk through the running product

**What the user sees:** in a program carried from an older save, a condition that does not work in this version now reads with the word of its direction. A successor with a direction is not visible yet, since the table has no such row.

Checked on Windows 11, headless Chromium of `playwright-core`, the local game of `scripts/local-start.mjs` over HTTPS, layouts 1280x720 and 360x740. A version 33 save (from `tests/sim/carried-document-33.mjs`, its first program's rules replaced) was put through the server's API and the program screen was read as text. Shared code touched: `formerIdentifier` (all carried readers), whose answers without a direction are unchanged.

| Case | By what | Verdict |
|---|---|---|
| `itemBelow` with an unreadable number reads „nie działa w tej wersji: Zapas poniżej · Patyk” | program screen, computer | as expected |
| `healthBelow` with `opposite` and an unreadable number reads „… Zdrowie co najmniej” | program screen, computer | as expected |
| `awayFromCampfire` with an unreadable direction reads „… Ognisko tutaj: nie ma” | program screen, computer | as expected |
| `healthBelow` 30 with `opposite` is carried and reads „Zdrowie co najmniej 30 pkt” | program screen, computer | as expected |
| the same on the phone layout | program screen, phone | three „nie działa w tej wersji” lines, as expected |
| side observation | | nothing noticed |

**What I did not check:** a condition carried through a successor with a direction in the running game (no row exists; Slice 19 adds `itemAtLeast`, so this walk is left to it, with task point 8 for that condition); the look of the screen by screenshot (no change of look); a gone target on the screen (held by the unit tests).

## Choices

1. **Successor's direction and the document's own `opposite: true` turn each other** (two turns give the plain direction). Rejected: the successor's direction simply sets `opposite: true`. Cost if wrong: a document with `opposite: true` on a former kind that had one direction (`itemAtLeast`; the strict load never admits such a document) would be carried as „poniżej”. Slice 19 may want a test of that case.
2. A document `opposite` that is neither absent nor `true` is left as it is, so the check refuses it and the condition becomes a gone part. Rejected: turning it into a direction.
3. A successor's direction applies to conditions only, as D-549 words it; the type allows the field on a row of any catalogue. Rejected: a separate entry type per catalogue.
4. A condition whose kind is removed from the data gets no direction word, since no data holds one. A successor with a direction that ends in a removal names the removal alone.
5. **Changed expectation in an existing test:** „Puste — Szyja” became „Miejsce wyposażenia puste — Szyja” in `carried-programs.test.mjs`. Cause: the condition was renamed by what it checks (task, To do; Slice 10) and D-547 names an element as the player reads it; this slice adds the direction word.

## Other places that state what changed

Searched the files git lists (without `.the-way`) for `former-names.ts|formerIdentifier|FormerEntry` and for `` `became` ``, „stare → nowe”, „identyfikator, który zajął”.

- Changed: the header comment of `src/browser/sim/data/former-names.ts`, the comments of `former-names-lookup.ts`, the header of `tests/sim/former-names.test.mjs`.
- Named only, outside *Change*: `guidelines/coding-content-data.md:69-74` says what a `became` row gives and does not mention that a condition's row may name a direction.
- Unchanged and still true: `guidelines/coding-saved-game.md:153-156`, D-549 (`foundations/decisions.md:4634-4652`, already states the direction).
- **Repeat, named only:** the piece „word of the direction with its joint, from `directions`” stands in `src/browser/view/rule-sentence.ts:70-83` (`directionPiece`) and now in `conditionWords` of `src/browser/sim/carried-programs.ts`. The view file is outside *Change*. A merge would move it beside `conditionName` or `ConditionDef` in the simulation.

## Reaches beyond the dispatch

- `src/browser/sim/program-check.ts`, `checkCondition`: how `opposite` is admitted.
- `src/browser/view/rule-sentence.ts`, `directionPiece`: how the program's lines write a direction.
- `tests/sim/carried-versions.test.mjs`, by search: other callers of the lookup.
- `tests/browser/local-game.mjs`, `tests/browser/known-game.mjs` (head), `tests/sim/carried-document-33.mjs`: to run the walk.
- `.the-way/task-cycle/change/walkthrough.md`: the method of the walk.

## Working copies

- A worktree of the base at `.runs/executor-11/base`, for the foundation check: removed and pruned.
- Probe script, walk test, logs and outputs under `.runs/executor-11/` and `.runs/executor-11-*`: removed. No remainder.

## Unread material

`tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` were changed after reading only the passages around the version statements (found by search), not whole. Everything else the dispatch names was read.

## Searches not found or unclear

None.
