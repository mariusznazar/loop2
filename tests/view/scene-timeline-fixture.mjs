// What the two tests of the scene's timeline share: a sent game, the action it runs and a scene that is
// read and asked what it shows, at a scene time and a moment time in milliseconds.
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  advanceMemory,
  firstMemory,
  runsEnded,
} from "../../dist/browser/view/scene-memory.js";
import { GAME_MOVEMENTS } from "../../dist/browser/view/scene-movement.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import {
  reachedAt,
  sceneAt,
  walkSettled,
} from "../../dist/browser/view/scene-timeline.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

/** A new game with one character sent into its map, going on. */
export function sent() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "explore" },
    }),
  ).state;
  const { state } = send(
    createCharacter(program, "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  );
  return { ...state, paused: false, discovery: null };
}

export const withRun = (state, patch) => ({
  ...state,
  run: { ...state.run, ...patch },
});

/** The state with the activity from minute 0 to minute 10. */
export const during = (activity, patch = {}) =>
  withRun(sent(), {
    current: { activity, startMinute: 0, endMinute: 10, stepTo: null },
    ...patch,
  });

export const doing = (action, patch) =>
  during({ kind: "rule", ruleId: 1, action }, patch);

export const waiting = () => during({ kind: "wait" });

const FIGURES = /^\/sprites\/(mage|craftsman)-/;
/** The file a thing shows, of a figure put together from parts the file of its parts. */
export const fileOf = (thing) =>
  "layers" in thing
    ? thing.layers[0].picture.file
    : thing.picture.href.replace("/sprites/", "");
export const characterOf = (shown) =>
  shown.things.find(
    (thing) => "layers" in thing || FIGURES.test(thing.picture.href),
  );

/** The file and the frame that show. */
export const image = (thing) => [fileOf(thing), thing.frame];

/**
 * A scene that takes readings and is asked what it shows, each at a scene time and a moment time in
 * milliseconds, the moment time 0 where none is given. It is first drawn at 0, with the events given.
 * `movements` replaces parts of the game's data of movements, and `drawn` gives the drawing of a
 * state, for what no state of the game brings yet. `turns` is what each reading tells of the turns of a
 * fight, which `tells` changes; without it no reading tells of an encounter.
 */
export function sceneOf(
  first,
  {
    reducedMotion = false,
    events = [],
    movements = {},
    drawn = sceneDrawing,
    turns = { kind: "noEncounter" },
  } = {},
) {
  const data = { ...GAME_MOVEMENTS, ...movements };
  let state = first;
  let memory = firstMemory(first, events);
  let reduced = reducedMotion;
  let told = turns;
  const instant = (ms, moment = 0) => ({
    scene: ms,
    moment,
    reducedMotion: reduced,
  });
  const scene = {
    read(ms, next, came = [], moment = 0) {
      const now = instant(ms, moment);
      const before = walkSettled(memory, now);
      memory = advanceMemory(
        before,
        next,
        drawn(next),
        came,
        () => reachedAt(before, now),
        now,
        data,
        told,
      );
      state = next;
      return scene;
    },
    at: (ms, moment) =>
      sceneAt(drawn(state), memory, instant(ms, moment), data),
    tells(next) {
      told = next;
      return scene;
    },
    /** Ends everything that runs, as a scene left by the player does. */
    cut() {
      memory = runsEnded(memory);
      return scene;
    },
    /** Turns the system's setting for reduced motion on or off, from the next time on. */
    motion(isReduced) {
      reduced = isReduced;
      return scene;
    },
    character: (ms) => characterOf(scene.at(ms)),
  };
  return scene.read(0, first, events);
}
