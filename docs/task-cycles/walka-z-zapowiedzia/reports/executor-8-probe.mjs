// usage: node probe.mjs <tree root>: the least health each set of gear loses against each creature
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(process.argv[2]);
const load = (file) => import(pathToFileURL(path.join(root, file)).href);
const { resolveCombat } = await load("dist/browser/sim/combat.js");
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { pieceOfKind } = await load("dist/browser/sim/pieces.js");
const { newMapRun } = await load("dist/browser/sim/run.js");
const { REFERENCE_PROGRAMS } = await load("tests/sim/reference-programs.mjs");

const SETUPS = {
  sticks: { natureEnergy: 0, held: {} },
  energy: { natureEnergy: 100, held: {} },
  club: { natureEnergy: 0, held: { mainHand: "club" } },
  clubEnergy: { natureEnergy: 100, held: { mainHand: "club" } },
  clubShield: { natureEnergy: 100, held: { mainHand: "club", secondHand: "hideShield" } },
  knife: { natureEnergy: 0, held: { mainHand: "fangKnife" } },
};

for (const creature of ["wolf", "bear", "fox"])
  for (const [setup, { natureEnergy, held }] of Object.entries(SETUPS)) {
    const rows = [];
    for (const [id, program] of Object.entries(REFERENCE_PROGRAMS)) {
      const { run } = newMapRun(MAPS.forest, 1, program, { mapId: "forest", characterId: 1 }, { hasNatureEnergy: true });
      const gear = { ...run.character.gear };
      const gearPieces = { ...run.character.gearPieces };
      for (const [slot, item] of Object.entries(held)) {
        const made = pieceOfKind(item);
        gear[slot] = item;
        if (made) gearPieces[slot] = made;
      }
      const character = { ...run.character, gear, gearPieces, backpack: { ...run.character.backpack, stick: 10 } };
      const result = resolveCombat({ ...run, character, natureEnergy }, creature, program);
      if (result.outcome === "creatureDefeated")
        rows.push([run.body.health - result.characterHealth, id]);
    }
    rows.sort((a, b) => a[0] - b[0]);
    const best = rows.filter((r) => r[0] === rows[0]?.[0]).map((r) => r[1]);
    console.log(creature, setup, rows[0]?.[0], rows.length, best.slice(0, 4).join(","));
  }
