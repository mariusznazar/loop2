# Slice 3 report: rules that cannot start, the data of a map and the shortest action

**Status:** done

**Worktree:** `the task's worktree`, branch `task/nieaktualne-opisy-fundamentu`
**Base:** `e3e55690d4557bfe88abdd5da393edc550558f70`
**Commit:** `e60bd997c73ef6aa950fb0e76c181741b3d6ab55` (author identity from the repository's account rule, `the account's commit address`, left as configured)

## Files changed

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 10 | 11 |
| `foundations/invariants.md` | 1 | 10 |
| `tests/sim/actions.test.mjs` | 1 | 1 |
| `tests/sim/craft-and-tend.test.mjs` | 1 | 1 |
| `tests/sim/data.test.mjs` | 2 | 2 |
| `tests/sim/gear-combat-wear.test.mjs` | 4 | 4 |
| `tests/sim/skills.test.mjs` | 1 | 2 |
| `tests/sim/spells-actions.test.mjs` | 3 | 3 |
| `tests/sim/world.test.mjs` | 1 | 1 |

Total: 9 files, 24 insertions, 35 deletions (from `git show --numstat`). All changes are in binding sentences, the *Verification* field, withdrawn identifiers, or comment lines (`decision:` and `invariant:`). No code changed, so no invariant test was broken or seen failing again.

## What changed

- **D-309, binding words:** "is amber with neither reason" became "never names either reason"; "the health of the mage and of the creature" became "the health of the character and of the creature". Quotations in `actions`, `craft-and-tend` and `gear-combat-wear` follow the new words.
- **D-310, binding words:** the branch clause ("and a branch the character did not buy after them") left the sentence. The reason of a rule outside the repertoire now stands before the three reasons of combat, of the world and the backpack, and of the nature energy, and among those three the order of combat, world and backpack, nature energy stands as before. Quotations in `spells-actions` (three lines) follow the new sentence.
- **D-24, binding words:** "attacking creatures with how often they attack, and resources stand in the map's data" became "attacking creatures with how often they attack, resources, the caps of what is carried in and out, the skills the map suppresses (D-120) and the figure of an archetype (D-541) stand in the map's data". Quotations in `data` (two lines) and `world` (one line) follow the new words.
- **D-374:** the invariant `action-duration-minimum` is withdrawn. Its *Verification* (which named that invariant and a `tests:` clause) now reads `none`: each part of the old clause is held by a test with a `decision: D-374` line (`skills`, `craft-and-tend`, `deeper-branches`, `eating-time`, `tending`, `hatchet-gathering`, `tests/view/hatchet-time`).
- **`foundations/invariants.md`:** the entry `action-duration-minimum` is removed and a row is added at the end of the withdrawn list. Its *Successors* reads `none`, because the list takes only invariant identifiers and the decision that holds the sentence (D-374) is named in *Why*.
- **`tests/sim/skills.test.mjs`:** the line `// invariant: action-duration-minimum` above the walking test became `// decision: D-374 "An action shortened by bought branches or by a tool lasts at least one game minute."`. The line above the gathering test was removed rather than converted, because that test already carries a `decision: D-374` line; this keeps one line per test.

## Checks

| Check | Command | Result |
|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" (run after the withdrawn row's successor was corrected from `D-374` to `none`; the first run reported one error for that, now fixed) |
| Withdrawn identifier search | `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U 'action-duration-minimum'` | only match: the withdrawn row in `foundations/invariants.md`, which the check allows |
| Sim tests | `npm test -- tests/sim/skills.test.mjs` | exit 0, 28 pass, 0 fail |
| Sim tests | `npm test -- tests/sim/spells-actions.test.mjs` | exit 0, 13 pass, 0 fail |
| Sim tests | `npm test -- tests/sim/gear-combat-wear.test.mjs` | exit 0, 9 pass, 0 fail |
| Sim tests | `npm test -- tests/sim/actions.test.mjs` | exit 0, 35 pass, 0 fail |
| Sim tests | `npm test -- tests/sim/craft-and-tend.test.mjs` | exit 0, 36 pass, 0 fail |
| Sim tests | `npm test -- tests/sim/world.test.mjs` | exit 0, 12 pass, 0 fail |
| Sim tests | `npm test -- tests/sim/data.test.mjs` | exit 0, 94 pass, 0 fail |
| Quality test | `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | exit 0, 8 tests OK (107 s) |

Run with `LOOP2_INVARIANT_PROCESSES=2`, one file at a time, disk free about 159 GB at the start. Files were run in the order listed; none ran in parallel.

Invariant-test "seen failing once" does not apply: no invariant test changed its assertions; only comment lines changed.

**Own-work check:** the requirement most likely missed is that every `decision:` line quotes the new wording, and that no old wording is left in a line. Search of the tracked files for `neither reason`, `mage and of the creature`, `the one of combat comes first, then the world` and `and resources stand in the map` found no stale line; the only hit for the D-310 phrase is the new sentence itself, in the three `spells-actions` lines. Search for `invariant: action-duration-minimum` and `invariants: action-duration-minimum` found nothing.

## Decisions and choices

- **D-310 join:** the joining words "stands before the three of combat, of the world and the backpack, and of the nature energy, and among those three the one of combat comes first" are mine; the slice gave the content, not the words. Cost if wrong: a reader may take "before" as a rank over all reasons instead of over the three; the nearby paragraph on "nie działa w tej wersji" still says it stands before every other reason.
- **Withdrawn invariant successor:** `none`, not `D-374`. The rule for the invariants file lets *Successors* name only identifiers of that file. Cost if wrong: none for the check; the reader finds D-374 through *Why*.

## Unchecked or left as they are

- **D-309, *Verification*:** still says "the mage's health the signs read". It is not a binding word and not in the ready wording, so left as is. Named here as a place that states the old word.
- **D-24, *Verification*:** still says "No invariant and no test checks that how often a creature attacks stands in the map's data, or that a map's data may hold one furnace with its tile." It names no part of the new words (the caps, the suppressed skills, the archetype figure), so the unchecked part is now incomplete. Left for the orchestrator to decide; not in the ready wording.
- **D-24, *Relations*:** the new binding sentence cites D-120 and D-541; *Relations* was not changed.

## Working copies

- `.runs/slice-03`: one run script and the test logs of the checks above, removed after the report was written. The results are in the table above.

## Incident: edits in the main checkout, reverted

Three of my edits to `foundations/decisions.md` (D-309 "character", D-309 "never names", D-374 *Verification*) were first applied to the main checkout `the main checkout's foundations/decisions.md` instead of the worktree, because I used the wrong path in the batch. I found this by `git status` in the main checkout. Its diff contained only those three edits; I reverted it with `git checkout -- foundations/decisions.md` in the main checkout, and the main checkout is clean again. The edits were re-made in the worktree and are in the commit above. No other file in the main checkout was touched.

## Reach beyond the dispatch

- Read the method file `.the-way/task-cycle/change/SKILL.md` and `slice.md` whole, `guidelines/testing.md` and `guidelines/coding.md` whole, and the decision and invariant templates and their skills (`SKILL.md`) whole.
- Read the decision and invariant passages by the dispatch's ranges, and the D-310 *Verification* and *Rationale* to check the join.
- Searched `.the-way/elements/common/rules.md` for the form of withdrawn identifiers (*Successors*).
- The test files were not read whole (they are large); read by search and by the ranges in the dispatch.
- Not read: `decide_entry.md`, `draft.md` and `write.md` of the invariants skill (its step 4 names `write.md`). The withdrawal followed the template's form and the check passed.

## Unread material

- `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` and `plan.md`: not opened; the passages the handoff copies were used as given. The D-310 new wording is my join, see above.
- `tests/sim/*.test.mjs` in the Change list: read by search and ranges, not whole.
- `.the-way/elements/decisions/template.md`, `.the-way/elements/invariants/template.md`, skills `SKILL.md` files: read whole.

## Searches not found or unclear

- None that changed the result. The environment copy of the handoff's `tests:` clause check found each part of D-374's old clause already held by a test with a `decision: D-374` line.

## Cleanup

The run script and logs in `.runs/slice-03` were removed after this report was written; the directory is gone. No git worktree was made, so none was removed with `git worktree remove`. The remainder left behind: none.

## Follow-up from the coordinator: two leftovers in Verification

**Commit:** `49ba52071fa60b6e6341a09832232e7caca64000` (only `foundations/decisions.md`; no test file changed).

1. **D-309 *Verification*:** "No invariant and no test checks the mage's health the signs read" now reads "the character's health the signs read". Not changed, and flagged for the coordinator: the complies example in the same field still says "while the mage has 40 health", and the violates example says "counted at the mage's full health". These are examples of the same field, outside the named phrase; changing them is one more edit if wanted.
2. **D-24 *Verification*:** the unchecked parts now also name the caps of what is carried in and out, the skills the map suppresses (D-120) and the figure of an archetype (D-541). Search of the tests for a `decision: D-24` line held on each part:
   - caps of what is carried in and out: none holds the caps as a part. `tests/sim/data.test.mjs:807` (`decision: D-24`) asserts only the entry cap of one map (`lair.carryIn === 0`); that is one value of one map, not the caps as a part, so the part is listed as unchecked.
   - skills the map suppresses (D-120): no D-24 line; unchecked.
   - figure of an archetype (D-541): no D-24 line; unchecked.

   The field's form is kept: "No invariant and no test checks that how often a creature attacks stands in the map's data, that a map's data may hold one furnace with its tile, or that the caps of what is carried in and out, the skills the map suppresses (D-120) and the figure of an archetype (D-541) stand in the map's data."

Foundation check after this change: exit 0, 0 errors.
