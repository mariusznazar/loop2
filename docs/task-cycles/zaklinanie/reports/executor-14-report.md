# Report — executor of slice 14 (the tests of the data list the new content by hand)

**Status:** done with concerns

## Concerns for the orchestrator

1. **Content-identifiers tripwire is not the place for the ten identifiers.** The handoff says the ten new identifiers (four actions, the skill, five branches) stand in `tests/sim/content-identifiers.test.mjs`. That test's invariant (`foundations/invariants.md:236-245`) and its tripwire cover only maps, resources, items and archetypes. None of the ten is in those four catalogues, so I did not add them. Extending the scope is a change of the invariant, not of the test. Left unchanged, and no test of the slice covers the ten there.
2. **Former-names register already holds the ten.** `tests/sim/former-names.test.mjs` already lists the four actions (lines 71-74), `enchanting` in skills (line 153) and the five branches (lines 220-224). Nothing was added there; the test passes.
3. **Entries that now have a test, left as they are.** Per the handoff, I did not edit foundation entries. Two entries say no test holds yet a thing that a test now holds:
   - D-495 (`foundations/decisions.md:8821`): "No test holds yet the thresholds of „Zaklinanie przedmiotów”." — `tests/sim/skills.test.mjs` (the thresholds test, `enchanting: [1, 3, 6, 10, 16, 24]`) and `tests/sim/spells-data.test.mjs` now hold them.
   - D-121 (`foundations/decisions.md:9126-9177`, sentence "No test holds yet what brings the four actions „Zaklnij”"): `tests/sim/data.test.mjs` now holds the reveal rows of the four actions (the craftedAny rows and the treeDiscovered row) in the data. The sentence of the run-time reveal is not held by this slice.
   - D-290 (`foundations/decisions.md:11615`, "No test holds yet the places of the four actions „Zaklnij”"): `tests/sim/rule-pick-data.test.mjs` and `tests/sim/spells-data.test.mjs` now hold their question and their group. The column-layout part of that sentence is still unheld.
4. **Foundation check fails with 11 errors, none in this slice's files.** Details under the checks. The errors are quotations of D-495 and D-306 in files outside my *Change*, which quote an older text of the decisions.
5. **Accidental edit of the main checkout, reverted.** My first `data.test.mjs` edits were written to `tests/sim/data.test.mjs` (the main checkout) instead of the worktree. I reverted that file there with `git checkout -- tests/sim/data.test.mjs` (the diff held only my insertions, 0 deletions). The main checkout is clean again (`git status --short` empty). The same edits were then made in the worktree and committed.

## Commits

- `968fca9a` test: :white_check_mark: write out the four enchantings and their skill by hand in the data tests (D-121, D-290, D-495, D-496, D-793)

## Files changed (committed in 968fca9a)

| File | Added | Removed |
|---|---|---|
| `tests/sim/data.test.mjs` | 46 | 2 |
| `tests/sim/program-closed-lists.test.mjs` | 9 | 0 |
| `tests/sim/rule-pick-data.test.mjs` | 5 | 1 |
| `tests/sim/skills.test.mjs` | 18 | 2 |
| `tests/sim/spells-data.test.mjs` | 22 | 10 |

Not changed (the slice's *Change* names them, but no change was needed or the scope is elsewhere):
- `tests/sim/content-identifiers.test.mjs`: see concern 1.
- `tests/sim/former-names.test.mjs`: already holds the ten identifiers (concern 2).
- `tests/sim/archetypes.test.mjs`: passes; the mage's predispositions it does not assert.

## What changed, by file

- `program-closed-lists.test.mjs`: the four `enchant*` kinds added to `ACTION_KINDS` (the tripwire against the data); four valid rules added to `VALID` (club for flame, ember and frost; fiber tunic for warmth); header sentence updated.
- `rule-pick-data.test.mjs`: the question "Co zakląć?" for each of the four actions; the title counts 22 actions with a target.
- `data.test.mjs`:
  - the group list of ACTIONS gets the four `enchant*` entries with group `spells`, after `renew`;
  - three revealing rows added after the `renew` row: `craftedAny enchantable` → `enchantFlame`; `craftedAny clothing` → `enchantWarmth`; `treeDiscovered enchanting` → `enchantEmber`, `enchantFrost`;
  - club row gets `enchantable: true`;
  - `grownBy` list gets the enchanting skill with four pairs, after the spell trees;
  - the mage's predispositions list gets `enchanting` (sorted between `emberSpell` and `exploration`); skills count 20 → 21;
  - new test: the fang's description equals "Ostry kieł, z którego robi się nóż i którym mag wiąże zaklęcie z rzeczą." (D-487 quoted);
  - D-495 quote updated to "The twenty-one character skills" in the three-trees test.
- `spells-data.test.mjs`:
  - group Czary lists `wrap, sense, renew` plus the four enchantings, last (title updated);
  - the spell trees test now checks `ids.slice(-8, -1)` equal to the seven spell trees, `ids.at(-1)` = `enchanting`, 21 skills; D-495 quote updated;
  - the mage predispositions test checks the last eight, ending with `enchanting`;
  - the count of inflecting preview units 16 → 17 (the `Mocniejszy płomyk` preview's unit is an object, D-793).
- `skills.test.mjs`:
  - thresholds test adds `enchanting: [1, 3, 6, 10, 16, 24]`; D-495 quote updated;
  - new test: the five branches of the enchanting skill, in order, with tier and costs (`strongerWeaponFlame` 1 [1,1]; `longerClothingWarmth` 2 [1]; `weaponEmber` 3 [2]; `weaponFrost` 4 [2]; `cheaperEnchanting` 5 [1,1]), quoting D-496 and D-793. Imports `BRANCHES` from the built skills data.

## Checks

Memory was checked before the first test (7.7 GB free). Tests were run one file at a time, directly. No run went through the heavy queue, no browser was used, and no run was longer than a few minutes.

- `npm test -- tests/sim/program-closed-lists.test.mjs` — exit 0 (after the change; failing before: `ACTION_KINDS` lacked the four kinds).
- `npm test -- tests/sim/content-identifiers.test.mjs` — exit 0 (no change; scope note concern 1).
- `npm test -- tests/sim/former-names.test.mjs` — exit 0 (no change; already held).
- `npm test -- tests/sim/rule-pick-data.test.mjs` — exit 0 (failing before: four missing questions).
- `npm test -- tests/sim/skills.test.mjs` — exit 0 (new branches test seen passing; it was not seen failing first, since it asserts existing data).
- `npm test -- tests/sim/archetypes.test.mjs` — exit 0 (no change).
- `npm test -- tests/sim/data.test.mjs` — exit 0 (failing before: group list, the craftedAny and treeDiscovered rows, `enchantable` on club, the skill pair list, the predispositions, the skill count; the fang description test passes on existing data, not seen failing first).
- `npm test -- tests/sim/spells-data.test.mjs` — exit 0 (failing before: the Czary group, the spell tree slice, the inflecting units count 17 vs 16).
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — **exit 1, 11 errors**, none in the files of this slice after my quotation fixes. The listed errors are, at `tests/view/character-skills.test.mjs:27` and `tests/view/spell-trees.test.mjs:81` (D-495), and `tests/view/rule-pick-view.test.mjs:864`, `tests/view/rule-picks.test.mjs:220`, `tests/view/rule-picks.test.mjs:400` (D-306), plus the D-495 lines in `tests/sim/tending.test.mjs`, `tests/sim/tiers.test.mjs`. Each is "the quotation stands in no binding sentence". These files are outside my *Change* and I did not touch them. The two D-495 quotes in my files (`data.test.mjs` and `skills.test.mjs`) were the same old text; I updated them to "twenty-one", and the check no longer flags them.

Not run: the full `npm test` (the handoff says the full gate runs in CI only); `tests/quality`; `npm run build` and `npm run typecheck` (not needed; the slice changes only tests and the built data already existed in `dist/`).

## Own-work check (section 3)

- Requirement: the four actions, the skill and its five branches, the reveal rows, `enchantable` on the club, and the fang's description are written out by hand in the named tests.
- Check: the eight test files run through `npm test -- <file>`, each exit 0; the failing runs before the edits are listed above.
- Showed: all eight pass; the checks for the rows and the groups read the data that the test writes out by hand.

## Working copies

None. I worked in the worktree itself. My test-run logs were written to the session scratchpad (`a directory outside the repository`). They are run output, not working copies, and I removed them before returning.

## Reaches beyond the dispatch

- Read `foundations/invariants.md:236-245` (content-identifiers) whole; it sets the scope that rules out the ten identifiers (concern 1).
- Read `src/browser/sim/data/actions.ts:545-620`, `src/browser/sim/data/items.ts:462-474`, `src/browser/sim/data/enchanting.ts` (whole) and `src/browser/sim/data/skills.ts` around line 194 and 850 to check the data the tests write out. Read-only.
- Read `foundations/decisions.md` D-487 (heading and statement, lines 9490-9492), D-496 (lines 8830-8834), D-793 (lines 8960-8966), D-549 (4634-4649), D-290, D-495, D-121 — for quotations.
- Read `.the-way/task-cycle/change/SKILL.md` and `slice.md` whole (method).
- Read `a private note of the author` before the commit (a hook required it), and `scripts.md` once (the hook fired on a one-line `node -e` call).

## Other places that state what changed

- Search for `The twenty character skills` (old D-495 quotation) across `tests/`: found in `tests/sim/data.test.mjs:1780` and `tests/sim/skills.test.mjs:123` (both in my *Change*, changed to "twenty-one"), and in `tests/sim/tending.test.mjs:110`, `:131`, `tests/sim/tiers.test.mjs:182`, `:206`, `:234`, `tests/view/character-skills.test.mjs:27`, `tests/view/spell-trees.test.mjs:34`, `:81` (outside my *Change*, named, not changed).
- Search for the D-306 quotation that the foundation check flags: `tests/view/rule-pick-view.test.mjs:864`, `tests/view/rule-picks.test.mjs:220`, `:400` (outside my *Change*, named, not changed).
- Count "20 skills" in `tests/sim/data.test.mjs` (the skill count) — changed to 21.
- The "eighteen actions that take a target" title in `tests/sim/rule-pick-data.test.mjs` — changed to "twenty-two".
- The count "16" of inflecting units in `tests/sim/spells-data.test.mjs` — changed to 17.
- Searched in the product for the counts in product text: no product file changed.

## Defects left uncorrected

- Foundation-check quotation errors listed above (`tests/sim/tending.test.mjs`, `tests/sim/tiers.test.mjs`, `tests/view/character-skills.test.mjs`, `tests/view/spell-trees.test.mjs`, `tests/view/rule-pick-view.test.mjs`, `tests/view/rule-picks.test.mjs`): outdated quotations of D-495 and D-306. Outside this slice's *Change*; not corrected.

## Unread material

- `.runs/task-cycles/zaklinanie/plan.md`: the handoff names the foundation entries rows 12, 19 and 20 as "Foundation entries, rows" of the plan; I read the decisions they name (D-121, D-290, D-495), not the plan's rows.
- `guidelines/coding.md`: AGENTS.md says to read it before changing product code, including tests. I did not read it.
- `foundations/invariants.md:363-372` (program-closed-lists) and `foundations/invariants.md:1427-1435` (former-identifiers): not read.
- `foundations/decisions.md` D-497 (line 8849): not read.
- D-496 read only as the excerpt lines 8830-8834 (`rg -A 4`), not the whole entry; D-793 read through its statement only (8960-8966), not its *Verification*.
- `.runs/task-cycles/zaklinanie/task.md`: read lines 30-95 only; the handoff asked for 32-33, 54, 70-75, 90-91, all of which are inside that range.

## Searches not found or unclear

- The handoff says the ten identifiers "stand in the tripwire tests/sim/content-identifiers.test.mjs"; the tripwire covers only maps, resources, items and archetypes (`foundations/invariants.md:236-245`). Unclear whether the orchestrator wanted the scope extended. Not done (concern 1).
- The handoff says the test of the fang's description belongs in `data.test.mjs`; no existing test pinned item descriptions, so I added one. Not a search failure, but unclear whether the orchestrator expected the description in a different test.

## Choices and adaptations

- Chose the revealing row for `enchantWarmth` as `craftedAny` with `property: "clothing"`, as the data (`src/browser/sim/data/actions.ts:615`) states it, not the same event for each clothing piece.
- Used `item: "fiberTunic"` as the warmth target in the closed-list VALID program; `enchanting.test.mjs` uses the same.
- Did not change `archetypes.test.mjs` (its assertions cover the craftsman and the mage's word, not the mage's predispositions list).
- No test of mine was checked by a mutation run.

## Problems as observed

- The first `data.test.mjs` edits went to the main checkout, reverted (concern 5). Cause: I used the main checkout's absolute path by mistake; the worktree path is `the task worktree`.
- `npm test` and `node --test` both use the built `dist/` as it stands; I did not rebuild it. The built data already had the four actions, the skill and the branches, so the tests exercised the current data.
