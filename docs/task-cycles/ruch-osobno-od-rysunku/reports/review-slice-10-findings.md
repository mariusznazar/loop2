# Findings of the review of slice 10 to fix (blocking, the reviewer's words)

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

