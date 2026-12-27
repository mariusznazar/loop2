# Executor 32b report — frost ground colours of the two ore maps

**Status:** done. Commit `f4ff67e1` on `task/wydobycie-rzemieslnika` (one file, `tests/view/scene-frost-contrast.test.mjs`): the two rows of `WORST_GROUND` and the date in the comment above `STATES`.

## Colours and ratios (better of outline and fill; 3:1 required)

| Map | streak 0 | full streak | completion | after a death of cold |
|---|---|---|---|---|
| `slopeGully` | `#898ea9` 3.088 | `#a18990` 3.087 | `#b38840` 3.091 | `#7a8ec8` 3.099 |
| `slopeGully2` | `#ac8497` 3.085 | `#be7f79` 3.085 | `#be833b` 3.086 | `#878ac8` 3.085 |

All reach 3:1. No token or landscape was changed.

## Check of the method (`slopePass`)

| State | Table | Measured (worst of both sizes) |
|---|---|---|
| streak 0 | `#888fa3` | `#888fa3` |
| full streak | `#a38989` | `#a08a8b` (3.086); the large size alone gives `#a38989` (3.087) |
| completion | `#b3883e` | `#b3883e` |
| after a death of cold | `#738ecf` | `#738ecf` |

Three states equal; the fourth differs by 0.001 of ratio. `forestPack3` was not measured.

## How it was measured

- Script `executor-32b-evidence/measure.mjs`; results `executor-32b-evidence/results-*.json`; the worst frame of each case in `executor-32b-evidence/shots/` (the `failed-*.png` there is from an earlier try of the script, not a result).
- Built game (`npm run build`, `scripts/local-start.mjs`), headless Chromium, renderer NVIDIA RTX 3070 Ti (Direct3D11), density 1, clock held, large scene (1280x720 page) and small scene (360x740 page), each with no campfire and with a full one.
- Frost taken out in the running page only: the served `main.js` got `return;` at the start of the overlay's `draw` (this removes the completion's specks too). No frost-coloured pixel stood in any edge band.
- 8 frames per case, 130 ms of the held clock apart. A completion and a death stand still, so their frames are identical.
- The page elements over the canvas were hidden and the canvas pinned at the page's corner, so that a screenshot is exactly the scene.
- States: made with `newGame`, `createCharacter`, `send` and, for the death, `passRealTime`; each checked by `loadSavedGame`. The full streak and the completion were not played: minute, streak, record, `completion`, `deposited` and the solved and completed maps were set by hand; the death's settlement was set to `noPractice`.

## Checks

- `npm test -- tests/view/scene-frost-contrast.test.mjs`: 4 pass, 0 fail.
- `npx prettier --check` on the file: pass.
- Not run: the full `npm test` (forbidden by the handoff), the foundation check.
