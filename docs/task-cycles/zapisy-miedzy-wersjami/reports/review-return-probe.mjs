// Carries a version 24 document whose Understanding lacks the tree of an action it holds.
// argv[2]: the directory holding dist/ and tests/ ; run once on the build and once on the mutant.
import { pathToFileURL } from "node:url";
const root = pathToFileURL(process.argv[2] + "/").href;
const { carriedSave } = await import(root + "dist/browser/sim/carried-save.js");
const { DOCUMENT_OF_24 } = await import(root + "tests/sim/carried-documents.mjs");
const d = structuredClone(DOCUMENT_OF_24);
const u = d.game.understanding;
console.log("document trees:", u.trees.join(","));
u.trees = [];
for (const c of d.game.team.characters) for (const s of Object.values(c.skills)) { s.practice = 0; s.ranks = {}; }
d.game.loops = {}; d.game.run = null;
console.log("actions:", JSON.stringify(u.actions));
const r = carriedSave(d, 1760000000000);
console.log("carried trees:", r.state.understanding.trees.join(","));
