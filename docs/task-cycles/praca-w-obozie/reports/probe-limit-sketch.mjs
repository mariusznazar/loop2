// Throwaway sketch of the camp minute (To do 2-7 of the task) on the real simulation modules.
// Four forms that must end in the same state:
//   "state"  - minute by minute, a new GameState for every character's minute, as loop.ts is written
//   "minute" - minute by minute over a working copy of the campers (chest, team, camper still replaced whole)
//   "guard"  - as "minute", but a standing character picks again only where something its pick reads changed
//   "event"  - skips to the next minute in which a character has something to decide or to finish
import { pathToFileURL } from "node:url";

const at = (p) => import(pathToFileURL(`${process.env.PROBE_SIM}/${p}`).href);
const { ACTIONS } = await at("data/actions.js");
const { ARCHETYPES } = await at("data/archetypes.js");
const { BALANCE } = await at("data/balance.js");
const { CAMPFIRE } = await at("data/campfire.js");
const { ITEMS } = await at("data/items.js");
const { regainedNatureEnergy, paidNatureEnergy, eatenBody } =
  await at("body.js");
const { newBackpack } = await at("character.js");
const { programOf } = await at("game.js");
const { goneInCondition, isGonePart } = await at("gone-parts.js");
const { advanceLoopRun, endLoopRun } = await at("loop.js");
const { mapRunEnded } = await at("run-end.js");
const { drawPiece, keptPieceByPiece, wearLimit } = await at("pieces.js");
const {
  campfireLightCount,
  chooseActivity,
  flintLightCount,
  joinedConditionHolds,
  natureEnergyCost,
} = await at("program.js");
const { nextRandom, streamState } = await at("random.js");
const {
  actionMinutes,
  actionTarget,
  branchActionAvailable,
  paidPractice,
  practiced,
  skillBonus,
  sumPractice,
  targetItem,
} = await at("skills.js");
const { pieceCount, withoutCounted } = await at("trip.js");

const MS = BALANCE.loopMinuteRealSeconds * 1000;
const FUEL = 12;
const HUNGRY = 30;
const HERE = { q: 0, r: 0 };
const TILES = [
  { col: 0, row: 0, at: HERE, revealed: true, stepMinutes: 1, stock: {} },
];
const EMPTY = newBackpack();
const RANK = ["hunger", "fire", "leave", "full", "missing"];
const decimal = (v) => Math.round(v * 1e6) / 1e6;

export const counters = { picks: 0, landings: 0, wakes: 0 };

export function newCamper(id, seed) {
  return {
    id,
    satiety: BALANCE.body.startSatiety,
    energy: BALANCE.natureEnergy.max,
    current: null,
    stop: null,
    pieceRandom: streamState(seed, "piece"),
    flintRandom: streamState(seed, "sparing"),
    line: { minutes: 0, made: {}, practice: {}, stops: {} },
  };
}

/** `count` minutes of the body, stepped so that no rounding differs, and of standing work for the report. */
function livedFor(camper, count) {
  if (count === 0) return camper;
  let { satiety, energy } = camper;
  for (let k = 0; k < count; k += 1) {
    satiety = Math.max(0, decimal(satiety - BALANCE.body.satietyLossPerMinute));
    energy = regainedNatureEnergy(energy, satiety);
  }
  const line = { ...camper.line, minutes: camper.line.minutes + count };
  if (camper.stop)
    line.stops = {
      ...line.stops,
      [camper.stop]: (line.stops[camper.stop] ?? 0) + count,
    };
  return { ...camper, satiety, energy, line };
}

const held = (chest, item) => chest.pieces[item] ?? 0;

/** Null where the camp may take `count` pieces and still leave what the player asked to leave. */
function short(shared, item, count) {
  const have = held(shared.chest, item);
  if (have - (shared.leave[item] ?? 0) >= count) return null;
  return have >= count ? "leave" : "missing";
}

const roomFor = (chest, uses) =>
  pieceCount(chest.pieces) - uses.reduce((n, use) => n + use.count, 0) + 1 <=
  BALANCE.chestCapacity;

/** Why an action cannot start: null, "burning" (no stop of work) or a reason of RANK with its detail. */
function refusal(shared, camper, skills, action) {
  switch (action.kind) {
    case "eat": {
      const lack = short(shared, action.item, 1);
      return lack && camper.satiety < HUNGRY ? "hunger" : lack;
    }
    case "lightCampfire":
    case "flintCampfire": {
      if (shared.fire > 0) return "burning";
      const flint = action.kind === "flintCampfire";
      const sticks = flint
        ? flintLightCount(skills)
        : campfireLightCount(skills);
      const lack =
        short(shared, CAMPFIRE.light.item, sticks) ??
        (flint ? short(shared, "flint", 1) : null);
      if (lack) return `fire:${lack}`;
      if (camper.energy < natureEnergyCost(action, skills))
        return "fire:energy";
      return branchActionAvailable(skills, action.kind) ? null : "missing";
    }
    case "feedCampfire":
      return shared.fire <= 0 ? "fire" : short(shared, action.item, 1);
    case "craft": {
      if (camper.satiety < HUNGRY) return "hunger";
      if (shared.fire <= 0) return "fire";
      const { uses } = ITEMS[action.item].recipe;
      let worst = null;
      for (const use of uses) {
        const lack = short(shared, use.item, use.count);
        if (lack === "leave") return "leave";
        worst ??= lack;
      }
      if (!roomFor(shared.chest, uses)) return "full";
      return (
        worst ?? (branchActionAvailable(skills, action.kind) ? null : "missing")
      );
    }
  }
}

const rankOf = (reason) => RANK.indexOf(reason.split(":")[0]);

/** The next action by the camp program, or a wait with the first reason in the order of the task. */
function picked(shared, character, camper, program, minute, options) {
  counters.picks += 1;
  const { skills } = character;
  const run = {
    tiles: TILES,
    character: {
      at: HERE,
      skills,
      backpack: { ...EMPTY, ...shared.chest.pieces },
      backpackPieces: shared.chestPieces,
      gear: character.gear,
      gearPieces: character.gearPieces,
      traits: character.traits,
    },
    campfires: [{ at: HERE, minutesLeft: shared.fire }],
    body: { satiety: camper.satiety, temperature: 37, health: 100 },
    natureEnergy: camper.energy,
    hasNatureEnergy: ARCHETYPES[character.archetypeId].hasNatureEnergy,
    wrap: null,
    mapId: undefined,
    minute,
    attackCooldownStart: 0,
    lastCombat: null,
  };
  // The price of the pick of the map as built, marks and texts included, on top of the camp's own.
  if (options.alsoRealJudge) chooseActivity(run, program);
  let stop = null;
  for (const group of program.groups) {
    if (
      goneInCondition(group.condition).length > 0 ||
      !joinedConditionHolds(run, group.condition)
    )
      continue;
    for (const rule of group.rules) {
      if (isGonePart(rule.action) || !joinedConditionHolds(run, rule.condition))
        continue;
      const why = refusal(shared, camper, skills, rule.action);
      if (why === null)
        return {
          ...camper,
          stop: null,
          current: started(character, rule, minute, shared),
        };
      if (why !== "burning" && (stop === null || rankOf(why) < rankOf(stop)))
        stop = why;
    }
  }
  return { ...camper, stop, current: null };
}

function started(character, rule, minute, shared) {
  const { action } = rule;
  const def = ACTIONS[action.kind].minutes;
  const base =
    typeof def === "number" ? def : ITEMS[action.item][def.fromTarget].minutes;
  const minutes = actionMinutes(
    base,
    action.kind,
    character.skills,
    actionTarget(action),
    {
      gear: character.gear,
      gearPieces: character.gearPieces,
      backpackPieces: shared.chestPieces,
    },
  );
  return {
    ruleId: rule.id,
    action: { ...action },
    endMinute: minute + minutes,
  };
}

/** A lighting's use of the first flint of the chest, with the draw of „Oszczędne krzesanie”. */
function flintWorn(chestPieces, skills, random) {
  const chance = skillBonus(skills, "flintSpare");
  if (chance > 0) {
    const draw = nextRandom(random);
    random = draw.state;
    if (draw.value < chance) return { chestPieces, random, broke: false };
  }
  const index = chestPieces.findIndex((piece) => piece.kind === "flint");
  const worn = { ...chestPieces[index], wear: chestPieces[index].wear + 1 };
  const broke = worn.wear >= wearLimit(worn);
  return {
    chestPieces: broke
      ? chestPieces.filter((_, i) => i !== index)
      : chestPieces.map((piece, i) => (i === index ? worn : piece)),
    random,
    broke,
  };
}

/** The end of an action: all it needs is checked again and taken only now; practice comes at once. */
function landed(shared, character, camper, options) {
  counters.landings += 1;
  const { action } = camper.current;
  const { skills } = character;
  const nothing = (why) => {
    const key = `void:${why}`;
    const { stops } = camper.line;
    const line = {
      ...camper.line,
      stops: { ...stops, [key]: (stops[key] ?? 0) + 1 },
    };
    return { shared, character, camper: { ...camper, current: null, line } };
  };
  let { chest, chestPieces, fire } = shared;
  let { satiety, energy, pieceRandom, flintRandom, line } = camper;
  const take = (item, count) => {
    if (count > 0) chest = { pieces: withoutCounted(chest.pieces, item, count) };
  };
  switch (action.kind) {
    case "eat": {
      const lack = short(shared, action.item, 1);
      if (lack) return nothing(lack);
      take(action.item, 1);
      const food = ITEMS[action.item].food.satiety;
      ({ satiety } = eatenBody(
        { satiety },
        food + skillBonus(skills, "nourishment", "eat"),
      ));
      break;
    }
    case "lightCampfire":
    case "flintCampfire": {
      const why = refusal(shared, camper, skills, action);
      if (why) return nothing(why);
      const flint = action.kind === "flintCampfire";
      take(
        CAMPFIRE.light.item,
        flint ? flintLightCount(skills) : campfireLightCount(skills),
      );
      energy = paidNatureEnergy(energy, natureEnergyCost(action, skills));
      if (flint) {
        const worn = flintWorn(chestPieces, skills, flintRandom);
        ({ chestPieces } = worn);
        flintRandom = worn.random;
        if (worn.broke) take("flint", 1);
      }
      fire = CAMPFIRE.burnMinutes * 8;
      break;
    }
    case "feedCampfire": {
      const lack = short(shared, action.item, 1);
      if (lack) return nothing(lack);
      take(action.item, 1);
      fire +=
        FUEL *
        (ITEMS[action.item].fuel.burnMinutes + skillBonus(skills, "fuel"));
      break;
    }
    case "craft": {
      const { uses } = ITEMS[action.item].recipe;
      for (const use of uses) {
        const lack = short(shared, use.item, use.count);
        if (lack) return nothing(lack);
      }
      if (!roomFor(chest, uses)) return nothing("full");
      for (const use of uses) take(use.item, use.count);
      chest = {
        pieces: { ...chest.pieces, [action.item]: held(chest, action.item) + 1 },
      };
      if (keptPieceByPiece(action.item)) {
        const drawn = drawPiece(action.item, skills, pieceRandom);
        pieceRandom = drawn.state;
        chestPieces = [...chestPieces, drawn.piece];
      }
      const { made } = line;
      line = {
        ...line,
        made: { ...made, [action.item]: (made[action.item] ?? 0) + 1 },
      };
      break;
    }
  }
  const practice = practiced({}, action.kind, targetItem(action));
  line = { ...line, practice: sumPractice(line.practice, practice) };
  // Supplies that never run out: the chest goes back to its first content after every action.
  // A new object each time, as a chest that really changed would be, so that no form gains by it.
  if (options.restock) {
    chest = { pieces: { ...options.restock.chest.pieces } };
    chestPieces = [...options.restock.chestPieces];
  }
  return {
    shared: { ...shared, chest, chestPieces, fire },
    character: { ...character, skills: paidPractice(skills, practice) },
    camper: {
      ...camper,
      satiety,
      energy,
      pieceRandom,
      flintRandom,
      line,
      current: null,
    },
  };
}

const programsOf = (state) =>
  state.team.characters.map((c) => {
    const saved = state.programs.find((p) => p.id === state.campPrograms[c.id]);
    return programOf(state, saved.program, c.id, c.skills);
  });

/** What both working forms share: a mutable frame over values that are still replaced whole. */
const frame = (state) => ({
  state,
  characters: [...state.team.characters],
  campers: state.team.characters.map((c) => state.campers[c.id]),
  programs: programsOf(state),
  shared: {
    chest: state.team.chest,
    chestPieces: state.team.chestPieces,
    fire: state.fire,
    leave: state.leave,
  },
});

const framed = (f) => ({
  ...f.state,
  fire: f.shared.fire,
  campers: Object.fromEntries(f.campers.map((camper) => [camper.id, camper])),
  team: {
    ...f.state.team,
    characters: [...f.characters],
    chest: f.shared.chest,
    chestPieces: f.shared.chestPieces,
  },
});

const loops = (f, i) => Object.hasOwn(f.state.loops, f.characters[i].id);

/** Runs the loop of the i-th character on from `minute`; gives the minute of its end. */
function runOn(f, i, minute, minutes) {
  const { id } = f.characters[i];
  const advanced = advanceLoopRun(f.state, id, minutes - minute);
  f.state = advanced.state;
  return mapRunEnded(f.state.loops[id].run)
    ? minute + advanced.passed
    : Infinity;
}

/** Takes the end of a loop and lets it run on; one that stops leaves its character at the camp. */
function loopEnd(f, i, minute, minutes, fromMs) {
  const { id } = f.characters[i];
  f.state = endLoopRun(framed(f), id, fromMs + minute * MS).state;
  const { chest, chestPieces, characters } = f.state.team;
  f.shared = { ...f.shared, chest, chestPieces };
  f.characters = [...characters];
  return loops(f, i) ? runOn(f, i, minute, minutes) : Infinity;
}

/** The step of one camper at the end of a minute: what ends, then what begins. */
function acted(f, i, camper, minute, options) {
  if (camper.current && minute >= camper.current.endMinute) {
    const land = landed(f.shared, f.characters[i], camper, options);
    f.shared = land.shared;
    f.characters[i] = land.character;
    camper = land.camper;
  }
  return camper.current
    ? camper
    : picked(f.shared, f.characters[i], camper, f.programs[i], minute, options);
}

/** How many of the numbers a program compares with lie above what the camper has: all a pick reads of them. */
function crossed(camper, fire, limits) {
  let below = 0;
  for (const v of limits.satietyBelow) if (camper.satiety < v) below += 1;
  for (const v of limits.natureEnergyBelow) if (camper.energy < v) below += 1000;
  for (const v of limits.campfireLeftBelow) if (fire < v) below += 1000000;
  return below;
}

function passMinutes(state, fromMs, minutes, options, guard = false) {
  const f = frame(state);
  const count = f.characters.length;
  const limits = f.characters.map((c, i) =>
    thresholds(f.programs[i], c.archetypeId),
  );
  // What the pick that left a character standing read.
  const seen = f.characters.map(() => ({ chest: null, pieces: null, below: -1 }));
  const ends = f.characters.map((_, i) =>
    loops(f, i) ? runOn(f, i, 0, minutes) : null,
  );
  for (let minute = 1; minute <= minutes; minute += 1) {
    if (f.shared.fire > 0) f.shared = { ...f.shared, fire: f.shared.fire - 1 };
    for (let i = 0; i < count; i += 1) {
      if (ends[i] === null) {
        const camper = livedFor(f.campers[i], 1);
        if (guard && !camper.current) {
          const { chest, chestPieces, fire } = f.shared;
          const last = seen[i];
          const below = crossed(camper, fire, limits[i]);
          if (last.chest === chest && last.pieces === chestPieces && last.below === below) {
            f.campers[i] = camper;
            continue;
          }
        }
        f.campers[i] = acted(f, i, camper, minute, options);
        if (guard && !f.campers[i].current)
          seen[i] = {
            chest: f.shared.chest,
            pieces: f.shared.chestPieces,
            below: crossed(f.campers[i], f.shared.fire, limits[i]),
          };
      } else if (ends[i] === minute) {
        ends[i] = loopEnd(f, i, minute, minutes, fromMs);
        if (!loops(f, i)) ends[i] = null;
      }
    }
  }
  return framed(f);
}

/** The literal immutable form, for a camp without loops: a new GameState after every camper's minute. */
function passStates(state, fromMs, minutes, options) {
  let current = state;
  const programs = programsOf(state);
  for (let minute = 1; minute <= minutes; minute += 1) {
    current = { ...current, fire: Math.max(0, current.fire - 1) };
    for (let i = 0; i < programs.length; i += 1) {
      const { id } = state.team.characters[i];
      const character = current.team.characters.find((c) => c.id === id);
      const { chest, chestPieces } = current.team;
      const { fire, leave } = current;
      let shared = { chest, chestPieces, fire, leave };
      let after = character;
      let camper = livedFor(current.campers[id], 1);
      if (camper.current && minute >= camper.current.endMinute) {
        const land = landed(shared, character, camper, options);
        ({ shared, camper } = land);
        after = land.character;
      }
      if (!camper.current)
        camper = picked(shared, after, camper, programs[i], minute, options);
      current = {
        ...current,
        fire: shared.fire,
        campers: { ...current.campers, [id]: camper },
        team: {
          ...current.team,
          characters: current.team.characters.map((c) =>
            c === character ? after : c,
          ),
          chest: shared.chest,
          chestPieces: shared.chestPieces,
        },
      };
    }
  }
  return current;
}

/** The numbers a program compares satiety, nature energy and the campfire with. */
function thresholds(program, archetypeId) {
  const found = {
    satietyBelow: [HUNGRY],
    natureEnergyBelow: [],
    campfireLeftBelow: [1],
  };
  const read = (condition) => {
    if ("parts" in condition) condition.parts.forEach(read);
    else if (condition.kind in found)
      found[condition.kind].push(condition.value);
  };
  for (const group of program.groups) {
    read(group.condition);
    for (const rule of group.rules) read(rule.condition);
  }
  // Every price a lighting can have, so that no branch has to be read here.
  if (ARCHETYPES[archetypeId].hasNatureEnergy)
    for (let cost = 1; cost <= 10; cost += 1) found.natureEnergyBelow.push(cost);
  return found;
}

/** The first later minute in which a standing camper could decide otherwise untouched; never too late. */
function nextWake(camper, fire, limits, minute) {
  let steps = Infinity;
  const within = (k) => {
    steps = Math.min(steps, Math.max(1, Math.floor(k)));
  };
  for (const v of limits.satietyBelow)
    if (camper.satiety >= v)
      within((camper.satiety - v) / BALANCE.body.satietyLossPerMinute);
  if (camper.satiety >= BALANCE.natureEnergy.wellFedFrom)
    for (const v of limits.natureEnergyBelow)
      if (camper.energy < v)
        within((v - camper.energy) / BALANCE.natureEnergy.regain);
  for (const v of limits.campfireLeftBelow) if (fire >= v) within(fire - v + 1);
  return minute + steps;
}

function passEvents(state, fromMs, minutes, options) {
  const f = frame(state);
  const count = f.characters.length;
  const looping = f.characters.map((_, i) => loops(f, i));
  const wake = looping.map((yes, i) => (yes ? runOn(f, i, 0, minutes) : 1));
  const body = new Array(count).fill(0);
  const limits = f.characters.map((c, i) =>
    thresholds(f.programs[i], c.archetypeId),
  );
  let fireAt = 0;
  const burnTo = (minute) => {
    const fire = Math.max(0, f.shared.fire - (minute - fireAt));
    fireAt = minute;
    if (fire !== f.shared.fire) f.shared = { ...f.shared, fire };
  };
  /** The chest or the campfire changed: every standing camper looks again, one earlier in the order a minute later. */
  const touched = (by, minute) => {
    for (let j = 0; j < count; j += 1)
      if (j !== by && !looping[j] && !f.campers[j].current)
        wake[j] = Math.min(wake[j], j > by ? minute : minute + 1);
  };
  for (;;) {
    let minute = Infinity;
    for (let i = 0; i < count; i += 1) minute = Math.min(minute, wake[i]);
    if (minute > minutes) break;
    burnTo(minute);
    for (let i = 0; i < count; i += 1) {
      if (wake[i] !== minute) continue;
      counters.wakes += 1;
      const before = f.shared;
      if (looping[i]) {
        wake[i] = loopEnd(f, i, minute, minutes, fromMs);
        if (!loops(f, i)) {
          looping[i] = false;
          body[i] = minute;
          wake[i] = minute + 1;
        }
      } else {
        const lived = livedFor(f.campers[i], minute - body[i]);
        body[i] = minute;
        const camper = acted(f, i, lived, minute, options);
        f.campers[i] = camper;
        wake[i] = camper.current
          ? camper.current.endMinute
          : nextWake(camper, f.shared.fire, limits[i], minute);
      }
      if (f.shared !== before) touched(i, minute);
    }
  }
  burnTo(minutes);
  for (let i = 0; i < count; i += 1)
    if (!looping[i]) f.campers[i] = livedFor(f.campers[i], minutes - body[i]);
  return framed(f);
}

export const FORMS = {
  state: passStates,
  minute: passMinutes,
  guard: (state, fromMs, minutes, options) =>
    passMinutes(state, fromMs, minutes, options, true),
  event: passEvents,
};
