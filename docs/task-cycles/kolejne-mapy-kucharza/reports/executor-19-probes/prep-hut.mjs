import { play, loadSavedGame, savedGame, G } from "./lib.mjs";
import { readFileSync, writeFileSync } from "node:fs";
const u = (n) => new URL("./" + n, import.meta.url);
const s = loadSavedGame(JSON.parse(readFileSync(u("walk.json")))).state;
const now = Date.now(); const T0 = Math.ceil(now / 60000) * 60000 + 120000;
let best = null;
for (let i = 0; i < 200; i++) { const { st } = play(s, "slopeHut", T0 + i * 1000); const m = st.run.completion?.minute; if (m && (!best || m < best.m)) best = { T: T0 + i * 1000, m }; }
console.log(JSON.stringify(best)); writeFileSync(u("T.txt"), String(best.T));
writeFileSync(u("walk-now.json"), JSON.stringify(savedGame(G.withSaveTime(s, now))));
