# Report: slice 2

**Status:** done

**Commit:** 18390592 feat: :sparkles: turn an image of a movement into the layers of a figure

| File | Added | Removed |
|---|---|---|
| src/browser/sim/data/figures.ts | 151 | 0 |
| src/browser/view/scene-figure.ts | 261 | 0 |
| tests/view/scene-figure.test.mjs | 662 | 0 |
| guidelines/coding-content-data.md | 1 | 0 |
| guidelines/coding-browser-module.md | 1 | 0 |

## Checks

- Failing first: `npm test -- tests/view/scene-figure.test.mjs` against stubs that return empty lists: exit 1, 22 of 25 failed on assertions. Three passed: the two on the data files, which were already written, and the one on the shift, which passed on empty lists; it got an assertion of the torso's literal place afterwards.
- Same command on the finished code: exit 0, 26 passed.
- `npm test -- tests/sim/content-identifiers.test.mjs`: exit 0
- `npm test -- tests/invariants/test_simulation_isolation.py`: exit 0
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0
- `npx eslint` and `npx prettier --check` over the three code files: exit 0 each
- `npm run typecheck`: exit 0 (one earlier run, exit 1, on a type error in the draft, corrected)
- `python -B .the-way/elements/common/foundation_check.py`, run because the test has lines `decision:`: exit 1, 2 errors, neither about this slice. The invariants `application-build-drawings` and `drawings-server-access` have no test that cites them. No tracked non-Markdown file cites them at the base 892dda94 either (`git grep` run there, no match), and this slice does not touch them. The script itself was not run on a copy of the base.
- Not run: the full gate, as the handoff says.

## Own-work check

Requirement most likely unmet: turns, mirroring and the box mean the same whichever way the cells are drawn and the figure faces. Checks:

- A test compares a figure with every cell drawn facing left with the one drawn facing right: the same pixels, facing both ways, standing, kneeling, lying and kicking, with a thing in the hand. It passes. The leg cells in the test have empty margins, so a box confused with the whole cell is caught.
- 18 one-line breaks of the built module, one at a time, each run against the test: all 18 made it fail. The script is `slice-2-mutations.py` beside this report; run it from the worktree's root after a build.

**Walk:** none. Nothing in the game uses the module yet, so this slice alters no behaviour a user sees.

## Choices

- **A layer is mirrored first and then turned.** Its `turns` are against the clock as seen on the screen, and its x and y are the corner of the turned cell. Rejected: turns in the figure's own direction, which every reader of the layers would have to work out again. Whoever draws the layers must keep this order; otherwise figures facing left turn the wrong way.
- **`figureLayers` gives null where the figure lacks a drawing of the image.** Rejected: giving the layers it has, which could be drawn in half. Cost if wrong: if the page wants a partial picture beside the gap, this must change.
- **`lackedDrawings` also names** a held thing with no row in the table (`{ thing }`) and a torso drawn only for another posture (with `legs`). Rejected: silence, which would hide a mistyped thing. Cost if wrong: small, one branch.
- **The figure holds** the column of the base as it faces right (wolf: 19, which is column 44 of the file mirrored) and `sink`, the rows of its frame below the line.
- **Things are always drawn as a figure facing right holds them**, also where the figure's own cells face left.
- **The wolf's `leaning` is cell 2 of the bite** (counted from 0), the deepest lunge. Its base is at column 44 in both cells, so facing left both are drawn exactly where the sheet has them. By the marks of the coat, the rump in the bite cell lies about one pixel further right; following it would have moved the whole cell by a pixel. Rejected for the spec's "drawn just as its file holds it".
- **The wolf's points were read by eye** from a dump of the pixels. The test checks that each is on a filled pixel, not that it is anatomically right. Which hip and shoulder is the near one is my reading; nothing uses them while the wolf's limbs are not drawn apart.
- **The animals' table is `CREATURE_FIGURES`**, apart from `ARCHETYPE_FIGURES`, which is empty and allows missing rows.

No mismatch between plan and code needed an adaptation, and no invariant test was changed.

## Other matters

- **Other places that state what changed:** the tables of the two guideline files got their rows. The test holds sentences of D-711 by three lines `decision:`, while *Verification* of D-711 (foundations/decisions.md:14261) has no clause `tests:`. That file is outside this slice's *Change*, so it is only named here.
- **Code taken over:** none.
- **Reaches beyond the dispatch:**
  - .the-way/elements/decisions/template.md, passages on the line `decision:`, for its form
  - src/browser/view/scene-movement.ts and tests/view/scene-movement.test.mjs, for the type of the held things and the style of the tests
  - src/browser/view/scene-memory.ts, the type `Facing`
  - the tsconfig files, for the strictness of the types
  - guidelines/coding-content-data.md, as a changed file
- **Unread material:** guidelines/testing.md in part: not read were the rows of the table under *Trust boundaries*, the section *Mutation testing* and the ends of some very long lines.
- **Searches not found or unclear:** none.
- **Working copies:** the scripts and outputs stood in .runs/executor-2/, now removed. No worktree or clone was made.
- **Long commands:** none over 15 minutes.
