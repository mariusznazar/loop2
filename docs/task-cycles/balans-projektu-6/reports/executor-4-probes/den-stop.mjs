// Why the loop on „Pustkowie — legowisko II” stops: gear, stock and report line at the start and at the stop, seed 1.
import { readFileSync, writeFileSync } from "node:fs";
import { measuredStarts, PROGRAMS, loopState, passed } from "./common.mjs";
const s = measuredStarts().find((x) => x.mapId === "slopeBlizzard" && x.programId === "forestHidesCarrier" && !x.withOpener);
const own = PROGRAMS.forestHidesCarrier;
const program = { ...own, tripPlan: { ...own.tripPlan, bring: [{ item: "bearCarcass", count: 3 }, ...own.tripPlan.bring] } };
let state = loopState({ ...s.start, mapId: "wastelandDen2", program, seed: 1 });
const show = (at) => console.log(at, JSON.stringify(state.team.characters[0].gear), JSON.stringify(state.team.characters[0].gearPieces), JSON.stringify(state.team.chest.pieces));
show("start");
for (let hour = 1; hour <= 72; hour += 1) {
  state = passed(state, 60);
  const pieces = { ...state.team.chest.pieces, bearCarcass: 0 };
  state = { ...state, team: { ...state.team, chest: { pieces } } };
  if (hour % 12 === 0) show(hour);
  if (Object.keys(state.loops).length === 0) { show(`stop ${hour}`); console.log(JSON.stringify(state.loopReport ?? state.stoppedLoops).slice(0, 600)); break; }
}
