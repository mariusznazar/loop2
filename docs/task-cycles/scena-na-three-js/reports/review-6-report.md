PASS 3618723b62b1668311a19677af6a63eb1c65d550

# Review of slice 6: the pictures of the forest enter the game

Range 1c71a50a..3618723b (one commit). HEAD matches the head given.

## Findings

Critical: none. Important: none. Minor: none.

What was checked and holds:

- The seven files in `assets/sprites/` are byte for byte the sources in `(the predecessor game's repository)/public/sprites/`, in the commit and in the worktree.
- Trust boundary `assets/sprites/**`: each file has the PNG signature and only the chunks IHDR, IDAT, IEND, with correct CRCs, nothing after IEND, a zlib stream that ends with no unused data and unpacks to exactly height x (1 + width x 4) bytes. All are small (16x34 to 45x47 px, 333 to 1634 bytes), 8-bit RGBA, not interlaced. The way they enter the build (`scripts/static-files.mjs`, `Dockerfile` `COPY assets/sprites/`) is unchanged.
- No `trial-tree*.png` was added; `forest-scene.png` is not in the diff.
- The README claim "are its graphics, every pixel unchanged" is true against the pack itself, not only against the predecessor's copy: every opaque pixel of each file matches one place of a sheet in `(the predecessor game's repository)/assets/pixel-crawler/` (pine-low 1021/1021 and pine-low2 1021/1021 in `Trees/Model_02/Size_02.png`; pine-tall 1788/1788 and pine-tall2 1788/1788 in `Trees/Model_02/Size_03.png`; tree-snow 512/512 and sapling-snow 174/174 in `Trees/Model_01/Size_02.png`; ground 1024/1024 in `Tilesets/Floors_Tiles.png`). The executor's 1549/1788 for pine-tall2 against `forest-scene.png` therefore does not point at a wrong or altered file.
- The seven entries of `PACK_OF_SPRITE` in `tests/view/icons.test.mjs` and the sentence of point 2 of `README.md` agree; the test that reads both passes. The table change only adds entries and weakens nothing.
- No code names the new files yet, so the slice changes no behaviour a user sees; the executor's "no walk" judgment agrees with the diff.

## Declined to judge

- `python -B .the-way/elements/common/foundation_check.py` fails with 8 errors "the quotation stands in no binding sentence" (`tests/view/scene-frost-contrast.test.mjs:41` D-271; `tests/view/scene.test.mjs:1491`, `:1492`, `:2251`, `:2289`, `:2824` D-315; `:1717`, `:2290` D-271). Beyond the task of this slice: the range touches none of those files and no file of the foundation, so this commit does not cause them. The one command runs this check, so they need to be gone before the request.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/icons.test.mjs` | 0 | 51 pass, 0 fail |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 83 pass, 0 fail |
| One-off Python script: bytes of commit, worktree and source; PNG chunks, CRCs, zlib stream, sizes | 0 | all seven as under Findings |
| One-off Node script: opaque pixels of each file searched in all 181 PNG sheets of the pack copy | 0 | all seven match in full |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 8 errors, see Declined to judge |

Not run: the full `npm test` and `progression` (limits of the handoff); `tests/invariants/test_loop2_container_sprites.py` (not among the slice's checks; it reads every PNG of `assets/sprites/`, so the new files fall under it with no change of the test, and it runs in the full gate). The red run of the icons test before the table change is the executor's claim, not repeated.

No check of the product ran longer than 15 minutes. The reviewer's own pixel search (`node` on the one-off script) may have: its start was not noted, so its time is not measured; by the waits for it, roughly 15 to 20 minutes, under 30, on one thread. It is no check of the gate and the request has nothing to shorten.

## Reaches beyond the dispatch

- `.claude/skills/loop2-scene-art/image.mjs` (`readPicture`): to read PNG files in the pixel search.
- `(the predecessor game's repository)/assets/pixel-crawler/` (read only) and `git log` of `(the predecessor game's repository)/public/sprites/`: to verify the README's "every pixel unchanged", which the plan does not ask for and the executor's checks did not cover.
- `scripts/static-files.mjs`, `Dockerfile`, a search of `tests/` for `assets/sprites`: the callers of the boundary.

## Working copies

`.runs/review-6/` (two scripts and the logs): removed. `npm test` also built the product's own output in the worktree; `git status` is clean.

## Unread material

none

## Searches not found or unclear

none
