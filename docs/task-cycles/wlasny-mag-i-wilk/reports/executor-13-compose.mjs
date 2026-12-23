import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
// Composes states of the walk of slice 5: a map run one minute before an attack of the wolf, with the
// character strong (defeats it), plain (it runs off) or dying (it stays standing). Run from the
// repository's root after `npm run build`; writes states.json beside this file's directory argument.
import { writeFileSync } from "node:fs";
import { setProgram, advanceMinutes, withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { withRun } from "../../tests/view/scene-timeline-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

let WRAP = { kind: "timed", minutesLeft: 600 };
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const STICKS = { kind: "gather", resource: "stick" };

function base(action, { strong, dodge, health, craftsman }) {
  const rules = strong
    ? [{ condition: ALWAYS, action: { kind: "strike", item: "club" } }]
    : [{ condition: ALWAYS, action: dodge ? { kind: "dodge" } : action }];
  const solved = { ...newKnowingGame(), solvedMaps: Object.keys(MAPS) };
  const ready = setProgram(solved, programFromRules({ condition: ALWAYS, action })).state;
  let state = send(createCharacter(ready, "Ala").state, { mapId: "forestPack", characterId: 1 }, Date.now()).state;
  state = { ...state, paused: false, discovery: null };
  const run = state.run;
  state = withRun(state, {
    copy: { ...run.copy, program: programFromRules(...rules) },
    current: { activity: { kind: "rule", ruleId: 1, action }, startMinute: 500, endMinute: 540, stepTo: null },
    minute: 500,
    wrap: WRAP,
    minutesByAction: Object.fromEntries(Object.entries(run.minutesByAction).map(([k, v], i) => [k, i === 0 ? v + 500 : v])),
    body: { ...run.body, health: health ?? run.body.health },
    character: {
      ...run.character,
      gear: strong ? { ...run.character.gear, mainHand: "club" } : run.character.gear,
      gearPieces: strong ? { ...run.character.gearPieces, mainHand: pieceOfKind("club") } : run.character.gearPieces,
    },
  });
  if (craftsman)
    state = {
      ...state,
      team: { ...state.team, characters: state.team.characters.map((c) => ({ ...c, archetypeId: "craftsman" })) },
    };
  return { ...state, paused: true };
}

function withAttack(state, wanted, name) {
  for (let seed = 1; seed < 3000; seed++) {
    const tried = withRun(state, { attackRandom: seed });
    const first = advanceMinutes(tried, 1);
    if (!first.events.some((e) => e.kind === "attacked")) continue;
    let next = first.state;
    const events = [];
    for (let i = 0; i < 6; i++) {
      const stepped = advanceMinutes({ ...next, discovery: null, paused: false }, 1);
      next = stepped.state;
      events.push(...stepped.events);
    }
    const ended = events.find((e) => e.kind === "combatEnded");
    if (ended?.outcome !== wanted) console.log(name, "got", ended?.outcome, JSON.stringify(ended ? null : events.map((e) => e.kind)));
    return ended?.outcome === wanted ? tried : null;
  }
  console.log(name, "no attack");
  return null;
}


const out = {};
function keep(name, state) {
  const saved = savedGame(withSaveTime(state, Date.now()));
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
  console.log(name, loaded.ok, loaded.reason ?? "", JSON.stringify(state.run.wrap));
  out[name] = saved;
}
function quiet(state, minutes, name) {
  for (let seed = 1; seed < 3000; seed++) {
    const tried = withRun(state, { attackRandom: seed });
    let next = { ...tried, paused: false };
    const events = [];
    const actions = [];
    for (let i = 0; i < minutes; i++) {
      const stepped = advanceMinutes({ ...next, discovery: null, paused: false }, 1);
      next = stepped.state;
      events.push(...stepped.events);
      actions.push(next.run.current?.activity.action?.kind);
    }
    if (!events.some((e) => e.kind === "attacked")) {
      console.log(name, actions.join(","));
      return tried;
    }
  }
  throw new Error("always attacked");
}
for (const craftsman of [false, true]) {
  const who = craftsman ? "craftsman" : "mage";
  for (const [name, from, to] of [ ["walkleft", EXPLORE, STICKS], ["walkright", STICKS, EXPLORE]]) {
    let state = base(from, { craftsman });
    state = withRun(state, {
      copy: { ...state.run.copy, program: programFromRules({ condition: ALWAYS, action: to }) },
      current: { ...state.run.current, startMinute: 499, endMinute: 502 },
    });
    keep(`${who}-${name}`, quiet(state, 6, `${who}-${name}`));
  }
  for (const [place, action] of [ ["explore", EXPLORE], ["stick", STICKS]]) {
    for (const [wanted, options] of [ ["creatureDefeated", { strong: true }], ["characterDied", { health: 4 }]]) {
      const name = `${who}-${place}-${wanted}`;
      const state = withAttack(base(action, { ...options, craftsman }), wanted, name);
      if (!state) continue;
      keep(name, state);
      if (wanted === "characterDied") keep(`${name}-bare`, withRun(state, { wrap: null }));
    }
  }
}
writeFileSync(".runs/executor-13/states.json", JSON.stringify(out));
