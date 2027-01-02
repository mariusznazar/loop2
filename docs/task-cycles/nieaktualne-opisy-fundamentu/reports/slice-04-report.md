# Slice 4 report — archetypes, judging, conditions and the test of content revision

**Status:** done with concerns

**Commits:** `1921dfc30` (the ready wordings, the test lines and the content-revision test) and `7f96da67a` (the D-192 *Verification* follow-up, from the coordinator's message). Both on `task/nieaktualne-opisy-fundamentu`, on base `49ba52071`. Working tree clean after the second commit.

## Follow-up: D-192 *Verification* (commit `7f96da67a`)

The coordinator asked that D-192's *Verification* must not read `none` while a part of its sentence has no test with a `decision:` line. The resource clause of the new sentence is therefore written as an unchecked part, in the field's own form, with its pair of examples. No test file changed.

- *Verification* now reads: "No invariant and no test checks the resource that the actions of a fight of the archetype use up, the one its archetype's data name (D-1260)." Followed by `complies:` and `violates:` lines.
- The foundation check was re-run after the edit: 0 errors.
- Concern 1 below is resolved by this commit. Concern 2 stands.

## Files changed

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 5 | 11 |
| `tests/sim/team.test.mjs` | 2 | 2 |
| `tests/sim/weapon-wear-runs.test.mjs` | 1 | 1 |
| `tests/sim/content-revision.test.mjs` | 3 | 3 |

Total: 4 files, 11 insertions, 17 deletions.

## What changed, per the plan's Ready wordings

- **D-192, binding words:** "the predispositions of its archetype" became "the predispositions of its archetype and the resource its actions of a fight use up (D-1260)". The sentence is now "A character is described by traits, character skills and the predispositions of its archetype and the resource its actions of a fight use up (D-1260)."
- **D-192, *Rationale*:** "that is the mechanism a second archetype, and a branching of archetypes, would require" became "that is how the archetypes differ".
- **D-192, *Verification*:** the `tests:` clause left. Its part, "a created character holding its archetype, its traits and its character skills, its traits holding carrying capacity alone", is matched by `tests/sim/team.test.mjs` (line 91, test "a character created with no archetype named…"), which carries `decision: D-192`. Its other part, "a number that acts in one action … belongs to the tree", is matched by `tests/sim/data.test.mjs:1728`, which carries `decision: D-192`. No part was left unchecked, so the field now reads `none`. No test line was added for it.
- **D-439, binding words:** "the counts of blows the character holds (D-145)" became "the counts of blows the character holds outside a map run (D-145)". D-439 has no `tests:` clause, so its *Verification* is unchanged.
- **D-491, binding words:** " and never types it as text" struck. The sentence "Conditions are chosen from a closed list, never written as expressions." stays, and its lines in `tests/sim/condition-tree.test.mjs` stay. No test quoted the struck words.
- **`decision:` lines updated to the new wording:**
  - `tests/sim/team.test.mjs:91` and `:164` quote the full new D-192 sentence.
  - `tests/sim/weapon-wear-runs.test.mjs:477` quotes the new D-439 sentence.
- **`tests/sim/content-revision.test.mjs`:** the test name at line 191 is now "a program appended to the list is made at 0 and keeps the name and the content it was given", and its comment no longer speaks of a pulled program or of a revision carried from a previous save. The checked behaviour is unchanged.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |
| Team test | `npm test -- tests/sim/team.test.mjs` | 0 | 28 pass, 0 fail |
| Weapon wear runs | `npm test -- tests/sim/weapon-wear-runs.test.mjs` | 0 | 9 pass, 0 fail |
| Content revision | `npm test -- tests/sim/content-revision.test.mjs` | 0 | 39 pass, 0 fail |
| Condition tree | `npm test -- tests/sim/condition-tree.test.mjs` | 0 | 13 pass, 0 fail |
| Quality invariants | `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | 0 | Ran 8 tests, OK |

Each test file ran alone with `LOOP2_INVARIANT_PROCESSES=2`. Free disk was about 170 GB at the start. The logs stay in `.runs/slice-04/`: they are test output, not working copies.

**Invariant tests seen failing:** none. This slice touches no invariant test and no test that holds an invariant.

**Own-work check:** the requirement is that each `decision:` line quotes the sentence the test holds, and that the quote stands in the binding words. The foundation check confirms the quotes stand in the binding words, with 0 errors. I did not run a mutation.

## Concerns for the orchestrator

1. (Resolved by `7f96da67a`; the resource is now an unchecked part of D-192.) **The resource half of D-192 is quoted but asserted by no test.** `team.test.mjs:91` and `:164` now quote the whole new sentence, as the plan asks. Those tests check the archetype, the traits and the skills of a created character. They do not check that the archetype's fight resource is the one the sentence names. The resource is checked by the D-1260 tests (`tests/sim/fight-resources.test.mjs`), which do not carry a D-192 line. So D-192's *Verification* reads `none`, but the sentence's resource clause has no test carrying a D-192 line. If the orchestrator wants the clause held by a test, the line belongs in `fight-resources.test.mjs`, which is outside this slice's *Change* list. I did not change it.
2. **Decision skill not run as a flow.** AGENTS.md says foundation entries are written only through the project skill `the-way-record-decision`. I have no Skill tool, and I did not read that skill's `read.md` or `decide_entry.md`. I followed the handoff's reading list (`template.md` and `skill/SKILL.md`) and wrote the edits as the plan's Ready wordings give them. The foundation check passes.

## Reach beyond the dispatch

- Read `foundations/decisions.md` D-145, D-1260, and the ranges of D-192, D-439, D-491, D-442 given in the handoff, plus `tests/sim/team.test.mjs` and `tests/sim/content-revision.test.mjs` whole. Reason: to verify the test lines and the names.
- Did not open `task.md` or `plan.md` whole. I used the passages the handoff quotes.

## Other places that state what changed

- Searched the tracked files (excluding `.the-way`, `node_modules`, `.runs`, `.git`) for "predispositions of its archetype", "counts of blows the character holds", "never types it as text", "mechanism a second archetype" and "branching of archetypes", in plain regex across lines.
- Found: D-192 itself, D-439 itself, D-491 itself, and the `decision:` lines in `team.test.mjs` and `weapon-wear-runs.test.mjs` that I changed. Also `foundations/decisions.md:9528` and the `decision: D-120` lines, which quote a different sentence with "predispositions of its archetype" in it. Those are D-120 text and stay as they are.
- Changed: all of the above inside my *Change*. Nothing changed outside my *Change*.

## Unread material

- `.the-way/elements/decisions/skill/read.md` and `decide_entry.md`: not read. See concern 2.
- `task.md` and `plan.md`: only the passages the handoff quotes.
- `guidelines/coding.md`, `guidelines/testing.md`: read whole.
- `foundations/decisions.md` D-442: read in the range the handoff gives.

## Searches not found or unclear

- none

## Working copies

- None made. The runs happened in the worktree itself. Nothing to remove.
