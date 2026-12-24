// The new program of Las - jar with the spells of its fight changed, on Las - wataha and Las - wataha II,
// from the character and the stock of Las - wataha saved by pack.mjs in base.json.
// args: overlay file or "-", seeds first-last
import { readFileSync } from "node:fs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { runSeeds, seedRange, summarize } from "../../balance/engine.mjs";
import { seedRunsOf } from "../../balance/progression.mjs";

const [overlayFile, range] = process.argv.slice(2);
if (overlayFile !== "-")
  applyOverlay(JSON.parse(readFileSync(overlayFile, "utf8")));
const [first, last] = range.split("-").map(Number);
const { inputs } = JSON.parse(
  readFileSync(new URL("./base.json", import.meta.url), "utf8"),
);
const input = inputs.ravineFrostEmber;
const start = seedRunsOf(input, input.stock);
const variants = {
  "frost,ember,spark (P45)": null,
  "frost,spark": ["ember"],
  "ember,spark": ["frost"],
  "spark alone": ["ember", "frost"],
  "no spell": ["ember", "frost", "spark"],
};
for (const mapId of ["forestPack", "forestPack2"])
  for (const [name, removed] of Object.entries(variants)) {
    const program = {
      ...start.program,
      groups: start.program.groups.map((group) =>
        group.name === "Walka" && removed
          ? {
              ...group,
              rules: group.rules.filter(
                ({ action }) => !removed.includes(action.kind),
              ),
            }
          : group,
      ),
    };
    const s = summarize(
      runSeeds({ ...start, mapId, program, seeds: seedRange(first, last) }),
    );
    console.log(
      mapId,
      name,
      `solved ${s.solvedShare}`,
      Object.entries(s.deaths)
        .map(([cause, { n }]) => `${cause} ${n}`)
        .join(" "),
    );
  }
