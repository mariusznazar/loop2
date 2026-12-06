// The candidate maker of Las — wyręb and the candidate program of Zbocze, laid beside the reference programs.
import {
  always, program, satietyBelow, temperatureBelow, itemBelow,
  eat, spark, strike, kick, wrap, gather, walkTo, wander, explore, equip, craft,
} from "../../tests/sim/reference-programs.mjs";

const drop = (item) => ({ kind: "drop", item });
const FIGHT = [[always, spark], [always, strike], [always, kick]];

const maker = program({
  take: [["berry", 7], ["stick", 2]],
  bring: [["hideCarrier", 1], ["leatherTunic", 1], ["stick", 15], ["berry", 15], ["fiber", 15]],
  groups: [
    { name: "Jedzenie", rules: a note of the author's vault },
    { name: "Walka", rules: FIGHT },
    { name: "Otul", when: temperatureBelow(36.5), rules: a note of the author's vault },
    { name: "Nosidło", when: itemBelow("hideCarrier", 1), rules: [[always, craft("hideCarrier")], [itemBelow("rope", 1), craft("rope")]] },
    { name: "Kaftan", when: itemBelow("leatherTunic", 1), rules: a note of the author's vault },
    { name: "Łup", rules: a note of the author's vault },
    { name: "Zapasy", rules: [
      [always, explore],
      [itemBelow("berry", 7), gather("berry")],
      [itemBelow("stick", 2), gather("stick")],
      [itemBelow("fiber", 3), gather("fiber")],
      [itemBelow("berry", 7), walkTo("berry")],
      [itemBelow("fiber", 3), walkTo("fiber")],
      [itemBelow("berry", 7), wander],
      [itemBelow("fiber", 3), wander],
    ] },
  ],
});

const carrier = program({
  take: [["berry", 4], ["stick", 2]],
  bring: a note of the author's vault,
  groups: [
    { name: "Jedzenie", rules: a note of the author's vault },
    { name: "Walka", rules: FIGHT },
    { name: "Otul", when: temperatureBelow(36.5), rules: a note of the author's vault },
    { name: "Miejsce na kamień", when: itemBelow("stone", 10), rules: [[always, drop("wolfHide")], [always, drop("wolfFang")]] },
    { name: "Zapasy", rules: [
      [itemBelow("berry", 4), gather("berry")],
      [itemBelow("stone", 10), gather("stone")],
      [always, explore],
      [itemBelow("berry", 4), walkTo("berry")],
      [itemBelow("stone", 10), walkTo("stone")],
      [itemBelow("berry", 4), wander],
      [itemBelow("stone", 10), wander],
    ] },
  ],
});

export const PROGRAMS = { forestClearcutMaker: maker, slopeCarrier: carrier };
export const NEEDS = {
  forestClearcutMaker: { branches: ["strongerSpark"] },
  slopeCarrier: { branches: ["strongerSpark"], gear: ["hideCarrier"] },
};
export const JOBS = [];
