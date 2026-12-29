import * as R from "../../tests/sim/reference-programs.mjs";
const { always, temperatureBelow, satietyBelow, itemBelow, itemAtLeast, opponentBelow, all, any, explore, wander, walkTo, gather, eat, equip, craft, drop, strike, strikeWith, kick, program } = R;
const wf = { kind: "walkToFurnace" }, away = { kind: "awayFromFurnace" }, fl = (value) => ({ kind: "furnaceLeftBelow", value }), light = { kind: "lightFurnace" }, feed = { kind: "feedFurnace", item: "stick" };
const sticksWhile = (l) => [gather("stick"), walkTo("stick"), explore, wander].map((a) => [l, a]);
const D = { eat: 70, cold: 36, st: 4, be: 3, hunger: 40, take: [ ["flint",1],["ore",12],["rope",1],["stick",3],["berry",3] ], keep: 11, low: 3 };
export const forge = (P = {}) => {
  const p = { ...D, ...P };
  const work = (item, when) => ({ name: item, when, rules: [
    ...sticksWhile(all(fl(40), itemBelow("stick", 2))),
    [away, wf], [always, light], [fl(40), feed], [always, craft(item)] ] });
  return program({ take: p.take, groups: [
    { name: "Walka", rules: p.sword ? [ [always, strikeWith("club")], [always, strikeWith("sword")], [always, strike], [always, kick] ] : [ [always, strikeWith("club")], [always, strike], [always, kick] ] },
    { name: "Jedzenie", rules: [ [satietyBelow(p.eat), eat] ] },
    { name: "Miejsce w plecaku", rules: [ [always, drop("wolfFang")], [itemAtLeast("breastplate", 1), drop("wolfHide")] ] },
    { name: "Zimno", when: temperatureBelow(p.cold), rules: [
      [all(away, itemAtLeast("stick", 2)), wf], [all(fl(1), itemAtLeast("stick", 2)), light], [all(fl(p.keep), itemAtLeast("stick", 1)), feed],
      ...sticksWhile(all(fl(p.keep), itemBelow("stick", 3))), [away, wf] ] },
    { name: "Glod", when: all(satietyBelow(p.hunger), itemBelow("berry", 1)), rules: [gather("berry"), walkTo("berry"), explore, wander].map((a) => [always, a]) },
    { name: "Jagody", when: all(satietyBelow(70), itemBelow("berry", 3)), rules: [ [always, gather("berry")] ] },
    ...(p.nokeep ? [] : [{ name: "Piec", when: all(fl(p.keep), itemAtLeast("stick", 3)), rules: [ [away, wf], [fl(1), light], [always, feed] ] }]),
    work("breastplate", all(itemBelow("breastplate", 1), itemAtLeast("wolfHide", 2), itemAtLeast("ore", 6))),
    work("sword", all(itemBelow("sword", 1), itemAtLeast("ore", 6))),
    { name: "Zapasy", rules: [ [itemBelow("stick", p.st), gather("stick")], [itemBelow("berry", p.be), gather("berry")] ] },
    { name: "Droga", rules: [ [always, explore], [itemBelow("stick", p.st), walkTo("stick")], [itemBelow("berry", p.be), walkTo("berry")], [any(itemBelow("stick", p.low), itemBelow("berry", p.low)), wander], [away, wf] ] },
  ] });
};
