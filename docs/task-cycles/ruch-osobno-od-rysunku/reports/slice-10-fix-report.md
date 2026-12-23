# Slice 10 — fix of the review's findings

**Status:** done

## Findings

**1 (Important), a `#` in a sprite's name: fixed** in `62b081af`.

- How: `copySpriteFiles` in `scripts/static-files.mjs` now joins source and target paths as `checkPictureFiles` does, instead of resolving the name as an address. The file copied is the one the check read.
- Check: new case `test_a_build_copies_the_very_sprite_file_it_checked` in `tests/invariants/test_sprite_file_content.py`, for `npm run build` and `npm run drawings -- --build-only`: a good `loop2-probe.svg#.png` beside an unchecked `loop2-probe.svg`; both commands must exit 0, take no `loop2-probe.svg` and hold the good picture under its own name.
- Unlike the base commit, which stopped on this input, the commands now succeed: every file they take has been checked.
- The reviewer's probe was not rerun; the new case uses the same input.

## Files and commit

`62b081af` fix: copy the very sprite file the check read, also where its name holds a `#`

| File | + | - |
|---|---|---|
| `scripts/static-files.mjs` | 7 | 8 |
| `tests/invariants/test_sprite_file_content.py` | 31 | 0 |

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/invariants/test_sprite_file_content.py`, before the fix | 1 | the new case failed for both commands: `loop2-probe.svg` was in the output |
| the same, after | 0 | 6 tests |
| `npm test -- tests/invariants/test_application_build_drawings.py` | 0 | 14 tests |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 | 1 expected failure, as before |
| `npx eslint scripts`, `npx prettier --check scripts` | 0 | |
| `ruff check` and `ruff format --check` over `tests/invariants` | 0 | with the main checkout's `.runs/quality-venv` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: the full gate (CI runs it), `tests/drawings-server.test.mjs` (the server is unchanged).

## Choices

`fileURLToPath` and `join` on both sides, rather than escaping `#` and `?` in the address: it is the way the check already finds the file, and it needs no list of characters.

## Other places that state what changed

Searched the callers of `copySpriteFiles` (`scripts/build.mjs`, `scripts/drawings.mjs`; neither states how the path is found) and the other copies that resolve a name as an address. Changed: the comment of `copySpriteFiles`. No code taken over.

## Defects left uncorrected

The same cut of a name at `#` stands, from before this slice, in the other copies of files by name: `scripts/static-files.mjs:14` (stylesheets of `src/browser/`), `:22` (fonts), `:31` (icons) and `scripts/kitchen-sink.mjs:60`. For icons it means that a file named `x.js#.svg` beside `x.js` would publish `x.js` as `icons/x.js`. None of these copies follows a check in the build, and whether a test reads the file copied was not verified.

## Reach beyond the dispatch

`task-cycle/change/fix.md`, the findings file and the reviewer's probe, as the orchestrator's message named them.

## Working copies

`.runs/executor-10/` (edit scripts and logs): removed.

## Unread material

none

## Searches not found or unclear

none
