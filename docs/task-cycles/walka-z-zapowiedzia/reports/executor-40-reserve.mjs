// Single fights of a mage with a reserve of nature energy: deaths and health lost, 600 fights each.
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import * as R from "../../tests/sim/reference-programs.mjs";

const atLeast = (v) => ({ ...R.energyBelow(v), opposite: true });
for (const [creature, weapon] of [ ["bear", null], ["bear", "club"], ["wolf", null], ["fox", null] ])
  for (const [dodgeKeep, blowKeep] of [ [0, 25] ])
    for (const low of [50, 70, 90])
    for (const energy of [100, 60, 30]) {
      const program = R.program({ groups: [{ name: "Walka", rules: [
        [R.any(atLeast(blowKeep + 5), R.healthBelow(low)), R.dodge],
        ...(weapon ? [ [R.any(atLeast(blowKeep + 4), R.healthBelow(low)), R.strikeWith(weapon)] ] : [ [R.any(atLeast(blowKeep + 10), R.healthBelow(low)), R.spark] ]),
        [R.prepares("guard"), R.kick],
        [R.any(atLeast(blowKeep + 4), R.healthBelow(low)), R.strike],
        [R.always, R.kick],
      ] }] });
      let died = 0, lost = 0, spent = 0;
      for (let i = 0; i < 600; i++) {
        const { run } = newMapRun(MAPS.forest, i + 1, program, { mapId: "forest", characterId: 1 }, { hasNatureEnergy: true });
        const character = { ...run.character,
          gear: { ...run.character.gear, mainHand: weapon },
          gearPieces: { ...run.character.gearPieces, mainHand: weapon && pieceOfKind(weapon) },
          backpack: { ...run.character.backpack, stick: 10 } };
        const r = resolveCombat({ ...run, character, natureEnergy: energy, minute: 7 * i }, creature, program);
        died += r.outcome === "characterDied"; lost += 100 - r.characterHealth; spent += energy - r.natureEnergy;
      }
      console.log(creature, weapon ?? "stick", `low ${low}`, "energy", energy,
        "died%", (died / 6).toFixed(0), "lost", (lost / 600).toFixed(0), "spent", (spent / 600).toFixed(0));
    }
