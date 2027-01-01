import { writeFileSync } from "node:fs";
import { advanceMinutes, createCharacter, send, setProgram, withSaveTime } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
const OPEN = ["forestEdge","forest","forestDeep","forestCrossroads"];
const program = programFromRules(
  { condition: { kind: "always" }, action: { kind: "walkToWanderers" } });
const now = Date.now();
function base(solved, items, idle) {
  let s = createCharacter(newKnowingGame(), "Ola", "cook").state;
  s = { ...s, solvedMaps: solved };
  if (items) s = { ...s, understanding: { ...s.understanding, items: s.understanding.items.filter((i) => !items.includes(i)) } };
  return setProgram(s, idle ? programFromRules() : program).state;
}
const sixth = { slopeHut: OPEN, wastelandWreck: [...OPEN, "slopeHut"] };
function run(map, { fed, fire, stick, other, short }) {
  const s = send(base(sixth[map], ["pemmican", "herbBroth"], other), { mapId: map, characterId: 1 }, now).state;
  let r = s.run;
  const isMid = (t) => t.col === 2 && t.row === 2;
  let tiles = r.tiles.map((t) => isMid(t) ? { ...t, revealed: true, stock: stick && map === "slopeHut" ? { stick: 8 } : {} } : t);
  let at = tiles.find(isMid).at;
  if (other) {
    const t = tiles.filter((t) => !isMid(t)).sort((a, b) => Object.keys(b.stock).length - Object.keys(a.stock).length)[0];
    at = t.at; tiles = tiles.map((x) => x === t ? { ...x, revealed: true } : x);
  }
  r = { ...r, tiles, character: { ...r.character, at, backpack: { ...r.character.backpack, berrySoup: 2 } },
    fed: fed.map((satiety) => ({ satiety, dish: null })), minute: short ? 400 : 200, campfires: fire ? [{ at, minutesLeft: 60, emberMinutesLeft: 0, embersUsed: false }] : [], current: { activity: { kind: "wait" }, startMinute: short ? 400 : 200, endMinute: short ? 401 : 201, stepTo: null } };
  if (short) { const v = map === "slopeHut" ? 119 : 359; r = { ...r, streak: v, fedStreak: v, longestStreak: v, longestFedStreak: v }; }
  r = { ...r, minutesByAction: { ...Object.fromEntries(Object.keys(r.minutesByAction).map((k) => [k, 0])), wait: r.minute } };
  const made = { ...s, run: r };
  return short ? made : { ...advanceMinutes(made, 1).state, paused: true };
}
const H = (x) => ["slopeHut", x], W = (x) => ["wastelandWreck", x];
const cases = {
  "hut-fed": H({ fed: [90, 80, 70] }), "hut-one": H({ fed: [90, 80, 20] }), "hut-hungry": H({ fed: [10, 20, 15] }),
  "hut-fire": H({ fed: [90, 80, 70], fire: true, stick: true }), "hut-other": H({ fed: [90, 80, 70], other: true }),
  "hut-end": H({ fed: [90, 80, 70], short: true }),
  "wreck-fed": W({ fed: [90, 80] }), "wreck-one": W({ fed: [90, 20] }), "wreck-hungry": W({ fed: [10, 20] }),
  "wreck-fire": W({ fed: [90, 80], fire: true }), "wreck-other": W({ fed: [90, 80], other: true }),
  "wreck-end": W({ fed: [90, 80], short: true }),
};
const out = {};
for (const [name, [map, o]] of Object.entries(cases)) {
  const doc = savedGame(withSaveTime(run(map, o), now));
  const back = loadSavedGame(JSON.parse(JSON.stringify(doc)));
  if (!back.ok) console.log(name, JSON.stringify(doc.game.run.current), JSON.stringify(doc.game.run.campfires)); else console.log(name, JSON.stringify(back).slice(0, 90));
  out[name] = doc;
}
const feedFirst = programFromRules(
  { condition: { kind: "always" }, action: { kind: "feed", item: "berrySoup" } },
  { condition: { kind: "always" }, action: { kind: "walkToWanderers" } });
for (const [name, map] of [["hut-play", "slopeHut"], ["wreck-play", "wastelandWreck"]]) {
  let s = setProgram(base(sixth[map], ["pemmican", "herbBroth"]), feedFirst).state;
  s = send(s, { mapId: map, characterId: 1 }, now).state;
  s = { ...s, run: { ...s.run, character: { ...s.run.character, backpack: { ...s.run.character.backpack, berrySoup: 4 } } } };
  out[name] = savedGame(withSaveTime(s, now));
  console.log(name, loadSavedGame(JSON.parse(JSON.stringify(out[name]))).ok);
}
out.maps = savedGame(withSaveTime(base(sixth.wastelandWreck, ["pemmican", "herbBroth"]), now));
writeFileSync(".runs/executor-7/states.json", JSON.stringify(out));
