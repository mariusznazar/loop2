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


const { HINTS } = await load("data/hints.js");
for (const [name, who, rules] of [
  ["patrol", "elementalMage", [always({ kind: "patrol", resource: "berry" })]],
  ["patrolCraftsman", "craftsman", [always({ kind: "patrol", resource: "berry" })]],
  ["eat", "elementalMage", [always({ kind: "eat", item: "berry" }), always(gather("berry")), always({ kind: "explore" })]],
]) {
  const SK = await load("skills.js");
  let st = { ...G.newGame(), understanding: full, solvedMaps: Object.keys(MAPS) };
  st = G.setProgram(st, program(rules)).state;
  st = G.createCharacter(st, "Agent", who).state;
  if (name.startsWith("patrol")) { const c = st.team.characters[0]; st = { ...st, team: { ...st.team, characters: [{ ...c, skills: SK.paidPractice(c.skills, { smallItemGathering: 160 }) }] } }; const bought = SK.buyBranch(st, 1, "patrol"); st = bought.state; console.log("bought", JSON.stringify(Object.keys(bought)), bought.refused ?? "", JSON.stringify(st.team.characters[0].skills.smallItemGathering)); }
  st = G.send(st, { mapId: "forest", characterId: 1 }, 1).state;
  if (name.startsWith("patrol")) st = { ...st, run: { ...st.run, tiles: st.run.tiles.map((t) => ({ ...t, revealed: true })) } };
  st = { ...st, understanding: full, paused: false, discovery: null };
  for (let i = 0; i < 60; i++) { if (st.run.current?.activity?.action?.kind === rules[0].action.kind) break; st = goOn(G.advanceMinutes(st, 1).state); }
  const saved = S.savedGame(G.withSaveTime({ ...st, paused: true }, Date.now() + 3600e3)); saved.game.hints = { shown: Object.keys(HINTS), restored: false };
  writeFileSync(join(out, name + ".json"), JSON.stringify(saved)); console.log(name, st.run.minute, st.run.current?.activity?.action?.kind);
}
