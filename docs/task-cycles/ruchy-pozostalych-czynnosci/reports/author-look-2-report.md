# Report of the author after the second look — ruchy-pozostalych-czynnosci

- **Status:** done
- **Commit:** ec174e92 on top of 35fbbad6. Tree clean.
- **Files:** `assets/sprites/held-belt.png`, `assets/sprites/held-palm-flame.png`, `src/browser/sim/data/movements-doings.ts`, `src/browser/sim/data/things-doings.ts`. No test, foundation entry or list of pictures changed.

## What changed

1. **„Idź”:** the hand ahead reaches low, at the height of the hip, and the face is free in every image. The basket hangs from the other hand behind, so the front leg is free too. A level arm cannot be used: the shoulder is so high that it lies at the mouth, on the mage above all.
2. **„Zapal — ognisko”:** the hand is stretched low toward the hearth and the flame stands just past its fingers, on the hearth and clear of the face. The character first leans, then stoops deeper, and stands two to four pixels nearer the hearth than before. The flame stands past the hand and not straight over it, since over a low hand it lies on the face.
3. **„Załóż”:** the last image, also the one it stands on, shows a narrow belt round the waist with the buckle in front; the character stands upright and looks ahead.

„Napraw” is left, as asked.

## „Załóż”: for the cycle that copies it

**Both the movement and the picture changed.** What has to be taken again from ec174e92:

- `held-belt.png` has two cells now: the belt held, and the belt worn. The row `belt` in `things-doings.ts` therefore is now 15 × 24 px with two frames, and its `slanted` drawing is the second cell with a grip of its own.
- `PUTS_ON` in `movements-doings.ts`: the second image holds the belt in the far hand and draws it behind the back; the third asks for the `slanted` drawing of the belt, which is the belt worn, and has both arms behind and the head level.
- Unchanged: the thing's id `belt`, the holding in both hands, three images of 300 ms, 900 ms in all, no repeat, standing on the third image.

## The look

| Case | Verdict |
|---|---|
| The three, mage and craftsman, 336 × 152, a frame each 100 ms | right |
| The three, both, 672 × 304, computer layout, a frame each 100 ms | right |
| The three, both, reduced motion | right; „Idź” and „Załóż” equal by pixels in two frames 200 ms apart |
| Drawings page, both, both sizes, both sides | right, no missing drawing |
| Console | no line `uncaught` or `scene-not-drawn` |

Headless Chromium, ANGLE D3D11, the same setting as before.

## Checks on ec174e92

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on scene-*, *-movements, drawings*, icons, drawings-server: 610 passed | 0 |
| `tests/invariants`: sprite_file_content, simulation_type_check, application_build_drawings, loop2_container_sprites | 0 each |
| eslint and prettier on `src/browser/sim/data` | 0 |
| `foundation_check.py` | 0 errors |

Not repeated since 35fbbad6: the other view tests, `tests/quality`, the other invariants, `check_instructions.py`. Not run: the full gate (CI), `tests/browser/`, `tests/balance`.

## Recordings

Pushed to `mariusznazar/screenshots`, commit 3f971338555a6ae3b01cefa282a961e60bf54631. They replace the earlier ones; every action was captured again at ec174e92.

![Każda z czynności w ruchu, mag](https://github.com/mariusznazar/screenshots/blob/3f971338555a6ae3b01cefa282a961e60bf54631/loop2/ruchy-pozostalych-czynnosci/mag-czynnosci.png?raw=true)

![Każda z czynności w ruchu, rzemieślnik](https://github.com/mariusznazar/screenshots/blob/3f971338555a6ae3b01cefa282a961e60bf54631/loop2/ruchy-pozostalych-czynnosci/rzemieslnik-czynnosci.png?raw=true)

![Droga do prawego brzegu i chodzenie w miejscu](https://github.com/mariusznazar/screenshots/blob/3f971338555a6ae3b01cefa282a961e60bf54631/loop2/ruchy-pozostalych-czynnosci/chodzenie-przy-brzegu.png?raw=true)

## A mistake of mine on the computer

When I stopped the drawings page, a wrong pattern for its port picked another process, `sshd` (6244), and I asked Windows to stop it by force. Windows refused, and I checked that it still runs. The drawings page was then stopped after its command line was checked. Nothing else was touched.

## Working copies

All stood in `.runs/author/` of the worktree, the clone of the screenshots repository included, and in `.playwright-cli/`; both removed. The game, the drawings page and the browser are stopped.

## Unread material

Of `reports/blind-look-2-report.md` I read only the lines on „Idź”, „Zapal — ognisko” and „Załóż”; the handoff message gave the findings. Otherwise none.

## Searches not found or unclear

none
