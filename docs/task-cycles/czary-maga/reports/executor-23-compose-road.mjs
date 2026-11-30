// Slice 23 walk: composes saved documents of the club's road with the built simulation.
//   node .runs/executor-23/compose-road.mjs <stage> <out.json>
// Stages: made (ingredients, empty hand, minute 0), attack (club made by the program, wolf just attacked,
// minute 181), worn12 (club in hand worn 12, calm), worn6 (worn 6), decoy-fresh (hand fresh, backpack club
// worn 15), decoy-worn (hand worn 12, backpack club fresh), spell-alone (no rope, worn 3).
// Prints a line of expectations on stderr: the pieces and the judgement of each rule as the rules see them.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const game = await imp("dist/browser/sim/game.js");
const { buyBranch, paidPractice } = await imp("dist/browser/sim/skills.js");
const { savedGame, loadSavedGame } = await imp("dist/browser/sim/saved-game.js");
const { judgeProgram } = await imp("dist/browser/sim/program.js");
const { newKnowingGame } = await imp("tests/sim/understanding-fixture.mjs");

const [stage, out] = process.argv.slice(2);
const ALWAYS = { kind: "always" };
const rules = [
  { condition: ALWAYS, action: { kind: "repair", item: "club" } },
  { condition: ALWAYS, action: { kind: "renew", item: "club" } },
  { condition: ALWAYS, action: { kind: "craft", item: "club" } },
  { condition: ALWAYS, action: { kind: "equip", item: "club" } },
  { condition: ALWAYS, action: { kind: "strike", item: "club" } },
  { condition: ALWAYS, action: { kind: "kick" } },
  { condition: ALWAYS, action: { kind: "explore" } },
];
const program = {
  groups: [
    {
      id: 1,
      name: "Droga tłuka",
      condition: ALWAYS,
      rules: rules.map((rule, index) => ({ ...rule, id: index + 1 })),
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: rules.length + 1,
};
const club = (damage, blows, wear = 0) => ({
  kind: "club",
  numbers: { damage, blows },
  wear,
});

let state = game.createCharacter(
  { ...newKnowingGame(), solvedMaps: ["forestEdge", "forest"] },
  "Agent",
).state;
const character = state.team.characters[0];
state = {
  ...state,
  team: {
    ...state.team,
    characters: [
      {
        ...character,
        skills: paidPractice(character.skills, {
          toolmaking: 40,
          sparkSpell: 70,
          renewSpell: 40,
        }),
      },
    ],
  },
};
state = buyBranch(state, 1, "repair").state;
state = game.setProgram(state, program).state;
state = game.setPace(state, 16).state;
state = game.send(state, { mapId: "forestDeep", characterId: 1 }, 1000).state;

const patchRun = (patch) => {
  state = { ...state, run: { ...state.run, ...patch } };
};
const patchCharacter = (patch) => {
  patchRun({ character: { ...state.run.character, ...patch } });
};
const backpack = (counts) => ({ ...state.run.character.backpack, ...counts });

if (stage === "made") {
  patchCharacter({ backpack: backpack({ stone: 1, stick: 1, rope: 3 }) });
} else if (stage === "attack") {
  patchCharacter({ backpack: backpack({ stone: 1, stick: 1, rope: 3 }) });
  state = game.advanceMinutes(state, 180).state;
  patchRun({
    attackRandom: 35,
    natureEnergy: 100,
    body: { temperature: 37, satiety: 100, health: 100 },
  });
  state = game.advanceMinutes(state, 1).state;
  if (state.run.activeCombat?.attackMinute !== 181)
    throw new Error("compose: no attack in minute 181");
} else {
  // A calm minute: the club is made (drawn by the character's own skills) or composed, and the
  // character stands somewhere harmless with its body full.
  patchCharacter({ backpack: backpack({ stone: 1, stick: 1, rope: 3 }) });
  state = game.advanceMinutes(state, 60).state;
  const made = state.run.character;
  if (made.gear.mainHand !== "club")
    throw new Error(`compose: no club in the hand at minute 60: ${JSON.stringify(made.gear)}`);
  const numbers = made.gearPieces.mainHand.numbers;
  const wearOf = { worn12: 12, worn6: 6, "decoy-fresh": 0, "decoy-worn": 12, "spell-alone": 3 }[stage];
  if (wearOf === undefined) throw new Error("compose: unknown stage");
  const pieces = { ...made.gearPieces, mainHand: { ...made.gearPieces.mainHand, wear: wearOf } };
  let bp = backpack({ rope: stage === "spell-alone" ? 0 : 2 });
  let bpPieces = made.backpackPieces;
  if (stage.startsWith("decoy")) {
    const other = stage === "decoy-fresh" ? club(13, 20, 15) : club(13, 20, 0);
    bp = { ...bp, club: 1 };
    bpPieces = [other];
  }
  patchCharacter({ gearPieces: pieces, backpack: bp, backpackPieces: bpPieces });
  patchRun({
    natureEnergy: 100,
    body: { temperature: 37, satiety: 100, health: 100 },
  });
}

const saved = savedGame(game.withSaveTime(state, Date.now()));
writeFileSync(out, `${JSON.stringify(saved)}\n`, "utf8");
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok) throw new Error(`compose: the game refuses it: ${loaded.reason}`);
const run = loaded.state.run;
const judged = judgeProgram(run, run.program ?? program);
console.error(
  JSON.stringify({
    stage,
    minute: run.minute,
    hand: run.character.gear.mainHand,
    handPiece: run.character.gearPieces.mainHand,
    backpackPieces: run.character.backpackPieces,
    backpack: run.character.backpack,
    judgement: judged.rules,
    winner: judged.winner?.id ?? null,
  }),
);
