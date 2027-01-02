// What the probes of slice 4 share: the starts of the last quick measurement and an earning loop or a
// camp passed by the game's own functions. Argument paths are relative to the worktree's root.
import { readFileSync } from "node:fs";
import * as programsFile from "../../../../../tests/sim/reference-programs.mjs";
import {
  archetypeOf,
  makeState,
  prerequisitesOf,
  runOnce,
} from "../../../../../balance/engine.mjs";
import { catchUp, startLoop } from "../../../../../dist/browser/sim/loop.js";

export const PROGRAMS = programsFile.REFERENCE_PROGRAMS;
export const PROGRAM_ARCHETYPES = programsFile.REFERENCE_PROGRAM_ARCHETYPES;
export const PROGRAM_NEEDS = programsFile.REFERENCE_PROGRAM_NEEDS;
export const MEASUREMENT = ".runs/measure/M4/measurement.txt";
export const START_MS = 1760000000000;
export const MINUTE_MS = 60000;

/** Every start line of the quick measurement: mapId, listMapId, archetype, programId, withOpener, start. */
export function measuredStarts() {
  return readFileSync(MEASUREMENT, "utf8")
    .split("\n")
    .filter((line) => line.startsWith("{"))
    .map((line) => JSON.parse(line));
}

/** How many of the seeds from..to the start solves with `program`, on the map of the start. */
export function solvedOn(start, program, from, to) {
  let solved = 0;
  for (let seed = from; seed <= to; seed += 1)
    if (runOnce({ ...start, program, seed }).outcome === "solved") solved += 1;
  return solved;
}

/** A game state at the loop clock's start whose one character has just begun an earning loop. */
export function loopState({ mapId, program, seed, ...given }) {
  const state = makeState({
    archetype: archetypeOf(mapId),
    ...given,
    program,
    solvedMaps: [...prerequisitesOf(mapId), mapId],
  });
  const started = startLoop(
    { ...state, lastSeed: seed },
    { mapId, characterId: state.team.characters[0].id },
    START_MS,
  ).state;
  if (!started.loops[started.team.characters[0].id])
    throw new Error(`the game refused the loop on ${mapId}`);
  return { ...started, saveTimeMs: START_MS };
}

/** The state `minutes` game minutes later, which are as many real ones (D-1002). */
export function passed(state, minutes) {
  const next = catchUp(state, state.saveTimeMs + minutes * MINUTE_MS);
  return { ...next.state, saveTimeMs: next.clockMs };
}
