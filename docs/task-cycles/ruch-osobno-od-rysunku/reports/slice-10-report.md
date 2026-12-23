# Slice 10 — report

**Status:** done

## Files and commits

Base e8eb76ad.

- `b8c32913` feat: the pictures of the page's own directory are checked, copied into the page and kept out of the game
- `81482cdc` fix: the game's build refuses such a picture also when the import writes the path in another letter case (found by the walk)

| File | + | - |
|---|---|---|
| `scripts/drawings.mjs` | 39 | 9 |
| `scripts/build.mjs` | 11 | 6 |
| `scripts/static-files.mjs` | 19 | 7 |
| `tests/invariants/test_application_build_drawings.py` | 87 | 5 |
| `tests/invariants/test_sprite_file_content.py` | 25 | 2 |
| `foundations/invariants.md` | 2 | 2 |
- the third commit (docs): `guidelines/testing.md`, 1 added and 1 removed line, outside *Change* (see *Other places*). After it: `foundation_check.py` exit 0; `npx prettier --check guidelines/testing.md` exits 1 both before and after the edit.

**What a later slice needs:** a picture `src/browser/drawings/<path>.png` stands in the page at `pictures/<path>.png`; a load of the list names it by that address, with the letters as the file has them.

## Foundation entries

- `application-build-drawings`, row 7 (`Foundation entries, row 7`). English: nothing `npm run build` writes holds any file of the drawings page's directory, a picture included. Polish: nic, co pisze `npm run build`, nie zawiera żadnego pliku katalogu strony rysunków, także obrazka.
- `sprite-file-content`, row 8 (`Foundation entries, row 8`). English: `npm run drawings` also stops at a bad picture under `src/browser/drawings/`. Polish: `npm run drawings` zatrzymuje się też na złym obrazku w `src/browser/drawings/`.

*Method* stays `test`, *Derives from* unchanged. D-600, D-271 and D-273 already name these identifiers in *Verification*, so no decision changed. No entry is marked `the cycle's`.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/invariants/test_application_build_drawings.py`, before the code | 1 | 2 failures: probe picture not copied (command refused the address), build passed with the imported picture |
| `npm test -- tests/invariants/test_sprite_file_content.py`, before the code | 1 | the new test's two probes passed the command |
| both, after `b8c32913` | 0 | 13 and 5 tests |
| `python -B -m unittest ... -k nobody_imports_stays`, with `build.mjs` broken for a moment to copy the directory into `dist/public/own/` | 1 | the new "stays out" test failed on `dist/public/own/loop2-probe/picture.PNG`; `build.mjs` restored, same test then exit 0 |
| `... -k other_letter_case`, before the fix | 1 | build exited 0 |
| `npm test -- tests/invariants/test_application_build_drawings.py`, after the fix | 0 | 14 tests |
| `npm test -- tests/drawings-server.test.mjs` | 0 | |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 | 1 expected failure, as before |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx eslint scripts`, `npx prettier --check scripts` | 0 | |
| `ruff check` and `ruff format --check` over `tests/invariants` | 0 | with the main checkout's `.runs/quality-venv` (ruff 0.17.1, the pinned version): the worktree has no such environment, so the path in the plan's *Checks* did not exist |

Not run: the full gate (CI runs it). `test_sprite_file_content.py` was not rerun after the fix commit, which touches only the bundle filter of `build.mjs` and a test of the other file.

The test "the list names a picture with no file" passed already before the code, because the old code refused any address outside `/sprites/`. It catches a later break where the check skips `pictures/` addresses.

## Own-work check

Requirement most likely unmet: "the build stops, naming the file, also where a module of the game brings such a picture into the bundle". Check: a module importing `../../src/browser/Drawings/...` on Windows. It showed `npm run build` exiting 0 with `dist/public/` written. Fixed in `81482cdc`.

## Walk

The change alters what two terminal commands do. Checked on Windows 11, in a detached worktree of `b8c32913`, with the script kept as `reports/slice-10-walk.py` (it was run from the working-copy directory).

| Case | By what | Verdict |
|---|---|---|
| pictures in the page's directory are built into the page, `.png` and `.PNG` | `npm run drawings -- --build-only`, also with a name holding `#` and spaces | passed (exit 0) |
| the served page gives them under `/rysunki/pictures/` | `serveDrawings` and `fetch` on 127.0.0.1 | passed: 200, `image/png`, same bytes, for both extensions |
| a bad picture stops the command by name and leaves no `dist/drawings/` | the command | passed (`probe/bad.png`) |
| the game's build refuses an import written in another letter case | `npm run build` | fell wrong (exit 0); corrected, test `..._imported_in_other_letter_case_...` |
| the game's build refuses an import written beside the compiled module (`./drawings/...`) | `npm run build` | passed: exit 1 naming the path, from the bundler |
| side observation | | in the last case `dist/browser/` stays, because the bundler's own error does not pass through `removeBuildOutput`; it holds no file of the page's directory. This is how any unresolved import behaved before |

Not checked: the page in a browser (no drawing of the list uses such a picture yet; Slice 13 brings one and its look), a Linux run (CI). No requirement of this slice is left to a later slice.

## Choices

- Address `pictures/<path>` in its own subdirectory, rather than the root of the output, where a picture's directory could collide with `sprites/` or `sprite-variants/`. Cost if wrong: one constant and Slice 13's address.
- `checkSpriteFiles` now calls the new `checkPictureFiles` of `static-files.mjs`, which both directories use, rather than a second copy of the loop. It joins file paths instead of resolving URLs, so a `#` in a name does not cut the path.
- One filter in `build.mjs` for variants and the page's directory, without regard to letter case, so the variants' refusal is case-blind now too.
- No existing assertion of an invariant test changed; docstrings of both test files were widened and tests added.

## Other places that state what changed

Searched: "Nothing `npm run build` writes" / "nic, co pisze `npm run build`", "drawings page", `npm run drawings`, `dist/drawings`, `under assets/sprite-variants/`, "obu budowań", "obrazka wariantu", "pictures of the game".

- Changed: the two invariants, the docstrings of both tests, the header and comments of the three scripts.
- Changed outside *Change*, on the orchestrator's sending back: `guidelines/testing.md:213`, the `assets/sprites/` row of the trust boundary table, now says the same test also refuses such a picture under `src/browser/drawings/` at `npm run drawings`.
- Still true, left as they are: `guidelines/styleguide-browser-view.md` "The drawings page", `README.md:34`, `.claude/` and `.agents/skills/loop2-scene-art/SKILL.md:213`, `guidelines/coding-browser-module.md:267`.

No code was taken over without being merged.

## Reach beyond the dispatch

- `.the-way/task-cycle/skill/foundation_step.md` and `.the-way/elements/invariants/skill/write.md`: how to write rows 7 and 8.
- `.the-way/task-cycle/change/walkthrough.md`: the change alters terminal commands.
- `src/browser/drawings/drawings-list.ts`, `tsconfig.browser.json`, `tsconfig.drawings.json`, `tests/drawings-server.test.mjs`, `tests/invariants/test_node_script_rules.py`: the list's addresses and how the probes reach the build.

## Working copies

`.runs/executor-10/` (edit scripts, logs, a second use for the docs edit, and a worktree at `.runs/executor-10/walk` with a `node_modules` junction): all removed; the junction was removed first and the main `node_modules` is intact. The walk script is kept in `reports/`.

## Unread material

`foundations/decisions.md` D-271 and D-600 and `foundations/part_map.md` build-tools were read; of `.the-way/elements/invariants/skill/` the files `decide_entry.md` and `draft.md` were not read (the change only widens two existing sentences).

## Searches not found or unclear

`.runs/quality-venv/Scripts/ruff.exe` does not exist in the task worktree.
