// Does the split test notice that the moved rules are lost? Run from .runs/review-whole/ of the worktree.
import { course } from "../../tests/sim/program-course.mjs";
import { ALWAYS, EXPLORE, WANDER, gameWith, programOf, rule, saved } from "../../tests/sim/function-fixture.mjs";
const eight = Array.from({ length: 8 }, (_, i) => rule(1 + i, ALWAYS, i % 2 === 0 ? EXPLORE : WANDER));
const play = (program, seedMs) => JSON.stringify(course(gameWith([saved(1, "Las", program)]), { mapId: "forest", seedMs, minutes: 90 }));
for (const seedMs of [1000, 2000]) {
  const whole = play(programOf(eight), seedMs);
  console.log(seedMs, "length", whole.length, {
    split: play(programOf(eight.slice(0, 6), eight.slice(6)), seedMs) === whole,
    movedRulesDropped: play(programOf(eight.slice(0, 6)), seedMs) === whole,
    movedRulesFirst: play(programOf(eight.slice(6), eight.slice(0, 6)), seedMs) === whole,
    onlyFirstTwo: play(programOf(eight.slice(0, 2)), seedMs) === whole,
  });
}
// Where do they differ, and which rules ever fired?
const raw = (program, seedMs) => course(gameWith([saved(1, "Las", program)]), { mapId: "forest", seedMs, minutes: 90 });
const paths = (a, b, at = "") => a !== null && b !== null && typeof a === "object" && typeof b === "object"
  ? [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap((k) => paths(a[k] ?? null, b[k] ?? null, `${at}/${k}`))
  : a === b ? [] : [`${at}: ${JSON.stringify(a)} | ${JSON.stringify(b)}`];
for (const seedMs of [1000, 2000]) {
  const whole = raw(programOf(eight), seedMs);
  const drop = raw(programOf(eight.slice(0, 6)), seedMs);
  const at = whole.findIndex((m, i) => paths(m, drop[i]).length > 0);
  console.log(seedMs, "first differing minute", at, paths(whole[at], drop[at]).slice(0, 8));
  console.log("last minute", paths(whole.at(-1), drop.at(-1)).slice(0, 12));
  console.log("counts", JSON.stringify(whole.at(-1).counts), "minutes", whole.at(-1).run?.minute);
}
// Wrong splits the test must tell from the right one: another condition of the new group, the moved rules in another order.
import { below } from "../../tests/sim/function-fixture.mjs";
for (const seedMs of [1000, 2000]) {
  const whole = play(programOf(eight), seedMs);
  const right = programOf(eight.slice(0, 6), eight.slice(6));
  const [first, second] = right.groups;
  const wrongCondition = { ...right, groups: [first, { ...second, condition: below("satietyBelow", 5) }] };
  console.log(seedMs, {
    wrongCondition: play(wrongCondition, seedMs) === whole,
    movedReversed: play(programOf(eight.slice(0, 6), eight.slice(6).reverse()), seedMs) === whole,
  });
}
