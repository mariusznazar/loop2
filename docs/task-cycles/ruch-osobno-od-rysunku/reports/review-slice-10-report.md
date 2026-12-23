FAIL 68387f7a272fe7baf6722e96f2ef4a07d158ccbd

Range: e8eb76ad..68387f7a, slice 10 alone.

## Findings

### Critical

None.

### Important

**1. A sprite's name with a `#` now passes the check on one file while the build copies another, unchecked file.**
Place: `scripts/static-files.mjs:52-65` (`checkPictureFiles`, through `checkSpriteFiles`) against `scripts/static-files.mjs:71-83` (`copySpriteFiles`).

- What is wrong: the slice changed how the check finds a file. It now joins the name to the path, so it reads `loop2-probe.svg#.png` itself. `copySpriteFiles`, left as it was, still resolves the name with `new URL(...)`, where the `#` cuts the name, so it copies `loop2-probe.svg`. Before the slice both resolved the name the same way, so the check read the very file that was copied and refused it. (By reading, a `?` in a name does the same on a system that allows it; Windows does not.)
- Why it matters: with a good PNG named `x.svg#.png` beside any file `x.svg`, `npm run build` and `npm run drawings` both exit 0 and publish the unchecked `x.svg`. A script in an SVG would then be served from the game's own address. This is the crafted input the boundary exists for, and it is a regression of this slice: the base commit stops, naming the file. The new comment in `checkPictureFiles` names the `#` problem but the fix reaches only one of the two sides.
- Evidence: `reports/review-slice-10-probe.py`, run in a worktree of each commit:

| Case | base e8eb76ad | head 68387f7a |
|---|---|---|
| `x.svg` alone, `npm run build` | exit 0, not copied | exit 0, not copied |
| `x.svg` and a good `x.svg#.png`, `npm run build` | exit 1, naming the file | exit 0, `dist/public/sprites/x.svg` holds the script |
| the same, `npm run drawings -- --build-only` | exit 1, naming the file | exit 0, `dist/drawings/sprites/x.svg` holds the script |

- Direction of a fix: `copySpriteFiles` finds source and target by the same joined path as the check, with a case of this input in `test_sprite_file_content.py` for both commands.
- `Contradiction: yes — D-273` (the builds that take files of `assets/sprites/` check what they take; here they take a file no check read), resting on D-271 "A sprite file holds pixels alone".

### Minor

**2. A picture whose name holds `#`, `?` or `%` passes the check of the list, though the browser would not load it by that address.**
Place: `scripts/drawings.mjs`, `checkPicturesOfData`. The list's address is compared with the file's name letter for letter, so `pictures/a#b.png` counts as having a file, while a browser asks for `pictures/a`. By reading, not run. No such picture exists, and the author of a drawing would see the gap on the page.

**3. A directory whose name ends in `.png` under `src/browser/drawings/` stops the command without its name.**
Place: `scripts/static-files.mjs:58-62`. The message is `EISDIR: illegal operation on a directory, read`. The command fails safely and leaves no `dist/drawings/` (probe, last case). `assets/sprites/` behaved the same before.

## What holds

- Pictures of the page's directory: checked before the copy, copied from the same joined path, so finding 1 does not reach them. A bad one stops the command by name and leaves no `dist/drawings/`. An address of the list with no file, `..` included, is refused, since it must equal a checked name.
- The game's build: refuses a picture of the directory that a module imports, naming it, also in another letter case.
- Foundation rows 7 and 8: both sentences are widened as the spec's lines 322-323 give. The gap of finding 1 is in the part of `sprite-file-content` that was there before; its sentence speaks of names ending in `.png`, and the file that slips through does not end so.
- Tests: the new cases assert the copied bytes, the refusal by name and the absence from `dist/`. No existing assertion changed. Changed invariant tests: `test_application_build_drawings.py` (5 tests added: 3 of the invariant, 2 of the command) and `test_sprite_file_content.py` (1 test added).
- No code made to pass a test, no reserved choice, no screenshot in the commits.
- `guidelines/testing.md`, one row outside *Change*: true, and agrees with the invariant.
- The author's own-work check fitted a weak place and found a real fault, but the executor's `#` case covered only the page's directory, not the sprites whose check the slice rewrote.
- The search for other places repeated, by `sprite-variants`, `npm run drawings`, `dist/drawings`, `checkSpriteFiles`, "obu budowań", both invariants' identifiers and `src/browser/drawings/`: no statement left outdated.

## Declined to judge

- A Windows 8.3 short name (`DRAWIN~1`) or a symbolic link as a way around the build's filter: outside the task; no game code would write it, and the invariant's test leaves other routes to review.
- `dist/browser/` left after the bundler's own error: behaviour from before the slice.
- Whether `src/browser/drawings/*.png` should stand in the part map as a trust boundary: the slice brings no picture; for the slice that does.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/invariants/test_application_build_drawings.py` | 0, 14 tests, 1 min 56 s |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0, 5 tests |
| `npm test -- tests/drawings-server.test.mjs` | 0, 4 tests |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0, 1 expected failure |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `npx eslint scripts` | 0 |
| `ruff check --config ruff.toml tests/invariants`, with the main checkout's `.runs/quality-venv` | passed |
| `python -B review-slice-10-probe.py base`, then `... head own` | shows finding 1 and 3 |

Not run: the full gate and a browser, as the handoff says; a system that tells letter cases apart (Linux), not available here.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md`, D-273, whole: the check of sprites the slice rewrote.
- `foundations/part_map.md`, browser-view: its trust boundary for pictures.
- `tests/drawings-server.test.mjs`, its first 80 lines: what the server's test covers.
- `reports/slice-10-walk.py`, its first 40 lines: which names the executor tried.

## Working copies

`.runs/review-slice-10/head` and `.runs/review-slice-10/base`, worktrees of the two commits with a junction to `node_modules`. The junctions were removed first and the worktree's own `node_modules` is intact; then both worktrees and the directory were removed. The probe is kept as `reports/review-slice-10-probe.py`.

## Unread material

- `guidelines/testing.md`: lines over 900 characters (some cells of the trust boundary table and some recipe lines) read only to that length; the rest whole.
- The rest of the dispatch was read whole.

## Searches not found or unclear

None.

## Review of the fix, 68387f7a..62b081af

PASS 62b081af4aec67476539913f6a8f4c97f0c92a34

**Finding 1: fixed.** `copySpriteFiles` (`scripts/static-files.mjs:72-80`) now joins the source and target paths from the directory's listing as `checkPictureFiles` does, so the file copied is the one the check read, whatever characters its name holds. The new test `test_a_build_copies_the_very_sprite_file_it_checked` puts the review's input (a good `loop2-probe.svg#.png` beside an unchecked `loop2-probe.svg`) through both commands. It asserts that the unchecked file is not in the output and that the good picture is, byte for byte. It would fail on 68387f7a, where the review's probe found the unchecked file in both outputs.

Both commands now accept the good picture, where the base commit stopped. That is right: every file they take was checked.

**New findings in the fix diff:** none. No existing assertion changed; the invariant test `test_sprite_file_content.py` gained one case. The two callers of `copySpriteFiles` need no change, and its comment says what the code does. The two Minor findings of the slice's review were not in the findings file and stay as they were.

**Out of scope, blocks nothing:** the fixer reports that the copies of stylesheets, fonts and icons in `scripts/static-files.mjs` and one in `scripts/kitchen-sink.mjs` still resolve a name as an address, so a `#` cuts it. By reading, this is so in `scripts/static-files.mjs:14`, `:21` and `:30`. It is older than the slice. Worth a task of its own, since `assets/icons/` and `assets/fonts/` are trust boundaries.

### Checks

| Command | Exit |
|---|---|
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0, 6 tests |
| `npm test -- tests/invariants/test_application_build_drawings.py` | 0, 14 tests |
| `npx eslint scripts` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: the review's probe again (the new test uses its input), the full gate, a browser, Linux; `scripts/kitchen-sink.mjs` was not opened.

Reach beyond the dispatch: none. Working copies: none made. Unread material: none. Searches not found or unclear: none.
