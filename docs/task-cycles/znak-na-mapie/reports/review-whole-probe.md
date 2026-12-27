# Probes of the review of the whole change (built `dist/` of a worktree at 0040daa6)

Each change was made on its own and taken back. Commands from the root of that worktree.

T = `node --test tests/view/region-strips.test.mjs tests/view/region-strip-layer.test.mjs tests/view/maps-scroll.test.mjs tests/view/maps-screen.test.mjs tests/view/shared-controls.test.mjs`

- M1, `dist/browser/view/region-strips.js`: `box.scrollLeft = scrollTo(strip, target.id)` -> `box.scrollLeft = 0`. T: exit 0.
- M2, `dist/browser/view/controls/react-button.js`: `EdgeSignParts` given `icon: ""` in place of `props.icon`. T: exit 0.
- M3, `src/browser/maps-screen.css`: `top` -> `bottom` in `.region-somebody` (its overhang) and in `.region-frame .button.edge-sign`. `node --test` on every `*.test.mjs` outside `tests/browser` that names `maps-screen.css` or `game-stylesheets`: 917 tests, 0 fail, exit 0.
- Pose: `readyFrame(dressOf("elementalMage", { mainHand: "pickaxe" }), i, false)`, place of the layer of the pickaxe for the standing frames i = 0..3: x,y = 27,46 / 26,46 / 27,46 / 27,46. With `own: { pickaxe: { ...AHEAD, shift: { forward: 3, up: 0 } } }` on frame 1, `tests/ready-hands.test.mjs` and `tests/view/weapon-hand.test.mjs` pass.
