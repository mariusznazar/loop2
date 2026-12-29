// Hand mutants of the built files; run from the check worktree.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const S = "dist/browser/sim/", V = "dist/browser/view/";
const M = [
 ["trip.js", S+"trip.js", "if (!plan.waitForAll)", "if (false)", "sim/whole-take sim/trip"],
 ["restart refusal", S+"game.js", /if \(lacksWholeSet\(state, run\.copy[^\n]*\n[^\n]*\n/, "", "sim/whole-take"],
 ["restart by saved program holder traits", V+"run-header.js", "teamAndHolderAtRestart(state, run)", "({ holder: run.character })", "view/restart-waiting"],
 ["setoff no save", V+"state-store.js", / \|\| kind === "loopSetOff"/, "", "view/state-store"],
 ["takesPick", V+"send-lines.js", /state\.loops\[characterId\] === undefined && /, "", "view/waiting-character"],
 ["tile text", V+"send-lines.js", / · czeka na komplet/, "", "view/send-lines view/waiting-character view/send-card"],
 ["waiting changed slots", S+"saved-game.js", /loops\[character\.id\]\?\.run == null/, "loops[character.id] === undefined", "sim/saved-game-waiting"],
 ["needs switch in loop program", S+"saved-game.js", "if (waits && !content.tripPlan.waitForAll)", "if (false)", "sim/saved-game-waiting"],
 ["waited>minutes", S+"saved-game.js", "if (waited > minutes)", "if (false)", "sim/saved-game-waiting"],
 ["gear waits as loop run", S+"loop-state.js", /export function isAtCamp/, "export function isAtCampX(){}; export function isAtCamp", ""],
 ["mark whole", S+"judging-record.js", "saved.program.tripPlan.waitForAll === true", "false", "sim/judging-whole-take"],
 ["redraw waiting", V+"headquarters.js", /one\.waitingLines === other\.waitingLines &&/, "", "view/waiting-card"],
 ["gear sentence", V+"character-screen.js", /onLoopRun: [^,\n]*/, "onLoopRun: loop !== undefined", "view/waiting-character-screen"],
 ["loop start sentence", V+"send-card.js", "short: missing !== null", "short: false", "view/send-card-loop-waiting view/send-card-waiting"],
 ["bar off", V+"maps-phone-bar.js", /\|\| missing !== null/, "", "view/send-card-waiting"],
 ["leave hint uses held", S+"waited-things.js", "left < thing.needed", "left < thing.held", "sim/waited-things"],
 ["check cache ignores character", S+"waiting-loop.js", " && short.character === character", "", "sim/waiting-minutes sim/waiting-loop"],
 ["leftCamp at setoff", S+"loop.js", "withLoop(leftCamp(taken, characterId)", "withLoop((taken)", "sim/waiting-minutes"],
 ["camp frame member", S+"camp-minutes.js", /member\.camp === [^\n;)&]*/, "true", "sim/waiting-loop sim/waiting-minutes sim/camp-together"],
];
for (const [name, file, from, to, tests] of M) {
  if (!tests) continue;
  const old = readFileSync(file, "utf8");
  const next = old.replace(from, to);
  if (next === old) { console.log("NOMATCH", name); continue; }
  writeFileSync(file, next);
  const r = spawnSync("node", ["--test", "--test-concurrency=2", "--test-reporter=dot", ...tests.split(" ").map((t) => `tests/${t}.test.mjs`)], { encoding: "utf8" });
  writeFileSync(file, old);
  console.log(r.status === 0 ? "SURVIVED" : "killed", name);
}
