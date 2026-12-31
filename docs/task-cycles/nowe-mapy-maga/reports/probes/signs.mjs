import { CREATURE_BOXES } from "../../dist/browser/sim/data/creature-movements.js";
import * as S from "../../dist/browser/sim/data/scene.js";
import { roundSigns } from "../../dist/browser/sim/data/fight-effects.js";
const { SCENE, SCENE_CREATURES, SCENE_FIGHT, SCENE_PROPS } = S;
const b = CREATURE_BOXES.bear, w = SCENE_CREATURES.bear.idle.width; console.log(b, w);
const places = { };
for (const id of ["stick", "berry", "moss", "fiber"]) { places[id] = SCENE_PROPS[id].mageAt; places[id + "Across"] = SCENE_PROPS[id].across.mageAt; }
places.fire = S.SCENE_FIRE.place.mageAt ?? 80; places.wait = 144;
const y = SCENE.groundLine - 1.55 * (b.bottom - b.top);
for (const [k, at] of Object.entries(places)) { const right = at <= 213;
  const x0 = right ? at + 44 + SCENE_FIGHT.gap : at + 19 - SCENE_FIGHT.gap - w; const d = b.left + .2 * (b.right - b.left); const x = right ? x0 + d : x0 + w - d;
  console.log(k, at, right ? "bear right" : "bear left", "sign x", Math.round(x - 17), Math.round(x + 17), "y", Math.round(y - 11), Math.round(y + 11)); }
console.log(roundSigns("strongBlow", "counterattack").map((r) => [r.anchor, r.columns]));
