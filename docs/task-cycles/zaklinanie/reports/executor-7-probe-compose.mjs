// Walk states of slice 7. argv[2]: "discovery" (a craftsman one minute before its first club) or
// "enchant" (a mage on Las with a program of enchanting rules).
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const game = await load("game.js");
const { newGame, createCharacter, send, advanceMinutes, withSaveTime } = game;
const { savedGame, loadSavedGame } = await load("saved-game.js");

const which = process.argv[2];
let state = { ...newGame(), solvedMaps: ["forestEdge"] };
const base = state.understanding;
const always = { kind: "always" };
const program = (actions, take) => ({
  groups: [
    {
      id: 1,
      name: "Program",
      condition: always,
      rules: actions.map((action, i) => ({
        id: i + 1,
        condition: always,
        action,
      })),
    },
  ],
  tripPlan: { take, bring: [] },
});
const withProgram = (s, p) => ({
  ...s,
  programs: [{ ...s.programs[0], program: { ...s.programs[0].program, ...p, nextRuleId: 9, nextGroupId: 9 } }],
});

if (which === "discovery") {
  state = {
    ...state,
    understanding: {
      ...base,
      actions: [...base.actions, "craft", "renew"].filter((a) => a !== "renew"),
      items: ["stone", "stick", "rope", "club"],
      archetypes: ["elementalMage", "craftsman"],
    },
  };
  state = createCharacter(state, "Ola", "craftsman").state;
  const take = ["stone", "stick", "rope"].map((item) => ({ item, count: 1 }));
  state = withProgram(state, program([{ kind: "craft", item: "club" }], take));
  state = {
    ...state,
    team: { ...state.team, chest: { pieces: { stone: 1, stick: 1, rope: 1 } } },
  };
  state = send(state, { mapId: "forest", characterId: 1 }, 0).state;
  state = advanceMinutes(state, 14).state;
} else {
  const kinds = [
    "enchantFlame",
    "enchantEmber",
    "enchantFrost",
    "enchantWarmth",
  ];
  state = {
    ...state,
    understanding: {
      ...base,
      actions: [...base.actions, ...kinds],
      items: ["stick", "club", "fiberCap", "wolfFang"],
      trees: ["enchanting"],
    },
  };
  state = createCharacter(state, "Agent").state;
  state = withProgram(
    state,
    program(
      [
        { kind: "enchantEmber", item: "club" },
        { kind: "enchantWarmth", item: "fiberCap" },
        { kind: "enchantFlame", item: "club" },
        { kind: "explore" },
      ],
      [{ item: "wolfFang", count: 2 }],
    ),
  );
  const [mage] = state.team.characters;
  state = {
    ...state,
    team: {
      ...state.team,
      chest: { pieces: { wolfFang: 2 } },
      characters: [
        {
          ...mage,
          skills: { ...mage.skills, enchanting: { practice: 3, ranks: {} } },
          gear: { ...mage.gear, mainHand: "club" },
          gearPieces: {
            ...mage.gearPieces,
            mainHand: {
              kind: "club",
              numbers: { damage: 12, blows: 20 },
              wear: 0,
            },
          },
        },
      ],
    },
  };
}
if (which === "enchant")
  state = send(state, { mapId: "forest", characterId: 1 }, 0).state;
const document = savedGame(withSaveTime(state, Date.now()));
const read = loadSavedGame(document, Date.now());
if (read.kind && read.kind !== "loaded")
  process.stderr.write(JSON.stringify(read).slice(0, 300));
process.stdout.write(`${JSON.stringify(document)}\n`);
