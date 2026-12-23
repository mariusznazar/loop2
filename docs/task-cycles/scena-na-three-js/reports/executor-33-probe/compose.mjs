// node compose.mjs <root with dist> <out dir>: saved documents of the acts, each made by playing the simulation.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
const [root, out] = process.argv.slice(2).map((p) => resolve(p));
const load = (n) => import(pathToFileURL(join(root, "dist/browser/sim", n)).href);
const G = await load("game.js"); const S = await load("saved-game.js"); const { MAPS } = await load("data/maps.js");
const names = {}; for (const [k, f, e] of [["trees","skills","SKILLS"],["actions","actions","ACTIONS"],["conditions","conditions","CONDITIONS"],["items","items","ITEMS"],["creatures","creatures","CREATURES"],["archetypes","archetypes","ARCHETYPES"]]) names[k] = Object.keys((await load(`data/${f}.js`))[e]);
const { CAMPFIRE } = await load("data/campfire.js");
const full = { ...names, items: [...names.items, CAMPFIRE.id] };
mkdirSync(out, { recursive: true });
const always = (action) => ({ condition: { kind: "always" }, action });
const program = (rules) => ({ groups: [{ id: 1, name: "Program", condition: { kind: "always" }, rules: rules.map((r, i) => ({ ...r, id: i + 1 })) }], tripPlan: { take: [], bring: [] }, nextGroupId: 2, nextRuleId: rules.length + 1 });
function start({ map = "forest", who = "elementalMage", action, rules, seed = 1, known = full }) {
  let s = { ...G.newGame(), understanding: known, solvedMaps: Object.keys(MAPS) };
  s = G.setProgram(s, program(rules ?? [always(action)])).state;
  s = G.createCharacter(s, "Agent", who).state;
  s = G.send(s, { mapId: map, characterId: 1 }, seed).state;
  return { ...s, understanding: known, paused: false, discovery: null };
}
const goOn = (s) => ({ ...s, paused: false, discovery: null });
/** Plays until the events of one minute match; the state `before` minutes earlier. */
function until(opts, match, before = 1) {
  for (let seed = 1; seed < 400; seed++) {
    let s = start({ ...opts, seed: seed * 7919 }); const past = [s];
    if (opts.patch) { s = opts.patch(s); past[0] = s; }
    for (let m = 0; m < 1500; m++) {
      const r = G.advanceMinutes(s, 1);
      if (match(r.events, r.state, s)) { const st = past.at(-before); if (st) return st; break; }
      if (r.state.run.death || r.state.run.completion) break;
      s = goOn(r.state); past.push(s); if (past.length > 12) past.shift();
    }
  }
  throw new Error("never");
}
const gathering = (e, s, before) => attacked(e) && before.run.current?.activity?.action?.kind === "gather";
const attacked = (e) => e.some((x) => x.kind === "attacked");
const ended = (o) => (e) => e.some((x) => x.kind === "combatEnded" && x.outcome === o);
const run = (s, patch) => ({ ...s, run: { ...s.run, ...patch } });
const fire = (n) => (s) => run(s, { campfires: [{ at: s.run.character.at, minutesLeft: n }] });
const gather = (resource) => ({ kind: "gather", resource });
const minutes = (s, n) => { for (let i = 0; i < n; i++) s = goOn(G.advanceMinutes(s, 1).state); return s; };
const fight = [{ condition: { kind: "always" }, action: { kind: "kick" } }];
const below = (item, value, action) => ({ condition: { kind: "itemBelow", item, value }, action });
const TOUR = [below("moss", 1, gather("moss")), below("stick", 1, gather("stick")), below("berry", 1, gather("berry")), below("rope", 1, { kind: "craft", item: "rope" }), below("fiber", 3, gather("fiber")), always({ kind: "wrap" }), always({ kind: "explore" })];
const doing = (resource, who) => { for (let seed = 1; seed < 99; seed++) { let s = start({ rules: [always(gather(resource)), always({ kind: "explore" })], who, seed }); for (let i = 0; i < 300; i++) { const c = s.run.current?.activity; if (c?.kind === "rule" && c.action.kind === "gather" && s.run.current.endMinute - s.run.minute > 2) return s; s = goOn(G.advanceMinutes(s, 1).state); } } throw new Error("no gather"); };
const both = (r) => [always(gather(r)), always({ kind: "explore" })];
const doingKind = (kind, rules, map = "forest") => { for (let seed = 1; seed < 60; seed++) { let s = start({ rules, map, seed }), past = [s]; for (let i = 0; i < 400 && !s.run.death && !s.run.completion; i++) { const c = s.run.current?.activity; if (c?.kind === "rule" && c.action.kind === kind) return past.at(-2); s = goOn(G.advanceMinutes(s, 1).state); past.push(s); } } throw new Error("no " + kind); };
const long = (s, n, more = {}) => { const r = s.run, add = Math.max(0, n - r.minute); return run(s, { minute: r.minute + add, streak: n, longestStreak: Math.max(n, r.longestStreak), current: r.current && { ...r.current, startMinute: (r.current.startMinute ?? 0) + add, endMinute: r.current.endMinute + add }, minutesByAction: r.minutesByAction && { ...r.minutesByAction, [Object.keys(r.minutesByAction)[0]]: Object.values(r.minutesByAction)[0] + add }, ...more }); };
const deepStick = (() => { let s = start({ map: "forestDeep", rules: [always(gather("stick")), always({ kind: "explore" })] }); for (let i = 0; i < 300; i++) { const c = s.run.current?.activity; if (c?.kind === "rule" && c.action.kind === "gather" && s.run.current.endMinute - s.run.minute > 2) break; s = goOn(G.advanceMinutes(s, 1).state); } return s; });
const acts = {};
const body = (s, more) => run(s, { body: { ...s.run.body, ...more } });
const at = { s0: 0, half: 270, req: 540 };
for (const [name, n] of Object.entries(at)) acts[name] = () => body(long(deepStick(), n), { temperature: 37 });
acts.done = () => run(body(long(deepStick(), 539), { temperature: 37 }), { defeatedAttacks: 2 });
for (const [name, n] of Object.entries(at)) acts["cold" + n] = () => body(long(deepStick(), n), { temperature: 30, health: 0.001 });
const frost = {};
for (const [d, t] of [[1, 36.875], [8, 36], [16, 35]]) { frost["frost" + d] = () => body(long(deepStick(), 0), { temperature: t }); frost["frost" + d + "req"] = () => body(long(deepStick(), 540), { temperature: t }); }
Object.assign(acts, frost);
for (const name of Object.keys(acts).filter((n) => !n.startsWith("frost"))) { const make = acts[name]; acts[name + "Fire"] = () => fire(60)(make()); }
for (const [name, make] of Object.entries(acts)) {
  const s = make(); const saved = S.savedGame(G.withSaveTime({ ...s, paused: true }, Date.now() + 3600e3));
  S.loadSavedGame(JSON.parse(JSON.stringify(saved)));
  writeFileSync(join(out, name + ".json"), JSON.stringify(saved));
  const r = G.advanceMinutes(goOn(s), 1).state.run;
  console.log(name, "streak", s.run.streak, "->", r.streak, "T", r.body.temperature, "death", r.death?.cause, "done", r.completion !== null);
}
