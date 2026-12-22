# Executor report, slice 2: the script that joins body and outfit

**Status:** done with concerns

## Commits (branch task/spotkanie-rzemieslnika, base f711cfbb, nothing pushed)

- `e5036b73` feat: scripts/craftsman-sprites.mjs and tests/craftsman-sprites.test.mjs (2 files, +403 lines)
- `1524fb6c` docs: foundations/part_map.md (+1), guidelines/coding-node-script.md (+1), guidelines/testing.md (+3 −1)

## What was made

- `scripts/craftsman-sprites.mjs` (new, 156 lines): exports `FRAME`, `SHEETS` (idle 4, run 6, bend 6, death 8 frames; per-frame shifts), `UsageError`, `joinSheet`, `readArguments`, `makeSprites`. The command runs only when started directly. It takes one argument, the directory of the body strips; reads `assets/sprite-sources/craftsman/outfit-*.png` relative to its own place; joins all four sheets before writing any; writes `assets/sprites/craftsman-*.png`. Reading and writing go through `.claude/skills/loop2-scene-art/image.mjs` and `cli.mjs` (`Refusal`).
- `tests/craftsman-sprites.test.mjs` (new, 247 lines): 14 Node tests. Join: table of sheets; replace; keep; shift per frame; outfit moves with body; refusals for body width, outfit height, partly transparent outfit pixel (names the frame), shift pushing a visible pixel out of its frame (names the frame). Arguments: `readArguments`; command with no argument, two arguments, a missing directory, a directory lacking a strip, each code 2 with a `usage:` line and no change to `assets/sprites/`.
- Shifts are first guesses from the lowest rows in the spec: idle, run and bend `[0, 16]` per frame; death `[0, 9]`, because the dying body reaches row 54 and 16 would push it out of frame. Slice 3 sets them.

## Checks

- Test first: `npm test -- tests/craftsman-sprites.test.mjs` before the implementation, with a stub module exporting empty functions: exit 1, 14 of 14 failing on assertions (log `.runs/executor-2/run-red.log`).
- After the implementation: the same command, exit 0, 14 of 14 pass (log `.runs/executor-2/run-green.log`).
- `npm test -- tests/invariants/test_cross_part_imports.py`: exit 0, 10 tests OK (`.runs/executor-2/cross.log`).
- `npm test -- tests/invariants/test_node_script_rules.py`: exit 0, OK with 1 expected failure, as before; the expected failure is the whole-directory scan, which other scripts still break (`.runs/executor-2/rules.log`).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors". Two warnings shown in the tail, both about `foundations/invariants.md` lines 236 and 1187 (`content-identifiers`, `understanding-order`). My commits do not touch that file, so they come from earlier commits on the branch. I did not check the rest of the warning list.
- `npx eslint` on both new .mjs files: exit 0. `npx prettier --write` applied to both.
- Not run: the full gate (`npm test` with no file argument), per the handoff limits. The file-argument run builds the game first (`node scripts/build.mjs`), as the gate does for `.test.mjs` files.
- Own-work check: the requirement most likely missed is that a failed run writes nothing. The command tests check the bad-call paths only. The write-after-all-joins order is covered by reading the code, not by a test, because a successful run would write into the repository's `assets/sprites/`.

## Concerns for the orchestrator

1. **Direct edits to foundation and guideline files.** `foundations/part_map.md`, `guidelines/coding-node-script.md` and `guidelines/testing.md` were edited by hand. AGENTS.md names `the-way-update-part-map` and `the-way-maintain-testing-guidelines` / `the-way-maintain-coding-guidelines` for that work, and I did not use them. The edits are one list line each (part map Files gains `tests/craftsman-sprites.test.mjs`; node-script table gains the `copy` row; testing guidelines gain the test in the integration Files list and in Where in code). The orchestrator should decide whether to re-run them through the named skills.
2. **Not in this slice, by the handoff's limits:** the colour and bounds checks of decision 8 (they need the finished files and the outfit layers, which are not here); the README; the body strips (not in the repository, not in `.runs/craftsman-body/` either, so the command has not been run on real input); the final shift values.
3. **Tests not run on real input:** no real `body-*.png` exists in this worktree, so the command's success path is not exercised.

## Reaches beyond the dispatch

- Read `guidelines/coding.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md` (whole), `.claude/skills/loop2-scene-art/image.mjs`, `png.mjs`, `cli.mjs`, `scripts/measure-passwords.mjs`, `tests/password-measurement.test.mjs` (head), `foundations/part_map.md` (build-tools, agent-workflow, browser-view ranges), `foundations/invariants.md` and `environment_facts.md` ranges, `.the-way/task-cycle/change/SKILL.md` and `slice.md`.
- Grepped `foundations/decisions.md` for the new decision (found D-539 at line 5981 and read it whole) and for D-537 context.
- Did not read D-271 (`foundations/decisions.md:5446-5590`) or D-29 (`foundations/decisions.md:474-488`) whole; the handoff names them, and I worked from the spec's decision 5 and the rules in `coding-node-script.md`.

## Working copies

- No worktree or clone was made. The logs in `.runs/executor-2/` are output files, not copies; they stay in the ignored `.runs/` directory.

## Unread material

- `foundations/decisions.md:5446-5590` (D-271) and `:474-488` (D-29): not read whole, see above.
- `.the-way/elements/part-map/skill/SKILL.md` and `.claude/skills/the-way-update-part-map/SKILL.md`: not read, because I did not use that skill (concern 1).
- `.claude/skills/loop2-scene-art/SKILL.md`: not read.

## Searches not found or unclear

- None of the searches came up empty. The search for other places that state the changed lists found only the lists I edited. (Places that state the join's role, such as the part map's build-tools description, were already written by the foundation entries.)

## Other places that state what changed

- `foundations/part_map.md` build-tools description already says the join and its dependence on agent-workflow (foundation entries, row 8); only the Files list changed here.
- `guidelines/testing.md` lines 416 and 508-509 (lists of test files): changed as above.
- `guidelines/coding-node-script.md` file table: changed as above.
- Changed outside this slice's Change list: none.
