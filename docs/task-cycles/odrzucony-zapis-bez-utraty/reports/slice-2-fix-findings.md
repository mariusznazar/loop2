# Findings of the review of Slice 2 (blocking), in the reviewer's words; source: reports/review-slice-2-report.md, head 776c0599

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

