FAIL aaa847dd4f37b893802a1ab2532887520ad44f6c

# Review of the fix of the Slice 2 findings (review-change, fix)

Fix range `776c0599..aaa847dd` (one commit, `aaa847dd`). `git rev-parse HEAD` in the worktree =
`aaa847dd4f37b893802a1ab2532887520ad44f6c`, as dispatched. Bounded by
`reports/slice-2-fix-findings.md` (I1, I2, I3), as `.the-way/task-cycle/review/fix.md` gives.

## Findings of the findings file

- **I1 - fixed.** `guidelines/testing.md:194` now has a row for `src/browser/sim/document-checks.ts`
  naming `previous-save-programs-reader`. All 15 cases of `tests/sim/document-checks.test.mjs` carry
  `// invariant: previous-save-programs-reader`, in the form other test files use (e.g.
  `tests/sim/previous-programs.test.mjs:469`). The invariant fits: its sentence holds exact keys and
  "throws for no value a document can hold", which the direct cases test. The foundation check sees
  the lines and reports no new error. The wording of the row breaks the same rule, though; see N1.
- **I2 - fixed.** `src/browser/sim/saved-game.ts:2009` reads
  `ownData(character, "archetypeId")?.value`. `getOwnPropertyDescriptor` no longer occurs in
  `saved-game.ts`. For any value JSON can make, the behaviour is the same, and the saved-game tests
  pass.
- **I3 - fixed.**
  - (a) `guidelines/coding.md:337-338` now says „Zwracają wartość, `undefined` albo wynik logiczny
    (`isPlainObject` i `hasExactKeys`)”, which agrees with `document-checks.ts:9,28`.
  - (b) The last sentence (`:342-344`) now forbids a reader function „która powtarza którąś ze
    wspólnych”. That restates settlement row 6 and Choice 4 without going broader. `entries` and the
    `revision` check repeat no shared function, so they no longer break the rule.
  - The clause „sprawdzenia, które wspólny plik ma tylko w części” is a little loose. That is noted
    under Minor, M1.

## New findings in the fix diff

### Important

**N1 - `guidelines/testing.md:194`: the new row lists a test file and its cases, which the rule and the task forbid in this table.**
The row reads: „`previous-save-programs-reader`: bezpośrednie przypadki
`tests/sim/document-checks.test.mjs` sprawdzają odmowę kluczy dziedziczonych, luk, kluczy obcych i
wartości innych prototypów, na których czytnik poprzednich programów opiera swoje „nie rzuca dla
żadnej wartości” i dokładne klucze; wczytanie zapisu czyta tymi samymi funkcjami, a jego odmowę
trzyma `save-version`.”

The rule it stands under says, at lines 171-173: „Tabela niżej nie wymienia testów: każdy test sam
wskazuje swój niezmiennik linią `invariant:`, więc tabela zostaje parą granicy i niezmiennika”.
Task *To do* 9 asks for exactly that: the table is to become only the pair "boundary → invariant",
and the rule is to say that tests are not listed there. Slice 1 made the table so.

The new row brings back what the task removes: a test file by path and a list of what its cases
check. No other row of the table names a test file. The other notes in the table name invariants,
decisions or a review, never tests (lines 191-209). Left as it is, the row is the first one to grow
back into the inventory of tests the task cut down. The next author takes it as the pattern for a
row.

Fix: keep the pair and the one link that is not a test. For example:
„`previous-save-programs-reader`; wczytanie zapisu czyta tymi samymi funkcjami, a jego odmowę
trzyma `save-version`.”

Evidence: `guidelines/testing.md:171-173` against `:194`; `task.md:37` (*To do* 9).

Contradiction: no. It breaks a point of *To do* and a binding guideline sentence, not a settlement
or a foundation entry.

### Minor

**M1 - `guidelines/coding.md:342-344`, „ma tylko w części”.** It is not said what counts as a check
the shared file holds "in part". Read loosely, it could again pull `entries` or the `revision`
presence check into the shared file, since each reads own keys as `hasExactKeys` does. Read
narrowly, it adds nothing to the first clause. This blocks nothing. One example, or dropping the
clause, would settle it.

## Declined to judge

- No test holds that the archetype pre-check reads only an own data key. A probe in which
  `ownData(…)` was replaced by plain property access left `tests/sim/saved-game.test.mjs` green
  (77 pass). For any value JSON can make, the two reads agree: an inherited or accessor
  `archetypeId` cannot come out of `JSON.parse`. The gap stood before the fix and is outside its
  diff.
- Prettier reports `guidelines/coding.md` and `guidelines/testing.md` as unformatted. That holds
  equally at `9428641d`, `776c0599` and `aaa847dd`, and markdown is outside the scope of the
  Formatter rule (TS/JS).

## Checks run

In a detached worktree of `aaa847dd` at `.runs/review-slice-2/head` (after `npm ci`). The foundation
check ran read-only in the reviewed worktree.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/document-checks.test.mjs` | 0 | 15 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 77 pass |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | 39 pass |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 | OK |
| `npx eslint src/browser/sim/saved-game.ts tests/sim/document-checks.test.mjs` | 0 | - |
| `npx prettier --check` on the same two files and the two guideline files | 1 | only the two `.md` files, the same at the base (see Declined) |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | the same 7 expected errors as before (D-399 x4, D-386 x2, `over-limit-game-state`, and the listed `previous-save-slot` line); none about the new `invariant:` lines |
| Probe: archetype read by plain property access in place of `ownData` | 0 | saved-game tests stay green (see Declined) |
| Manual: whole fix diff read; `invariant:` form compared with `tests/sim/previous-programs.test.mjs:469,522,565` | - | same form |

The full gate was not run (held back). Nothing ran longer than 15 minutes.

## Reaches beyond the dispatch

- `task.md:37` (*To do* 9): for N1.
- `guidelines/testing.md:155-209`: read again at the new head.
- `tests/sim/previous-programs.test.mjs` and `tests/sim/saved-game.test.mjs`, the lines with
  `invariant:`: for the form of the line.

## Working copies

`.runs/review-slice-2/head` (a `git worktree` of `aaa847dd`) and the run logs
`.runs/review-slice-2/*.log`. Removed with `git worktree remove --force`, the directory deleted, and
`git worktree prune` run. The reviewed worktree is clean, with HEAD at `aaa847dd`.

## Unread material

none. The findings file, the fix report and the whole fix diff were read. The fix report's claim
that the cases were seen failing refers to the first report's stub run and was not re-checked.

## Searches not found or unclear

- `guidelines/coding.md:343`, „ma tylko w części”: what it covers is unclear (M1).
