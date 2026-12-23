# Report of the planner

**Status:** done with concerns

- Plan: `.runs/task-cycles/scena-na-three-js/plan.md`, 36 slices, 16 foundation entries, coverage, choices, and the fate of every case of `tests/view/scene*.test.mjs`.
- Size report: `.runs/task-cycles/scena-na-three-js/plan-size.md`, the output of `slice_size.py`. All 36 slices fit; 10 files and 147,840 tokens are the largest. Eleven of them fit by the ranges of one file.
- Shape: moves first (1 to 3), library, still picture and forest (4 to 8), logic with tests (9 to 16), component and switch (17 to 26), drawing (27 to 32), measuring, texts and the whole walk (33 to 36). No open design choice and no reserved choice was found.

## Concerns

1. **The size report cannot count files an earlier slice makes.** Such files stand in *Goal* ("read whole ..."), since a missing file in *Read* makes a slice unchecked. By estimate, not by measurement, slices 12, 15, 16, 17 and 19 come near 145,000 to 150,000 tokens once the timeline and the host exist; slice 19 is told to read only the interface of the host. An executor that runs out of room returns, and the slice is split. Proposed answer to a refusal: read the styleguide's section of the run screen and its rules, not the whole file, in slices with no look (9 to 13, 15, 16).
2. **The styleguide takes about 66,000 of the 150,000 tokens in every slice of the browser view.** `AGENTS.md` asks for it before any change of that part, pure logic and tests included, so I kept it everywhere. This is what makes 36 slices.
3. **The branch shows the still picture and the sentence from slice 20 to slice 27**, and test files fail from slice 20 to slice 23; slice 20 names them with the slices that make them pass. The branch is not to be merged in between, which the task already requires of the request as a whole.
4. **The held clock is first tried in slice 27.** If it does not hold the scene, the slice returns with a question. No earlier slice rests on it.
5. **The overlap of discovery plaques and the badge is first checked in slice 7.** The spec allows moving the plaques; if today's places cannot satisfy it, the slice returns with numbers.
6. **The foundation check reports quotations that no longer stand** between the entries and slices 2, 18 and 33. The plan names the files. A report on any other file is a fault.
7. **The path `body-row-cells.tsx` in slice 1 holds the word "row"**, which plans otherwise keep for references to the foundation entries. It is a file name and cannot be avoided: the file takes the type `SceneStanding` that moves.
8. **Who gave the answers on D-415** is to be checked again when the entry is written, as the task's settlement needs it; I did not check it.

## Guidelines

- Missing: none for TypeScript and Node files. Style sheets have no kind of their own; the coding guidelines put it off.
- Uncertain: the coding guidelines of the browser view speak of React screens and pure modules, and hold no rule for a long-lived object with a frame loop (`scene-host.ts`) or for a library of drawing (`stage-*.ts`). The plan rests on the spec there and gives the first two of these slices to the strongest class.
- Order against the styleguide's example (environment and library, values in the source, screen, states): kept, except that moves and pure logic come before the values and the screen.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/task-cycle/slice_size.py` on the plan | passed, every slice fits |
| The test files named in *Checks* exist or are made by the same or an earlier slice | passed, own script |
| `.the-way` stands on the recorded commit 49639a42; branch clean at 32172129 | passed |
| `python -B .the-way/elements/common/foundation_check.py` at the base | 0 errors |
| `node tests/quality/eslint-size-rules.mjs` at the base | 0 over the threshold |
| `npm test`, a build, a run of the game, the trial | not run; a plan changes no product file |
| Installing or bundling three.js; a PNG as a data address | not tried; slices 4 and 5 |

## Reach beyond the dispatch

- Read as a precedent of the form: `plan.md` and `plan-size.md` of the parallel cycle `zapisy-miedzy-wersjami`, and `plan-size.md` of the cycle `testy-karty-i-python`.
- Read in the-way beyond the method: `task-cycle/slice_size.py`, `product-guidelines/reading.md`, `task-cycle/change/ui_check.md`, heads of the styleguide and coding maintenance skills.
- Read only, nothing changed: the trial at `(the trial's worktree)` (`git status`, the difference of `package.json`, the start of `trial/check.mjs`), the list of `(the predecessor game's repository)/public/sprites`, the designer's two probes and one picture, the Dockerfile, the compiler settings and the invariant tests.

## Working copies

`.runs/planner/` in this worktree held `ranges.py`, `ranges.json`, `ranges.txt`, `make_plan.py`, `patch.py`, `patch2.py`, `patch3.py`, `paths.py` and `s.txt`. All were removed with the directory before the return. No copy stood anywhere else.

**Unread material:**

- `guidelines/styleguide-browser-view.md`: only its headings, its table of files and parts of the section "The screen of a map run", with long lines cut.
- `guidelines/testing.md`: the first 54 lines and lines 191 to 330 only in part; `guidelines/coding.md` read with long lines cut.
- The skills `loop2-play` and `loop2-scene-art`: headings only.
- The entries in `foundations/decisions.md`: as the task and the spec quote them, not whole; the plan gives their ranges to the slices.
- The trial's `stage.ts` and the designer's other pictures.

**Searches not found or unclear:** none.

**Open questions:** none for a human. For the orchestrator, only the one in concern 1, with its proposed answer.
