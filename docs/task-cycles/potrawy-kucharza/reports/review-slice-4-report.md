FAIL edf3a3b5b883d4c768a42089596bb941e673c4c4

# Review — slice 4, range 4d365e8ed..edf3a3b5b

## Findings

### Critical

None.

### Important (both block)

**I-1. No test holds "a burning stick or torch on the tile is no campfire".**

- Place: `tests/sim/cooking-start.test.mjs:129-132`, the test "a burning stick or torch in the backpack is no campfire, so the cooking is refused as no fire burns".
- What is wrong: the plan section asks for the refusal where "only a burning stick or torch [is] on the tile". In the game that state is `run.burningItems` (`src/browser/sim/types.ts`, `BurningItem`: "A lit piece of an item burning on its tile"). The test never sets `burningItems`. It puts `stick: 1, torch: 1` in the backpack, which are unlit carried pieces, and no campfire. Its input differs from the "no campfire on the tile" test only by two backpack counts that nothing reads.
- Why it matters: D-1024 says "a burning stick or torch is no campfire", and the task (To do, item 1) says "Palący się patyk ani pochodnia nie wystarczą". A change that lets a lit stick at the character's feet count as the fire passes every test of the slice. D-1024's Verification names no invariant and no test, so nothing else holds this part.
- Evidence: `reports/review-slice-4-probe-burning-item.mjs`. It changes the built `cooking.js` so that a burning item on the character's tile counts as fire. `cooking-start.test.mjs` then still passes 12 of 12. (The probe was run from a copy that held `dist/` and `tests/sim/` side by side.)
- The product code is right today: `cookingRefusal` reads campfires alone. The defect is the missing test. The author's report says the case is "modelled as 'no campfire'" and that they did not check what a burning stick on the tile is.

**I-2. The new test file is not formatted by Prettier.**

- Place: `tests/sim/cooking-start.test.mjs`, lines 13-14, 119, 126, 131, 140, 147, 159-160, 181-185.
- What is wrong: `prettier --check` on the changed files exits 1 and names this file.
- Why it matters: this breaks the invariant `prettier-source-format` and the rule "Formatter" of `guidelines/coding.md` (D-32). The test of that invariant in `tests/quality/test_quality_invariants.py` is part of the gate, so CI on the request would fail. That quality test itself was not run here; the evidence is the direct Prettier run.
- Evidence: `node node_modules/prettier/bin/prettier.cjs --check <six changed tests> src/browser/sim/program-check.ts`, exit 1, "[warn] tests/sim/cooking-start.test.mjs". The executor's report lists no formatter run.

### Minor

**M-1. The `invariant:` line of the new test claims more than the file checks.**

- Place: `tests/sim/cooking-start.test.mjs:10`, `// invariant: program-closed-lists`, in the file header.
- `program-closed-lists` is about refusing an action or condition whose kind the data do not list. The new file tries only listed kinds (`cookDish`, `cookPot`) with wrong targets, and most of its tests are about `cookingRefusal` and the action data. In `program-closed-lists.test.mjs` the line stands above single tests. The two new kinds are already covered there, so the header line can go.

**M-2. Two Verification fields are now stale or partly stale.** (For the step that writes foundation entries; the slice itself writes none.)

- D-1024 (`foundations/decisions.md:7697-7712`) says "No invariant and no test checks any part of this decision". `cooking-start.test.mjs` now carries a `decision: D-1024` line and checks the refusals with no campfire.
- D-290 (`foundations/decisions.md:11820-11850`) says no test checks "the places of the two cookings". The list in `tests/sim/data.test.mjs` (hunk at line 1125) now holds `cookDish` and `cookPot` right after `eat`, with group `food`.

## Checked and found sound

- `program-check.ts`: both kinds go through `checkTarget`, and the action is rebuilt from `kind` and `item` alone.
- Crafted input at this boundary (`reports/review-slice-4-probe-crafted.mjs`): for both kinds, `undefined`, `null`, a number, an array, an object with `toString`, `__proto__`, `constructor`, `toString`, `hasOwnProperty`, an empty string, a wrong case, a non-dish item and a 1000-character string (26 cases) were all refused with `ProgramCheckError`. Extra fields were dropped.
- The new kinds have their own cases in `activity-start.ts` and `program.ts` (from Slice 3), so a program the check now takes does not reach an unhandled kind there. This was read, not run through a map run.
- The expected values (3 and 9 pieces, 15 and 25 minutes, 1 and 3 portions, the order fire before pieces) are written out and agree with the task and D-1024.
- The changes to the five other tests add the two kinds to hand-written lists; none weakens a check. The count in the title "thirty" matches its list's growth by two.
- The author's note about decision quotes that list Żywność as „Zjedz” only: D-290 still holds that sentence and adds the cookings in a later paragraph, so the quotes are not wrong.

## Declined to judge

- Completion of a cooking in a map run (dish into the backpack, ingredients taken): outside this slice (out of scope).
- The cooking tree and the camp program's cook actions: left to later slices (out of scope).

## Checks run

| Check | Exit | Result |
| --- | --- | --- |
| `git rev-parse HEAD` | 0 | the head given |
| `tsc -p tsconfig.browser.json --outDir .runs/review-slice-4/fresh` | 0 | its `sim/` output is identical to `dist/browser/sim` |
| `tsc -p tsconfig.sim.json` | 0 | |
| `node --test --test-concurrency=2` on the 8 files of the section | 0 | 158 tests, 0 failing |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `prettier --check` on the changed files | 1 | I-2 |
| `eslint` on the changed files | 0 | |
| probe: crafted targets on a copy of `dist/` | 0 | 26 cases, none unexpected |
| probe: burning-item mutant on a copy of `dist/` | 0 | survives, I-1 |

Not run: `npm run build` as a whole (it rewrites `dist/` of the reviewed worktree; the compile above stands for the type check, the esbuild bundling is unverified); `tests/quality`, `tests/invariants` and `npm test` (not this review's, and the full gate is barred on this computer).

## Reaches beyond the dispatch

- `src/browser/sim/cooking.ts` and the action check of `program-check.ts`: the code under test.
- `burning-pieces.ts`, `campfireHere` in `branch-actions.ts`, `BurningItem` and `Campfire` in `types.ts`, a search for `burningItems`: to learn what a burning stick on a tile is (I-1).
- Searches for the cooking kinds in `activity-start.ts`, `program.ts`, `camp-programs.ts`, `itemTargets` in `action-targets.ts`: what a newly accepted program reaches.
- `scripts/build.mjs`, `tsconfig.sim.json`, `tsconfig.browser.json`: how to compile without writing to the reviewed `dist/`.

## Working copies

`.runs/review-slice-4/` (copy of `dist/`, two test files, compile output, probes, a test log): removed. The two probe scripts are kept beside this report. No git worktree was made. The reviewed worktree shows no change.

## Unread material

- `tests/sim/data.test.mjs:1096-1186` and `:2820-2915`, named in the section's *Read*: seen only through the diff hunks.
- Otherwise none: the guideline files, the foundation entries and the task passage were read whole.

## Searches not found or unclear

- The handoff file was not there at the first read; it was at the second, about 20 seconds later.
- `node_modules/typescript/bin/tsc` does not exist; the compiler is `node_modules/typescript-compiler/bin/tsc`.

No row of *Settlements to record* or *Foundation entries* lacked its words.
