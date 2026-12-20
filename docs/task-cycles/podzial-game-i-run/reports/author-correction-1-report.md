# Author report — correction 1 after the human's remarks (task podzial-game-i-run)

**Status:** `done`

Variant: a correction for the human's remarks (`reports/correction-1-remarks.md`, read whole). Branch
`task/podzial-game-i-run`, from head `a16485fc`. Request https://github.com/mariusznazar/loop2/pull/230.

## Commits

| Commit | What | Files | + / − |
|---|---|---|---|
| `aacdd328` | refactor: the re-export of ten types dropped from `src/browser/sim/types.ts`, every importer pointed at the file the type lives in | 55 | +118 / −160 |
| `a6339f4b` | refactor: `src/browser/sim/loop.ts` refuses an unsafe moment through `requireSafeMoment`; the two copies of the guard go; the comment of the guard says it serves the loop clock too | 2 | +8 / −18 |
| `97c2b7d4` | docs: the sentence of remark 2a and the row of `knowledge-seen.ts` in `guidelines/coding-simulation-module.md` | 1 | +6 / −0 |
| `216d1e2e` | docs (return step): the good example of `guidelines/coding-browser-module.md` imports `ResourceId` from `data/resources.js`; the comment of the guard names the loop clock by its glossary term | 2 | +2 / −3 |

## Each remark as made, and how

- **1 — fixed.** `src/browser/sim/types.ts` no longer re-exports `ArchetypeId`, `CountedWeaponId`, `CreatureId`,
  `GearSlot`, `ItemId`, `MapId`, `Piece`, `ResourceId`, `Traits`, `WeaponId`. Its own import of `WeaponId`, which
  only the re-export used, went with it (ESLint `no-unused-vars` would stop it otherwise). 54 importers (24 in
  `src/browser/sim/`, 30 in `src/browser/view/`) now import each type from `data/archetypes.ts`, `data/items.ts`,
  `data/creatures.ts`, `data/gear.ts`, `data/maps.ts`, `data/resources.ts`, `data/traits.ts` or `pieces.ts`, merged
  into an import of that file where one stood. No test, balance or script file imported these types (they are `.mjs`).
  The re-pointing was done by `reports/author-correction-1-repoint-types.mjs` (kept as the input of that step), then
  Prettier. The trust-boundary files `saved-game.ts` and `program-check.ts` changed import lines only.
  `grep -rnE "^export (type )?\{|^export \* from" src/browser/sim/` finds nothing (exit 1); a multi-line search for
  `export { … }` with or without `from` in `src/browser/sim/` finds nothing either. The row of `types.ts` in the table
  stays `copy`: it now breaks no rule.
- **2, first finding — fixed.** `guidelines/coding-simulation-module.md`, section "When to read", which an agent reads
  before it changes a module of the simulation, gains: "Zmiana symulacji, która nie ma zmieniać rozgrywki —
  przeniesienie kodu między plikami, przebudowa funkcji — dowodzi tego identycznym wynikiem pełnego pomiaru
  `progression` przed nią i po niej; jak, mówi sekcja „Changes that need a full measurement before the merge” w
  `.claude/skills/loop2-balance/SKILL.md`." The section is the one that tells when to read further files, and the
  sentence sends there.
- **2, second finding — fixed, the copies refuse the same moments.** Verified: `assertMoment(name, m)` and the check
  in `takeEnd` both refuse exactly `!Number.isSafeInteger(m)`, with `throw new RangeError(\`${name}: ${String(m)} is
  not a safe integer moment\`)` — the same predicate and the same message as `requireSafeMoment(m, name)`. No test
  checks the text: `git ls-files tests | xargs grep -n "safe integer moment"` finds only a test name in
  `tests/sim/completion.test.mjs`; `tests/sim/loop.test.mjs` and `tests/sim/catch-up.test.mjs` assert `RangeError`
  alone. `loopSpan` (twice) and `catchUp` call `requireSafeMoment(…, "loopSpan" | "catchUp")`; in `takeEnd` the call
  stands where the check stood, after the early return `none`, so a call with nothing to end still reads no moment.
  The comment of `requireSafeMoment` said its reason was the load of a game state; since the loop clock's moments
  are no game state, it now says the simulation takes no unsafe moment from the browser's clock, the loop clock
  included (`src/browser/sim/safe-moment.ts`).
- **2, third finding — fixed.** Row `src/browser/sim/knowledge-seen.ts`, status `copy`. Why: as
  `.the-way/product-guidelines/coding/kinds.md` gives the statuses, `do not copy` is for a file that breaks a rule the
  product holds; `knowledge-seen.ts` imports only `types.ts`, exports two functions that take explicit input and
  change none (one returns the very state where nothing grew, as `setPaused` of the exemplar does), carries comments
  that say why, re-exports nothing and stands far under the size rule. Checked: every `src/browser/sim/*.ts` but
  `saved-game.ts` (its own kind) now has a row.
- **2, fourth finding and the long comment lines — let through, not touched.** `pick-reading.ts`, the comment at
  `run.ts:313` and the comment lines of 101–122 characters stand as they were.

## Return step for what I touched

- **Decisions:** D-386 (moments that are safe integers; `requireSafeMoment` refuses the same set in every caller),
  D-35 (exemplar unchanged), D-425 (no file over a threshold), D-531 (the counts of Wiedza, `knowledge-seen.ts`,
  unchanged) — match. No decision names `types.ts`, `assertMoment` or the re-exported types.
- **Invariants:** `simulation-isolation`, `simulation-inputs` hold; `content-identifiers` holds (its test passes; its
  good example in `guidelines/coding-browser-module.md` corrected, below).
- **Environment facts:** none needed. **Glossary:** "the earning loops' clock" in my first version of the guard's
  comment replaced by the term *loop clock* (commit `216d1e2e`). **Part map:** the part `simulation` claims
  `src/browser/sim/**`; no file added or moved; no change. **Projected entries:** none. **Rows of settlements:** no
  new row; row 1 (`### No re-export in the simulation`) now holds over the whole simulation.
- **Other places that state what I altered:** searched `git ls-files` (`.the-way` left out) for `types.js`/`types.ts`,
  `assertMoment`, "re-export"/"re-eksport". Found and corrected: the good example of the rule "Nazwy treści z danych"
  in `guidelines/coding-browser-module.md`, which imported `ResourceId` from `../sim/types.js`, now from
  `../sim/data/resources.js`. Found and left, still true: `balance/describe.mjs`, `tests/sim/reference-programs.mjs`,
  `tests/sim/simulation-randomness.test.mjs` (they name `types.ts` for `Program`, which stays there), the row of
  `types.ts` in the table, the rule of row 1 in `guidelines/coding.md`.

## Checks

| Command | Exit | Note |
|---|---|---|
| `node node_modules/prettier/bin/prettier.cjs --check <the 56 changed .ts/.tsx/.mjs files>` | 0 | |
| `node node_modules/eslint/bin/eslint.js <the same files>` | 0 | first run: 1 error, `WeaponId` unused in `types.ts`; fixed before the commit |
| `npm run --silent typecheck` | 0 | |
| `npm run --silent build` | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 functions and files over a threshold in 656 files |
| `node --test tests/sim/loop.test.mjs tests/sim/catch-up.test.mjs tests/sim/team.test.mjs` (after `a6339f4b`) | 0 | 109 pass |
| `node --test tests/sim/*.test.mjs` (at `216d1e2e`) | 0 | 1995 pass, 23:18:47–23:20:27 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

No test of `tests/view` or `tests/balance` changed. The 30 view files changed only `import type` lines, which the
build erases; the typecheck and the build cover them, and I ran no view test. Not run, as the handoff gives:
`npm test`, `progression`, a full Stryker run.

Diff check of the re-pointing commit: `git diff -U0 aacdd328^ aacdd328 -- . ':!src/browser/sim/types.ts' | grep -E
"^[+-]" | grep -vE "^(\+\+\+|---)" | grep -vE "^[+-]\s*(import\b|\} from |[A-Za-z_]+,?$|type [A-Za-z_]+,?$|\} from
\"[^\"]+\";$)"` printed nothing (exit 1): only import lines changed outside `types.ts`, where only the re-export block
and the import of `WeaponId` changed. No file of `tests/`, `balance/` or `scripts/` is in that commit.

## Own-work check

The requirement most likely unmet: "behaviour of the game does not change" for `loop.ts`, where a guard moved from
inline code into a call. Check: the predicate and the message are the same (read side by side above), the call in
`takeEnd` stands after the `none` return as the check did, and the tests of the loops and the catch-up
(`tests/sim/loop.test.mjs`, `tests/sim/catch-up.test.mjs`, all of `tests/sim`) pass. Second: that no re-export is
left — the grep of the handoff and a multi-line search both find nothing.

## Defects left uncorrected

none beyond what the remarks let through (`pick-reading.ts`, the comment at `run.ts:313`, the long comment lines).

## Working copies

`.runs/author-correction-1/` (the re-pointing script, its file list, the logs of the checks): removed before
returning. Kept in `reports/`: `author-correction-1-repoint-types.mjs`.

## Unread material

none — the remarks and the handoff whole, `.the-way/task-cycle/change/SKILL.md` (section 1 on a correction, known
from this cycle) and `.the-way/task-cycle/skill/return_step.md` (read whole in the return step), `loop.ts` around the
guards, `knowledge-seen.ts` whole, the table and "When to read" of `guidelines/coding-simulation-module.md`.

## Searches not found or unclear

none
