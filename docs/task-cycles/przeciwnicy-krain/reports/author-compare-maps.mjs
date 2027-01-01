// Working copy: hashes every map run, minute by minute, for a built simulation directory.
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [dir, shard, shards] = process.argv.slice(2);
const load = (name) => import(pathToFileURL(resolve(dir, "sim", name)).href);
const game = await load("game.js");
const { MAPS } = await load("data/maps.js");
const keys = async (file, name) => Object.keys((await load(file))[name]);
const understanding = {
  trees: await keys("data/skills.js", "SKILLS"),
  actions: await keys("data/actions.js", "ACTIONS"),
  conditions: await keys("data/conditions.js", "CONDITIONS"),
  items: [...(await keys("data/items.js", "ITEMS")), "campfire", "furnace"],
  creatures: await keys("data/creatures.js", "CREATURES"),
  archetypes: await keys("data/archetypes.js", "ARCHETYPES"),
};
const rules = [
  [{ kind: "opponentPrepares", move: "strongBlow" }, { kind: "dodge" }],
  [{ kind: "healthBelow", value: 60 }, { kind: "dodge" }],
  [{ kind: "opponentHealthBelow", value: 30 }, { kind: "kick" }],
  [{ kind: "always" }, { kind: "strike", item: "stick" }],
  [{ kind: "always" }, { kind: "kick" }],
  [{ kind: "satietyBelow", value: 35 }, { kind: "eat", item: "berry" }],
  [{ kind: "temperatureBelow", value: 36 }, { kind: "lightCampfire" }],
  [{ kind: "temperatureBelow", value: 36.5 }, { kind: "feedCampfire", item: "stick" }],
  [{ kind: "campfireLeftBelow", value: 1 }, { kind: "craftCampfire" }],
  [{ kind: "itemBelow", item: "stick", value: 8 }, { kind: "gather", resource: "stick" }],
  [{ kind: "itemBelow", item: "stick", value: 8 }, { kind: "walkTo", resource: "stick" }],
  [{ kind: "always" }, { kind: "explore" }],
  [{ kind: "always" }, { kind: "wander" }],
].map(([condition, action], i) => ({ id: i + 1, condition, action }));
const program = {
  groups: [{ id: 1, name: "Program", condition: { kind: "always" }, rules }],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: rules.length + 1,
};
const maps = Object.keys(MAPS);
let index = 0;
for (const mapId of maps)
  for (let seed = 0; seed < 8; seed++) {
    if (index++ % Number(shards) !== Number(shard)) continue;
    let state = { ...game.newGame(), understanding, solvedMaps: [...maps] };
    state = game.createCharacter(state, "Ala").state;
    state = game.setProgram(state, program).state;
    state = game.send(state, { mapId, characterId: 1 }, 1760000000000 + seed * 977).state;
    const hash = createHash("sha1");
    let attacks = 0;
    let steps = 0;
    for (; steps < 700 && state.run && !state.run.death; steps++) {
      if (state.run.paused) state = game.setPaused(state, false).state;
      const result = game.passRealTime(state, 1000);
      state = result.state;
      attacks += result.events.filter((e) => e.kind === "attacked").length;
      hash.update(JSON.stringify([state, result.events]));
    }
    console.log(`${mapId} ${seed} steps=${steps} attacks=${attacks} ${hash.digest("hex")}`);
  }
