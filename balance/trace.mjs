// The trace of one map run of the balance instrument: each started action with the body's numbers,
// and on a map with those fed their satiety and their count, and the deaths, completions, attacks,
// campfires and the furnace going out, the portions given and those fed going hungry, in lines a human
// reads. It starts the map run through the engine's own `startOf` and steps it with the game's own
// `stepMinute`, so the trace ends in the outcome the engine gives for the same seed (invariant
// instrument-game-agreement).
// Names come from the data where it holds them: the labels of actions, the names of resources and
// items, of creatures and of those fed.

import { ACTIONS } from "../dist/browser/sim/data/actions.js";
import { CREATURES } from "../dist/browser/sim/data/creatures.js";
import { FED_PEOPLE } from "../dist/browser/sim/data/fed-people.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { RESOURCES } from "../dist/browser/sim/data/resources.js";
import { namesInRow } from "../dist/browser/sim/element-words.js";
import { namedResources } from "../dist/browser/sim/walk-things.js";
import { stepMinute } from "../dist/browser/sim/run.js";
import { mapRunEnded } from "../dist/browser/sim/run-end.js";
import {
  DEFAULT_CAP_MINUTES,
  archetypeOf,
  buildSkills,
  makeState,
  outcomeOf,
  prerequisitesOf,
  startOf,
} from "./engine.mjs";

/** The line of one game minute: its number, the body, the energy, the streak, those fed, fire, furnace, pack, place and text. */
function lineOf(run, text) {
  const { body } = run;
  const fire = run.campfires.map((campfire) => campfire.minutesLeft).join("/");
  const pack = Object.entries(run.character.backpack)
    .filter(([, count]) => count > 0)
    .map(([item, count]) => `${ITEMS[item].name} ${count}`)
    .join(", ");
  const { q, r } = run.character.at;
  return [
    `${String(run.minute).padStart(4)}`,
    `T=${body.temperature.toFixed(2)}`,
    `S=${body.satiety.toFixed(0)}`,
    `H=${body.health.toFixed(1)}`,
    `E=${run.natureEnergy.toFixed(0)}`,
    `streak=${run.streak}`,
    ...(run.fed
      ? [
          `fed=${run.fed.map(({ satiety }) => satiety.toFixed(0)).join("/")}`,
          `fedStreak=${run.fedStreak}`,
        ]
      : []),
    `fire=[${fire}]`,
    ...(run.furnace ? [`furnace=${run.furnace.minutesLeft}`] : []),
    `pack=[${pack}]`,
    `at=${q},${r}`,
    `:: ${text}`,
  ].join(" ");
}

/**
 * The text of a started rule action: its label of the data and the resources or the item it names, if
 * any, each by the name the data give it.
 */
function startText(activity) {
  const { action } = activity;
  const label = ACTIONS[action.kind].label;
  const names = namedResources(action).map((id) => RESOURCES[id].name);
  const resource = names.length > 0 ? ` ${namesInRow(names)}` : "";
  const item = action.item ? ` ${ITEMS[action.item].name}` : "";
  return `start ${label}${resource}${item}`;
}

/** The text an event of the map run reads as in the trace, or null where the trace shows nothing of it. */
function textOf(event) {
  switch (event.kind) {
    case "activityStarted":
      return event.activity.kind === "rule" ? startText(event.activity) : null;
    case "characterDied":
      return `DEATH ${event.cause}`;
    case "mapRunCompleted":
      return "SOLVED";
    case "streakLost":
      return `streak lost (${event.streak}) ${event.cause}`;
    case "attacked":
      return `ATTACK ${CREATURES[event.creature].name}`;
    case "combatEnded":
      return `combat ended: ${event.outcome}`;
    case "campfireExtinguished":
      return "fire out";
    case "furnaceExtinguished":
      return "furnace out";
    case "fedPortion":
      return `FED ${FED_PEOPLE[event.person].name} ${ITEMS[event.item].name}`;
    case "fedHungry":
      return `HUNGRY ${FED_PEOPLE[event.person].name}`;
    default:
      return null;
  }
}

/**
 * The trace of one map run on `seed` of `mapId` with the program, the skills, the gear and the chest
 * given, its character of the map's archetype: `lines` in the order of the game minutes, the `outcome` the engine names (`solved`, `death`
 * or `cap`), the `minute` the run ended at and its death's `cause`, or null. A wait of several
 * minutes is shown once, with its length.
 */
export function trace(options) {
  const {
    mapId,
    program,
    seed,
    skills = buildSkills({}, archetypeOf(mapId)),
    gear = {},
    chest = {},
    capMinutes = DEFAULT_CAP_MINUTES,
  } = options;
  const state = makeState({
    program,
    skills,
    gear,
    chest,
    solvedMaps: prerequisitesOf(mapId),
    archetype: archetypeOf(mapId),
  });
  const started = startOf(state, mapId, seed, skills);
  const { map, reduced } = started;
  let run = started.run;
  const lines = [];
  let waits = 0;
  const note = (text) => lines.push(lineOf(run, text));
  const noteEvents = (events) => {
    for (const event of events) {
      if (event.kind === "activityStarted" && event.activity.kind === "wait") {
        waits += 1;
        continue;
      }
      const text = textOf(event);
      if (text === null) continue;
      if (waits > 0) {
        note(`(waited ${waits} min)`);
        waits = 0;
      }
      note(text);
    }
  };
  noteEvents(started.events);
  while (!mapRunEnded(run) && run.minute < capMinutes) {
    const stepped = stepMinute(run, map, reduced);
    run = stepped.run;
    noteEvents(stepped.events);
  }
  return {
    lines,
    outcome: outcomeOf(run),
    minute: run.minute,
    cause: run.death?.cause ?? null,
  };
}
