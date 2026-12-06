// Own-work probe of Slice 4: the full backpack reached by the loot of a beaten wolf, by the take list
// of a send, and a rule with the drop in a turn of combat.
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { backpackCap, backpackCount } from "../../../../dist/browser/sim/character.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../../../dist/browser/sim/game.js";
import { judgeProgram } from "../../../../dist/browser/sim/program.js";
import { newMapRun } from "../../../../dist/browser/sim/run.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";
import {
  fullUnderstanding,
  newKnowingGame,
} from "../../../../tests/sim/understanding-fixture.mjs";

const full = fullUnderstanding();
const BUT_DROP = {
  ...full,
  actions: full.actions.filter((id) => id !== "drop"),
};
const KICK = programFromRules({
  condition: { kind: "always" },
  action: { kind: "kick" },
});

function sent(chest = {}, take = []) {
  const base = { ...newKnowingGame(), solvedMaps: ["forest"] };
  const stocked = {
    ...base,
    team: { ...base.team, chest: { pieces: { ...base.team.chest.pieces, ...chest } } },
  };
  const program = { ...KICK, tripPlan: { take, bring: [] } };
  const game = setProgram(createCharacter(stocked, "Ala").state, program).state;
  const state = send(game, { mapId: "forestDeep", characterId: 1 }, 1000).state;
  return { ...state, understanding: BUT_DROP };
}

const discoveries = (events) =>
  events
    .filter((event) => event.kind === "discovered")
    .map((event) => `minute ${event.minute} actions ${event.actions.join(",")}`);

// 1. A wolf beaten with one place free: the loot fills the backpack in the minute the turns resolve.
const start = sent();
const cap = backpackCap(start.run.character);
const before = {
  ...start,
  run: {
    ...start.run,
    minute: 180,
    attackRandom: 35,
    character: {
      ...start.run.character,
      backpack: { ...start.run.character.backpack, moss: cap - 1 },
    },
    current: {
      activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
      startMinute: 175,
      endMinute: 195,
      stepTo: null,
    },
  },
};
const fought = advanceMinutes(before, 10);
console.log("loot: events", fought.events.map((e) => e.kind).join(" "));
console.log("loot: discoveries", discoveries(fought.events));
console.log(
  "loot: backpack",
  backpackCount(fought.state.run.character.backpack),
  "of",
  cap,
  "minute",
  fought.state.run.minute,
);

// 2. A send whose take list fills the backpack: the first game minute reveals the action.
const loaded = sent({ stick: 40 }, [{ item: "stick", count: 40 }]);
console.log(
  "take: backpack at send",
  backpackCount(loaded.run.character.backpack),
  "understanding holds drop",
  loaded.understanding.actions.includes("drop"),
);
console.log("take: discoveries", discoveries(advanceMinutes(loaded, 1).events));

// 3. A rule with the drop in a turn of combat is refused, with a piece in the backpack.
const { run } = newMapRun(MAPS.forestDeep, 3, KICK, {
  mapId: "forestDeep",
  characterId: 1,
});
const holding = {
  ...run,
  character: {
    ...run.character,
    backpack: { ...run.character.backpack, moss: 2 },
  },
};
const dropping = programFromRules({
  condition: { kind: "always" },
  action: { kind: "drop", item: "moss" },
});
console.log(
  "combat:",
  JSON.stringify(
    judgeProgram(holding, dropping, {
      combat: { health: 80, opponentHealth: 40 },
    }).rules,
  ),
);
