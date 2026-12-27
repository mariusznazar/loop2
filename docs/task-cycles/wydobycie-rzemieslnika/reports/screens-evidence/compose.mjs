import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { writeFileSync } from "node:fs";
const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (n) => import(pathToFileURL(join(sim, n)).href);
const G = await load("game.js");
const { buyBranch, paidPractice } = await load("skills.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { pieceOfKind } = await load("pieces.js");

let base = G.newGame();
const u = base.understanding;
const add = (held, more) => [...new Set([...held, ...more])];
base = { ...base, understanding: {
  ...u,
  actions: add(u.actions, ["explore", "walkTo", "gather", "chip", "split", "craft", "sharpen", "equip"]),
  conditions: add(u.conditions, ["always", "itemAtLeast"]),
  items: add(u.items, ["stick", "berry", "stone", "fiber", "rope", "pickaxe", "ore", "whetstone"]),
  trees: add(u.trees, ["exploration", "smallItemGathering", "toolCrafting", "extraction"]),
  archetypes: add(u.archetypes, ["craftsman"]),
}};
base = G.createCharacter(base, "Agent", "craftsman").state;
let c = base.team.characters[0];
c = { ...c,
  skills: paidPractice(c.skills, { toolCrafting: 400, extraction: 20 }),
  gear: { ...c.gear, mainHand: "pickaxe" },
  gearPieces: { ...c.gearPieces, mainHand: pieceOfKind("pickaxe") },
};
base = { ...base, team: { ...base.team, characters: [c] } };
base = buyBranch(base, 1, "sharpening").state;
const rules = [
  { kind: "sharpen", item: "pickaxe" },
  { kind: "chip", resource: "ore" },
  { kind: "walkTo", resource: "ore" },
  { kind: "explore" },
];
const sample = G.newGame().programs[0].program;
const condition = { kind: "always" };
const program = { ...sample, groups: [{ ...sample.groups[0], rules: rules.map((action, i) => ({ id: i + 1, condition, action })) }], nextRuleId: rules.length + 1 };
base = G.setProgram(base, program).state;

const write = (name, state) => {
  const doc = JSON.parse(JSON.stringify(savedGame(G.withSaveTime(state, Date.now()))));
  const loaded = loadSavedGame(doc);
  if (!loaded.ok) throw new Error(name + " refused: " + loaded.reason);
  writeFileSync(`.runs/screens/${name}.json`, JSON.stringify(doc));
  console.log(name, "loads");
};
const before = ["forestEdge", "forest", "forestDeep", "slope"];
write("map", { ...base, solvedMaps: before });

for (const [name, mapId, solved] of [ ["gully", "slopeGully", before], ["gully2", "slopeGully2", [...before, "slopeGully"]]]) {
  let s = G.send({ ...base, solvedMaps: solved }, { mapId, characterId: 1 }, 1234).state;
  s = { ...s, run: { ...s.run, character: { ...s.run.character, backpack: { ...s.run.character.backpack, stone: 6, berry: 4 } } } };
  let found = false; const seen = new Set();
  for (let m = 0; m < 600 && !found; m++) {
    s = G.advanceMinutes({ ...s, discovery: null, paused: false }, 1).state;
    if (s.run.death || s.run.completion) throw new Error(name + " ended at " + m + " " + !!s.run.death + " " + s.run.character.backpack.ore + " " + [...seen].join());
    if (s.run.current) seen.add(JSON.stringify(s.run.current));
    const a = s.run.current;
    if (a && JSON.stringify(a).includes('"chip"') && s.run.minute > 20 && s.run.character.backpack.ore >= 1) found = true;
  }
  if (!found) throw new Error(name + ": no chipping: " + JSON.stringify(s.run.current));
  console.log(name, "minute", s.run.minute, JSON.stringify(s.run.current));
  write(name, G.setPaused({ ...s, discovery: null }, true).state);
}
