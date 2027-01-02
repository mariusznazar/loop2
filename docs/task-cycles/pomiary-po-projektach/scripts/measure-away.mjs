// Time of the catch-up, as `measure.mjs` of the cycle nieobecnosc-razem took it: `performance.now()` around
// `catchUp` alone, 5 repeats from the same state, the median.
// node measure-away.mjs <root of a built copy> <mapId> <program> <mode>
// mode: loops (12 in loops that never stop) | camp (12 at work in the camp) | half (6 and 6) |
//       mortal (12 in loops with the team's 3 uses of the resurrection) | one (1 in a loop that never stops)
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const [, , rootArg, mapId, progId, mode] = process.argv;
const at = (p) => import(pathToFileURL(resolve(rootArg, p)).href);
const { makeState, prerequisitesOf } = await at("balance/engine.mjs");
const { BALANCE } = await at("dist/browser/sim/data/balance.js");
const { createCharacter } = await at("dist/browser/sim/game.js");
const { catchUp, startLoop } = await at("dist/browser/sim/loop.js");
const { REFERENCE_PROGRAMS } = await at("tests/sim/reference-programs.mjs");
const { campEntry, campProgramsOf, rule } = await at("tests/sim/camp-fixture.mjs");
const T = 1760000000000;
const HOUR = 3600000, DAY = 24 * HOUR;
const LAYOUTS = { loops: [12, 0, true], camp: [0, 12, true], half: [6, 6, true], mortal: [12, 0, false], one: [1, 0, true] };
if (!LAYOUTS[mode]) throw new Error(`no mode ${mode}`);
const [inLoops, atCamp, endless] = LAYOUTS[mode];

// Work that never stops: a character eats, keeps the fire, and always has a next thing to make.
const below = (item, value) => ({ kind: "itemBelow", item, value });
const WORK = [
  rule({ kind: "eat", item: "berry" }, { kind: "satietyBelow", value: 60 }),
  rule({ kind: "feedCampfire", item: "stick" }, { kind: "campfireLeftBelow", value: 60 }),
  rule({ kind: "craft", item: "rope" }, below("rope", 6)),
  rule({ kind: "craft", item: "driedBerry" }),
];

function start() {
  let s = makeState({ program: REFERENCE_PROGRAMS[progId], solvedMaps: [...prerequisitesOf(mapId), mapId], ...(inLoops === 0 && { archetype: "craftsman" }) });
  const [proto] = s.team.characters;
  for (let i = 1; i < inLoops + atCamp; i += 1)
    s = createCharacter(s, "M" + i, i < inLoops ? proto.archetypeId : "craftsman").state;
  s = { ...s, team: { ...s.team, characters: s.team.characters.map((c) => ({ ...c, completedMaps: proto.completedMaps })) } };
  if (endless) s = { ...s, team: { ...s.team, resurrectionUsesSpent: -1e6, resurrectionNextReturnAtMs: T + 4000 * DAY } };
  const ids = s.team.characters.map(({ id }) => id);
  if (atCamp > 0) {
    // No real chest feeds 30 days of work, so this one holds more than they use and has room for what they make.
    BALANCE.chestCapacity = 1e9;
    const { programs, campPrograms } = campProgramsOf(ids.map((_, i) => ({ rules: i < inLoops ? null : WORK })));
    const camp = { ...s.camp, campfireMinutes: 50000, characters: Object.fromEntries(ids.slice(inLoops).map((id) => [id, campEntry({ seed: id })])) };
    s = { ...s, programs: [...s.programs, ...programs], nextProgramId: 40, campPrograms, camp, team: { ...s.team, chest: { pieces: { stick: 1e6, berry: 1e6, moss: 1e6, fiber: 1e6 } } } };
  }
  for (const id of ids.slice(0, inLoops)) s = startLoop(s, { mapId, characterId: id }, T + id * 7919).state;
  if (Object.keys(s.loops).length !== inLoops || Object.values(s.loops).some((l) => l.run === null)) throw new Error("the loops did not start");
  return { ...s, saveTimeMs: T };
}
const median = (xs) => [...xs].sort((a, b) => a - b)[xs.length >> 1];
const spans = mode === "one" ? [["8 h", 8 * HOUR], ["7 d", 7 * DAY], ["30 d", 30 * DAY]] : [ ["30 d", 30 * DAY] ];
for (const [label, span] of spans) {
  const s = start();
  let caught;
  const ts = [];
  for (let i = 0; i < 5; i += 1) { const t = performance.now(); caught = catchUp(s, T + span); ts.push(performance.now() - t); }
  const { awayReport, loops, camp } = caught.state;
  const minutes = [...awayReport, ...camp.report].reduce((a, l) => a + l.minutes, 0);
  const ends = caught.events.filter((e) => e.kind === "loopRunEnded").length;
  const made = camp.report.reduce((a, l) => a + Object.values(l.made).reduce((x, y) => x + y, 0), 0);
  const stood = camp.report.reduce((a, l) => a + l.stops.reduce((x, y) => x + y.minutes, 0), 0);
  console.log(`| ${mapId} | ${mode} | ${label} | median ${median(ts).toFixed(1)} ms | ${(median(ts) / minutes).toFixed(5)} ms a character minute | loops going ${Object.keys(loops).length}/${inLoops} | character minutes ${minutes} | map runs ended ${ends} | made at the camp ${made}, minutes stood there ${stood} | repeats ${ts.map((t) => t.toFixed(0)).join(" ")} |`);
}
