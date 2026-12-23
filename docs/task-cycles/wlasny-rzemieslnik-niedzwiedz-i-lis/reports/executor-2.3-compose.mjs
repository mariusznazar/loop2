// Composes saved documents whose map run stands one game minute before an attack.
// Run from the repository root after `npm run build`.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const load = (name) =>
  import(pathToFileURL(join(process.cwd(), "dist/browser/sim", name)).href);
const { newGame, createCharacter, send, advanceMinutes, withSaveTime, setProgram } =
  await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { MAPS } = await load("data/maps.js");
const { pieceOfKind } = await load("pieces.js");

const MAP_OF = { bear: "forestLair", fox: "forestRavine", wolf: "forestDeep" };

function openers(mapId) {
  const found = [];
  for (let id = MAPS[mapId].opensAfter; id; id = MAPS[id].opensAfter)
    found.unshift(id);
  return found;
}

function healthy(state, start, health) {
  return {
    ...state,
    paused: false,
    discovery: null,
    run: { ...state.run, body: { ...start, health } },
  };
}

function compose(creature, ending, archetype) {
  const mapId = MAP_OF[creature];
  let state = newGame();
  const known = state.understanding.archetypes;
  if (!known.includes(archetype))
    state = {
      ...state,
      understanding: { ...state.understanding, archetypes: [...known, archetype] },
    };
  state = createCharacter(state, "Agent", archetype).state;
  const u = state.understanding;
  state = {
    ...state,
    understanding: {
      ...u,
      actions: [...new Set([...u.actions, "strike", "dodge"])],
      items: [...new Set([...u.items, "spear"])],
    },
  };
  state = { ...state, solvedMaps: openers(mapId) };
  state = send(state, { mapId, characterId: 1 }, 0).state;
  const start = state.run.body;
  if (ending !== "died") {
    const character = state.run.character;
    const armed = {
      ...character,
      gear: { ...character.gear, mainHand: "spear" },
      gearPieces: { ...character.gearPieces, mainHand: pieceOfKind("spear") },
    };
    const program = state.run.copy.program;
    const rules = [
      {
        id: program.nextRuleId,
        condition: { kind: "always" },
        action:
          ending === "defeated"
            ? { kind: "strike", item: "spear" }
            : { kind: "dodge" },
      },
    ];
    const group = {
      id: program.nextGroupId,
      name: "Walka",
      condition: { kind: "always" },
      rules,
    };
    if (ending === "departed") {
      armed.gear = { ...armed.gear, secondHand: "hideShield" };
      armed.gearPieces = {
        ...armed.gearPieces,
        secondHand: pieceOfKind("hideShield"),
      };
    }
    state = {
      ...state,
      run: { ...state.run, character: armed },
      team: {
        ...state.team,
        characters: state.team.characters.map((c) =>
          c.id === armed.id
            ? { ...c, gear: armed.gear, gearPieces: armed.gearPieces }
            : c,
        ),
      },
    };
    state = setProgram(state, {
      ...program,
      groups: [...program.groups, group],
      nextGroupId: program.nextGroupId + 1,
      nextRuleId: program.nextRuleId + 1,
    }).state;
  }
  for (let minute = 0; minute < 3000; minute += 1) {
    const before = healthy(state, start, start.health);
    const next = advanceMinutes(before, 1);
    if (next.events.some((event) => event.kind === "attacked")) {
      let probe = before;
      if (ending === "died") probe = healthy(before, start, 1);
      let after = probe;
      for (let i = 0; i < 12; i += 1) {
        after = advanceMinutes({ ...after, paused: false }, 1).state;
        if (after.run?.lastCombat?.result) break;
      }
      if (!process.argv[3])
        probe = { ...probe, understanding: after.understanding, hints: after.hints };
      return { state: probe, outcome: after.run?.lastCombat?.result?.outcome };
    }
    state = next.state;
  }
  throw new Error(`no attack of ${creature}`);
}

const archetype = process.argv[2] ?? "craftsman";
for (const creature of Object.keys(MAP_OF))
  for (const ending of ["departed", "defeated", "died"]) {
    const { state, outcome } = compose(creature, ending, archetype);
    const saved = savedGame(withSaveTime(state, Date.now()));
    const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
    writeFileSync(
      `.runs/executor-2.3/${creature}-${ending}.json`,
      JSON.stringify(saved),
    );
    console.log(creature, ending, outcome, loaded.ok);
  }
