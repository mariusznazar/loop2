// Trial of point 10: the two new programs of Martwa strefa with three poultices in the pockets and
// „Ucisk — Okład z ziół” above „Ucisk — Opatrunek”, the supplies given from above.
// The control row is the unchanged program with its bandages, given from above the same way.
import { writeFileSync } from "node:fs";
import { measureProgression } from "../../balance/progression.mjs";
import { withThreads } from "../../balance/threads.mjs";
import { takeFingerprint } from "../../balance/fingerprint.mjs";
import { savedRecords } from "../../balance/lines.mjs";
import { skillsFor, wornFromStock, namedList, gearOnMap } from "../../balance/character.mjs";
import { runSeeds, seedRange, summarizeEnds, piecesOfKinds } from "../../balance/engine.mjs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_NEEDS,
  healthBelow,
  pressure,
} from "../../tests/sim/reference-programs.mjs";

const MAP_IDS = ["deadZone", "deadZone2", "deadZone3"];
const PROGRAMS = ["deadZoneSevenBandages", "deadZoneTenBandages"];
const fp = await takeFingerprint();
const measured = await withThreads({ threads: 6, overlays: [] }, (m) =>
  measureProgression({
    mapIds: MAP_IDS,
    atOnce: 6,
    quick: {
      count: m.count,
      keyOf: fp.keyOf,
      lastBest: {},
      read: savedRecords("<main checkout>/.runs/pomiary/saved"),
    },
  }),
);
const practiceOf = Object.fromEntries(measured.maps.map((m) => [m.mapId, m.practiceIn]));

function withPoultice(program) {
  const copy = structuredClone(program);
  const fight = copy.groups.find((group) => group.name === "Walka");
  const at = fight.rules.findIndex((rule) => rule.action.kind === "pressure");
  fight.rules.splice(at, 0, {
    id: copy.nextRuleId,
    condition: healthBelow(50),
    action: pressure("poultice"),
  });
  copy.nextRuleId += 1;
  return copy;
}

function run(mapId, programId, poultice) {
  const base = REFERENCE_PROGRAMS[programId];
  const program = poultice ? withPoultice(base) : base;
  const needs = REFERENCE_PROGRAM_NEEDS[programId];
  const gear = poultice
    ? needs.gear.map((item) => (item === "bandage" ? "poultice" : item))
    : needs.gear;
  const list = namedList(program.tripPlan.take, gear, mapId);
  const chest = Object.fromEntries(list.map(({ item, count }) => [item, count]));
  const worn = wornFromStock(
    { chest, chestPieces: piecesOfKinds(chest) },
    { list, gear: gearOnMap(gear, mapId), mapId, withoutOre: true },
    {},
  );
  const skills = skillsFor(program, practiceOf[mapId], needs.branches, "elementalMage");
  const summary = summarizeEnds(
    runSeeds({ mapId, program, skills, seeds: seedRange(1, 500), ...worn }),
  );
  const deaths = Object.entries(summary.deaths)
    .map(([cause, x]) => `${cause} ${x.n}`)
    .join(", ");
  return { share: summary.solvedShare, gear: JSON.stringify(worn.gear), deaths };
}

const lines = [`asked: ${MAP_IDS.map((id) => MAPS[id].solving.backpackItem.count).join(" / ")}`];
for (const mapId of MAP_IDS)
  for (const programId of PROGRAMS)
    for (const poultice of [false, true]) {
      const r = run(mapId, programId, poultice);
      lines.push(
        `${mapId} | ${programId} | ${poultice ? "poultices" : "control: bandages"} | ${r.share} % | ${r.deaths} | ${r.gear}`,
      );
    }
lines.push(`measured best: ${measured.maps.map((m) => `${m.mapId} ${m.bestShare}`).join(", ")}`);
writeFileSync(new URL("./trial.txt", import.meta.url), lines.join("\n") + "\n");
