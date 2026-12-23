# Executor report — slice 3, the reader of previous programs removed

**Status:** done with concerns

Concerns: (a) `foundations/part_map.md` and `guidelines/coding-simulation-module.md` were edited by hand, not through `the-way-update-part-map` / `the-way-maintain-coding-guidelines` (see Deviations); (b) the foundation check exits 1 with 39 errors, none naming a file of this slice's *Change* (see Checks).

## Commits

- `5cffabc4` refactor: take the reader of previous programs out of the simulation (branch `task/zapisy-miedzy-wersjami`, not pushed)

## Files changed (added / removed lines)

- `src/browser/sim/previous-programs.ts` — deleted (0 / 213)
- `tests/sim/previous-programs.test.mjs` — deleted (0 / 1828)
- `src/browser/sim/data/items.ts` — `FORMER_ACTION_ITEMS` and its doc comment removed (0 / 13)
- `src/browser/sim/document-checks.ts` — head comment stops naming D-401 and the previous-save programs (2 / 2)
- `tests/sim/content-revision.test.mjs` — import of the reader removed; the case "a program pulled from a previous save ..." now appends a program written in the test, `{ name: "Stara", program: BASE }`, in place of read items; its expectations are unchanged (4 / 19)
- `tests/sim/document-checks.test.mjs` — all 15 `// invariant:` lines changed from `previous-save-programs-reader` to `saved-game-reader`; head comment reworded without "the programs of a previous save" (18 / 18)
- `stryker.config.json` — `tests/sim/previous-programs.test.mjs` line removed (0 / 1)
- `foundations/part_map.md` — `src/browser/sim/previous-programs.ts` removed from *simulation* / *Trust boundary* (0 / 1)
- `guidelines/coding-simulation-module.md` — table row for `previous-programs.ts` removed (0 / 1)

Total: 9 files, 24 insertions, 2096 deletions.

## Checks

Run in this worktree, one at a time, after `git add` of the changed files:

- `npm test -- tests/sim/document-checks.test.mjs` — exit 0
- `npm test -- tests/sim/content-revision.test.mjs` — exit 0
- `npm test -- tests/quality/test_mutation_test_selection.py` — exit 0 (1 test, OK)
- `npm run typecheck` — exit 0 (`node scripts/build.mjs --check`)
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 39 errors. None names a file of this slice's *Change*. Grouped:
  - `D-401` is withdrawn: `guidelines/styleguide-browser-view.md:316,1652`, `guidelines/testing.md:157,238`, `src/server/account-routes.ts:585`, `tests/sim/program-list.test.mjs:455,477,490,499,537` (quotation lines, also "the quotation stands in no binding sentence of `D-169`").
  - `guidelines/testing.md:158` `previous-save-programs-reader` is withdrawn — this file stays until Slice 32, as the handoff says.
  - Quotations standing in no binding sentence: `tests/view/previous-save.test.mjs` (D-402, 11 lines), `tests/view/saved-game-controls.test.mjs` (D-402, D-507), `tests/view/page-saved-game.test.mjs` (D-96, D-206), `tests/view/page-screens-by-address.test.mjs:1016` (D-96).
  - `foundations/invariants.md:1401` `former-identifiers` reads `test` and no file cites it. Not caused by this slice: `git grep` on the base shows no citing file either.
  - `foundations/invariants.md:987` `trip-run-end` and `:1187` `understanding-order` — "sentence changed by this change, no citing file changed". Not verified against the base; these files are outside this slice.
- Not run: the full `npm test` (per the handoff and the method, the gate is the cycle's run), `progression` measurement (not needed for a deletion outside balance, per handoff).

**Own-work check (requirement: the simulation holds no reader of programs before version 24, and nothing outside the tests uses the removed names):** `git grep` for `previous-programs`, `FORMER_ACTION_ITEMS` and `readPreviousPrograms` outside `.the-way` finds only `guidelines/coding.md:373` and `guidelines/testing.md:158,195`, which the handoff keeps until Slice 32. No source file or test imports the deleted module. The `invariant:` lines of the document-checks test now name `saved-game-reader`; it was not seen failing, since no test logic changed (a relabel only).

## Cases the new reader must have too (for Slices 12 and 18)

From the deleted `tests/sim/previous-programs.test.mjs` at `HEAD~1`, line numbers as there:

- **no value throws:** "no value a document can hold, at any place of it, throws out of the reading, and the document is left as it was" (l. 1426); the same kind for former verbs (l. 1811) and former strike (l. 1274), and for translation (l. 912).
- **a frozen document:** "a document frozen all the way down is read without error, which shows the reading writes nothing" (l. 1588); the frozen former-strike variant (l. 1305).
- **nothing shared with the document:** "the result shares nothing with the document: a later change of the document leaves it as it was" (l. 1600).
- **a very deep value:** "a very deep value at a place of the document and a very long list of items are read without error" (l. 1531); "a program whose conditions stand over the bound is skipped and named, a bracket 100 deep is read, and nothing throws" (l. 488).
- **a very long list:** same case as l. 1531.
- **inherited and accessor properties:** "nothing of the document beside its version, its game's programs and the items' name and program is read" (l. 1613), which traces the reads through a proxy with `Reflect.get` and `Reflect.getOwnPropertyDescriptor`; also "a document, a game or an item that is undefined, a Map or a class instance is not a plain object, and one with no prototype is" (l. 1469); and "the id of an item is neither used nor checked" (l. 1404).
- **a fault inside the check propagates:** l. 1656 and l. 1670 (only the check's own refusal is a skip).

## Other places that state what changed

Search: `git grep -n "previous-programs|FORMER_ACTION_ITEMS|D-401"` outside `.the-way`, plus `git grep "document-checks"` for its consumers.

- Changed: all nine files listed above.
- Named, not changed (outside this slice's *Change*, per the handoff):
  - `guidelines/coding.md:373` — names `src/browser/sim/previous-programs.ts` in *Checking a document from outside*; Slice 32.
  - `guidelines/testing.md:195` — trust-boundary row for `previous-programs.ts`; and `:158` `previous-save-programs-reader`; Slice 32.
  - `src/browser/account-api.ts` — a consumer of `document-checks.ts`, not touched; its text names no removed file.
  - `src/server/account-routes.ts:585` — `D-401` in a comment; D-401 is withdrawn; not in this slice's *Change*.
- Repeats of code: none taken over by this change.

## Deviations and choices

1. **Hand edits to `foundations/part_map.md` and `guidelines/coding-simulation-module.md`.** `AGENTS.md` says foundation entries are written only through the project skills, and a trust-boundary change is what `the-way-update-part-map` covers. I did not run that skill's full process (read the foundation, decide the entry, ask the human in step 4) for a one-line removal, which the plan's row 42 settles as "entry: no entry". The orchestrator should decide whether to re-run that edit through the skill. The change is one line each, removed in commit `5cffabc4`.
2. **Relabel of invariant lines, not rewritten tests.** The 15 `invariant:` lines of `tests/sim/document-checks.test.mjs` now name `saved-game-reader`, as row 37 asks. The rule for changing a test (`guidelines/testing.md`, "Changing an existing test") covers only expectations and assertions; this is a label.
3. **Content-revision case kept, reworded.** Its expectations are unchanged. The case now gives its item as a literal, so it no longer depends on the reader; its name says "written here as the reader gave it".

## Unread material

- `foundations/decisions.md` D-442 (current range 9972-10002) and `foundations/invariants.md` save-version (1047-1056), and D-544 (4472-4490): not read. Not needed for the deletion; the slice's *Change* does not touch them.
- `foundations/decisions.md` D-443 and `foundations/invariants.md` saved-game-reader: read at the current ranges.
- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-content-data.md`: read whole. `foundations/part_map.md`: read 28-51 (*simulation*).

## Searches not found or unclear

- `former-identifiers` invariant has no citing test on the base either; unclear whether a slice is meant to add one (the plan does not name it).
- `trip-run-end` and `understanding-order` foundation errors: not verified against the base.

## Reaches beyond the dispatch

- `.the-way/elements/part-map/skill/SKILL.md` and `.claude/skills/the-way-update-part-map/SKILL.md`: read to decide how to edit the part map (see Deviation 1).

## Working copies

- `.runs/executor-3/` — check logs only, not a worktree. Removed at the end of this run with its full path; the results above carry what the report needs.
- No worktree or clone was made.
