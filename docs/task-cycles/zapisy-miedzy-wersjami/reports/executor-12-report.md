# Executor report, slice 12: the reader of programs

**Status:** done with concerns

## Concerns

1. **Foundation entries, row 22 (D-441), has no `decision:` line in the new test.** The plan asks for it. Its subject, the new moment of making of a restored game, is nothing the reader of programs does, so a case here would only stand on the sentence and hold nothing. The slice that sets the moment has to carry the line.
2. **A gone target in a rule is capitalised: „Wytwórz — Tłuk”, while the task and D-547 write the example „Wytwórz — tłuk”.** I followed the rule „composed as the player reads that element today”: today's rule sentence writes `targetName(...)`. A trip position keeps the lower-case name, as the trip plan shows items. A raw identifier with no former row stays as it stands. Cost if wrong: one function (`targetWords` in `carried-programs.ts`) and two test expectations.

## Files and commits

Commit `cd177436` — feat: read the programs of an old saved game state, an element the game lacks kept as a gone part.

| File | added | removed |
|---|---|---|
| `src/browser/sim/carried-programs.ts` (new) | 384 | 0 |
| `src/browser/sim/carried-numbers.ts` (new) | 43 | 0 |
| `src/browser/sim/saved-game.ts` | 48 | 25 |
| `src/browser/sim/programs.ts` (outside *Change*) | 4 | 4 |
| `src/browser/sim/document-checks.ts` (outside *Change*) | 5 | 0 |
| `tests/sim/carried-programs.test.mjs` (new) | 409 | 0 |
| `tests/sim/document-checks.test.mjs` (outside *Change*) | 11 | 0 |
| `tests/sim/saved-game-archetypes.test.mjs` | 4 | 4 |
| `stryker.config.json` | 1 | 0 |
| `foundations/part_map.md` | 2 | 0 |

## Interface for later slices

- `carriedPrograms(list, counter, source?)` returns `{ programs, nextProgramId, lost, withGone, documentNumbers, listRead }`. `documentNumbers` is the set of numbers that a program kept from the document; a choice that names a number outside it is to be dropped. `listRead` is false where the document holds no list, so the carrying unit can name the part.
- `carried-numbers.ts`: `addedUpTo(held, more)`, `carriedNumbers(values, counter)` returns `{ numbers, stayed, next }` (usable for characters too).
- `saved-game.ts` exports `orNothing`, `integer`, `count`, `identity`, `givenName`, `piece`, `wear`, `gearSlot(value, slot)`, `skillEntry(value, id)`. `gearSlot` and `skillEntry` are taken out of `gear` and `characterSkills`, which call them; the tree agreement stays in `characterSkills`.
- `document-checks.ts` exports `ownField(value, key)`.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/carried-programs.test.mjs` on a stub of the reader (first run; the `saved-game-reader` case failed at its load assertion) | 1 |
| `npm test -- tests/sim/carried-programs.test.mjs` (15 pass) | 0 |
| `npm test -- tests/sim/saved-game.test.mjs` (80 pass) | 0 |
| `npm test -- tests/sim/document-checks.test.mjs` (16 pass) | 0 |
| `npm test -- tests/sim/saved-game-archetypes.test.mjs` (6 pass) | 0 |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `npx prettier --check`, `npx eslint` on the changed files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 |

The foundation check reports 48 errors, none in a file of this slice. The base `312462eb` reports 49; the one gone is `saved-game.ts:1682` (D-403). The first run after the change also showed three quotations of my test that did not begin a sentence; fixed before the commit.

Not run: the whole gate, a `progression` measurement, the mutation tool (the reviewer's).

## Own-work check

The requirement most at risk: a program is carried whole, so every element the game has today passes unchanged. A one-off probe built one program with all 96 actions with their targets and all 12 conditions, gave it to `carriedPrograms` and compared: identical, no gone part.

## Walk

The slice alters no behaviour a user sees: nothing calls the reader yet, and the load behaves as before (its tests pass unchanged).

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| `freeName` exported from `programs.ts` for the numbering of D-169 | a copy of it, or a made-up game state for `appendPrograms` | none; a mismatch with the plan's *Change* |
| `ownField` added to `document-checks.ts`, as the guideline „Checking a document from outside” asks | a private helper in the reader, repeated by the team reader | none; outside *Change* |
| No „envelope” function exported: the reader reads the name with `givenName` and the number with `identity`, one field at a time | exporting the exact-keys read of an entry, which would refuse an extra field the reader must pass over | one more export later |
| An element is checked with the strict checks on a cleaned copy: `checkAction`, and `checkStoredProgram` on a program holding that condition alone | exporting a condition check from `program-check.ts` | a small indirection |
| Damage to the structure of a program (identities, counters, group name, a missing list) loses the program; nothing is renumbered inside it | repairing rule and group numbers | a crafted or damaged program is lost where it could be kept |
| A value with an own `gone` is read as a stored gone part even beside a `kind`, as the program check reads it | reading `kind` first | none for documents the game writes |
| A name with white space around it counts as unreadable (`givenName`, the load's rule) | trimming it | a damaged name is replaced by „Program n” |
| A nameless program takes the first free „Program n” against the programs before it; a later real „Program 2” is then numbered | looking ahead at the later names | a rename in a damaged document only |

## Reaches beyond the dispatch

- `src/browser/sim/former-names-lookup.ts`, `element-words.ts`, `gone-parts.ts`, `action-targets.ts`, `data/former-names.ts`, `data/gear.ts`, `data/resources.ts`, `data/items.ts` (names): the units the reader composes.
- `src/browser/view/rule-sentence.ts`, `trip-editor.ts`, `trip-lines.ts`: how the player reads a target today (concern 2).
- The removed `previous-programs.ts` in commit `5cffabc4^`: the reader it replaces.
- `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md`, lines 1–200 (the passages named, and their surroundings).
- `.the-way/elements/part-map/skill/write.md`, `decide_entry.md`.

## Working copies

`.runs/executor-12/` held a detached worktree `base` of `312462eb` for the foundation check, removed with `git worktree remove --force` and `git worktree prune`, and the edit scripts, the probe and logs. The whole directory is removed.

## Other places that state what changed

Searched: `previous-programs`, `D-403`, `program-check.ts`, `document-checks.ts`, `pulled program`, `appendPrograms`. Changed: the D-403 citation at `saved-game.ts:1682` (now D-213) and the doc comment of `freeName`. Named only, all outside *Change*:

- `guidelines/coding-saved-game.md:72` and `:98` cite the withdrawn D-403.
- `guidelines/testing.md`, table of trust boundaries (about line 195): still has the row of `previous-programs.ts` and no row for `carried-numbers.ts` and `carried-programs.ts`.
- `guidelines/coding.md:362` and `:373`: the rule on checking a document still speaks of `previous-programs.ts`.
- `guidelines/coding-simulation-module.md`, table „Files of this kind”: the two new files are not listed (nor are `element-words.ts`, `gone-parts.ts`, `former-names-lookup.ts`).
- `src/browser/sim/programs.ts:231` `appendPrograms` (doc: programs of a previous save) is now called only by `balance/campaign.mjs:193` and a test; its comment and the „as a pulled program is named” at `:256` speak of the removed pull.
- Remark #231-14: the D-206 quotations the plan names at lines 52, 97 and 112 of `saved-game-archetypes.test.mjs` were already removed by `93f757ab`; only the name and comment of the version 24 case changed here.

## Unread material

- `foundations/part_map.md:30-48`: read whole. `spec.md` passages named: read.
- `src/browser/sim/types.ts`, `saved-game.ts`: read in part (`types.ts` the program types; `saved-game.ts` lines 1–860 and around 1680, changed by search and replace).
- `guidelines/coding.md`, `testing.md`, `coding-simulation-module.md`, `coding-saved-game.md`: read whole.
- `foundations/decisions.md` D-169, D-442, D-213, D-441, D-547, D-549, the invariant and the glossary entry: read at the ranges given.

## Searches not found or unclear

- The handoff's range „simulation: not found in the worktree”: the part map entry was found under `## simulation` in `foundations/part_map.md`.

## Fix of review finding I1

**Status:** done. Only I1; the Minor findings stay for a later step.

- New case in `tests/sim/carried-programs.test.mjs` (`saved-game-reader`): a condition 100000 lists deep costs its program, the reader throws nothing and the load accepts the result. Product code is unchanged.
- `npm test -- tests/sim/carried-programs.test.mjs` with the guard `if (depth > CONDITION_DEPTH_BOUND) unkept();` removed: exit 1, 15 pass, 1 fail, the new case, `RangeError: Maximum call stack size exceeded`.
- The same command with the guard restored (`git checkout` of `carried-programs.ts`): exit 0, 16 pass.
- `npx prettier --check` and `npx eslint` on the test file: exit 0.
- Working copies: none; a log under `.runs/` was removed. No process left running.
- Other places that state what changed: none.
