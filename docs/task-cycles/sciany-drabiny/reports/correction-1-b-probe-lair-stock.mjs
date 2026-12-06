// Working probe of correction 1, part B: from a capture of Las — matecznik's own measurement, the stock
// attempts of the list of forestLairClub (its take list and the club it names) one map at a time from an
// empty chest, as `stockFor` makes them first, and the stock `stockFor` gives. Not part of the product.
// node lair-stock-probe.mjs <capture.json> <out>
import { readFileSync, writeFileSync } from "node:fs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { stockFor } from "../../balance/progression.mjs";
import { stockList } from "../../balance/character.mjs";
import { REFERENCE_PROGRAMS } from "../../tests/sim/reference-programs.mjs";

const [file, out] = process.argv.slice(2);
const capture = JSON.parse(readFileSync(file, "utf8"));
for (const overlayFile of capture.overlays ?? [])
  applyOverlay(JSON.parse(readFileSync(overlayFile, "utf8")));
const { candidates, practiceIn } = capture.measurement;
const take = stockList(REFERENCE_PROGRAMS.forestLairClub.tripPlan.take, ["club"]);
const lines = [`take ${JSON.stringify(take)}`];
for (const candidate of candidates) {
  const alone = stockFor({ take, candidates: [{ ...candidate, feed: null }], practice: practiceIn });
  lines.push(`${candidate.mapId} alone: runs ${alone.runs} complete ${alone.complete} stone ${alone.chest.stone ?? 0} club ${alone.chest.club ?? 0} feed ${candidate.feed ? candidate.feed.mapId : "none"}`);
}
const all = stockFor({ take, candidates, practice: practiceIn });
lines.push(`all: runs ${all.runs} complete ${all.complete} from ${all.mapId} fed ${all.feederMapId ?? "none"} stone ${all.chest.stone ?? 0} club ${all.chest.club ?? 0}`);
writeFileSync(out, `${lines.join("\n")}\n`);
console.log(lines.join("\n"));
