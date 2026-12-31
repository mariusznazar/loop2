# Author report — the return step

**Status:** `done`

**Commit:** `4861e5fda83e10f8537a701c11d9e4e4c181708f` (from `b4b324df0ade2d4c68861030ad857c5c0d925b20`): one phrase of `guidelines/coding-saved-game.md`, 2 lines added, 1 removed. Not pushed. No foundation entry was written; none of D-1410 to D-1419 is used.

## The foundation against the change

- **Entries the task names:** D-950, D-413, D-206 and the invariant `saved-game-reader` — each still true, none altered.
- **Entries the search found:** D-77, D-405, D-406 and the invariants `gate-parts`, `node-test-selection`, `mutation-test-selection`, `save-version` — each still true. D-77 has a new test file enter a part by where it stands, with no list to extend; the checksum of the path keeps that.
- **Search:** the names and words of the change (shares, checksum, full document, group of versions, older version, `scripts/test.py`, `test_gate_parts`) over `foundations/*.md`.
- **Part map:** the new test file falls under `tests/sim/**` of `simulation`, the changed gate files under `build-tools`. No part gains a file pattern, a task or a dependency.

## Where each settlement went

| Settlement | Place | Why there |
|---|---|---|
| Node test files fall to shares by the checksum of their names | `scripts/test.py`, `guidelines/testing.md` | a rule for tests only, with its reason beside it; D-950 already holds the choice of parts |
| The weights of `PARTS` | `scripts/test.py`, comment at the value | a single table of numbers |
| Full documents are read once for each group of versions | `guidelines/testing.md`, `guidelines/coding-saved-game.md` | a rule for tests only, with its reason |
| The first versions of the groups | `GROUPS_FROM` in `tests/sim/carried-fields-fixture.mjs` | a single list, held by a test |
| The reader compares `version` with a written number or a constant of its text | `guidelines/coding-saved-game.md`, step 5 | a rule for code only |

- **Environment facts:** none due. The change rests on one behaviour of StrykerJS, the name `stryMutAct` in instrumented source, which only decides when one test is skipped. The template keeps a fact only where a decision or an invariant names it, and none does.
- **Glossary:** no new word of the product.

**Parts and their checks:**

- "nowy plik nie przesuwa żadnego innego" (`guidelines/testing.md`) — `test_a_new_node_test_file_moves_no_other_to_another_part` in `tests/quality/test_gate_parts.py`.
- The parts together are the whole run — the same file, invariant `gate-parts`.
- A new group starts at each version the reader compares with, and a group is read alike — `tests/sim/carried-version-groups.test.mjs`.
- Full documents are read in the file of the first checked version of a group — unchecked as a sentence; `checkFieldsOfVersion` does it.
- Weigh `PARTS` anew when one part takes clearly longer — unchecked.

## Other places that state what changed

Searched: `PARTS`, `gate_parts`, `node_shares`, "Node test files", the division of files and the full documents, in every tracked file outside `.the-way` and `foundations`. Corrected: step 4 of the author's list in `guidelines/coding-saved-game.md` said the full documents are checked in the file of the first version of a group; it is the first *checked* version (26 for the group from 25). `README.md` and `.github/workflows/tests.yml` say nothing that changed.

## The division on GitHub

Whole time of each job in the two runs present in `.runs/ci/`, both successful:

| Run | Commit | Part 1 | Part 2 | Part 3 | Part 4 |
|---|---|---|---|---|---|
| 52953872049 | `188f69fa9` (part A) | 8:35 | 6:33 | 10:44 | 9:02 |
| 52953875675 | `2ee776727` (parts A and B) | 10:48 | 8:49 | 7:44 | 7:21 |

The longest part differs between the runs, and the slowest job of each took about the same time (10:44 and 10:48). So these two runs show no gain in the length of a run from part B, and one run of each commit cannot separate the division from the speed of the machines. The table was not changed. The work of part 3's Node stage went from 550 s to 384 s of clock time, the direction part B is meant to give, with the same reservation.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0.
- `git diff --check` — clean.
- Not run: the full gate, and any test after the change of this step, which is one phrase of a guideline. No CI run covers `b4b324df0` or `4861e5fda` in what I have seen.

**Defects left uncorrected:** none met.

**Working copies:** logs and scripts in `.runs/author/` of the worktree, removed with the directory. A script for the time of each file, with a finer matching of names, was stopped before it ended; nothing here rests on it.

**Unread material:** none.

## Searches not found or unclear

none
