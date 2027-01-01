import { readFileSync, writeFileSync } from "node:fs";
const file = "tests/sim/saved-game-fixture.mjs";
let text = readFileSync(file, "utf8");
const added = text.match(/[ \t]*\{\r?\n\s*id: 17,[\s\S]*?id: 18,[\s\S]*?cookPot", item: "stew" \},\r?\n\s*\},\r?\n/)[0];
text = text.replace(added, "");
// Put the two new rules before the rule with the condition "fedSatietyBelow" that precedes the walk.
const at = text.lastIndexOf("{", text.lastIndexOf("id: 15,", text.indexOf("walkToWanderers\" },")));
const line = text.lastIndexOf("\n", at) + 1;
text = text.slice(0, line) + added + text.slice(line);
text = text.replace(/"bandage",(\r?\n\s*)"stone",(\r?\n\s*)"rope",(\r?\n\s*)"club",\r?\n\s*"stew",/, '"bandage",$1"stew",$1"stone",$2"rope",$3"club",');
writeFileSync(file, text);
