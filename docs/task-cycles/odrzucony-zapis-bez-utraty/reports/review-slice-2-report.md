FAIL 776c0599beecd9b48d916acae6c93ca535099e85

# Review - Slice 2, one set of checking functions (review-change)

Range `9428641d6de095259105134d490152efd9a9ae52..776c0599` (one commit, `776c0599`), worktree
`the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, `git rev-parse HEAD` =
`776c0599beecd9b48d916acae6c93ca535099e85` as dispatched. `.the-way` at the pinned
`fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`.

Summary: the move itself is correct. The four functions in `document-checks.ts` have the same bodies
as the copies they replace. `action` reads the same action as before, and `matches` still refuses a
foreign key; probes confirm both. The tests of the new file catch the mutations that matter. What
blocks is around the move. The new trust-boundary file has no row and no invariant under the testing
rule "Trust boundaries". `saved-game.ts` keeps one inline copy of `ownData`. The coding rule this
slice writes says things the code does not do.

## Findings

### Important

**I1 - `foundations/part_map.md:67` with `guidelines/testing.md:162-209`: the new trust-boundary file has no rule row and no test marked with an invariant.**
The slice adds `src/browser/sim/document-checks.ts` to the trust boundary of `simulation`. The
binding rule "Trust boundaries" of `guidelines/testing.md` says, at lines 162-164: „Każda granica
zaufania z mapy części ma regułę odmowy i przynajmniej jeden stały test sprawdzający odmowę
bezpośrednio, oznaczony niezmiennikiem i raz widziany z porażką”. At lines 171-173 it says the table
pairs each boundary of the map with its invariant („tabela zostaje parą granicy i niezmiennika”).
The table (lines 189-209) has rows for `saved-game.ts` (`save-version`) and `previous-programs.ts`
(`previous-save-programs-reader`), and none for `document-checks.ts`. The new
`tests/sim/document-checks.test.mjs` holds no `invariant:` line (whole file read, 151 lines). No
invariant in `foundations/invariants.md` names the file.
No check sees this: the foundation check and the focused tests pass. The rule itself says that the
completeness of the control depends on the map (line 166), so the gap stays invisible to every later
review that trusts the table.
The plan mandated it: no slice of `plan.md` touches the testing table for this file. The `### Slice`
headings and every mention of `document-checks` were searched, at plan lines 67-122, 227, 521-531.
So this is a defect the plan mandates.
Fix, for the orchestrator to settle: add a row `src/browser/sim/document-checks.ts` to the table,
naming the invariants that hold it through its readers (`save-version`,
`previous-save-programs-reader`), and mark the direct tests of `tests/sim/document-checks.test.mjs`
with the `invariant:` line of the invariant each holds. Alternatively, record an invariant of its own
through `the-way-record-invariant`.
Evidence: `rg -n "document-checks" guidelines/testing.md` finds nothing. The test file has no
`invariant:`.
Contradiction: no

**I2 - `src/browser/sim/saved-game.ts:2007-2011` (`namesAbsentArchetype`): an inline copy of `ownData` stays in the reader.**
```ts
const archetypeId =
  typeof character === "object" && character !== null
    ? (Object.getOwnPropertyDescriptor(character, "archetypeId")
        ?.value as unknown)
    : undefined;
```
This is the body of `ownData` written out in place: an own data key, where an accessor or a missing
key gives `undefined`. It stood at the base (`9428641d:src/browser/sim/saved-game.ts:2008`) and the
slice left it. Choice 4 of the plan, given word for word in the slice's Goal, says `saved-game.ts`
reads through the shared functions and keeps the copies no more. The rule the slice writes into
`guidelines/coding.md:328-343` names as *Bad* a file that reads a document from outside „własną kopią
funkcji sprawdzającej klucze, typ obiektu, własne wartości albo luki w liście”. The task's *Need*
names exactly this risk: „poprawka w jednej kopii nie trafia do pozostałych, a na granicy zaufania
rozjazd może przepuścić spreparowane dane”. The fix is one line:
`ownData(character, "archetypeId")?.value`. The lenient `typeof … === "object"` check stays as it
is, since the archetype pre-check reads only a readable team.
Evidence: the line above. `git show 9428641d:src/browser/sim/saved-game.ts | grep -n getOwnPropertyDescriptor`
shows lines 160 (the old `own`, now moved) and 2008 (this one, kept).
Contradiction: yes - `guidelines/coding.md` rule "Checking a document from outside" (Foundation
entries row 12, written by this slice; task *Settlements to record* row 6)

**I3 - `guidelines/coding.md:337-343`: the rule the slice writes states a contract the code does not hold, and goes beyond its settlement.**
(a) „Zwracają wartość albo `undefined`, nigdy nie rzucają”. Of the four functions it names,
`isPlainObject` and `hasExactKeys` return `true`/`false`
(`src/browser/sim/document-checks.ts:9,28`); only `ownData` and `listWithoutHoles` return a value or
`undefined`. Choice 4 says „a value or a mark of failure — a type guard or `undefined`”, and the
rule drops the first form. A reader who writes a check in a `.mjs` file from this sentence, such as
`hasExactKeys(o, keys) === undefined`, refuses nothing.
(b) „Brakującą funkcję dopisz do tego pliku z przypadkiem w `tests/sim/document-checks.test.mjs`,
zamiast pisać ją w czytniku.” Settlement row 6 says only that such code checks with the shared
functions and not with a copy of its own. This sentence reaches further. It forbids every
reader-local checking function. Yet the slice keeps in the reader `entries`
(`saved-game.ts:193-199`, own keys through `Reflect.ownKeys`, a symbol key refused) and the
presence check of `revision` in `savedDocument` (`saved-game.ts:2028`). Neither has a shared
counterpart, and the executor's choice 3 keeps `fields` local on purpose.
The rule the change writes thus restates its settlement more broadly than it is, and the change's
own files do what the sentence forbids. The fix: write „a type guard or `undefined`” (or „wartość,
znacznik logiczny albo `undefined`”), and either narrow the last sentence to a function that
duplicates a shared one, or move `entries` and the `revision` check into `document-checks.ts` with
cases.
Evidence: `src/browser/sim/document-checks.ts:9` `isPlainObject(value: unknown): value is object`,
`:28` `hasExactKeys(...): boolean`. `saved-game.ts:195`, `:2028`.
Contradiction: yes - `guidelines/coding.md` rule "Checking a document from outside" (Foundation
entries row 12, written by this slice) against Choice 4 of the plan and task *Settlements to record*
row 6

### Minor

**M1 - `src/browser/sim/saved-game.ts:1683` (137 characters) and `:2040` (117 characters).** The two
comments rewritten for *To do* 6 leave one line each far past the wrap of the comments around them
(about 100). Prettier leaves comments alone, so no check sees it. Rewrap them.

**M2 - `guidelines/coding.md:335-336`, the reach of „dokument spoza programu”.** The rule (like
settlement row 6) gives the list „zapis gry, poprzednie programy, odpowiedź serwera” between dashes,
which can be read as the whole list or as examples. Read as examples, the rule reaches
`src/browser/view/judging-cache.ts:136-141` (`hasOnlyFields`, its own exact-keys check of a document
from page storage, a trust boundary in the testing table) and `balance/overlay.mjs:33`
(`isPlainObject`). The executor named only the second. One word ("tylko te trzy" or "na przykład")
settles which reading holds. Moving those files is beyond the task.

## Declined to judge

- `src/browser/account-api.ts:425` keeps its own `hasExactKeys` (inherited keys pass), which the
  rule written here already forbids for „odpowiedź serwera”: Slice 16 owns it by the plan.
  Transitional within the change.
- Proxy objects and getters on a prototype (they could make `getPrototypeOf`, `Reflect.ownKeys` or
  `value.kind` in `checkAction` throw): no JSON document can hold them, and the in-memory document
  of D-211 is made by the game's own code. Unchanged from the base, since the old `action` read
  `value.kind` through `checkProgram` before `matches` too.
- `guidelines/coding-saved-game.md` ("Ścisłe wczytanie" example, the list of checks against data):
  later slices own it, and its example still holds for the thin forms.
- `src/browser/sim/document-checks.ts` has no row in the table of `guidelines/coding-simulation-module.md`:
  `.the-way/product-guidelines/coding/template.md:281-282` says a file added after the audit takes
  no row until the guidelines are refreshed (`knowledge-seen.ts` is in the same state).

## Checks run

All in a detached worktree of `776c0599` at `.runs/review-slice-2/head` (after `npm ci`), except the
foundation check, which ran read-only in the reviewed worktree.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/document-checks.test.mjs` | 0 | 15 pass |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | 39 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 77 pass (05:28:17-05:29:24) |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 | 2 tests; its docstring says it calls every export under `dist/browser/sim/`, so the new file and `allowedResources` are covered |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | 5 tests |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | 1 test |
| `npm test -- tests/invariants/test_cross_part_imports.py` (beyond the section, for D-351) | 0 | 10 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 7 errors, all the expected ones of the handoff: D-399 quotes `tests/account-storage.test.mjs:1569,1686,1774`, `tests/http.test.mjs:4619`; D-386 quotes `tests/sim/team.test.mjs:784,833`; `over-limit-game-state` without citation; the listed `previous-save-slot` line. None from this slice |
| Probe 1: `matches(value, checked)` removed from `action` (`saved-game.ts:316`), then `npm test -- tests/sim/saved-game.test.mjs` | 1 | "a crafted document of the current version is refused whole as shape" fails: the foreign key of an action is held |
| Probe 2: `RESOURCES_OF_ANY_MAP` replaced by an empty set, same test | 1 | 2 fail ("a game state the simulation made loads back…", "a map run whose character wears „nosidło ze skóry”…"): the resources passed to `checkAction` are held |
| Probe 3: `hasExactKeys` reading `Object.keys` (`document-checks.ts:29`), `npm test -- tests/sim/document-checks.test.mjs` | 1 | "hasExactKeys counts a key that is no text and a key that is not enumerable" fails |
| Probe 4: the key-count check of `listWithoutHoles` removed (`document-checks.ts:39`), same test | 1 | "listWithoutHoles refuses a list with a key besides its indexes" fails |
| Manual: diff of the four moved bodies against the base copies (`previous-programs.ts` at base lines 23-59, `saved-game.ts` at base 150-188) | - | identical logic; `list` now refuses through `listWithoutHoles`, the same as through `own` per index |
| Manual: the old `action` (program wrapper) against the new one | - | the same `checkAction(value, allowedResources(null))` reads the action in both; the wrapper's other parts are canonical, so `matches` differed only on the action; the error handling (`ProgramCheckError` refused, other errors re-thrown) is the same as `program` |
| Manual: import cycle through the module-level `allowedResources(null)` | - | no file `programs.ts` imports reaches `saved-game.ts` (only `previous-programs.ts` and view files import it), so `MAPS` is initialised before the constant |
| `rg "in\s+this\s+order"` / `rg "goes\s+on"` | - | the comment over `loadSavedGame` (`saved-game.ts:2037`) and over `earningLoop` (`:1682`, with D-241 beside the sentence; D-241 read: "the map run of an earning loop is going on") |

The full gate was not run, since it is held back by the handoff. Nothing ran longer than 15 minutes.

The executor's claim that the new test was written first and seen failing comes from a single commit,
so I could not check it against history. The executor's report says so, and probes 3-4 show the
test fails when the behaviour breaks.

Walk: the executor judged that no behaviour a player sees changes, and did not run the game. That
agrees with the diff: code moved, two exports added, comments.

Own-work check: the executor named "no load and no reading changes what it admits", which is where
the change is weakest. Probes 1-2 and the diff of the bodies confirm it.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-213 (lines 684-767, whole) and D-241 (10144-10183): D-213 because of
  Foundation entries row 1, D-241 to check the comment over `earningLoop`.
- `guidelines/coding.md` whole: the slice writes a rule into it, and the rule "Comments" applies to
  the rewritten comments.
- `.the-way/elements/part-map/template.md`, by search for "trust boundary": to see whether a
  trust-boundary file brings a duty of its own.
- `src/browser/view/judging-cache.ts:125-149` and a `git grep` over `src`, `balance` and `scripts`
  for `getOwnPropertyDescriptor|Reflect.ownKeys|getPrototypeOf|Object.hasOwn(|isPlainObject|hasExactKeys|listWithoutHoles`:
  to find the copies that remain (I2, M2).
- `tests/invariants/test_simulation_inputs.py` docstring: to see whether it covers the new exports.
- `plan.md`: the table of Foundation entries rows 4 and 12, the Choices 4-5 table, Slice 16 (lines
  521-539), and the `### Slice` headings, to place I1 and I3.

## Working copies

`.runs/review-slice-2/head` (a `git worktree` of `776c0599`, with `node_modules` and the build) and
the run logs `.runs/review-slice-2/*.log`. The worktree was removed with
`git worktree remove --force`, the directory deleted, and `git worktree prune` run.
`git status --short` of the reviewed worktree is empty, and its HEAD is still `776c0599`.

## Unread material

- `.the-way/product-guidelines/coding/SKILL.md`: not read. I compared the rule with
  `.the-way/product-guidelines/coding/template.md` (read whole), which is what the review step names
  for a change to guidelines.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` beyond the passages named under the
  reaches.
- `.the-way/elements/part-map/skill/decide_entry.md` and `write.md`: only searched (for
  "testing|trust bound|invariant", nothing found), not read whole.
- Everything else of the dispatch was read whole: `guidelines/testing.md`,
  `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`,
  `.the-way/elements/part-map/skill/SKILL.md`, task.md (whole), D-401, D-351, and the invariants
  `simulation-isolation`, `simulation-inputs`, `save-version`, `previous-save-programs-reader` and
  `mutation-test-selection`.

## Searches not found or unclear

- No slice of the plan adds a row for `src/browser/sim/document-checks.ts` to the testing table
  "Trust boundaries" (I1).
- The settlement row 6 list „zapis gry, poprzednie programy, odpowiedź serwera” is unclear: the
  whole list, or examples (M2).
- The executor's report lists the foundation check as 7 errors "plus the listed `previous-save-slot`
  line". The run shows the 7 errors with that line among them, the same set.
