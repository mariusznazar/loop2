# Executor report — slice 21: the words of the notice after carrying

**Status:** done

## Commits and files

- Commit `25175830` on `task/zapisy-miedzy-wersjami` — `feat: :sparkles: make the sentences of the notice above a carried game from its report`. Not pushed.
- `src/browser/view/carried-notice.ts` — new, +67 lines.
- `tests/view/carried-notice.test.mjs` — new, +161 lines.

No existing file was changed. Nothing was pushed, and no working copy was made (no worktree, clone or copy of the agent's own). Test and tool output went to the session scratchpad only, not to the repository.

## What the module does

`carriedNotice(report: CarryingReport): string[]` takes the report type of `src/browser/sim/carried-save.ts` and returns the sentences in D-96's order:

1. `Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.`, or `Zapis był uszkodzony. Gra wczytała z niego to, co się dało.` when `rescued`.
2. `Trwające wyprawy i pętle zostały zakończone.` when `outingEnded`.
3. `Drzewa z oddanymi punktami: {drzewo} ({postać}).` when any tree was emptied.
4. `Przepadło: {lista}.` when anything is lost. Items read `tłuk × 2`; a skill or a branch reads `umiejętność {name} ({of})` / `gałąź {name} ({of})`; a character `postać {name}`; a map `mapa {name}`; a discovery `odkrycie {name}`; a program `program {name}`; an unreadable part `część {name}, której nie dało się odczytać`, with `{name}` the screen name of the part.
5. `Programy z elementami, które nie działają w tej wersji: {lista}.` when any program holds a gone part.
6. `Niezapisane zmiany z wyprawy zapisano jako program „{nazwa}”.` when `keptProgram` is not null.

A report with nothing lost gives sentence 1 alone. Names are returned as plain strings; nothing is escaped or marked up.

## Choices made (the task and spec left these open)

- **Wording of sentence 6** (the program kept from a run's copy). No decision gives words for it; the spec leaves it to the maker. Rejected: a longer sentence that also explains the copy and the program's name. Cost if wrong: one constant to reword.
- **Fallback words for an unreadable part** in „Przepadło” (`część {name}, której nie dało się odczytać`). Left to the maker by the spec. Cost if wrong: one `switch` arm.
- **Wording of the other loss kinds** (`postać`, `mapa`, `odkrycie`, `program`, `gałąź`) is mine; D-96 names only the examples of items and skills. Cost if wrong: one `switch` arm each.
- **Several emptied trees** go into one sentence, comma-separated. D-545 quotes the singular form; I read the plural „Drzewa” as a list. Rejected: one sentence per tree. Cost if wrong: the tree branch changes to a `map`.
- **Order of the losses** is the order the report gives (the reader already orders them by kind). The view does not sort them again, so there is no second copy of the kind order in the view.
- **Items always show `× n`**, including 1, as D-96's template has it.
- **The function returns sentences, not elements.** Slice 22 renders them; the notice is not yet on the page.

## Checks

| Check | Command | Result |
|---|---|---|
| Prettier, first run | `npx prettier --check src/browser/view/carried-notice.ts tests/view/carried-notice.test.mjs` | exit 1 (formatting only) |
| Prettier, after `--write` on the two files | same command | exit 0 |
| ESLint, no fix | `npx eslint src/browser/view/carried-notice.ts tests/view/carried-notice.test.mjs` | exit 0 |
| Focused test | `npm test -- tests/view/carried-notice.test.mjs` | exit 0, 9 of 9 pass |
| Invariant break for the Slice 20 test | `FIRST_CARRIED_VERSION` changed 24 → 25 in `src/browser/sim/carried-save.ts`, then `npm test -- tests/sim/carried-versions.test.mjs` | exit 1; 5 of 8 fail; the first failure has `actual: 'tooOld'` where the carried kind was expected |
| Restore | `git checkout -- src/browser/sim/carried-save.ts` (file had no change of mine; `git status` before it showed only my two files) | file back at `FIRST_CARRIED_VERSION = 24` |
| Same test after restore | `npm test -- tests/sim/carried-versions.test.mjs` | exit 0, 8 of 8 pass |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | exit 1, 39 errors; none names `carried-notice.ts` or `carried-notice.test.mjs` |

The foundation errors that stand are in other files and not in this slice's *Change*: `guidelines/*.md` and `src/server/account-routes.ts` (withdrawn decisions D-401, D-403, a withdrawn invariant), `tests/sim/carried-trees.test.mjs`, `tests/view/gone-part-*.test.mjs`, `tests/view/page-saved-game.test.mjs`, `tests/view/page-screens-by-address.test.mjs`, `tests/view/previous-save.test.mjs`, `tests/view/saved-game-controls.test.mjs` (quotations of D-96, D-206, D-402, D-507, D-545, D-547, D-181, D-286 that do not match), and `foundations/invariants.md:987` and `:1187`. I did not check whether these stand on the base commit.

Not run: the whole gate (`npm test` with no file), as the handoff forbids. No full `progression` measurement.

## The test and its decision line

The test file holds `// decision: D-96 "..."` lines, one per quotation of D-96's *Decision*, placed above the tests that hold those sentences. The notice's words and the order are D-96's binding sentences; the test writes every expected value out by hand, and each report is written out by hand, not taken from the view.

The sentence 6 test has no decision line: its wording is not in D-96.

## Own-work check (section 3)

- **Requirement:** only true sentences, in D-96's order; the first sentence alone for a report with nothing lost; a lost part named under „Przepadło”.
- **Checks:** the tests named "a report with nothing lost gives the first sentence alone", "every kind of loss is named under „Przepadło”, a part by the name of its place on the screen", and "a full notice gives its sentences in the order of D-96". Mental mutation: a missing `lost.length > 0` guard would print `Przepadło: .` and the first test catches it; a missing `rescued` branch fails the rescue test; a dropped `outingEnded` fails the outings test; a wrong join of trees fails the tree test.
- **Result:** all pass.

## Test-first

Not followed for the module and its tests. I wrote the module and the test file together and saw the test pass on its first run; I did not see the new tests fail before the module existed. The invariant break was done on the Slice 20 test, as the handoff asked.

## Reaches beyond the dispatch (section 1)

- Read `guidelines/styleguide-browser-view.md` in full, in two parts (lines 1–905 and 906–1765), as the handoff names it whole.
- Read `src/browser/sim/carried-save.ts` in full (808 lines) to get `CarryingReport`; the handoff asked for the type only. Also grepped the types `EmptiedTree` in `src/browser/sim/carried-trees.ts` and `LostThing`/`LostKind` in `src/browser/sim/carried-team.ts`.
- Read `foundations/decisions.md` 3130–3161 (D-96 whole, plus the start of D-97); grepped the headings of D-401, D-402 but did not read D-402.
- Read `tests/view/previous-save.test.mjs` (first 60 lines) and `tests/sim/carried-versions.test.mjs` (first 70 lines) for the test style and the invariant break.
- Grepped `.the-way/elements/decisions/template.md` for the `decision:` line format.
- Read the global rule files `the author's private rule file scripts` and `the author's private rule file git`. A personal hook blocked two Bash calls until they were read; the calls were then repeated unchanged.

## Unread material

- `foundations/decisions.md` D-402 body (only its heading was grepped). It concerns the reset, not the notice.
- The rest of the spec, task and plan: the handoff's copied passages were used; I did not open `spec.md`, `task.md` or the plan.
- `src/browser/sim/carried-documents.mjs` and the other carried-save tests were not read.

## Other places that state what changed

- Searched for: any existing text of the notice's sentences in the repository (`Gra ma nową wersję`, `Trwające wyprawy`, `Przepadło`, `Drzewa z oddanymi punktami`). Found the sentences in `foundations/decisions.md` (D-96, the source), and in no product file before this slice.
- Changed: none outside the two new files.
- Named, not changed: none.

## Searches not found or unclear

- `src/browser/view/carried-notice.ts`, the file named in *Change*, did not exist; I created it as the slice's *Change* says.
- The handoff's `spec.md` and `task.md` passages describe the Q15 notice's words only as a requirement, not as text; the sentence 6 wording above is mine.

## Defects left uncorrected

None were met within this slice's scope. The foundation errors listed above belong to other files and I did not look into them further.

## Working copies

None made. Scratch output of the test and foundation runs sits in `the session's scratch directory` (`notice-run1.txt`, `versions-broken.txt`, `versions-restored.txt`, `foundation.txt`). No background process was started; none is running.
