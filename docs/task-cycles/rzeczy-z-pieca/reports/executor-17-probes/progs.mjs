import * as R from "../../tests/sim/reference-programs.mjs";
const { always, temperatureBelow, satietyBelow, itemBelow, itemAtLeast, emptyPlace, all, any, explore, wander, walkTo, gather, chip, eat, equip, craft, sharpen, drop, strike, kick, opponentBelow, program } = R;
const walkToFurnace = { kind: "walkToFurnace" };
const awayFromFurnace = { kind: "awayFromFurnace" };
const furnaceLeftBelow = (value) => ({ kind: "furnaceLeftBelow", value });
const lightFurnace = { kind: "lightFurnace" };
const feedFurnace = { kind: "feedFurnace", item: "stick" };
const split = { kind: "split", resource: "ore" };
const sticksWhile = (lacks) => [gather("stick"), walkTo("stick"), explore, wander].map((a) => [lacks, a]);
const TOOL_FIGHT = [
  [always, strike],
  [all(opponentBelow(100), itemAtLeast("stick", 1)), equip("stick")],
  [always, kick],
];
/** P: tuning parameters. mode: sharpen | none | new */
export function longSlope(P = {}) {
  const p = { swords: 2, mode: "sharpen", tool: "pickaxe", split: null, take: null,
    cold: 36, stones: 3, sticks: 5, berries: 4, hungry: 40, keep: 0, ropesTake: 2, ore: 6, tail: 0, ...P };
  const isNew = p.mode === "new";
  const take = p.take ?? [ ["flint", 1], ["rope", p.ropesTake], ["stick", 8], ["berry", 6] ];
  const need = itemBelow("sword", p.swords);
  const tools = [...new Set([p.tool, ...(isNew ? ["pickaxe"] : [])])];
  const stoneWanted = isNew ? 2 : 1;
  // the ropes the swords still need stay
  const ropeSpare = any(itemAtLeast("rope", 3), all(itemAtLeast("sword", 1), itemAtLeast("rope", 2)));
  const oreGroup = [
    ...tools.map((t) => [itemAtLeast(t, 1), equip(t)]),
    ...(isNew ? [ [all(emptyPlace("mainHand"), ropeSpare), craft("pickaxe")] ] : []),
    ...(p.mode === "sharpen" ? [ [always, sharpen(p.tool)] ] : []),
    ...(p.split ? [ [p.split, split] ] : []),
    ...(isNew
      ? [ [all(emptyPlace("mainHand"), itemBelow("stone", 2)), gather("stone")],
         [all(emptyPlace("mainHand"), itemBelow("stick", 1)), gather("stick")],
         [all(emptyPlace("mainHand"), itemBelow("stone", 2)), walkTo("stone")] ]
      : [ [itemBelow("stone", p.stones), gather("stone")],
         [itemBelow("stone", stoneWanted), walkTo("stone")] ]),
    [isNew ? always : itemAtLeast("stone", 1), chip("ore")],
    [itemBelow("stick", 3), walkTo("stick")],
    [itemBelow("berry", 1), walkTo("berry")],
    [isNew ? always : itemAtLeast("stone", 1), walkTo("ore")],
  ];
  return program({
    take,
    groups: [
      { name: "Jedzenie", rules: [ [satietyBelow(70), eat] ] },
      { name: "Walka", rules: TOOL_FIGHT },
      { name: "Miejsce", rules: ["wolfHide", "wolfFang"].map((i) => [always, drop(i)]) },
      { name: "Zimno", when: temperatureBelow(p.cold), rules: [
        [all(awayFromFurnace, itemAtLeast("stick", 2)), walkToFurnace],
        [all(furnaceLeftBelow(1), itemAtLeast("stick", 2)), lightFurnace],
        [all(furnaceLeftBelow(11), itemAtLeast("stick", 1)), feedFurnace],
        ...sticksWhile(all(furnaceLeftBelow(11), itemBelow("stick", 3))),
        [awayFromFurnace, walkToFurnace],
      ] },
      ...(p.warm ? [{ name: "Grzanie", when: all(temperatureBelow(p.warm), { kind: "awayFromFurnace", opposite: true }, { kind: "furnaceLeftBelow", value: 1, opposite: true }), rules: [
        [itemBelow("stick", p.sticks), gather("stick")],[itemBelow("berry", p.berries), gather("berry")],[furnaceLeftBelow(30), feedFurnace] ] }] : []),
      { name: "Glod", when: all(satietyBelow(p.hungry), itemBelow("berry", 1)), rules: [gather("berry"), walkTo("berry"), explore, wander].map((a) => [always, a]) },
      { name: "Jagody", when: all(satietyBelow(70), itemBelow("berry", 3)), rules: [ [always, gather("berry")] ] },
      ...(p.keep ? [{ name: "Piec", when: all(furnaceLeftBelow(11), itemAtLeast("stick", 3), ...(p.keep === "after" ? [itemAtLeast("sword", p.swords)] : [])), rules: [
        [awayFromFurnace, walkToFurnace], [furnaceLeftBelow(1), lightFurnace], [always, feedFurnace] ] }] : []),
      { name: "Miecz", when: all(need, itemAtLeast("ore", 6), ...(p.ore > 6 ? [any(itemAtLeast("ore", p.ore), itemAtLeast("sword", 1))] : [])), rules: [
        ...sticksWhile(all(furnaceLeftBelow(40), itemBelow("stick", 2))),
        [awayFromFurnace, walkToFurnace],
        [furnaceLeftBelow(1), lightFurnace],
        [furnaceLeftBelow(40), feedFurnace],
        [always, craft("sword")],
      ] },
      { name: "Ruda", when: all(need, p.ore > 6 ? any(all(itemBelow("sword", 1), itemBelow("ore", p.ore)), itemBelow("ore", 6)) : itemBelow("ore", 6)), rules: oreGroup },
      { name: "Zapasy", rules: [ [itemBelow("stick", p.sticks), gather("stick")], [itemBelow("berry", p.berries), gather("berry")] ] },
      { name: "Droga", rules: [
        [always, explore],
        [itemBelow("stick", p.sticks), walkTo("stick")],
        [itemBelow("berry", p.berries), walkTo("berry")],
        [all(need, itemBelow("ore", 6)), wander],
        [any(itemBelow("stick", p.sticks), itemBelow("berry", p.berries)), wander],
        [awayFromFurnace, walkToFurnace],
      ] },
    ],
  });
}
/** slopeFurnaceSword with `n` swords; ropes: 1 is the strict change of the number alone. */
export function firstMap(n, ropes, tool) {
  let text = JSON.stringify(R.slopeFurnaceSword);
  text = text.replaceAll('"item":"sword","value":1', `"item":"sword","value":${n}`);
  if (tool !== "pickaxe") text = text.replaceAll('"item":"pickaxe"', `"item":"${tool}"`);
  const q = JSON.parse(text);
  q.tripPlan.take.find((t) => t.item === "rope").count = ropes;
  return q;
}
