PASS 2bfeea32b5cd33cfdaeb8ac14b222de2c6f12f71

# Review of the renumbering and of the merge of origin/main

Range `68c1b7e22..2bfeea32b`: `9dc2cb21f` (renumbering) and `2bfeea32b` (merge of `459233816`).

## Findings

### Critical

None.

### Important

None.

### Minor

1. **No test carries a version 39 save that holds an iron pickaxe or a breastplate.**
   Place: `tests/sim/carried-document-39.mjs`, and the version 39 test of
   `tests/sim/carried-versions.test.mjs`. The document names the two new items only with the count 0
   (lines 819/827, 1059/1067, 1648/1657, 1795/1804) and holds no piece of either, so the test "carried
   with nothing lost" does not touch the one thing version 39 added. The version 38 document does hold
   its lantern, and its test asserts it. Why it matters: a reader that dropped the numbers of armour
   would lose a player's breastplate with every test of the carried versions green. The behaviour is
   right today: the probe `reports/review-merge-probe-carried-39.test.mjs` puts one worn piece of each
   into the chest of that document, and both are carried with their numbers and wear, nothing lost.
   The merge's report says of its own check "a version 39 save, with main's new counts, is carried with
   nothing lost"; that holds for the zero counts alone. A few lines on an edited copy of the document
   would close it.

No finding goes beyond the task.

## Do the two sides hold together

Yes. What was checked:

- **Renumbering against the map.** `9dc2cb21f` changes 23 lines in 11 files, each only D-1021 to D-1022.
  At `2bfeea32b` each D-1021 left speaks of the breastplate (main's decision) and each D-1022 of the card
  of a program that waits for its whole set. Each number has one heading. No reference points at the
  wrong one.
- **Nothing lost in the merge.** Outside `tests/`, the lines the branch adds and removes against main are
  the same before and after the merge, and so are main's against the branch, save for the one line of
  `SAVED_GAME_VERSION` (39 on both sides, now 40). Read with `--remerge-diff`, the hand-made part of the
  merge is that line and the tests of the saved game.
- **Saved game version.** The constant, `DOCUMENT` and `HEADQUARTERS` say 40. `DOCUMENT_OF_39` equals
  `DOCUMENT` at `459233816`, and `DOCUMENT_OF_38` equals the one at `a763c374`, as their headers say.
  Version 39 has its document, its file of the fields test and its refusal by the strict load, as
  `guidelines/coding-saved-game.md` asks. The merged version 38 test keeps the assertions of both sides.
- **The new things in the whole set.** Probe `reports/review-merge-probe-set.test.mjs`, on `forest`,
  `slopeFurnace`, `slopeLong`, `slopeForge` and `slopeGully` with breastplate, iron pickaxe and ore on the
  list: the set leaves out what main's new `keepsOut` rows name; the loop waits; the lines name what is
  missing; the waiting game saves and loads as version 40; the loop sets off with the set once the chest
  holds it; the judging enters with the same set from an empty chest. A waiting character puts the
  breastplate on at once and sets off in it (D-453, D-460).
- **Who makes it, whether the camp uses it.** Both things ask for a furnace, so no camp program may hold
  their making (D-992) and `makersOf` finds no maker. No action of the camp takes or wears either, so
  `takenBy` needs no new case.
- **The balance instrument**, which main changed and the type check does not read: its tests pass on the
  merged simulation. The merge's agent had not run them.

## Foundation entries the merge brought in that bear on the touched parts

New: D-1021 (breastplate; simulation).

Changed by main, and meeting what this task changed:

- D-469 (single pieces with numbers), D-456 (which slot takes which item), D-953 (iron pickaxe): read by the
  whole set, by the made-up pieces of a judging (D-439) and by gear changed while waiting (D-453, D-460).
- D-998 (a furnace lit brings both things into the Understanding): what the player may put on „Zabierz”.
- D-959 (no map with ore takes an iron pickaxe from the chest): the `keepsOut` rows, which the whole set
  leaves out (D-187).

Changed in simulation, with no meeting point with the wait: D-24, D-58, D-71, D-376 (*Verification*), D-479,
D-481, D-561, D-995. Changed in browser-view, likewise: D-340, D-450 (*Verification*), D-540, D-711, D-957.
Other changes: D-477 and D-956 (balance instrument), two environment facts on icons, and the facts the
invariant on the icon files rests on. No binding sentence of these contradicts D-179, D-241, D-244, D-439 or
D-1022. The merge itself writes no foundation sentence and takes no invariant away.

## Declined to judge

- Main's own change (furnace maps, breastplate, iron pickaxe, balance instrument): reviewed and merged in
  PR 290; read here only where it meets this task.
- The uncommitted change of `tests/sim/waited-things.test.mjs` in the reviewed worktree: another agent's
  work, outside the range.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | `2bfeea32b`, the head of the range |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `npm ci`, `node scripts/build.mjs`, `node scripts/build.mjs --check` (queue) | exit 0 |
| `node --test --test-concurrency=2` on the saved game, carried version, camp program, waiting, judging, loop, trip, breastplate and furnace files of `tests/sim`, the waiting, send card, restart and program editor files of `tests/view`, `tests/ready-hands.test.mjs` and all of `tests/balance` (queue) | exit 0, 1010 passed, 10 min |
| Probe of the set | exit 0, 6 passed. Its first run failed on the probe's own fault: it left the save time null |
| Probe of the carried version 39 | exit 0, 1 passed |
| `npx eslint` on the code files the range changes; `npx prettier --check` on the files that differ from main | exit 0 |
| Search for conflict marks; `git diff --check` | none |

Not run: the full gate, `npm test`, `tests/quality`, StrykerJS, a browser (the handoff rules out the
first and StrykerJS; the merge adds no appearance of its own). The rest of `tests/sim` and `tests/view`
was not repeated; the merge's report gives it as passed, which I did not verify.

No check ran longer than 15 minutes.

## Walk

The merge's report says no walk is due, since the merge adds no behaviour beyond the version number. The
diff agrees.

## Reaches beyond the dispatch

- `guidelines/testing.md`: the merge changes tests.
- D-179, D-187, D-206, D-241, D-244, D-439, D-453, D-460, D-1022: the rules the merged things meet.
- `src/browser/sim/` `waited-things.ts`, `waiting-loop.ts`, `trip.ts`, `judging.ts`, `gear.ts`,
  `camp-programs.ts`, `action-targets.ts` and `view/waiting-lines.ts`: the code of the wait that reads items.

## Working copies

`.runs/review-merge/` of the task's worktree, with a worktree of `2bfeea32b` in `wt/`: removed, and
`git worktree prune` run. The two probes are kept in `reports/`; each runs from `tests/sim/` of a built checkout.

## Unread material

- `guidelines/coding-saved-game.md`: read whole. `guidelines/testing.md`: about the first 29 kB, with long
  lines cut at 900 characters; the rest not read.
- The foundation diff of main: read as changed lines cut at 900 characters. The decisions named under the
  reaches: read from their start, long lines cut at 1200 characters and D-241 without the end of its
  rationale; main's D-1021 whole.
- The styleguide of browser-view: only the lines the range changes.

## Searches not found or unclear

None.
