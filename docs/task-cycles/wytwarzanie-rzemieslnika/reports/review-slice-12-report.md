FAIL 30a0f98d82b6445ba1f308f01b7941e69ca7bdda

# Review of slice 12 — range 450866cd..30a0f98d

The reader behaves as the slice's Goal asks in every case I checked. One finding blocks: the new field check of version 26 cannot see a field of version 26 that the reader stops carrying.

## Important (blocking)

### I1. The version 26 field check passes while the reader loses a field of version 26

- **Place:** `tests/sim/carried-fields.test.mjs:338-355`, the condition at line 349: `!changes && !current.get(name)?.changes`.
- **What is wrong:** a field of the version 26 document counts as carried when taking it out changes a *current* document, even if it changes nothing in the version 26 carrying. The current-version test beside it already demands that every unlisted field change a current document. So for every field name both versions hold, the "neither carried nor listed as skipped" half of the new test cannot fail.
- **Why it matters:** the slice's Goal asks this slice to add the field check of version 26, and `guidelines/coding-saved-game.md` ("Wersja podnoszona razem z kształtem") asks each version from 24 to have its fields checked one by one. A reader that drops a value only for an older version is exactly what such a check is for, and it gets through: the player of a version 26 game would lose it without a word.
- **Evidence:** in a copy of the head, with the built `carried-save.js` changed so that `pace` is not carried when `version === 26` (`version !== 26 && BALANCE.paces.includes(...)`), `node --test` of `carried-save` (44/44), `carried-versions` (10/10) and `carried-fields` (3/3) all exit 0. The version 26 document holds `pace: 8`. `review-slice-12-probe.mjs` also counts 84 field paths of the version 26 carrying that change nothing and are excused only by a current document (`lastUsedPrograms`, `lastEnteredProgram`, `nextCharacterId`, `traits.carryingCapacity`, `knowledgeSeen.items`, gear slots and their pieces, among others; the probe's path naming is its own, not the test's `fieldOf`).
- **The executor's "seen failing" does not show otherwise:** replacing `pace` for all versions fails the current-version test too.
- **A direction for the fix:** excuse, for version 26, only an explicit list of field names whose value in that document equals what the new game holds (each with its reason), or give the document non-default values, in place of the blanket fallback to the current documents.
- **Contradiction:** no

## Minor

### M1. No test holds "once" for a mage whose practice stands both on the character and at a loop

`src/browser/sim/carried-save.ts:372` (the `new Set`). With the `Set` replaced by an array in the built copy, `carried-save`, `carried-versions` and `carried-fields` pass (57/57), while such a mage would read the skill "× 2". The code is right; the slice's Goal names exactly this case (practice paid from a stopped loop). One assertion in the loop test with `ala.skills.toolmaking.practice > 0` and loop practice closes it.

### M2. A test name now says the opposite of its expectation

`tests/sim/carried-save.test.mjs:210`: "… of version 24 is carried with no loss …", while `onManualRun` now expects the loss of the skill for Ala.

### M3. An unknown identifier in the Understanding's `trees` is now dropped in silence

`src/browser/sim/carried-save.ts:572`. `key !== "trees"` also covers a tree with no former-names row, and `carriedSkills` / `practiceOf` stay silent for such a skill at practice 0. D-549 says the reader "names one with no entry by its identifier", and D-96 names a lost discovery. Probe: `understanding.trees` with `"garbage"` gives no line, `understanding.actions` with `"garbage"` gives a `discovery` line. It takes a damaged or crafted document to reach (the register test forbids a removal without a row), so nothing a player owned is lost: Minor. The plan's general rule ("a gone skill, whatever it is, is named only where practice is lost") is written in the foundation only for simple tools (D-563); the return step may record it, or the skip may be narrowed to a removal that has a row.

## The executor's concerns and the edit outside *Change*

- **Unsettled first pass of a map:** agreed. `completionSettled` in `game.ts` pays practice in its game minute (`withPracticePaid`), so it already stands on the character in the document.
- **A death settled at the carrying that takes all practice:** not naming the skill agrees with the task ("który po tej wypłacie miał w niej wprawę").
- **Versions 24 and 25 without field checks:** see Declined to judge.
- **`src/browser/sim/carried-outings.ts`, outside *Change*:** justified. The loop reader dropped a gone skill's practice, so the name could not be given without it. Hostile input there (non-object record, unreadable count, unlisted character) is read through `isPlainObject` / `ownField` / `orNothing` and throws nothing by my reading.
- **The changed expectations of existing tests:** the reason is on the side of the data (the skill left the data) and of D-563.
- **Walk through the product:** not done; the view code is unchanged, the lines keep their form, and the report gives the reason.

## Declined to judge

- Versions 24 and 25 have no field check in `carried-fields.test.mjs`, although `guidelines/coding-saved-game.md` asks one: the gap predates this range and the slice's plan asks for version 26 only. It goes beyond the task's slice; a fix of I1 could extend to them cheaply.
- A mage whose only practice is in the gone skill, with an unsettled death: `teamAfterDeath` sees no practice and spends no use of the resurrection (against D-546's "spares no death its price"). The dropping of the gone skill from `skills` predates this range, and a document with an unsettled death comes only from damage or crafting (D-221).

## Checks

All run in a working copy of the head, after `npm ci` there.

- `npm test -- tests/sim/carried-save.test.mjs`: exit 0, 44/44.
- `npm test -- tests/sim/carried-versions.test.mjs`: exit 0, 10/10.
- `npm test -- tests/sim/carried-fields.test.mjs`: exit 0, 3/3.
- `npm test -- tests/sim/carried-team.test.mjs`: exit 0, 28/28.
- `npm test -- tests/sim/carried-outings.test.mjs`: exit 0, 22/22.
- `npm test -- tests/sim/knowledge-seen.test.mjs`: exit 0, 10/10.
- `npm test -- tests/view/page-carried-save.test.mjs`: exit 0, 6/6.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: 0 errors (run in the reviewed worktree).
- `npx prettier --check` and `npx eslint` on the six changed files: exit 0. `node tests/quality/eslint-size-rules.mjs`: exit 0, 0 over a threshold.
- Mutations and probe: `review-slice-12-mutate.mjs`, `review-slice-12-probe.mjs` beside this report. Both were run from `.runs/review-slice-12/` (their relative paths assume it; the mutate script expects a built copy in `wt/` there). The last mutation was run as `sed -i 's/BALANCE\.paces\.includes(/version !== 26 \&\& BALANCE.paces.includes(/' dist/browser/sim/carried-save.js` in the copy, then `node --test` of each of the three files.
- Not run: the full gate, a `progression` measurement and a mutation run of StrykerJS (the first two excluded by the handoff; hand mutations stood for the third).

## Reach beyond the dispatch

- D-546, D-548, D-549, D-563, D-190 whole: what the closing pays and takes, and how a gone identifier is named.
- `resurrection.ts`, `closed-outings.ts`, parts of `game.ts` (`settleDeath`, `settleCompletion`, `completionSettled`): the order of payment and loss.
- `tests/sim/carried-fields.test.mjs` whole: to judge the new check.

## Working copies

`.runs/review-slice-12/` (a detached worktree `wt/` with its `node_modules`, two scripts and logs): removed, the worktree with `git worktree remove --force` and `git worktree prune`. The two scripts are kept in `reports/`. No remainder.

## Unread material

- `guidelines/testing.md`, `guidelines/coding.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `src/browser/AGENTS.md`: read whole.
- D-96, D-206: read in part (the first passage and searched sentences; the output was cut). D-213, D-545: whole. Invariants `saved-game-reader`, `former-identifiers`, `understanding-order`: whole.
- `carried-team.ts`: the ranges around the change and the team reader, not the whole file.
- `tests/sim/carried-save.test.mjs`, `carried-versions.test.mjs`: the diff and the ranges around it. `carried-documents.mjs`: the head of the version 26 document and searches.

## Searches not found or unclear

none
