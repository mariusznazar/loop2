PASS a7240d9fd4e09eddc6daa89b7c6f0af5d4d69cef

# Review of slice 8, range `c0276c41..a7240d9f`

No blocking finding. The program check takes `opposite: true` on the eleven kinds with two directions, refuses it on `always` and `itemAtLeast`, and refuses every other value. This holds for an edit, for the strict load and for the reader of older saves.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **The guideline's list of optional keys is out of date.** `guidelines/coding-saved-game.md:92`.
   - What is wrong: it says the strict load requires every key, and that only `enchantment`, `madeHere`, `creatureEffects` and `power` are optional. A condition of a program now has the optional key `opposite`, which the guideline names nowhere.
   - Why it matters: the next author of a change of the saved shape reads this file as the contract of the load, and would take a condition's `opposite` for a foreign key or miss it.
   - Evidence: `src/browser/sim/program-check.ts:302` admits a condition with and without the key. A search for `opposite` in `guidelines/` finds nothing. The author's report does not name the place.
   - The file is outside the slice's *Change*, so the fix can go with the step that corrects guidelines.

2. **A gone condition with a second direction gets the words of the first.** `src/browser/sim/carried-programs.ts:230` (`conditionWords`).
   - What is wrong: the element now carries `opposite`, but the name does not read it. `{ kind: "itemBelow", item: "noItem", value: 3, opposite: true }` becomes the gone part „Zapas poniżej 3 szt. · noItem”, though the rule said „co najmniej”.
   - Why it matters: the player would read the reverse of the rule they wrote. It needs a reversed condition whose target or kind is gone from the data; no control writes the key yet, so no saved game of a player is affected today. It must be closed before the task ends.
   - Evidence: the line `{"gone": ...}` printed by `reports/review-slice-8-probe.mjs`. The author's report names this under "For a later slice"; Slice 11 changes this reader.

## The change outside *Change*

`src/browser/sim/carried-programs.ts` is needed here. Without it the reader drops `opposite` silently and gives the reversed rule back in its first direction, against `guidelines/coding-saved-game.md`, step 2 of a change of the shape, and `carried-fields.test.mjs` would fail. With the key passing taken out, the slice's new test fails too (below). The key is passed as read and the program check judges it; a wrong value makes a gone part and no exception. Actions pass through the same function, but the program check builds an action anew, so the key never reaches a carried action.

## Declined to judge

- `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` failing on the number 33: the plan leaves them to Slice 11.
- The faults, the revealing and the names of conditions (`rule-conditions.ts`, `rule-faults.ts`, `understanding.ts`, `combat-line.ts`) not reading `opposite`: later parts of the task, and no control writes the key yet.
- The 68 errors of the foundation check: none names a file of this slice.

## Checks

| Check | Result |
| --- | --- |
| `heavy.py -- npm run typecheck` | exit 0 |
| `heavy.py -- npm test -- tests/sim/condition-direction-check.test.mjs` | exit 0 |
| the same with `program-closed-lists.test.mjs` | exit 0 |
| the same with `saved-game.test.mjs` | exit 0, 59 s |
| the same with `carried-versions.test.mjs` | exit 0 |
| the same with `carried-save.test.mjs` | exit 0, 102 s |
| the same with `carried-fields.test.mjs` | exit 0, 256 s |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 68 errors, each about a quotation, none in a file of this slice; not run on the base |
| `node reports/review-slice-8-probe.mjs` | exit 0, 0 bad |
| Faults put in a copy of the built game (`reports/review-slice-8-mutations.mjs`, run from the removed working directory two levels under the root) | the new test passes unchanged and fails on each of the 5 faults |
| `DOCUMENT_OF_33` against `DOCUMENT` of the fixture at `c0276c41`, by deep equality and by JSON text | identical |

- **Hostile input (the probe).** Seven conditions, among them the kinds `__proto__` and `constructor`, each with eleven values of `opposite` (an object whose `toString` throws, a symbol, a big integer and `undefined` among them), alone and in a list, in documents of versions 34 and 33. The load and the reader never threw, the load took only the valid ones, and the load accepted the save of every carried game. The key on a list and on an action is refused by the load, and so is a condition that only inherits it.
- **Faults:** the key dropped by the check; the refusal of one-direction kinds removed; the refusal of values removed; any truthy value taken; the key dropped by the reader.
- **Invariant tests changed:** `carried-versions.test.mjs` (`save-version`, `saved-game-reader`) gains version 33 and loses nothing; the new `condition-direction-check.test.mjs` carries both marks and was seen failing.
- **Walk:** the author's judgment that nothing a player sees changes, other than an older save being carried, agrees with the change.
- **Not run:** the full suite and the full gate (CI, by the limits of the session) and the mutation tool (the review of the whole change).

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `src/browser/sim/saved-game.ts` (`program`, `matches`), `document-checks.ts` (`ownField`), `programs.ts` (comparisons of rules), `program.ts` (`conditionHolds`), `data/conditions.ts` (`directions`): the callers and the data the new key passes through.
- A search of `src`, `tests`, `guidelines`, `foundations` and `.claude/skills` for the version numbers and for `opposite`: other places that state what changed.

## Working copies

`.runs/review-slice-8` held logs, scripts and a copy of the built simulation. Removed. No worktree or clone was made.

**Unread material:** none.

**Searches not found or unclear:** none.
