// The candidates of a map's stock in the progression measurement of the balance instrument: the maps a map
// takes its stock from, each with the character that runs it, its best program, the passive branches it
// names and its feed (D-438, D-477, D-982). They are built from the summaries of the maps before a map,
// which `balance/progression.mjs` gives them, and the feed of a candidate is cut to the stock of its supplier
// (D-956). This file imports nothing from `balance/progression.mjs`, and that file re-exports nothing from here.

import { MAPS } from "../dist/browser/sim/data/maps.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
} from "../tests/sim/reference-programs.mjs";
import { givenTo } from "./craftwork.mjs";
import { rawNamedList, standingThings, thingsAmong } from "./character.mjs";
import { bringsOreApart, listWithoutExtracted } from "./extraction-stock.mjs";
import { needsOf } from "./program-needs.mjs";
import { leavesOutOre, programWithoutOre } from "./ore-things.mjs";

/**
 * The map of `map`, a map's summary, as the runs of a stock make it: with its best program and the
 * passive branches it names, by a character of the archetype that measured it, with its practice of
 * `practices`, by archetype, and with what it is given for the map (D-438, D-982). Where things of ore do
 * not count on the map its program takes none there either: the chest of a fed attempt may hold some for
 * the map that is measured.
 */
function sourceOf({ mapId, archetype, bestProgramId }, practices) {
  const program = REFERENCE_PROGRAMS[bestProgramId];
  return {
    mapId,
    archetype,
    practice: practices[archetype],
    given: givenTo(mapId, archetype),
    program: leavesOutOre(MAPS[mapId]) ? programWithoutOre(program) : program,
    branches: needsOf(bestProgramId).branches,
  };
}

/**
 * The feed of the candidate of `map`, a map's summary (D-477): the map its own measurement took the stock
 * of its best program from, with that map's best program, and as the fill target the take list of its best
 * program, with the craftsman's things of its gear, each thing and each dish as its raw ingredients,
 * each count cut to
 * what that stock held; where the ore of that list was brought out apart (`bringsOreApart`), without the
 * materials taken by extraction, which came from other maps than its supplier, so that no fill could
 * reach them (D-956). Null where the stock came from
 * no map, as that of a program that takes nothing, and where the character of the measured map's
 * archetype, who would run the supplier in place of the one that did, cannot solve it (D-982). `solved`
 * holds the summaries of the maps that can be solved among those the measured map takes from.
 */
function feedOf(map, solved, practices) {
  const supplier = solved.find(({ mapId }) => mapId === map.stockMapId);
  if (supplier === undefined) return null;
  const { take } = REFERENCE_PROGRAMS[map.bestProgramId].tripPlan;
  const { gear, enchanted } = needsOf(map.bestProgramId);
  const list = rawNamedList(
    take,
    thingsAmong(gear),
    map.mapId,
    enchanted,
    map.archetype,
  );
  const writtenFor = REFERENCE_PROGRAM_MAPS[map.bestProgramId];
  const filled = bringsOreApart(list, map.archetype, writtenFor)
    ? listWithoutExtracted(list)
    : list;
  return {
    ...sourceOf(supplier, practices),
    target: filled.map(({ item, count }) => ({
      item,
      count: Math.min(count, map.stockChest[item] ?? 0),
    })),
  };
}

/** The summaries of `before` of the maps that can be solved, whose best program solves a seed (D-438). */
export function solvedOf(before) {
  return before.filter((map) => map.solvable);
}

/**
 * The candidates a map is measured with: each of the maps it takes from that can be solved (D-438),
 * with the character that runs it, its best program, the passive branches, the gear and the
 * enchantments it names, the craftsman's things and the dishes made for its map for that character, and
 * its feed
 * (D-477, D-982). `before` holds the summaries of the maps it takes from, and `practices` the practice
 * of each archetype among them.
 */
export function candidatesOf({ before, practices }) {
  const solved = solvedOf(before);
  return solved.map((map) => {
    const { gear, enchanted } = needsOf(map.bestProgramId);
    const candidate = { ...sourceOf(map, practices), gear, enchanted };
    return {
      ...candidate,
      standing: standingThings(candidate),
      feed: feedOf(map, solved, practices),
    };
  });
}
