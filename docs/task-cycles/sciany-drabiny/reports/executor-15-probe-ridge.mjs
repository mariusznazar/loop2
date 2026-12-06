// Slice 15, the probe of the frost of Zbocze — grań: its two programs at several ambient temperatures,
// laid by an overlay on MAPS, each with the stock and the practice the ladder gives the wall with
// Zbocze's character (index 0), and a clothed program with no campfire that is no reference program.
import { REFERENCE_PROGRAMS, REFERENCE_PROGRAM_NEEDS } from "../../tests/sim/reference-programs.mjs";

const noFire = structuredClone(REFERENCE_PROGRAMS.slopeRidgeTunic);
noFire.groups = noFire.groups.filter((group) => group.name !== "Zimno");
export const PROGRAMS = { xTunicNoFire: noFire };
export const NEEDS = { xTunicNoFire: REFERENCE_PROGRAM_NEEDS.slopeRidgeTunic };
export const JOBS = [];
for (const t of [0, -12, -16, -18, -20, -24, -28, -32])
  for (const program of ["slopeRidgeFire", "slopeRidgeTunic", "xTunicNoFire"])
    JOBS.push({ map: "slopeRidge", program, index: 0, label: `T${t}`, overlay: { MAPS: { slopeRidge: { ambientTemperature: t } } } });
