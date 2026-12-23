# Executor report — slice 1: the game's build refuses a PNG that is not pixels alone

**Status:** `done with concerns`

Concerns: (a) I edited two files in the main checkout `the main checkout` by mistake (see Working copies and slips); both edits were reversed there and redone in the worktree, and the main checkout is clean again. (b) The `ruff` check of the new Python file could not run here (see Checks not run). (c) The full gate `npm test` was not run, as the handoff asks.

## Commits

- `c42ebbf1` on `task/strona-przegladu-rysunkow` — `feat: :shield: refuse a sprite file that holds more than pixels when the game is built`. Base `80866e7c`.
- Author: `the address of the branch history`, the address 19 of the last 20 commits of the history use.

## Files changed

| File | Status | Added | Removed |
|---|---|---|---|
| `scripts/png-check.mjs` | new | 139 | 0 |
| `scripts/static-files.mjs` | changed | 12 | 1 |
| `scripts/build.mjs` | changed | 16 | 1 |
| `tests/png-check.test.mjs` | new | 208 | 0 |
| `tests/invariants/test_sprite_file_content.py` | new | 78 | 0 |
| `tests/invariants/test_node_script_rules.py` | changed | 1 | 1 |
| `guidelines/coding-node-script.md` | changed | 1 | 0 |
| `foundations/part_map.md` | changed | 2 | 0 |

Total: 457 added, 3 removed.

What the change does:
- `scripts/png-check.mjs` exports `checkPng(bytes, name)`. It returns nothing for a PNG of pixels alone and throws an `Error` whose message names the file otherwise. It checks: the signature; only IHDR, PLTE, tRNS, IDAT and IEND, each whole and with a right CRC (built-in `zlib.crc32`); IHDR first, IEND last and empty, one IDAT run, PLTE and tRNS before IDAT and in order; a colour kind and bit depth PNG allows; IHDR's compression, filter and interlace methods; PLTE and tRNS sizes per kind; and pixel data that inflates to exactly the size the header asks (an interlaced picture counts its seven Adam7 passes), with no bytes after the zlib stream and none after IEND.
- `scripts/static-files.mjs` gets `checkSpriteFiles(root)`, which runs `checkPng` on every file of `assets/sprites/` whose name matches `/\.png$/i`. `copySpriteFiles` is unchanged, so what is copied does not change.
- `scripts/build.mjs` calls `checkSpriteFiles(root)` first, only when not in `--check` mode, before the `rm` of the output directories and before the TypeScript steps. On refusal it prints the message to stderr and exits with 1.

## Test-first evidence

1. `tests/png-check.test.mjs`, red, before the module had its logic (the module was an empty stub so the tests reached their assertions): `.runs/executor-1/red-png-check.txt`. Three tests failed by assertion: "a text chunk is accepted", "an interlaced picture is accepted…" (the flat 30-byte variant was accepted), and "bytes that are no PNG are accepted". The exit code of that background run was not captured in the file. The output shows the failures.
2. `tests/invariants/test_sprite_file_content.py`, red, on the base `scripts/build.mjs` (from `git show HEAD:`), with the new static-files and png-check modules present: `.runs/executor-1/red-sprite-content.txt`. Result: `npm test` exit 1, `FAILED (failures=2)`. Both probe subtests failed with `AssertionError: 0 == 0`, meaning the base build exited 0 on a text-chunk PNG and on an upper-case `.PNG` that is not a picture. The pass test passed on the base. I then restored my `build.mjs` (checked with `cmp`).

## Green runs

- `npm test -- tests/png-check.test.mjs`: `.runs/executor-1/green-png-check.txt` and, after one more case was added, `.runs/executor-1/green-png-check-2.txt`. 6 of 6 pass, 0 fail.
- `npm test -- tests/invariants/test_sprite_file_content.py`: `.runs/executor-1/green-sprite-content.txt` and the rerun `green-sprite-content-2.txt`. `Ran 2 tests … OK`, npm exit 0. The pass test runs the full `scripts/build.mjs` on a copy of the tree. The refusal test runs the build on a copy with one probe file, expects a non-zero exit, expects the probe name in the output, and expects a pre-created `dist/public/kept.txt` to survive.
- `npm test -- tests/invariants/test_node_script_rules.py`: `.runs/executor-1/green-node-rules.txt`. `OK (expected failures=1)`, npm exit 0. The rule test is still an expected failure because the scripts of the "do not copy" rows break the rule, as before. The control test passes with `png-check.mjs` now listed in `MODULES`.

## Checks

| Check | Command | Exit / result |
|---|---|---|
| Build on the unchanged tree | `npm run build` | exit 0 (`.runs/executor-1/build-unchanged.txt`) |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 0, `0 errors` (`foundation-check-2.txt`); run after `git add` of the new files, since an earlier run before the add reported them as untracked |
| ESLint | `npx eslint scripts/png-check.mjs scripts/static-files.mjs scripts/build.mjs tests/png-check.test.mjs` | exit 0 |
| Prettier | `npx prettier --check` on the same four files | exit 0 (`prettier-final.txt`); two files were reformatted with `--write` before the commit |

### Checks not run

- The full gate `npm test` with no arguments: not run, the handoff forbids it; CI runs it on the request.
- `ruff format --check` and `ruff check` on `tests/invariants/test_sprite_file_content.py`: not run. Ruff 0.17.1 is not installed here, and `.runs/quality-venv` does not exist in this worktree. I checked by hand that no line is over 100 characters (the configured width). The formatter may still want a different layout, so the gate's `ruff-source-format` may report it.
- `tests/quality/test_node_test_selection.py`: not run. The new `tests/png-check.test.mjs` is a `*.test.mjs` under `tests/`, so it is picked up by the gate's glob as the guideline says; I did not run the selection test itself.

## Own-work check (section 3)

- Requirement that my work most likely misses: the check must refuse *every* non-pixel form, and a sloppy inflate could accept extra bytes or a too-long stream.
- Check: the reason probes below and the unit cases. Probes run through `.runs/executor-1/reasons.mjs` (not committed) gave the intended reason for each: too long → "longer than the header asks"; too short → "shorter"; bytes after the stream → "there are bytes after the pixel data" (zlib's `engine.bytesWritten` is less than the input length, checked in Node 24); bytes after IEND; `tEXt`; bad CRC; second IHDR; truncated; no signature; unknown colour kind. All were refused with the intended message.
- Mutation thinking: removing the stream-trailer check, the CRC check, the chunk whitelist or the IEND-last rule each makes at least one unit case accept the file. The IDAT-run check is nearly redundant with the PLTE/tRNS-before-IDAT check; no unit case isolates it. I left it in place as a plain rule.

## Walkthrough (walkthrough.md)

Not read. The change alters no behaviour a user sees in the running product: the copied files and the game's output are unchanged, and only the developer's `npm run build` now refuses a bad file. Nothing in the running game or page changes.

## Choices made

- Placed the build check before the removal of `dist/` and before TypeScript, so a refusal leaves output untouched. Cost if wrong: none seen.
- Used `zlib.crc32` (built into Node 24, which `engines` pins at `^24.15.0`) rather than a CRC table of our own. Cost if the engine drops below 22.2: the module fails to load.
- Used `inflateSync` with `info: true` and `maxOutputLength: expected + 1` for the size check, and compared `engine.bytesWritten` for trailing bytes in the stream. Rejected: a streaming inflater, which is more code for the same result.
- Marked `scripts/png-check.mjs` as `copy` with the kind `moduł` in the node-script table. Rejected: `do not copy`, since it has no command. Cost if wrong: a table entry, and the `node-script-rules` test does not depend on the status.
- The Python test does the pass case with a full build of a copy, which took about 9 seconds here. Rejected: calling the check function alone, which would not test `build.mjs`.
- No `# invariant:` mark in the new test, as the handoff says slices 9 and 10 bring it.

## Working copies and slips

- No worktree or clone of mine was made. The copies `support.TreeCopy` makes in the Python test are the product's own test tooling and are removed by the test's `finally` block. They sit in the system temp directory because that is where `tempfile` puts them; I did not make them myself.
- `.runs/executor-1/` in the worktree holds my probe files (`probe.mjs`, `reasons.mjs`, the `red-*`, `green-*` and `*-final.txt` outputs and `build.mjs.new`, a copy of my build file taken during the red run). These are logs, not working copies; they stay in the ignored `.runs/` directory.
- **Slip:** I edited `guidelines/coding-node-script.md` and `foundations/part_map.md` at `` instead of the worktree path. I reversed both edits there with exact-string Edits, and `git status` in the main checkout is now empty. I redid the two edits in the worktree, and they are in commit `c42ebbf1`.

## Other places that state what changed

Searched: the places that state how the build treats `assets/sprites/`, the deferral of the drawings-page boundary, and the list of decisions with deviations. Searches used `git grep` on the repository minus `.the-way`, for `sprite`, `D-273`, `sprite-file-content` and `endsWith(".png")`.

Changed by me in this slice:
- `guidelines/coding-node-script.md` — the table row for `scripts/png-check.mjs`.
- `foundations/part_map.md` — `build-tools` *Files* lists the two new tests.
- `tests/invariants/test_node_script_rules.py` — `MODULES`.

Named, not changed (the handoff leaves the deferral removal to later slices):
- `guidelines/testing.md` line 10–11 — the list of the eleven deviations, which names D-273.
- `guidelines/testing.md` lines around 212 — the table row for `assets/sprites/`, with "czasowe odstępstwo D-273".
- `guidelines/testing.md` lines around 226–233 — the paragraph "Dla fontów i serwera podglądu (D-76) oraz obrazków z `assets/sprites/` (D-273)", which says the first change of the boundary brings its test.
- `guidelines/testing.md` around line 465–466 — the last sentence of "Not tested on purpose", which names the sprite deviation.
- `foundations/decisions.md` D-273 (lines 5766–5780) — "Verification" still says "a permanent test" and "Rationale" still says the review would expect it. D-73's list of deviations is in the decision of that number and was not read whole.
- `.claude/skills/loop2-scene-art/png.mjs` and `.agents/skills/loop2-scene-art/png.mjs` — a PNG writer whose comment says "A PNG of 8-bit RGBA with no chunk but IHDR, IDAT and IEND: pixels alone (D-271)". It is a writer, not a checker, and it is not part of this change.

Repeats: none. The check is new code. The three-line `if (!checkOnly)` pattern in `build.mjs` is an existing form that I extended, not copied.

## Unread material

- `foundations/decisions.md` D-271, lines 5576–5673 (Verification, Rationale, Rejected). I read 5536–5575 only, and the Verification lines 5569–5575 were already seen in grep output.
- `.the-way/elements/part-map/skill/SKILL.md` and `.the-way/elements/decisions/template.md` — not read. I used the decision-quote form the existing tests use (`# decision: D-271 "…"`).
- `tests/view/png-pixels.mjs` — read whole, not used (it is a reader; the handoff rejects a second reader).
- `foundations/decisions.md` D-537, D-539 — read in the ranges the handoff gives, whole.

## Searches not found or unclear

- The task (item 10, last bullet) says D-273 contains the words "and only into what `npm run build` writes". The current D-273 text (lines 5766–5780) does not contain that phrase, and `git grep` for "only into what" finds nothing in the decision file. Either the words are already gone or the task's quotation is out of date. This is for the orchestrator to settle before slice 10.
- Lines 5478 and 6063 of `foundations/decisions.md` and `foundations/invariants.md` 519 and 529 mention what `npm run build` writes; they describe the kitchen-sink page and the drawings page, not the sprite boundary, so I did not change them.

## Commands run, short list

- `npm test -- tests/png-check.test.mjs` (red, green, green-2)
- `npm test -- tests/invariants/test_sprite_file_content.py` (red on base build, green, green-2)
- `npm test -- tests/invariants/test_node_script_rules.py`
- `npm run build`
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- `npx eslint …`, `npx prettier --check …`
- `git add` of the eight paths, then `git commit` with `-m` twice.

## Fix of the review's findings (review-1-findings.md)

Status of this fix: `done`. Commit `3c3c9b55` on `task/strona-przegladu-rysunkow`, `fix: :shield: refuse a row whose filter byte PNG does not have`, 2 files, 35 added and 4 removed lines (`scripts/png-check.mjs`, `tests/png-check.test.mjs`).

- **I1 — a file whose pixel data names a filter PNG does not have is accepted.** Fixed. After the size check, `checkPng` walks the rows of every non-empty pass and refuses a filter byte above 4. The pass sizes are the ones already computed. The size check is now computed from the same blocks.
  - Check, red: on the pre-fix module (`git show HEAD:scripts/png-check.mjs` under `.runs/executor-1/`), the two new refusal cases were accepted: a 1 by 1 RGBA picture with filter byte 200, and a 3 by 3 interlaced picture with filter byte 5 in its second-pass row (`.runs/executor-1/filter-red.mjs`, output `filter200 ACCEPTED`, `interlaced5 ACCEPTED`).
  - Check, green: `npm test -- tests/png-check.test.mjs` exit 0, 6 of 6 pass (`.runs/executor-1/fix-png-check.txt`).
  - The 40 sprite files still pass: `npm test -- tests/invariants/test_sprite_file_content.py` exit 0, `Ran 2 tests … OK` (`.runs/executor-1/fix-sprite-content.txt`). This includes a full `scripts/build.mjs` on a copy of the tree.
  - ESLint and Prettier pass on both changed files. Foundation check: 0 errors.
  - The node-script rules test was not rerun after this fix. The change only adds code inside `checkPng`, and the module still has no top-level work, so the import and argument rules are unaffected.
  - No Python file changed in this fix, so Ruff was not run.
- **Other places that state what changed:** none. The fix adds a refusal the spec and D-273 already describe. The text of `sprite-file-content` and D-273 says "no PNG image of pixels alone", which this fix now satisfies.
- **Defects left uncorrected:** none found.
- **Working copies:** none made. The probe files `.runs/executor-1/fix-edit.mjs`, `fix-test.mjs`, `filter-red.mjs`, `png-check-head.mjs` are scratch scripts in the ignored `.runs/` directory.
- **Walkthrough:** not repeated, as `fix.md` requires.
