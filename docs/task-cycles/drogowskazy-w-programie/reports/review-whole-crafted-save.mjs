// Crafted saved games with the new words of a program. Run on a built tree: node <this file> <its root>.
import { pathToFileURL } from "node:url";
const at = (p) => import(pathToFileURL(`${process.argv[2]}/${p}`).href);
const { loadSavedGame, savedGame } = await at("dist/browser/sim/saved-game.js");
const { carriedSave } = await at("dist/browser/sim/carried-save.js");
const { WITH_JOURNEY } = await at("tests/sim/saved-game-fixture.mjs");
const base = JSON.stringify(WITH_JOURNEY);
const LAND = '{"kind":"inLand","land":"wasteland"}';
const AWAY = '{"kind":"wander","away":true}';
const tries = [ ["untouched", LAND, LAND] ];
for (const v of ['"__proto__"', '"constructor"', '"slope"', "3", "null", '["forest"]']) tries.push([`land ${v}`, LAND, `{"kind":"inLand","land":${v}}`]);
tries.push(["land missing", LAND, '{"kind":"inLand"}'], ["land opposite", LAND, '{"kind":"inLand","land":"forest","opposite":true}']);
for (const v of ["false", "null", "1", '"camp"']) tries.push([`away ${v}`, AWAY, `{"kind":"wander","away":${v}}`]);
tries.push(["wander extra key", AWAY, '{"kind":"wander","away":true,"x":1}']);
for (const v of ["99999", "1e309", '"3"']) tries.push([`condition farthest ${v}`, LAND, `{"kind":"farthestBelow","value":${v}}`], [`condition distance ${v}`, LAND, `{"kind":"campDistanceBelow","value":${v}}`]);
for (const v of ["-1", "1.5", '"3"']) tries.push([`journey farthest ${v}`, '"farthest":5', `"farthest":${v}`]);
for (const version of [null, 53])
  for (const [name, from, to] of tries) {
    const text = base.replaceAll(from, to);
    const doc = JSON.parse(text);
    if (version) doc.version = version;
    let out;
    try {
      const r = version ? carriedSave(doc, 1_760_000_000_000) : loadSavedGame(doc);
      const state = r.state;
      out = state ? "taken, loads again " + loadSavedGame(JSON.parse(JSON.stringify(savedGame(state)))).ok : `refused ${r.kind ?? r.reason}`;
      if (state) out += ` | away ${JSON.stringify(state).split('"away":true').length - 1} inLand ${JSON.stringify(state).split('"inLand",').length - 1}`;
    } catch (e) { out = "THROWS " + e.message; }
    console.log(version ?? "now", "|", name, "|", text === base && name !== "untouched" ? "INPUT UNCHANGED" : out);
  }
