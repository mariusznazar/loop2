// Run from a checkout of the head: node probe.mjs, placed two levels under its root's .runs (imports below).
import { carriedSave } from "./wt/dist/browser/sim/carried-save.js";
import {
  HEADQUARTERS,
  HOSTILE_VALUES,
} from "./wt/tests/sim/saved-game-fixture.mjs";

const NOW = 1_760_000_100_000;
const WAITING = { mapId: "forest", seed: 77, sinceMs: 1_760_000_000_000 };

function doc(change = () => {}) {
  const d = structuredClone(HEADQUARTERS);
  d.version = 37;
  const [ala] = d.game.team.characters;
  ala.skills.exploration.practice = 3;
  const loop = d.game.loops[1];
  loop.run = null;
  loop.waiting = { ...WAITING };
  loop.practice = { exploration: 4 };
  change(d.game, ala, loop);
  return d;
}

function show(name, d) {
  try {
    const { state, report } = carriedSave(d, NOW);
    console.log(
      name,
      JSON.stringify({
        chars: state.team.characters.map((c) => ({
          id: c.id,
          gen: c.generation,
          main: c.gear.mainHand,
          pocket1: c.gear.pocket1,
          expl: c.skills.exploration?.practice,
        })),
        chest: Object.entries(state.team.chest.pieces).filter(([, n]) => n),
        chestPieces: state.team.chestPieces.map((p) => p.kind),
        loops: Object.keys(state.loops).length,
        lost: report.lost,
      }),
    );
  } catch (error) {
    console.log(name, "THREW", error.message);
  }
}

const runOf = (ala, extra = {}) => ({
  mapId: "forest",
  character: {
    id: 1,
    gear: ala.gear,
    gearPieces: ala.gearPieces,
    wear: ala.wear,
    backpack: {},
    backpackPieces: [],
  },
  death: null,
  completion: null,
  deathSettlement: null,
  completionSettlement: null,
  practice: {},
  ...extra,
});

show("base", doc());
for (const [name, extra] of Object.entries({
  goesOn: {},
  death: { death: {} },
  completion: { completion: {}, solvedMapRun: false },
  unreadable: { death: undefined },
  deathSettled: { death: {}, deathSettlement: {} },
})) {
  show("manual " + name, doc((game, ala) => (game.run = runOf(ala, extra))));
}
show(
  "death, resurrections spent",
  doc((game, ala) => {
    game.run = runOf(ala, { death: {} });
    game.team.resurrection = { spent: 1000, sinceMs: NOW };
  }),
);
show(
  "waiting loop, unlisted key",
  doc((game, ala, loop) => (game.loops[99] = loop)),
);
show(
  "waiting loop, odd keys",
  doc((game, ala, loop) => {
    game.loops = JSON.parse(
      `{"__proto__":${JSON.stringify(loop)},"x":${JSON.stringify(loop)},"-1":${JSON.stringify(loop)}}`,
    );
  }),
);
show(
  "seed max, sinceMs 0",
  doc((g, a, loop) => {
    loop.waiting = { mapId: "gone", seed: 0xffffffff, sinceMs: 0 };
  }),
);
show(
  "sinceMs negative",
  doc((g, a, loop) => (loop.waiting.sinceMs = -1)),
);

let threw = 0;
let cases = 0;
for (const value of [...HOSTILE_VALUES, undefined, NaN, Infinity]) {
  for (const extra of [{}, { death: {} }, { completion: {} }]) {
    for (const change of [
      (game, loop) => (game.loops = value),
      (game, loop) => (game.loops[1] = value),
      (game, loop) => (game.loops[7] = value),
      (game, loop) => (loop.run = value),
      (game, loop) => (loop.waiting = value),
      (game, loop) => (loop.practice = value),
      (game, loop) => (loop.waiting = { ...WAITING, seed: value }),
    ]) {
      cases += 1;
      try {
        carriedSave(
          doc((game, ala, loop) => {
            game.run = runOf(ala, extra);
            change(game, loop);
          }),
          NOW,
        );
      } catch (error) {
        threw += 1;
        console.log("threw", String(value), error.message);
      }
    }
  }
}
console.log("hostile cases", cases, "threw", threw);
