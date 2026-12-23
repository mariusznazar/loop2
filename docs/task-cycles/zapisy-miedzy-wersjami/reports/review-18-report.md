FAIL d728b0557033d97b6474a7e2f548e6963b4de3d5

# Review of slice 18, range 1c988ff1..d728b055

One Important finding blocks. Four are Minor.

## Critical

None.

## Important

### 1. Every save of version 24 is told that „Wiedza” was lost, though nothing of it was

- **Place:** `src/browser/sim/carried-save.ts:521` (`if (list === undefined) found.read = false;` in `discovered`), used at `:734` (`unread.add("understanding")`).
- **What is wrong:** `discovered` walks six lists of the Understanding and marks the whole part unreadable when any one is not a list. The list `archetypes` came with version 25 (commit `0b7b33d4`), so no document of version 24 has it. Each one is reported with `{kind: "part", name: "Wiedza", count: 1}` under the losses.
- **Why it matters:** version 24 is the first carried version and the one the task exists for (Q2: the author's own game). All five lists it holds are carried, and the archetypes are completed from the characters and a new game. So the notice says „Przepadło: Wiedza” for something that was kept whole. D-206 has the reader name what was lost. The spec lets a missing field touch only its own part, and names a whole part only where the whole part is unreadable.
- **Evidence:** the full documents of version 24 from `tests/sim/saved-game.test.mjs` before `0b7b33d4`, both with and without a manual run, carried: each gives that one loss and no other. `reports/review-18-probe.mjs`, line „1 lost”, shows it on a cut-down document.
- **Why the tests miss it:** `older()` puts version 25 on a document of today's shape, and the only version-24 case (`:178` of the test) checks just the kind of the answer.
- **Fix to consider:** a list that a document of its version never had is no loss. A case with a document of the true shape of version 24 should pin an empty `lost`.

Contradiction: yes — D-206 ("names to the player what was lost"); Settlements to record, row 1

## Minor

### 2. A manual run whose end cannot be read names as lost gear its character still wears

- **Place:** `src/browser/sim/carried-save.ts` `readOutings`, the filter that lets every item through for `fate === "unreadable"`, over `heldNames` of `src/browser/sim/carried-outings.ts:319`. `teamBesideOutings` does not take the run's gear off the character for this fate.
- **What is wrong:** the character keeps its own gear, and the same gear held by the run is listed as lost. Probe line 2: Ala holds the stick in her hand and the „nosidło ze skóry” on her back, and the notice names 11 „patyk” (10 of the backpack and the one in her hand) and one „nosidło ze skóry”. An unknown item on both is counted twice. The test at "a run whose end cannot be read names what it held with the counts" pins the wrong 11.
- **Why Minor:** it needs a run with a key `death` or `completion` missing, which no version from 24 on writes. Only the notice is wrong; no goods are lost or doubled.
- **Fix to consider:** name only the backpack, and gear of the run the character does not hold.

### 3. No test shows that a settled end is not settled a second time

- **Place:** `src/browser/sim/carried-save.ts:155` (`if (end.settled) return "over"`).
- The mutant `end.settled` => `false` survives every case; the sweep checks only for throws and cannot catch it. With it, a settled death would spend another use of the resurrection, and a settled completion give one more back, against D-546. The code is right today: I measured uses 2 -> 2 for both settled ends, 2 -> 3 for the unsettled death and 2 -> 1 for the unsettled completion. The two cases with settled ends could also assert `resurrectionUsesSpent`.

### 4. Other real gaps the mutation run shows

- `:710` `lastUsedPrograms`: nothing shows that a valid last used program is kept; the only case expects `{}`.
- `:683`, `:688`: nothing shows that a counter of the document above the numbers in use is kept.
- `:745`: a manual run going on with no loop beside it is never checked for `outingEnded`.
- `:536`: `at < seen` can be turned into `at >= seen`, because the case has as many still held entries before the bound as after it.
- `:189` `ownerPlace`: no case has a loop of a second character with gear of a gone slot.

The test of the fields that the spec plans may close the first three.

### 5. The length of the sweep

The case of the invariant took 115 s here (the executor read about 65 s), in one thread. Each surviving mutant of this file pays it again in a Stryker run with the repository's configuration. The spared tiles are a sound cut, since the reader opens none.

## Declined to judge

- The lost practice of an outing is not named: settled, ruling A6.
- A loop whose owner cannot be told, by an unreadable or repeated number of a character, leaves its gear on that character and in the chest too. The executor names it. It needs a damaged document, and nothing in it says whose the gear is.
- `guidelines/coding-saved-game.md`, `guidelines/coding.md` and `guidelines/testing.md` lack the reader's files or still name `previous-programs.ts`: outside this slice's *Change*.
- A lost element of the list of characters that is no object is named „nieczytelny przedmiot”: from the slice of the team.

## Mutation run

Stryker 746 mutants on the slice's lines: 651 killed, 85 survived, 10 not covered; 87 %. The sweep was cut from the test for this run, so survivors that only make the reader throw or be refused are the sweep's (guards of `typeof`, `isPlainObject`, `run === undefined`, `:667`, the "no cov" lines). The rest besides findings 3 and 4 are equivalent (empty default lists filled with a text the checks drop, the names of internal fates, numbers below zero for unlisted characters) or not worth pinning (a part's name, a branch's `of`).

## Checks

| Check | Result |
| --- | --- |
| `npm test -- tests/sim/carried-save.test.mjs` | 0, 34 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0, 80 pass |
| `npm test -- tests/sim/carried-team.test.mjs` | 0, 25 pass |
| `npm test -- tests/sim/carried-outings.test.mjs` | 0, 21 pass |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1; no report names a file of this slice |
| The moved fixtures compared line by line with the old test file | only `export`, imports and the layout of `SEEN` differ; no expectation changed |
| Crafted input: 23,849 documents of versions 24 and 26, one to five places replaced, removed, added or swapped, compared before and after | no throw, no refusal at the last gate, no document changed |
| Goods counted before and after, 20,000 documents with random gear, gone slots, changed slots, lost archetypes and full chests | every item on a character, in the chest or named as lost, none doubled; with damaged or repeated numbers of characters some are doubled or dropped (Declined to judge) |
| Settled and unsettled ends, uses of the resurrection | as D-546 gives |

The two crafted-input runs are in `reports/review-18-fuzz.mjs`; it read the version-24 documents from a file in my directory, now removed. No check ran longer than 15 minutes. Not run: the whole gate and `progression`, as the handoff has it.

The executor's walk says no behaviour a user sees changes; right, no page code calls the entry yet. Changed invariant tests: none changed, `saved-game-reader` gains its test. No reserved choice is taken, and no code made for a test's input was found.

## Reaches beyond the dispatch

- `git show 0b7b33d4` and the test file before it: the true shape of version 24.
- `task.md` and `spec.md`, a search for "24" only: which version-24 document the task means.
- `src/browser/sim/gear.ts` `teamAtRunEnd`, `resurrection.ts`, `kept-copy.ts`, `carried-trees.ts`, `completed-understanding.ts`, `closed-outings.ts`: the contracts the entry joins.

## Working copies

`.runs/review-18`, with a worktree of the head commit in `wt`: removed, `git worktree prune` run.

## Unread material

- `guidelines/testing.md`: some rows of the table of access rights and of the recipes cut at the end of long lines; `tests/sim/saved-game-fixture.mjs`: its structure and the comparison, not each value.

## Searches not found or unclear

None.

# Review of the fix of finding 1, range d728b055..98cb893a

PASS 98cb893a06c7a2f8669a2f819741dec59b30399a

- **Finding 1: fixed.** Both full documents of version 24, taken again from the test file before `0b7b33d4`, are carried with an empty `lost`; before the fix each named „Wiedza”. `review-18-probe.mjs` gives `1 lost: []`.
- **The frozen file is the version-24 shape.** `tests/sim/saved-game-version-24.json` is deeply equal to `DOCUMENT` and `HEADQUARTERS` of that test file, at a commit where `SAVED_GAME_VERSION` is 24 and the strict load's own test used them.
- **No real loss is silent now.** I put each of the six lists as absent, null and a number, under versions 24, 25 and 26 (54 documents). „Wiedza” is named in all but one: `archetypes` absent under version 24, the case the fix is for. The new cases pin the neighbours of that case. `rescued` still means the current version.
- **New findings:** none. Findings 2 to 5 (Minor) stand as they were; the fix does not touch them.

Checks: `npm test -- tests/sim/carried-save.test.mjs` 0 (36 pass, 86 s); `npm test -- tests/quality/test_function_and_file_size.py` 0; Prettier and ESLint on the two changed code files 0; `foundation_check.py` names no file of the fix. No mutation run, as dispatched. No separate fix report was named or found; the diff and the commit were read.

Working copy: `.runs/review-18`, removed.
