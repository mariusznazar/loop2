// Probe: composes camp states for the walk of Slice 9. Made-up names only.
// usage: node compose.mjs <scenario> [fireMinutes] [hoursBack]
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const load = (path) => import(pathToFileURL(join(root, path)).href);
const sim = "dist/browser/sim/";
const { createCharacter, withSaveTime, send, setPaused } = await load(sim + "game.js");
const { savedGame, loadSavedGame } = await load(sim + "saved-game.js");
const { campCharacterOf } = await load(sim + "camp-state.js");
const { createProgram, pickCampProgram, withProgramContent } = await load(sim + "programs.js");
const { startLoop } = await load(sim + "loop.js");
const { startJourney, setJourneyPaused } = await load(sim + "journey.js");
const { ITEMS } = await load(sim + "data/items.js");
const { HINTS } = await load(sim + "data/hints.js");
const { MAPS } = await load(sim + "data/maps.js");
const { understandingCounts } = await load(sim + "knowledge-seen.js");
const { drawPiece } = await load(sim + "pieces.js");
const { keptPieceByPiece } = await load(sim + "piece-keeping.js");
const { newKnowingGame } = await load("tests/sim/understanding-fixture.mjs");

const NAMES = ["Ala", "Bruno", "Celina", "Darek", "Ewa", "Filip", "Gosia", "Hubert", "Iga",
  "Janek", "Kasia", "Leon", "Marta", "Norbert", "Ola", "Piotr", "Renata"];
const KINDS = ["elementalMage", "cook", "craftsman"];
const ACTIONS = {
  eat: { kind: "eat", item: "berry" },
  lightCampfire: { kind: "lightCampfire" },
  flintCampfire: { kind: "flintCampfire" },
  lanternCampfire: { kind: "lanternCampfire" },
  feedCampfire: { kind: "feedCampfire", item: "firewood" },
  craft: { kind: "craft", item: "rope" },
  cookDish: { kind: "cookDish", item: "berrySoup" },
  cookPot: { kind: "cookPot", item: "stew" },
  dress: { kind: "dress", item: "wolfCarcass" },
};
const NINE = Object.keys(ACTIONS);
const IDLE = "idle";
const STOP = "stop";

const [scenario = "full", fireArg, hoursArg] = process.argv.slice(2);

function team(count, archetypes = (i) => KINDS[i % 3]) {
  let state = newKnowingGame();
  for (let i = 0; i < count; i += 1)
    state = createCharacter(state, NAMES[i], archetypes(i)).state;
  const counts = { berry: 12, firewood: 8, stick: 10, mushroom: 6, stone: 6, herb: 4 };
  const pieces = [];
  return {
    ...state,
    knowledgeSeen: understandingCounts(state.understanding),
    hints: { shown: Object.keys(HINTS).filter((id) => id !== process.env.HIDE_HINT), restored: false },
    solvedMaps: Object.keys(MAPS),
    team: {
      ...state.team,
      chest: { ...state.team.chest, pieces: counts },
      chestPieces: pieces,
      characters: state.team.characters.map((c) => ({ ...c, completedMaps: Object.keys(MAPS) })),
    },
  };
}

// A camp program whose rule cannot start without fiber (or without fire), so the work stays stopped.
function stopProgram(state, id) {
  const archetype = state.team.characters.find((c) => c.id === id).archetypeId;
  const stopped = { craftsman: { kind: "craft", item: "rope" }, cook: { kind: "cookDish", item: "berrySoup" }, elementalMage: { kind: "eat", item: "driedMeat" } }[archetype];
  const programId = state.nextProgramId;
  const created = createProgram(state, "camp").state;
  const program = {
    groups: [{ id: 1, name: "A", condition: { kind: "always" }, rules: [
      { id: 1, condition: { kind: "always" }, action: stopped },
    ] }],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 2,
  };
  const filled = { ...created, programs: withProgramContent(created.programs, programId, program) };
  return pickCampProgram(filled, id, programId).state;
}

function camp(state, doings, { fire = 480, embers = 0, satiety = {} } = {}) {
  const characters = {};
  let next = state;
  for (const [index, what] of doings.entries()) {
    const id = index + 1;
    if (what === undefined) continue;
    const entry = { ...campCharacterOf(next, id) };
    if (satiety[id] !== undefined) entry.satiety = satiety[id];
    if (what === STOP) {
      next = stopProgram(next, id);
      const own = next.team.characters[index].archetypeId;
      entry.stop = own === "elementalMage" ? { kind: "missing", item: "driedMeat" }
        : fire > 0 ? { kind: "missing", item: own === "cook" ? "berry" : "fiber" } : { kind: "fire", noEnergy: false };
    } else if (what !== IDLE) {
      entry.current = { action: ACTIONS[what], minutes: 900, minutesLeft: 899 };
    }
    characters[id] = entry;
  }
  return { ...next, camp: { ...next.camp, campfireMinutes: fire, emberMinutesLeft: embers, characters } };
}

const number = (text, fallback) => (text === undefined ? fallback : Number(text));
let state;
if (scenario === "full") {
  // 17 characters: every action of a camp program, two stopped, two idle, the rest working.
  const doings = [...NINE, STOP, IDLE, "craft", "feedCampfire", STOP, IDLE, "cookDish", "eat"];
  state = camp(team(17), doings, { fire: number(fireArg, 480) });
} else if (scenario === "twelve") {
  const doings = ["eat", "craft", "cookDish", "feedCampfire", "dress", "cookPot", "craft",
    "cookDish", "eat", "lightCampfire", "flintCampfire", "lanternCampfire"];
  state = camp(team(12), doings, { fire: number(fireArg, 480) });
} else if (scenario === "mixed") {
  const doings = ["eat", "craft", "cookDish", "feedCampfire", "dress", "cookPot", STOP, IDLE];
  state = camp(team(8), doings, { fire: number(fireArg, 480) });
} else if (scenario === "fireout") {
  const doings = [STOP, STOP, "eat", STOP, "dress", STOP, IDLE, STOP];
  state = camp(team(8), doings, { fire: 0, embers: number(fireArg, 0) });
} else if (scenario === "walk") {
  // Hungry characters with no camp program: each picks a meal at the first minute and walks.
  state = camp(team(4), [IDLE, IDLE, IDLE, "craft"], { satiety: { 1: 10, 2: 10, 3: 10 } });
} else if (scenario === "one") {
  const [what, who] = [fireArg, hoursArg];
  state = camp(team(1, () => who), [what], { fire: 480 });
} else if (scenario === "shot") {
  const who = ["elementalMage", "craftsman", "cook", "elementalMage", "cook", "cook", "craftsman", "elementalMage"];
  state = camp(team(8, (i) => who[i]), ["eat", "craft", "cookDish", "feedCampfire", "dress", "cookPot", STOP, IDLE], { fire: 480 });
} else if (scenario === "dark") {
  const who = ["craftsman", "cook", "elementalMage", "elementalMage", "cook", "craftsman"];
  state = camp(team(6, (i) => who[i]), [STOP, STOP, "eat", STOP, "dress", STOP], { fire: 0 });
} else if (scenario === "dozen") {
  const who = ["elementalMage", "craftsman", "cook", "elementalMage", "cook", "cook", "craftsman", "elementalMage", "cook", "craftsman", "elementalMage", "cook"];
  state = camp(team(12, (i) => who[i]), ["eat", "craft", "cookDish", "feedCampfire", "dress", "cookPot", "craft", "eat", "cookDish", STOP, "feedCampfire", IDLE], { fire: 480 });
} else if (scenario === "lone") {
  let grown = team(4, (i) => ["craftsman", "elementalMage", "cook", "elementalMage"][i]);
  grown = camp(grown, ["craft"]);
  grown = startLoop(grown, { mapId: "forestEdge", characterId: 2 }, Date.now()).state;
  grown = setPaused(send(grown, { mapId: "forestEdge", characterId: 3 }, Date.now()).state, true).state;
  state = setJourneyPaused(startJourney(grown, { characterId: 4 }, Date.now()).state, true).state;
} else if (scenario === "empty") {
  const grown = team(1);
  state = setJourneyPaused(startJourney(grown, { characterId: 1 }, Date.now()).state, true).state;
} else throw new Error("unknown scenario " + scenario);

const document = savedGame(withSaveTime(state, Date.now() - number(scenario === "one" ? undefined : hoursArg, 0) * 3600000));
const read = loadSavedGame(JSON.parse(JSON.stringify(document)));
if (!read.ok) throw new Error(read.reason);
process.stdout.write(`${JSON.stringify(document)}\n`);
