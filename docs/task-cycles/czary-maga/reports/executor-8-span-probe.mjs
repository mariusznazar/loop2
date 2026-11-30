// Probe: a map run on the map forestDeep with Otul cast reaches the same state whether advanced in
// one call or split into single-minute calls (minute-span-split), across the landing, the passing
// and the end of an Otulina.
import assert from "node:assert/strict";
import { advanceMinutes, createCharacter, send, setProgram } from "../../dist/browser/sim/game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const program = programFromRules({ condition: { kind: "always" }, action: { kind: "wrap" } });
const solved = { ...newKnowingGame(), solvedMaps: ["forestEdge", "forest"] };
const ready = createCharacter(setProgram(solved, program).state, "Ala").state;
const sent = send(ready, { mapId: "forestDeep", characterId: 1 }, 1760000000000).state;
const whole = advanceMinutes(sent, 140);
let state = sent;
const events = [];
for (let i = 0; i < 140; i += 1) {
  const next = advanceMinutes(state, 1);
  state = next.state;
  events.push(...next.events);
}
assert.deepEqual(state.run, whole.state.run);
assert.deepEqual(events, whole.events);
const casts = events.filter((e) => e.kind === "activityFinished" && e.activity.action?.kind === "wrap");
console.log("minute", state.run.minute, "wrap", JSON.stringify(state.run.wrap), "casts landed", casts.map((e) => e.minute).join(","), "temperature", state.run.body.temperature);
