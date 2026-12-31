// Plays the same random fights on the base and on the head and compares results, texts, signs, judgements and loads.
import { createHash } from "node:crypto";
const side = process.argv[2];
const at = (path) => import(new URL(`./${side}/${path}`, import.meta.url));
const { resolveCombat, attackContext } = await at("dist/browser/sim/combat.js");
const { judgeProgram, actionRefusal } = await at("dist/browser/sim/program.js");
const { MAPS } = await at("dist/browser/sim/data/maps.js");
const { CREATURES } = await at("dist/browser/sim/data/creatures.js");
const { BRANCHES } = await at("dist/browser/sim/data/skills.js");
const { newMapRun } = await at("dist/browser/sim/run.js");
const { pieceOfKind } = await at("dist/browser/sim/pieces.js");
const { ruleSigns } = await at("dist/browser/sim/run-readouts.js");
const { loadSavedGame } = await at("dist/browser/sim/saved-game.js");
const { combatText } = await at("dist/browser/view/combat-line.js");
const { archetypeWords } = await at("dist/browser/view/archetype-words.js");
const { programFromRules } = await at("tests/sim/program-fixture.mjs");
const { DOCUMENT } = await at("tests/sim/saved-game-fixture.mjs");
const LOADED = loadSavedGame(JSON.parse(JSON.stringify(DOCUMENT))).state;
let s = 12345;
const rnd = () => ((s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff);
const pick = (l) => l[Math.floor(rnd() * l.length)];
const ACTIONS = [
  ...["dodge", "dodge", "dodge", "kick", "spark", "gust", "gale", "ember", "frost", "explore", "wrap"].map((kind) => ({ kind })),
  { kind: "strike", item: "club" }, { kind: "strike", item: "stick" }, { kind: "throwWeapon", item: "club" },
  { kind: "equip", item: "club" }, { kind: "pressure", item: "bandage" }, { kind: "eat", item: "berry" },
];
const CONDITIONS = () => pick([
  { kind: "always" }, { kind: "always" }, { kind: "opponentPrepares", move: pick(["blow", "strong", "guard"]) },
  { kind: "healthBelow", value: pick([30, 60, 90]) }, { kind: "staminaBelow", value: pick([20, 50, 80]) },
  { kind: "staminaBelow", value: pick([20, 50]), opposite: true }, { kind: "opponentHealthBelow", value: pick([10, 30]) },
  { kind: "natureEnergyBelow", value: pick([10, 50]) },
]);
const words = archetypeWords("elementalMage");
const hash = createHash("sha256");
const seen = {};
const note = (k) => (seen[k] = (seen[k] ?? 0) + 1);
const attempt = (f) => { try { return f(); } catch (e) { note(`throws ${e.message}`); return `throws ${e.message}`; } };
for (let n = 0; n < 20000; n += 1) {
  const program = programFromRules(...Array.from({ length: 1 + Math.floor(rnd() * 5) }, () => ({ condition: CONDITIONS(), action: pick(ACTIONS) })));
  const skills = {};
  for (const [id, { skill, costs }] of Object.entries(BRANCHES)) if (rnd() < 0.4) (skills[skill] ??= { practice: 500, ranks: {} }).ranks[id] = costs.length;
  const mage = rnd() < 0.5;
  const { run } = newMapRun(MAPS.forest, 1 + Math.floor(rnd() * 1e6), program, { mapId: "forest", characterId: 1 }, { skills, hasNatureEnergy: mage });
  const creatureId = pick(Object.keys(CREATURES));
  const armed = rnd() < 0.6;
  const character = { ...run.character, gear: { ...run.character.gear, ...(armed && { mainHand: "club" }) },
    gearPieces: { ...run.character.gearPieces, ...(armed && { mainHand: pieceOfKind("club") }) },
    backpack: { ...run.character.backpack, stick: pick([0, 3]), bandage: pick([0, 2]) } };
  const state = { ...run, character, natureEnergy: pick([0, 3, 4, 5, 9, 12, 30, 100, 7.5]), body: { ...run.body, health: pick([15, 60, 100]) },
    activeCombat: { creatureId, attackMinute: 200, resolveMinute: 205 } };
  const result = attempt(() => resolveCombat(state, creatureId, program));
  if (result.exchanges) for (const { creatureAction: c, characterAction: a } of result.exchanges) {
    if (c?.defence) note(c.defence.kind); if (a?.reaction) note(`${a.action.kind}:${a.reaction.kind}`);
  }
  const text = attempt(() => combatText({ creatureId, attackMinute: 200, resolveMinute: 205, result }, words));
  if (/przewraca/u.test(text)) note("thrown over");
  const judged = [undefined, "creature"].flatMap((turn) => [0, 9, 10, 39, 40, undefined].map((stamina) =>
    judgeProgram(state, program, { combat: { health: 60, opponentHealth: 20, stamina, turn, defends: true, announced: "blow" } })));
  for (const j of judged) for (const { reason } of Object.values(j.rules)) if (reason) note(reason.replace(/[\d.]+/g, "#"));
  const outside = program.groups[0].rules.map(({ action }) => attempt(() => actionRefusal(state, action)));
  const signs = attempt(() => ruleSigns({ ...LOADED, run: { ...LOADED.run, ...state, copy: { ...LOADED.run.copy, program, functions: [], baseFunctions: [] }, death: null } }));
  hash.update(JSON.stringify([result, text, judged, outside, signs]));
}
// Every action kind as the one a reaction follows, in the full document of the version.
const doc = JSON.parse(JSON.stringify(DOCUMENT));
const { ACTIONS: DATA } = await at("dist/browser/sim/data/actions.js");
const verdicts = [];
const exchanges = doc.game.run.lastCombat.result.exchanges;
note(`document loads ${loadSavedGame(structuredClone(doc)).ok}`);
for (let i = 0; i < exchanges.length; i += 1) for (const kind of [...Object.keys(DATA), "__proto__", "constructor", "toString", "", null, 7])
  for (const item of [undefined, "club", "stick"]) for (const reaction of [null, { kind: "drained" }, { kind: "dodge", avoided: false }, { kind: "counterattack", damage: 1, characterHealth: 1 }, { kind: "toString" }, []]) {
    const copy = structuredClone(doc); const round = copy.game.run.lastCombat.result.exchanges[i];
    if (!round.characterAction) continue;
    Object.assign(round.characterAction, { action: item ? { kind, item } : { kind }, reaction, missed: false });
    round.defends = true;
    const loaded = attempt(() => loadSavedGame(copy));
    verdicts.push([kind, item, reaction, loaded.ok ?? loaded, loaded.reason]);
    if (loaded.ok && reaction) note(`load takes ${kind}:${reaction.kind}`);
  }
hash.update(JSON.stringify(verdicts));
console.log(JSON.stringify({ hash: hash.digest("hex"), verdicts: verdicts.length, seen }, null, 1));
