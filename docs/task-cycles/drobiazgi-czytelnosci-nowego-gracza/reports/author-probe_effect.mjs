// The effect of the earlier „Wytwórz” on the entry of the crafting skill trees into the Understanding:
// the first pass of a new account on Skraj lasu with the reference program forestBest, 300 seeds,
// the base behaviour (craft revealed by the first gathered moss) against the changed one.
import { ACTIONS } from "../../../../dist/browser/sim/data/actions.js";
import { SKILLS } from "../../../../dist/browser/sim/data/skills.js";
import { advanceMinutes, createCharacter, newGame, send, setProgram } from "../../../../dist/browser/sim/game.js";
import { always, explore, gather, program, walkTo, wander } from "../../../../tests/sim/reference-programs.mjs";

// A program that picks up whatever lies around: gathers each kind where it stands, walks to each kind,
// explores and wanders; it stands for a player who takes what he finds.
const kinds = ["stone", "fiber", "moss", "herb", "berry", "stick"];
const forestBest = program({
  groups: [
    {
      name: "Zbieranie",
      rules: [
        ...kinds.map((k) => [always, gather(k)]),
        ...kinds.map((k) => [always, walkTo(k)]),
        [always, explore],
        [always, wander],
      ],
    },
  ],
});

const TREES = ["campfireCrafting", "eating", "tending", "toolmaking"];
const CHANGED = ACTIONS.craft.revealedBy;
const BASE = { kind: "gathered", item: "moss" };

function play(seedOffset, mapId) {
  const game = { ...newGame(), solvedMaps: ["forestEdge"] };
  const ready = createCharacter(setProgram(game, forestBest).state, "Ala").state;
  let state = send(ready, { mapId, characterId: 1 }, 1760000000000 + seedOffset).state;
  const found = [];
  while (state.run.completion === null && state.run.death === null && state.run.minute < 400) {
    const r = advanceMinutes(state, 400 - state.run.minute);
    state = r.state;
    for (const e of r.events) if (e.kind === "discovered") found.push(e);
  }
  return found;
}

function median(a) { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; }

function summarize(label, revealedBy, mapId) {
  ACTIONS.craft.revealedBy = revealedBy;
  const entry = Object.fromEntries(TREES.map((t) => [t, { minutes: [], triggers: new Map(), never: 0 }]));
  const craftAt = [];
  for (let i = 0; i < 300; i += 1) {
    const found = play(i, mapId);
    const c = found.find((e) => e.actions.includes("craft"));
    if (c) craftAt.push(c.minute);
    for (const t of TREES) {
      const e = found.find((d) => d.trees.includes(t));
      if (!e) { entry[t].never += 1; continue; }
      entry[t].minutes.push(e.minute);
      const key = `${[...e.actions.map((a) => ACTIONS[a].label), ...e.items.slice(0, 1)].join(", ")}`;
      entry[t].triggers.set(key, (entry[t].triggers.get(key) ?? 0) + 1);
    }
  }
  console.log(`== ${mapId} ${label}: craft enters at median minute ${median(craftAt)} (${craftAt.length} of 300 seeds)`);
  for (const t of TREES) {
    const { minutes, triggers, never } = entry[t];
    const top = [...triggers.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => `${n}x [${k}]`).join("; ");
    console.log(`${SKILLS[t].name}: median minute ${median(minutes)} (min ${Math.min(...minutes)}, max ${Math.max(...minutes)}), never in ${never} seeds; most common discovery: ${top}`);
  }
}
for (const mapId of ["forestEdge", "forest"]) {
  summarize("base", BASE, mapId);
  summarize("changed", CHANGED, mapId);
}
