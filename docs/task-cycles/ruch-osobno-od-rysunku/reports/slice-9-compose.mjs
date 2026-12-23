// Writes scenarios.json: the states both builds draw, composed once with the branch's simulation.
import { writeFileSync } from "node:fs";
import { doing, sent, waiting, withRun } from "../../tests/view/scene-timeline-fixture.mjs";
import { completeRevelation } from "../../tests/sim/understanding-fixture.mjs";

const EXPLORE = { kind: "explore" };
const gather = (resource) => ({ kind: "gather", resource });
const ATTACK = { kind: "attacked", minute: 181, creature: "wolf" };
const COMBAT = { creatureId: "wolf", attackMinute: 181, resolveMinute: 186 };
const fight = (creatureId = "wolf") => {
  const combat = { ...COMBAT, creatureId };
  return withRun(sent(), { current: null, minute: 181, activeCombat: combat, lastCombat: { ...combat, result: null } });
};
const dead = (cause, state) => withRun(state, { death: { minute: 4, cause } });
const DIED = (cause) => ({ kind: "characterDied", minute: 4, cause });
const fire = (minutesLeft, state) => withRun(state, { campfires: [{ at: state.run.character.at, minutesLeft }] });
const wrapped = (state) => withRun(state, { wrap: { kind: "timed", minutesLeft: 30 } });
const met = () => ({ ...doing(EXPLORE), paused: true, discovery: completeRevelation({ archetypes: ["craftsman"] }) });
const paused = (state) => ({ ...state, paused: true });

const read = (t, state, events = []) => ({ t, state, events });
const shots = (...ts) => ts.map((shoot) => ({ shoot }));
const cases = [];

for (const [suffix, w] of [["", (s) => s], [" + Otulina", wrapped]]) {
  const a = (group, name, ops, more = {}) =>
    cases.push({
      group: suffix ? `Otulina, ${group}` : group,
      id: name + suffix,
      ops: ops.map((op) => (op.state ? { ...op, state: w(op.state) } : op)),
      ...more,
    });
  a("standing", "stand in the clearing", [read(0, waiting()), ...shots(0, 160, 330, 480)]);
  a("standing", "stand at the right edge", [read(0, doing(EXPLORE)), ...shots(0, 330)]);
  a("standing", "stand facing left after a walk", [read(0, doing(EXPLORE)), read(1000, waiting()), ...shots(1700, 1900)]);
  a("walking", "walk right", [read(0, doing(gather("stick"))), read(1000, doing(EXPLORE)), ...shots(1000, 1050, 1210, 1320, 1530)]);
  a("walking", "walk left", [read(0, doing(EXPLORE)), read(1000, doing(gather("stick"))), ...shots(1000, 1160, 1320, 1480)]);
  a("bending right", "bend at the stick", [read(0, doing(gather("stick"))), ...shots(0, 160, 320, 480, 640)]);
  a("bending right", "bend at the berry bush", [read(0, doing(gather("berry"))), ...shots(0, 160, 480)]);
  a("bending left", "bend at the moss", [read(0, doing(gather("moss"))), ...shots(0, 160, 320, 480)]);
  a("bending left", "walk to the moss and bend", [read(0, doing(EXPLORE)), read(1000, doing(gather("moss"))), ...shots(1640, 1800, 1960, 2120, 2300)]);
  a("bending right", "walk to the berry bush and bend", [read(0, doing(gather("moss"))), read(1000, doing(gather("berry"))), ...shots(1640, 1800, 2300)]);
  a("bending", "bend for fibre (no prop)", [read(0, doing(gather("fiber"))), ...shots(0, 160)]);
  a("bending", "patrol at the stick", [read(0, doing({ kind: "patrol", resource: "stick" })), ...shots(0, 160)]);
  a("fight", "wolf attacks at the right edge", [read(0, doing(EXPLORE)), read(1000, fight(), [ATTACK]), ...shots(1000, 1100, 1200, 1400, 2000, 2700)]);
  a("fight", "wolf attacks in the clearing", [read(0, waiting()), read(1000, fight(), [ATTACK]), ...shots(1050, 1150, 1300, 1800)]);
  a("fight", "bear attacks by a fire", [read(0, fire(42, waiting())), read(1000, fire(42, fight("bear")), [ATTACK]), ...shots(1050, 1150, 1800)]);
  for (const cause of ["cold", "hunger"]) {
    a("death", `death of ${cause} at the right edge`, [read(0, doing(EXPLORE)), read(1000, dead(cause, doing(EXPLORE)), [DIED(cause)]), ...shots(1000, 1160, 1320, 1480, 1640, 2000, 3000, 9000)]);
    a("death", `death of ${cause} while bending left`, [read(0, doing(gather("moss"))), read(1000, dead(cause, doing(gather("moss"))), [DIED(cause)]), ...shots(1000, 1320, 1640, 9000)]);
  }
  a("death", "dead at a first draw", [read(0, dead("cold", doing(EXPLORE))), ...shots(0)]);
  a("other", "stand by a small fire", [read(0, fire(10, waiting())), ...shots(0, 160)]);
  a("other", "bend by a full fire", [read(0, fire(42, doing(gather("stick")))), ...shots(0, 320)]);
  a("other", "meeting of the craftsman", [read(0, doing(gather("stick"))), read(1000, met()), ...shots(1000, 1600)]);
  a("other", "paused while bending", [read(0, paused(doing(gather("moss")))), ...shots(0)]);
  a("other", "bend, reduced motion", [read(0, doing(gather("moss"))), ...shots(0, 500)], { reducedMotion: true });
  a("other", "walk, reduced motion", [read(0, doing(gather("stick"))), read(1000, doing(EXPLORE)), ...shots(1000, 1320)], { reducedMotion: true });
}

const craftsman = (state) => ({
  ...state,
  team: { ...state.team, characters: state.team.characters.map((c) => ({ ...c, archetypeId: "craftsman" })) },
});
const scenarios = ["mage", "craftsman"].flatMap((character) =>
  cases.map((c) => ({
    ...c,
    character,
    ops: c.ops.map((op) => (op.state && character === "craftsman" ? { ...op, state: craftsman(op.state) } : op)),
  })),
);
writeFileSync(new URL("scenarios.json", import.meta.url), JSON.stringify(scenarios));
console.log(`${scenarios.length} scenarios, ${scenarios.reduce((n, s) => n + s.ops.filter((o) => "shoot" in o).length, 0)} instants per size`);
