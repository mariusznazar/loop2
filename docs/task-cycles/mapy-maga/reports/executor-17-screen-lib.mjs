// Shared parts of the screening of Martwa strefa: the two contexts the mode progression measures the
// map from, its own chain of openers and its opener's character, built from the chain summaries of
// chain.mjs, with the candidates and feeds as balance/progression.mjs gives them (candidatesOf,
// feedOf). Run from the worktree's root with dist/ built.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const load = (path) => import(pathToFileURL(resolve(path)).href);
export const { REFERENCE_PROGRAMS } = await load("tests/sim/reference-programs.mjs");

export const OWN = ["forestEdge", "forest", "forestDeep", "forestPack", "forestRavine"];
export const OPENER = "forestRavine";

export function contexts(chainFile) {
  const chain = new Map(
    JSON.parse(readFileSync(chainFile, "utf8")).map((map) => [map.mapId, map]),
  );
  function feedOf(map, before) {
    if (map.stockMapId === null) return null;
    const supplier = before.find(({ mapId }) => mapId === map.stockMapId);
    const { take } = REFERENCE_PROGRAMS[map.bestProgramId].tripPlan;
    return {
      mapId: supplier.mapId,
      program: REFERENCE_PROGRAMS[supplier.bestProgramId],
      target: take.map(({ item, count }) => ({
        item,
        count: Math.min(count, map.stockChest[item] ?? 0),
      })),
    };
  }
  const candidatesOf = (before) =>
    before.map((map) => ({
      mapId: map.mapId,
      program: REFERENCE_PROGRAMS[map.bestProgramId],
      feed: feedOf(map, before),
    }));
  const before = OWN.map((id) => chain.get(id));
  const practice = {};
  for (const map of before)
    for (const [id, value] of Object.entries(map.practicePaid))
      practice[id] = (practice[id] ?? 0) + value;
  const openerAt = OWN.indexOf(OPENER);
  return {
    own: { practice, candidates: candidatesOf(before) },
    opener: {
      practice: chain.get(OPENER).practiceIn,
      candidates: candidatesOf(before.slice(0, openerAt)),
    },
    openerBest: chain.get(OPENER).bestShare,
  };
}
