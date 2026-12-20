Status: done

# Fix report - findings I1, I2, I3 of the review of Slice 2

Commit: see `git log` of `task/odrzucony-zapis-bez-utraty`, the one after `776c0599` (message starts `fix: :bug: read the archetype`).
Files: `guidelines/testing.md` (+1), `guidelines/coding.md` (rule reworded), `src/browser/sim/saved-game.ts` (-3/+1 lines in `namesAbsentArchetype`), `tests/sim/document-checks.test.mjs` (+15 comment lines).

## Findings

- **I1 fixed.** Row `src/browser/sim/document-checks.ts` added to the table of "Trust boundaries" in `guidelines/testing.md`, right after the row of `previous-programs.ts`; it names `previous-save-programs-reader` and says the saved game's load reads through the same functions and its refusal is held by `save-version`. Why this invariant: its sentence is about exact keys, reading nothing besides what it must and throwing for no value a document can hold, which is what the direct cases of the shared functions test (inherited keys, own `__proto__`, holes, other prototypes, never throwing); `save-version` is about the version of the shape, which none of these cases tests, so no case carries it. All 15 cases of `tests/sim/document-checks.test.mjs` carry the line `// invariant: previous-save-programs-reader`. The cases were seen failing before the code (stub run, exit 1, in the first report). Evidence: foundation check shows only the 7 errors expected before (none new).
- **I2 fixed.** `namesAbsentArchetype` reads `ownData(character, "archetypeId")?.value`; the lenient `typeof ... === "object"` check stays. `rg -n getOwnPropertyDescriptor src/browser/sim/saved-game.ts` finds nothing now.
- **I3 fixed.** (a) The rule says the functions return a value, `undefined` or a logical result (`isPlainObject` and `hasExactKeys`). (b) The last sentence now forbids only a reader function that repeats a shared one, and says a check the shared file has only in part is added to it with a case; `entries` and the `revision` check in `savedDocument` stay local (neither repeats a shared function).

## Checks (command, exit)

- `npm test -- tests/sim/document-checks.test.mjs` 0; `npm test -- tests/sim/saved-game.test.mjs` 0; `npm test -- tests/sim/previous-programs.test.mjs` 0; `npm test -- tests/invariants/test_simulation_inputs.py` 0; `npm test -- tests/invariants/test_simulation_isolation.py` 0.
- `python -B .the-way/elements/common/foundation_check.py` 1: the same 7 expected errors (D-399 x4, D-386 x2, `over-limit-game-state` citation) and the listed `previous-save-slot` line; none new.
- `npx eslint` and `npx prettier --check` on the two code files: 0.
- Not run: the full gate (not mine); `test_mutation_test_selection.py` (nothing about the list changed).

## Own-work check

Requirement most likely unmet by the fix: the foundation check and the guideline agree on the new boundary file. Check: the foundation check run above sees the `invariant:` lines (no error about them) and the table row names an invariant whose tests are in the files; the table lists the pair only, as Slice 1 made it. I2: the `saved-game` tests (hostile documents, archetype refusal) pass, so the archetype pre-check admits what it admitted.

## Other places that state what changed

Searched `getOwnPropertyDescriptor` in `src/browser/sim/`: remaining hits are only in `document-checks.ts`. The reworded rule appears only in `guidelines/coding.md`; no other file quotes its sentences (`rg -U "wspólnymi\s+funkcjami"` over git files).

## Defects left uncorrected

none

## Unread material

none beyond the first report's list; `guidelines/testing.md` lines 155-215 read this time.

## Searches not found or unclear

none
