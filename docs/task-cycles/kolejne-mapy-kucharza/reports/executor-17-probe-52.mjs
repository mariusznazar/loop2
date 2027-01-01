// Carries the whole document of 52 and its like under the current version, and says what differs.
import { isDeepStrictEqual } from "node:util";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT_OF_52 as D } from "../../tests/sim/carried-document-52.mjs";
const NOW = 1_760_000_100_000;
console.log("load of 52", loadSavedGame(structuredClone(D)));
const { kind, state, report } = carriedSave(structuredClone(D), NOW);
console.log(kind, JSON.stringify(report));
const sorted = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v).sort());
console.log("chest before", sorted(D.game.team.chest.pieces), "after", sorted(state.team.chest.pieces));
for (const k of Object.keys(D.game)) if (!isDeepStrictEqual(D.game[k], state[k])) console.log("differs:", k);
for (const k of Object.keys(D.game.understanding)) console.log(k, "gone", D.game.understanding[k].filter((x) => !state.understanding[k].includes(x)), "new", state.understanding[k].filter((x) => !D.game.understanding[k].includes(x)));
console.log(state.solvedMaps, state.pace, state.journeyPace, "journey" in state, loadSavedGame(savedGame(state)).ok);
for (const c of state.team.characters) { const b = D.game.team.characters.find(({ id }) => id === c.id); console.log(c.name, Object.keys(b).filter((k) => !isDeepStrictEqual(b[k], c[k]))); }
for (const c of state.team.characters) { const b = D.game.team.characters.find(({ id }) => id === c.id); for (const k of new Set([...Object.keys(b.skills), ...Object.keys(c.skills)])) if (!isDeepStrictEqual(b.skills[k], c.skills[k])) console.log(c.name, k, JSON.stringify(b.skills[k]), "->", JSON.stringify(c.skills[k])); }
