// Review probe of Slice 12: crafted counts of blows and marks at the load.
import { resolveCombat } from "../dist/browser/sim/combat.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { createCharacter, send, withSaveTime } from "../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../dist/browser/sim/saved-game.js";
import { programFromRules } from "../tests/sim/program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "../tests/sim/understanding-fixture.mjs";
import { writeFileSync } from "node:fs";

const REAL_MS = 1760000000000;
const STICK = ITEMS.stick.weapon.blows;
const CLUB = ITEMS.club.weapon.blows;
const STRIKE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "strike", item: "stick" },
});

function base() {
  const s = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const state = {
    ...s,
    programs: [{ ...s.programs[0], program: STRIKE }],
    team: {
      ...s.team,
      characters: s.team.characters.map((c) => ({
        ...c,
        wear: { stick: STICK - 1, club: CLUB - 1 },
      })),
    },
  };
  const sent = send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
  const run = {
    ...sent.run,
    character: {
      ...sent.run.character,
      backpack: { ...sent.run.character.backpack, stick: 1 },
    },
  };
  const result = resolveCombat(run, "wolf", STRIKE);
  return JSON.stringify(
    savedGame(
      withSaveTime(
        {
          ...sent,
          run: {
            ...run,
            lastCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 0, result },
          },
        },
        REAL_MS + 60000,
      ),
    ),
  );
}

const lines = [];
function check(name, mutateText) {
  const text = mutateText(base());
  let out;
  try {
    out = JSON.stringify(loadSavedGame(JSON.parse(text)).ok ? "ok" : loadSavedGame(JSON.parse(text)));
  } catch (error) {
    out = "THROWS " + error.name;
  }
  lines.push(`${name}: ${out}`);
}
const team = (t, f) => {
  const d = JSON.parse(t);
  f(d.game);
  return JSON.stringify(d);
};
check("unchanged", (t) => t);
// __proto__ and constructor as JSON keys, which JSON.parse makes own keys.
for (const [place, path] of [
  ["team", '"wear":{"stick":' + (STICK - 1) + ',"club":' + (CLUB - 1) + "}"],
]) {
  void place;
  void path;
}
check("team wear with __proto__ extra", (t) =>
  t.replace(/"wear":\{"stick":(\d+),"club":(\d+)\}/, '"wear":{"stick":$1,"club":$2,"__proto__":0}'),
);
check("team wear with __proto__ in place of club", (t) =>
  t.replace(/"wear":\{"stick":(\d+),"club":(\d+)\}/, '"wear":{"stick":$1,"__proto__":0}'),
);
check("team wear with constructor in place of club", (t) =>
  t.replace(/"wear":\{"stick":(\d+),"club":(\d+)\}/, '"wear":{"stick":$1,"constructor":0}'),
);
check("all wear places with __proto__ object", (t) =>
  t.replaceAll(/"wear":\{"stick":(\d+),"club":(\d+)\}/g, '"wear":{"stick":$1,"club":$2,"__proto__":{"x":1}}'),
);
check("wear count 1e400", (t) => t.replace(/"wear":\{"stick":(\d+)/, '"wear":{"stick":1e400'));
check("wear count -0", (t) => t.replace(/"wear":\{"stick":(\d+)/, '"wear":{"stick":-0'));
check("wear count 3.0 (integer)", (t) => t.replace(/"wear":\{"stick":(\d+)/, '"wear":{"stick":3.0'));
check("wear is null", (t) => team(t, (g) => { g.team.characters[0].wear = null; }));
check("wear is boolean", (t) => team(t, (g) => { g.run.character.wear = true; }));
check("result wear missing", (t) => team(t, (g) => { delete g.run.lastCombat.result.wear; }));
check("result wear club above limit", (t) => team(t, (g) => { g.run.lastCombat.result.wear.club = CLUB; }));
check("result wear club limit-1", (t) => team(t, (g) => { g.run.lastCombat.result.wear.club = CLUB - 1; }));
check("broke true on equip turn", (t) =>
  team(t, (g) => {
    const a = g.run.lastCombat.result.exchanges[1].characterAction;
    Object.assign(a, { action: { kind: "equip", item: "stick" }, damage: 0, broke: true });
  }),
);
check("broke false on equip turn", (t) =>
  team(t, (g) => {
    const a = g.run.lastCombat.result.exchanges[1].characterAction;
    Object.assign(a, { action: { kind: "equip", item: "stick" }, damage: 0, broke: false });
  }),
);
check("broke as 1", (t) => team(t, (g) => { g.run.lastCombat.result.exchanges[0].characterAction.broke = 1; }));
check("broke as object", (t) => team(t, (g) => { g.run.lastCombat.result.exchanges[0].characterAction.broke = {}; }));
check("extra key beside broke", (t) => team(t, (g) => { g.run.lastCombat.result.exchanges[0].characterAction.broken = false; }));
check("character action keys", (t) => JSON.stringify(Object.keys(JSON.parse(t).game.run.lastCombat.result.exchanges[0].characterAction)) && t);
writeFileSync(process.argv[2], lines.join("\n") + "\n", "utf8");
console.log(lines.length);
