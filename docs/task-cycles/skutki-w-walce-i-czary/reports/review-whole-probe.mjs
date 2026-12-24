// The paragraph of real fights with „Żar”, „Szron” and „Zawierucha”, from the engine to the view.
import { writeFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { combatText } from "../../dist/browser/view/combat-line.js";
import { archetypeWords } from "../../dist/browser/view/archetype-words.js";
import { programFromRules } from "./program-fixture.mjs";

const rule = (kind) => ({ condition: { kind: "always" }, action: { kind } });
const tree = (practice, ranks) => ({ practice, ranks });
const S1 = {
  sparkSpell: tree(220, { strongerSpark: 3 }),
  gustSpell: tree(30, { galeOpening: 1 }),
  emberSpell: tree(30, { strongerEmber: 2, longerEmber: 1 }),
  frostSpell: tree(30, { cheaperFrost: 2, longerFrost: 1 }),
};
const FIRST = { ...S1, sparkSpell: tree(220, { strongerSpark: 1, firstBlow: 1 }) };
const out = [];
for (const [name, creature, kinds, skills] of [
  ["S1 bear", "bear", ["frost", "ember", "spark"], S1],
  ["gale and frost, bear", "bear", ["frost", "gale", "kick"], S1],
  ["first blow, wolf", "wolf", ["ember", "kick"], FIRST],
  ["fire beats the wolf", "wolf", ["ember", "kick"], S1],
]) {
  const program = programFromRules(...kinds.map(rule));
  const { run } = newMapRun(MAPS.forest, 1, program, { mapId: "forest", characterId: 1 }, { skills });
  const result = resolveCombat(run, creature, program);
  const text = combatText({ minute: 1, creatureId: creature, creatureHealth: creature === "bear" ? 70 : 24, result }, archetypeWords("elementalMage"));
  out.push(`${name}: first=${result.characterFirst} outcome=${result.outcome}\n${text}\n`);
}
writeFileSync("probe-out.txt", out.join("\n"));
