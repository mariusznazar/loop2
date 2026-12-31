// Probe of the reviewer: crafted saved documents around version 49.
// Run from the root of a built copy: node <this file>
import { pathToFileURL } from "node:url";
import path from "node:path";

const from = (file) =>
  import(pathToFileURL(path.resolve(file)).href);
const { savedGame, loadSavedGame } = await from("dist/browser/sim/saved-game.js");
const { carriedGame } = await from("dist/browser/sim/carried-save.js").catch(() => ({}));
const carried = await from("dist/browser/sim/carried-save.js");
const { atCamp, setOff, tripProgram, always, T } = await from("tests/sim/journey-fixture.mjs");
const { send, withSaveTime, advanceMinutes } = await from("dist/browser/sim/game.js");

const program = tripProgram({}, always({ kind: "explore" }), always({ kind: "wander" }));
const base = withSaveTime(send(atCamp(program), { mapId: "forest", characterId: 1 }, T).state, T);
const doc = () => structuredClone(savedGame(base));
const show = (name, value) => {
  let out;
  try {
    const read = loadSavedGame(value);
    out = read.ok ? "ok" : read.reason;
  } catch (error) {
    out = `THROWN ${error.message}`;
  }
  console.log(`${name}: ${out}`);
};
const changed = (change) => {
  const d = doc();
  change(d);
  return d;
};
console.log("exports of carried-save:", Object.keys(carried).join(", "), typeof carriedGame);
console.log("version", doc().version, "run", doc().game.run !== null);
show("as saved", doc());
const journey = JSON.parse(JSON.stringify(setOff(atCamp(program)).journey));
for (const value of [journey, null, {}, "x"])
  show(`foreign key journey = ${JSON.stringify(value).slice(0, 12)}`, changed((d) => { d.game.journey = value; }));
const counts = (d) => d.game.run.minutesByAction;
show("walkToCamp minutes missing", changed((d) => { delete counts(d).walkToCamp; }));
for (const value of [-1, 1.5, "1", null, 1e400, 7])
  show(`walkToCamp minutes = ${String(value)}`, changed((d) => { counts(d).walkToCamp = value; }));
show("__proto__ own key in minutes", changed((d) => {
  d.game.run.minutesByAction = JSON.parse(JSON.stringify(counts(d)).replace("{", '{"__proto__":1,'));
}));
const rules = (d) => d.game.programs[0].program.groups[0].rules;
for (const action of [
  { kind: "walkToCamp" },
  { kind: "walkToCamp", resource: "stick" },
  { kind: "walkToCamp", target: null },
])
  show(`program rule ${JSON.stringify(action)}`, changed((d) => { rules(d)[0].action = action; }));
show("understanding knows walkToCamp", changed((d) => {
  const known = d.game.understanding.actions;
  if (!known.includes("walkToCamp")) known.push("walkToCamp");
}));
show("camp program with walkToCamp", changed((d) => {
  const [first] = d.game.programs;
  const copy = structuredClone(first);
  copy.id = d.game.nextProgramId ?? 99;
  copy.kind = "camp";
  d.game.programs.push(copy);
  copy.program.groups[0].rules[0].action = { kind: "walkToCamp" };
}));
show("action under way walkToCamp on a map", changed((d) => {
  d.game.run.current = {
    activity: { kind: "rule", ruleId: 1, action: { kind: "walkToCamp" } },
    startMinute: d.game.run.minute,
    endMinute: d.game.run.minute + 5,
    stepTo: { q: 0, r: 1 },
  };
}));
console.log("game keys:", Object.keys(doc().game).join(","));
const old = changed((d) => { d.version = 48; delete counts(d).walkToCamp; rules(d)[0].action = { kind: "walkToCamp" }; d.game.journey = journey; });
show("version 48 with walkToCamp and journey, by the load", old);
const out = carried.carriedSave(old, T);
console.log("reader:", JSON.stringify(out).slice(0, 300));
const next = out?.state ?? out?.game;
if (next) {
  console.log("journey in the carried game:", "journey" in next);
  console.log("its first rule:", JSON.stringify(next.programs[0].program.groups[0].rules[0]));
  show("the carried game loads", structuredClone(savedGame(withSaveTime(next, T))));
}
const underWay = loadSavedGame(changed((d) => {
  d.game.run.current = {
    activity: { kind: "rule", ruleId: 1, action: { kind: "walkToCamp" } },
    startMinute: d.game.run.minute,
    endMinute: d.game.run.minute + 5,
    stepTo: { q: 0, r: 1 },
  };
})).state;
const later = advanceMinutes({ ...underWay, paused: false }, 6).state;
console.log("crafted action under way passes:", later.run.minute, JSON.stringify(later.run.character.at));
