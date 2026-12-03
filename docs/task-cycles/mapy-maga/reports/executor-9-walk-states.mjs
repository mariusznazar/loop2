// Composes the saved documents of the walk and, for each, the run-code file that sends it from the
// signed-in page. Run from the repository root after a build.
import { writeFileSync } from "node:fs";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  advanceLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { fullUnderstanding } from "../../tests/sim/understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const always = (action) => ({ condition: { kind: "always" }, action });
const fewer = (item, value, action) => ({
  condition: { kind: "itemBelow", item, value },
  action,
});
const LIVING = programFromRules(
  always({ kind: "wrap" }),
  always({ kind: "spark" }),
  always({ kind: "strike", item: "stick" }),
  always({ kind: "kick" }),
  { condition: { kind: "satietyBelow", value: 60 }, action: { kind: "eat" } },
  fewer("berry", 5, { kind: "gather", resource: "berry" }),
  fewer("berry", 1, { kind: "walkTo", resource: "berry" }),
  fewer("stick", 4, { kind: "gather", resource: "stick" }),
  fewer("stick", 1, { kind: "walkTo", resource: "stick" }),
  always({ kind: "explore" }),
  always({ kind: "wander" }),
);
const SKILLS = {
  oneHandedCombat: { practice: 300, ranks: { strongerStrike: 4 } },
  kicking: { practice: 30, ranks: { heavierKick: 2 } },
  sparkSpell: { practice: 70, ranks: { firstBlow: 1 } },
  gustSpell: { practice: 30, ranks: { galeOpening: 1 } },
  flameSpell: { practice: 14, ranks: { cleanFlame: 1 } },
  wrapSpell: { practice: 35, ranks: { secondSkin: 1 } },
};

function ready() {
  let state = {
    ...newGame(),
    understanding: fullUnderstanding(),
    solvedMaps: ["forestEdge", "forest", "forestPack", "forestRavine"],
  };
  state = setProgram(state, LIVING).state;
  state = createCharacter(state, "Agent").state;
  const [character] = state.team.characters;
  const skills = { ...character.skills, ...SKILLS };
  return {
    ...state,
    team: { ...state.team, characters: [{ ...character, skills }] },
  };
}

function write(name, document) {
  const loaded = loadSavedGame(structuredClone(document));
  console.log(name, loaded.ok ? "loads" : `refused ${loaded.reason}`);
  const code = [
    "async (page) => {",
    `  const saved = ${JSON.stringify(document)};`,
    "  return page.evaluate(async (saved) => {",
    '    const current = await (await fetch("/api/saved-game")).json();',
    '    const reply = await fetch("/api/saved-game", {',
    '      method: "PUT",',
    '      headers: { "Content-Type": "application/json" },',
    "      body: JSON.stringify({",
    "        version: saved.version,",
    "        basedOn: current.save?.revision ?? 0,",
    "        game: saved.game,",
    "      }),",
    "    });",
    "    return `${reply.status} ${await reply.text()}`;",
    "  }, saved);",
    "}",
    "",
  ].join("\n");
  writeFileSync(`.runs/executor-9/send-${name}.js`, code);
}

const stamped = (state) =>
  JSON.parse(JSON.stringify(savedGame(withSaveTime(state, Date.now()))));

// A manual map run of Pustkowie completed in the minute in which a walk ended.
let walk = send(
  ready(),
  { mapId: "wasteland", characterId: 1 },
  REAL_MS + 5000,
).state;
while (!walk.run.completion && !walk.run.death)
  walk = advanceMinutes(walk, 1).state;
console.log(
  "walk",
  walk.run.minute,
  walk.run.current.activity.action.kind,
  walk.run.current.endMinute,
);
write("walk", stamped(walk));

// A manual map run of Martwa strefa going on past an encounter, its program holding rules of spells.
let going = send(
  ready(),
  { mapId: "deadZone", characterId: 1 },
  REAL_MS,
).state;
while (!(going.run.lastCombat?.result && going.run.current))
  going = advanceMinutes(going, 1).state;
console.log("going", going.run.minute);
write("going", stamped(setPaused(going, true).state));

// The same document with an Otulina written into the map run: only „Otul” gives one.
const crafted = stamped(setPaused(going, true).state);
crafted.game.run.wrap = { kind: "lasting", blowsLeft: 3 };
write("crafted", crafted);

// An earning loop on Martwa strefa going on.
let loop = startLoop(
  { ...ready(), solvedMaps: ["forestEdge", "forest", "forestPack", "forestRavine", "deadZone"] },
  { mapId: "deadZone", characterId: 1 },
  REAL_MS,
).state;
loop = advanceLoopRun(loop, 1, 200).state;
console.log("loop", loop.loops[1].run.minute);
write("loop", stamped(loop));
