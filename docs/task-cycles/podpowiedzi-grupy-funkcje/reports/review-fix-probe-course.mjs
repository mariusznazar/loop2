// Which wrong splits and wrong functions give another course than the right one, with the rules of the mended tests.
import { course, twinNumbers } from "../../tests/sim/program-course.mjs";
import { ALWAYS, EXPLORE, WANDER, below, functionOf, gameWith, programOf, rule, saved } from "../../tests/sim/function-fixture.mjs";
const eat = (item) => ({ kind: "eat", item }), gather = (resource) => ({ kind: "gather", resource });
const few = (item, value) => ({ kind: "itemBelow", item, value });
const E = [rule(1, below("satietyBelow", 30), eat("berry")), rule(2, few("stick", 2), gather("stick")), rule(3, few("berry", 2), gather("berry")),
  rule(4, below("satietyBelow", 60), eat("berry")), rule(5, few("stick", 4), gather("stick")), rule(6, few("berry", 4), gather("berry")),
  rule(7, below("satietyBelow", 99), EXPLORE), rule(8, ALWAYS, WANDER)];
const G = [rule(1, few("stick", 2), gather("stick")), rule(2, below("satietyBelow", 99), EXPLORE), rule(3, ALWAYS, WANDER)];
const OTHER = rule(9, ALWAYS, gather("stick"));
for (const seedMs of [1000, 2000]) {
  const asked = { mapId: "forest", seedMs, minutes: 90 };
  const run = (p) => course(gameWith([saved(1, "Las", p)]), asked);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const whole = run(programOf(E));
  console.log(seedMs, "counts", JSON.stringify(whole.at(-1).counts), {
    split: same(run(programOf(E.slice(0, 6), E.slice(6))), whole),
    dropped: same(run(programOf(E.slice(0, 6))), whole),
    reversed: same(run(programOf(E.slice(0, 6), E.slice(6).reverse())), whole),
  });
  const plain = run(programOf(G, [OTHER]));
  const used = (rules) => course(gameWith([saved(1, "Las", programOf([rule(1, ALWAYS, { use: 4 })], [OTHER]))], [functionOf(4, "Funkcja", rules)]),
    { ...asked, named: twinNumbers({ "1/1": 1, "1/2": 2, "1/3": 3, 9: 9 }) });
  console.log("function counts", JSON.stringify(plain.at(-1).counts), { right: same(used(G), plain), lastTwoSwapped: same(used([G[0], G[2], G[1]]), plain), lastDropped: same(used(G.slice(0, 2)), plain) });
}
