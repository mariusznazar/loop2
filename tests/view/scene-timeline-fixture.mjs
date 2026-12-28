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

/** A new game with one character sent into its map, going on, its program one rule of the action. */
export function sent(action = { kind: "explore" }) {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({
      condition: { kind: "always" },
      action,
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

/** The state whose character's tile holds just this stock; unrevealed where `revealed` is false. */
export function onTile(state, stock, revealed = true) {
  const { at } = state.run.character;
  return withRun(state, {
    tiles: state.run.tiles.map((tile) =>
      tile.at.q === at.q && tile.at.r === at.r
        ? { ...tile, stock, revealed }
        : tile,
    ),
  });
}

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
// A layer of a character's own body, in a ready frame or in the drawings of its parts.
const BODY = /^(mage|craftsman)-body(-parts)?\.png$/;
// The columns of the frames pictures of the layers, the motions side by side: how many frames each
// takes. Written out here, so that a frame told wrong by the code under test shows.
const MOTIONS = {
  mage: [
    ["idle", 4],
    ["run", 6],
    ["death", 6],
  ],
  craftsman: [
    ["idle", 4],
    ["run", 6],
    ["death", 8],
  ],
};

/** The motion and the frame of a column of the frames picture of a layer of the character. */
function motionAt(who, column) {
  let frame = column;
  for (const [motion, frames] of MOTIONS[who]) {
    if (frame < frames) return { motion, frame };
    frame -= frames;
  }
  throw new Error(`no motion at column ${column}`);
}

/**
 * What a thing shows: of a thing of one picture its file and frame; of a ready figure of layers the
 * character and the motion it stands in, as `mage-idle`, and the frame of the motion; of a figure put
 * together from parts the character and `parts`.
 */
function told(thing) {
  if (!("layers" in thing))
    return {
      file: thing.picture.href.replace("/sprites/", ""),
      frame: thing.frame,
    };
  const body = thing.layers.find(({ picture }) => BODY.test(picture.file));
  // A figure with no dress is the drawings of its parts alone.
  if (body === undefined) return { file: thing.layers[0].picture.file };
  const [, who, parts] = BODY.exec(body.picture.file);
  if (parts) return { file: `${who}-parts` };
  const { motion, frame } = motionAt(who, body.cell % body.picture.frames);
  return { file: `${who}-${motion}`, frame };
}
export const fileOf = (thing) => told(thing).file;
export const characterOf = (shown) =>
  shown.things.find(
    (thing) => "layers" in thing || FIGURES.test(thing.picture.href),
  );

/** The file and the frame that show. */
export const image = (thing) => [told(thing).file, told(thing).frame];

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
