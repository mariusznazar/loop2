# Report of the fix after the review of the whole change — ruchy-pozostalych-czynnosci

- **Status:** done
- **Commit:** 5ddc963d on top of ec174e92. Tree clean.
- **Files (added/removed):** `.claude/skills/loop2-scene-art/SKILL.md` 1/1, `guidelines/styleguide-browser-view.md` 1/1, `src/browser/sim/data/movements-doings.ts` 4/3, `src/browser/sim/data/things-doings.ts` 2/2, `tests/view/doing-movements.test.mjs` 8/2, `assets/sprites/held-burning-branch.png`.

## Findings

- **M1, fixed.** Both texts now say that sparks and flames *flash* („błyskają”) at most three times a second. Check: a search of the tracked files for "three times a second" and „trzy razy na sekundę” found the two places alone.
- **M2, fixed.** The test compares the picture files of the things, not their identifiers. Check: the reviewer's probe, which passed 34 of 34 before, now exits 1 with 1 of 34 failing; without the copy the test passes.
- **M3, fixed.** The second drawing of the branch, `slanted`, is now the branch not lit. „Zapal” shows it unlit, then the hand at its end, then the branch raised and burning. The images, their times and the image under reduced motion are as before. Check: the running game, below.
- **M4, fixed.** The comment says "on one knee".

## „Zapal” in the running game

| Case | Verdict |
|---|---|
| Mage and craftsman, 336 × 152, a frame each 100 ms | right |
| Mage and craftsman, 672 × 304, computer layout, a frame each 100 ms | right |
| Both, reduced motion, 336 × 152 | right: the burning branch raised, two frames 200 ms apart equal by pixels |
| Console | no line `uncaught` or `scene-not-drawn` |

Not looked at again: the drawings page.

## Checks on 5ddc963d

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on scene-*, *-movements, drawings*, icons, drawings-server: 610 passed | 0 |
| `node reports/review-whole-2-probe-copied-thing.mjs <this worktree>`: the test fails as it should | the run inside it 1 |
| `tests/invariants`: sprite_file_content, simulation_type_check, application_build_drawings, loop2_container_sprites | 0 each |
| eslint on `src/browser/sim/data` and the test; prettier on the same | 0 |
| `foundation_check.py`; `check_instructions.py` | 0 errors; 0 errors, 0 warnings |

Not run: the full gate (CI), `tests/browser/`, `tests/balance`; not repeated: the other view tests, `tests/quality`, the other invariants. No check ran longer than 15 minutes.

The changed invariant test: "every action outside a fight and gathering has a held thing that no other of them has" (`scene-picture-coverage`), made stricter by M2.

## Recordings

Pushed to `mariusznazar/screenshots`, commit a6a7301cb9020bf88255f220d940ec93502ef545. They replace the earlier ones.

![Każda z czynności w ruchu, mag](https://github.com/mariusznazar/screenshots/blob/a6a7301cb9020bf88255f220d940ec93502ef545/loop2/ruchy-pozostalych-czynnosci/mag-czynnosci.png?raw=true)

![Każda z czynności w ruchu, rzemieślnik](https://github.com/mariusznazar/screenshots/blob/a6a7301cb9020bf88255f220d940ec93502ef545/loop2/ruchy-pozostalych-czynnosci/rzemieslnik-czynnosci.png?raw=true)

![Droga do prawego brzegu i chodzenie w miejscu](https://github.com/mariusznazar/screenshots/blob/a6a7301cb9020bf88255f220d940ec93502ef545/loop2/ruchy-pozostalych-czynnosci/chodzenie-przy-brzegu.png?raw=true)

## Other

- **Choice:** the unlit branch is the second drawing of the same thing, as the belt worn is of the belt. Rejected: a thing of its own, which would need a new file and a second hand for one branch. Cost if wrong: one drawing.
- **Other places that state what changed:** searched "burning branch", `burningBranch`, "both knees": `README.md:32` names the picture „the burning branch”, which stays true of the file. Nothing else.
- **Note for the request:** `origin/main` has moved since the base (pull request #255 among others); I merged nothing.
- **Defects left uncorrected:** none. **Unread material:** of the reviewer's full report I read only the findings file and the probe; of `guidelines/styleguide-browser-view.md` and the skill, in this step only the changed passages. **Searches not found or unclear:** none.
- **Working copies:** all in `.runs/author/` of the worktree, the clone of the screenshots repository included, and in `.playwright-cli/`. Both removed, with Python and the path written out. The game and the browser are stopped.
