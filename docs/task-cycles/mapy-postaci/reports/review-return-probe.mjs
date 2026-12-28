// Breaks one place of the built game at a time and runs the tests of the switch against it.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const V = "copy/dist/browser/view/";
const BREAKS = [
  ["none", "card-pick.js", "", ""],
  ["a card pick made with a character over the maps also becomes the pick of the whole team", "card-pick.js",
    "else if (openMap !== null)\n                setPagePick({ mapId: openMap, characterId });", "else if (openMap !== null) { setPagePick({ mapId: openMap, characterId }); setTeamPick(characterId); }"],
  ["strip opens at a never-solvable map", "strip-lines.js", "!neverSolves(viewer, circle.id)", "true"],
  ["no own mark in Co daje", "map-catalog.js", "view: tab,\n        viewer,", 'view: tab,\n        viewer: tab === "coDaje" ? null : viewer,'],
  ["no switch over the tab body", "map-catalog.js", "who === undefined ? null : _jsx(MapsWho, { ...who }), _jsx(", "_jsx("],
  ["a character in a loop or a run cannot be picked", "maps-screen.js", "if (next === shownViewer)", "if (next === shownViewer || (next !== null && (state.loops[next] !== undefined || state.run?.character.id === next)))"],
  ["waiting circle changes with a character picked", "strip-lines.js", '? "waiting"', '? (viewer !== null && index > 1 ? "padlock" : "waiting")'],
  ["the team's solved row empty", "map-catalog.js", '["solved", "●"', '["solved", "○"'],
  ["only the strip of Las opens anew", "region-strips.js", "clear: () => held.clear()", 'clear: () => { for (const k of [...held.keys()]) if (k.endsWith(":Las")) held.delete(k); }'],
  ["the pick in the card changes the pick of the switch", "maps-screen.js", "useCardPick(state, shownViewer, open);", "((r) => [r[0], (c) => { r[1](c); if (shownViewer !== null) setViewerId(c); }])(useCardPick(state, shownViewer, open));"],
];
for (const [name, file, from, to] of BREAKS) {
  const path = V + file;
  const whole = readFileSync(path, "utf8");
  if (!whole.includes(from)) { console.log("NOT APPLIED", name); continue; }
  writeFileSync(path, whole.replace(from, () => to));
  try {
    const run = spawnSync(process.execPath, ["--test", "--test-concurrency=2", "--test-reporter=tap", "copy/tests/view/maps-who.test.mjs", ...process.argv.slice(2)], { encoding: "utf8" });
    const failed = run.stdout.split("\n").filter((l) => /^\s*not ok/.test(l) && !l.includes(".mjs")).map((l) => l.trim().slice(0, 130));
    console.log(`exit ${run.status} | ${name}\n   ` + failed.join("\n   "));
  } finally { writeFileSync(path, whole); }
}
