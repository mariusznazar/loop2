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
const acts = {
  s0: () => long(acts.stick(), 0), half: () => long(acts.stick(), 240), req: () => long(deepStick(), 540), reqFire: () => fire(60)(long(deepStick(), 540)), done: () => long(acts.stick(), 479),
  loss: () => { const s = long(deepStick(), 540); return run(s, { body: { ...s.run.body, satiety: 0 } }); },
  coldWarm: () => long(acts.deathCold(), 0),
  turn: () => { let s = start({ rules: [{ condition: { kind: "campfireLeftBelow", value: 30 }, action: { kind: "feedCampfire", item: "stick" } }, always(gather("berry")), always({ kind: "explore" })] }); for (let i = 0; i < 300 && s.run.current?.activity?.action?.kind !== "gather"; i++) s = goOn(G.advanceMinutes(s, 1).state); s = fire(35)(s); return G.setPace(run(s, { character: { ...s.run.character, backpack: { ...s.run.character.backpack, stick: 3 } } }), 16).state; },
  craft: () => doingKind("craft", [below("rope", 1, { kind: "craft", item: "rope" }), always(gather("fiber")), always({ kind: "explore" })]),
  campfire: () => doingKind("craftCampfire", [always({ kind: "craftCampfire" }), always(gather("stick")), always({ kind: "explore" })]),
  wolfEdge: () => until({ map: "forestDeep", rules: [always({ kind: "explore" }), always({ kind: "wander" })] }, (e, s, b) => attacked(e) && ["explore", "wander"].includes(b.run.current?.activity?.action?.kind)),
  bearEdge: () => until({ map: "wastelandDen", rules: [always({ kind: "explore" }), always({ kind: "wander" })] }, (e, s, b) => attacked(e) && ["explore", "wander"].includes(b.run.current?.activity?.action?.kind)),
  stick: () => doing("stick"),
  berry: () => doing("berry"),
  moss: () => doing("moss"),
  fiber: () => doing("fiber"),
  explore: () => minutes(start({ action: { kind: "explore" } }), 2),
  craftsmanStick: () => doing("stick", "craftsman"), craftsmanMoss: () => doing("moss", "craftsman"),
  craftsmanExplore: () => minutes(start({ action: { kind: "explore" }, who: "craftsman" }), 2),
  fireFull: () => fire(60)(acts.stick()), fireLow: () => fire(12)(acts.stick()), fireOut: () => fire(0)(acts.stick()),
  fireGoesOut: () => fire(2)(acts.stick()),
  otulina: () => run(acts.stick(), { wrap: { kind: "timed", minutesLeft: 40 } }),
  otulinaEdge: () => run(acts.explore(), { wrap: { kind: "timed", minutesLeft: 40 } }),
  wolfRight: () => until({ map: "forestDeep", rules: both("stick") }, gathering),
  wolfLeft: () => until({ map: "forestDeep", action: { kind: "explore" } }, attacked),
  bear: () => until({ map: "wastelandDen", rules: both("stick") }, gathering),
  fox: () => until({ map: "forestRavine", rules: both("stick") }, gathering),
  foxLeft: () => until({ map: "forestRavine", action: { kind: "explore" } }, attacked),
  wolfDefeated: () => until({ map: "forestDeep", rules: [always({ kind: "spark" }), ...fight, always(gather("stick")), always({ kind: "explore" })] }, ended("creatureDefeated"), 5),
  wolfDeparts: () => { const s = until({ map: "forestDeep", rules: [always({ kind: "gale" }), always({ kind: "dodge" }), always(gather("stick")), always({ kind: "explore" })] }, attacked); const fresh = start({ action: gather("stick") }).run; return goOn(G.advanceMinutes(run(s, { body: fresh.body, natureEnergy: fresh.natureEnergy }), 2).state); },
  tour: () => start({ rules: TOUR }), tourCraftsman: () => start({ rules: TOUR, who: "craftsman" }),
  tourFast: () => G.setPace(start({ rules: TOUR }), 16).state,
  otulinaDead: () => run(acts.deathCombat(), { wrap: { kind: "timed", minutesLeft: 30 } }),
  old1: () => until({ map: "forestDeep", rules: [...fight, always(gather("stick")), always({ kind: "explore" })] }, ended("creatureDefeated"), 6),
  old2: () => until({ map: "forestDeep", rules: [always(gather("stick")), always({ kind: "explore" })] }, ended("creatureDeparted"), 6),
  deathCombat: () => until({ map: "wastelandDen", rules: both("stick"), patch: (s) => run(s, { body: { ...s.run.body, health: 12 } }) }, ended("characterDied"), 2),
  deathCold: () => until({ map: "wasteland", action: gather("moss") }, (e, s) => s.run.death?.cause === "cold", 2),
  deathCraftsman: () => until({ who: "craftsman", map: "wasteland", action: { kind: "explore" } }, (e, s) => s.run.death != null, 2),
  meeting: () => until({ map: "slope", action: { kind: "explore" }, known: { ...full, archetypes: ["elementalMage"] } }, (e) => e.some((x) => x.kind === "discovered" && x.archetypes.includes("craftsman")), 1),
  loop: () => start({ rules: [{ condition: { kind: "always" }, action: gather("stick") }] }),
};

// per map: every gatherable resource, exploring, fires, an attack, a discovery, a death, the completion
const perMap = {};
const liveState = (opts) => { let s = start(opts); for (let i = 0; i < 60; i++) { const c = s.run.current?.activity; if (c?.kind === "rule" && c.action.kind === opts.kindWanted) return s; const r = G.advanceMinutes(s, 1); if (r.state.run.death || r.state.run.completion) break; s = goOn(r.state); } return s; };
for (const [map, def] of Object.entries(MAPS)) {
  const id = (n) => map + "~" + n;
  const ex = { map, rules: [always({ kind: "explore" })], kindWanted: "explore" };
  for (const r of def.resources ?? []) perMap[id("g-" + r.id)] = () => liveState({ map, rules: [always(gather(r.id)), always({ kind: "explore" })], kindWanted: "gather" });
  perMap[id("explore")] = () => liveState(ex);
  const first = () => liveState({ map, rules: [always(gather(def.resources[0].id)), always({ kind: "explore" })], kindWanted: "gather" });
  perMap[id("fireFull")] = () => fire(60)(first());
  perMap[id("fireLow")] = () => fire(12)(first());
  perMap[id("fireOut")] = () => fire(0)(first());
  if (def.attackers) perMap[id("attack")] = () => until({ map, rules: both(def.resources[0].id) }, attacked);
  perMap[id("done")] = () => { const s = first(); const g = def.solving; const b = { ...s.run.character.backpack }; if (g.backpackItem) b[g.backpackItem.item] = g.backpackItem.count; return long(run(s, { body: { ...s.run.body, temperature: 36.6, health: 100, satiety: 100 }, wrap: { kind: "timed", minutesLeft: 120 }, campfires: [{ at: s.run.character.at, minutesLeft: 120 }], defeatedAttacks: g.defeatedAttacks ?? s.run.defeatedAttacks, character: { ...s.run.character, backpack: b } }), g.streak - 1); };
  perMap[id("death")] = () => { const s = first(); return run(s, { body: { ...s.run.body, health: 1, temperature: 24, satiety: 0 } }); };
  perMap[id("discovery")] = () => until({ map, action: { kind: "explore" }, known: { ...full, items: full.items.filter((i) => i === "campfire"), creatures: [] } }, (e) => e.some((x) => x.kind === "discovered"), 1);
}
Object.assign(acts, perMap);
const only = process.argv[4]?.split(",");
for (const [name, make] of Object.entries(acts)) {
  if (only && !only.includes(name)) continue;
  try {
    const s = make(); const saved = S.savedGame(G.withSaveTime({ ...s, paused: true }, Date.now() + 3600e3));
    let ok; try { ok = S.loadSavedGame(JSON.parse(JSON.stringify(saved))); ok = ok && (ok.kind ?? ok.refused ?? Object.keys(ok).join()); } catch (e) { ok = "throws " + e.message; }
    writeFileSync(join(out, name + ".json"), JSON.stringify(saved));
    console.log(name, "min", s.run.minute, s.run.mapId, ok);
  } catch (e) { console.log(name, "FAILED", e.message.slice(0, 200)); }
}
