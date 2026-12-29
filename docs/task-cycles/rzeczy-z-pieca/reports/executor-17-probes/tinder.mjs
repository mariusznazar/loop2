import * as R from "../../tests/sim/reference-programs.mjs";
const { always, temperatureBelow, satietyBelow, itemBelow, itemAtLeast, hereBelow, fireLeftBelow, awayFromFire, emptyPlace, all, any, explore, wander, walkTo, walkToFire, gather, chip, eat, craftFire, flintFire, equip, craft, sharpen, drop, strike, strikeWith, kick, opponentBelow, program } = R;
const no = (c) => ({ ...c, opposite: true });
const walkToFurnace = { kind: "walkToFurnace" };
const furnaceLeftBelow = (value) => ({ kind: "furnaceLeftBelow", value });
const lightFurnace = { kind: "lightFurnace" };
const feedFurnace = { kind: "feedFurnace", item: "stick" };
const split = { kind: "split", resource: "ore" };
const DEF = { mode: "sharpen", tool: "pickaxe", split: null, ore: 6, cold: 36.2, walk: 35.9, guard: 1, eatFire: 80, eatAway: 45, berries: 4, stones: 2, forge: 4, site: "ore", extraRopes: 5, ownStones: 5, food: 5, newStones: 2, weapon: "club" };
export function tinder(P = {}) {
  const p = { ...DEF, ...P };
  const isNew = p.mode === "new";
  const take = p.take ?? [ ["flint", 1], ["rope", isNew ? 2 + p.extraRopes : 2], ["club", 1], ...(isNew ? [] : [ ["stone", p.ownStones] ]), ["stick", 6], ["berry", p.food] ];
  const one = itemAtLeast("sword", 1), noOne = itemBelow("sword", 1);
  const need = itemBelow("sword", 2), done = itemAtLeast("sword", 2);
  const lackOre = p.ore > 6 ? any(all(noOne, itemBelow("ore", p.ore)), itemBelow("ore", 6)) : itemBelow("ore", 6);
  const enough = p.ore > 6 ? all(need, any(itemAtLeast("ore", p.ore), all(one, itemAtLeast("ore", 6)))) : all(need, itemAtLeast("ore", 6));
  const left = all(need, lackOre);
  const ropeSpare = any(itemAtLeast("rope", 3), all(one, itemAtLeast("rope", 2)));
  const handless = all(any(emptyPlace("mainHand"), itemBelow(p.weapon, 1)), itemBelow("pickaxe", 1), itemBelow("ironPickaxe", 1));
  const tools = [...new Set([p.tool, ...(isNew ? ["pickaxe"] : [])])];
  const fight = [ [always, strikeWith(p.weapon)], [opponentBelow(100), equip(p.weapon)], [always, strike], [all(opponentBelow(100), itemAtLeast("stick", 1)), equip("stick")], [always, kick] ];
  const guard = p.mode === "sharpen" && p.guard ? itemAtLeast("stone", 1) : always;
  const forgeSticks = all(furnaceLeftBelow(40), itemBelow("stick", p.forge));
  return program({ take, groups: [
    { name: "Walka", rules: fight },
    { name: "Jedzenie", rules: [
      [satietyBelow(p.eatAway), eat],
      [all(satietyBelow(p.eatFire), no(awayFromFire), no(fireLeftBelow(1))), eat] ] },
    { name: "Miejsce w plecaku", rules: ["wolfHide", "wolfFang"].map((i) => [always, drop(i)]) },
    { name: "Kilof", when: need, rules: [
      ...tools.map((t) => [itemAtLeast(t, 1), equip(t)]),
      ...(isNew ? [ [all(handless, ropeSpare), craft("pickaxe")] ] : []),
      ...(p.mode === "sharpen" ? [ [always, sharpen(p.tool)] ] : []) ] },
    { name: "Ognisko", when: all(itemAtLeast("stick", 6), awayFromFire, fireLeftBelow(1), p.once ? need : always), rules: [
      [always, explore],
      ...(p.site ? [ [all(hereBelow(p.site, 1), no(temperatureBelow(p.cold))), wander] ] : []),
      [always, craftFire] ] },
    { name: "Zimno", when: temperatureBelow(p.cold), rules: [
      [always, flintFire],
      [temperatureBelow(p.walk), walkToFire] ] },
    { name: "Głód", when: all(satietyBelow(60), itemBelow("berry", 1)), rules: [gather("berry"), walkTo("berry"), explore, wander].map((a) => [always, a]) },
    { name: "Miecz", when: enough, rules: [
      ...[gather("stick"), walkTo("stick"), explore, wander].map((a) => [all(furnaceLeftBelow(1), itemBelow("stick", p.forge)), a]),
      [always, walkToFurnace], [always, lightFurnace], [furnaceLeftBelow(40), feedFurnace], [always, craft("sword")] ] },
    { name: "Jagody", rules: [ [itemBelow("berry", p.berries), gather("berry")] ] },
    { name: "Ruda", when: left, rules: [
      ...(isNew ? [ [itemBelow("stone", p.newStones), gather("stone")] ] : [ [itemBelow("stone", p.stones), gather("stone")] ]),
      ...(p.split ? [ [p.split === "last" ? all(one, itemAtLeast("ore", 4)) : p.split === "chipFirst" ? hereBelow("ore", 3) : always, split] ] : []),
      [guard, chip("ore")],
      ...(p.sticks ? [ [itemBelow("stick", p.sticks), gather("stick")] ] : []),
      [always, explore],
      ...(isNew ? [ [all(handless, itemBelow("stick", 1)), gather("stick")], [all(handless, itemBelow("stone", 2)), walkTo("stone")], [all(handless, itemBelow("stick", 1)), walkTo("stick")], [handless, wander] ] : p.guard ? [ [itemBelow("stone", 1), walkTo("stone")], [itemBelow("stone", 1), wander] ] : []),
      [always, walkTo("ore")], [always, wander] ] },
    { name: "Zapasy", rules: [
      [itemBelow("berry", 2), walkTo("berry")], [always, explore], [itemBelow("berry", 2), wander], [always, walkToFire] ] },
  ] });
}
