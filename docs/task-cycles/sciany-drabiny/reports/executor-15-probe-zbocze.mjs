// Slice 15, the probe of Zbocze for the request: the program of Zbocze `slopeStoneCarrier`, which wears
// „nosidło ze skóry” from its stock, and the campfire program `slopeStoneKeeper`, which is given it as
// the caller's gear since its list „Zabierz” takes more sticks than the stock of the carrier can hold,
// at several raises of the carrier (laid by an overlay on ITEMS); and the program of the carrier with
// and without the carrier and with and without its rules „Wyrzuć”. Every row takes the stock and the
// practice the chain gives Zbocze (index 1) and its opener's character (index 0).
import { REFERENCE_PROGRAMS, REFERENCE_PROGRAM_NEEDS } from "../../tests/sim/reference-programs.mjs";

const base = REFERENCE_PROGRAMS.slopeStoneCarrier;
const needs = REFERENCE_PROGRAM_NEEDS.slopeStoneCarrier;
const noDrop = structuredClone(base);
noDrop.groups = noDrop.groups.filter((group) => group.name !== "Miejsce na kamień");

export const PROGRAMS = {
  zNoCarrierDrop: structuredClone(base),
  zCarrierNoDrop: noDrop,
  zNoCarrierNoDrop: structuredClone(noDrop),
};
export const NEEDS = {
  zNoCarrierDrop: { branches: needs.branches },
  zCarrierNoDrop: needs,
  zNoCarrierNoDrop: { branches: needs.branches },
};

const raise = (pieces) => ({ ITEMS: { hideCarrier: { carries: { pieces } } } });
export const JOBS = [];
for (const [index, who] of [[1, "own"], [0, "opener"]]) {
  for (const pieces of [1, 2, 3, 5, 7, 10])
    JOBS.push({ map: "slope", program: "slopeStoneCarrier", index, label: `${who} raise ${pieces}`, overlay: raise(pieces) });
  for (const pieces of [1, 2, 3, 5, 7, 10])
    JOBS.push({ map: "slope", program: "slopeStoneKeeper", index, gear: { back: "hideCarrier" }, label: `${who} keeper, carrier given, raise ${pieces}`, overlay: raise(pieces) });
  JOBS.push({ map: "slope", program: "slopeStoneKeeper", index, label: `${who} matrix` });
  for (const program of ["slopeStoneCarrier", "zCarrierNoDrop", "zNoCarrierDrop", "zNoCarrierNoDrop"])
    JOBS.push({ map: "slope", program, index, label: `${who} matrix` });
}
