// Input and check of the table "action -> drawings" of parts-report.md. Run from the worktree's root after a build.
// torso | head | near arm | far arm | near leg | far leg; "a > b" = in turn, "+n" = n quarter turns against the clock.
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const load = (file) =>
  import(pathToFileURL(resolve("dist/browser/sim/data", file)).href);
const { ACTIONS } = await load("actions.js");
const { PART_KINDS, FIGURE_PARTS } = await load("figure-parts.js");
const COLUMNS = ["torso", "head", "nearArm", "farArm", "nearLeg", "farLeg"];
const WALK = ["ahead > straight > behind > bent", "behind > bent > ahead > straight"];
const STAND = ["straight", "straight"];
const CROUCH = ["bent", "bent"];
const KNEEL = ["bent+3", "bent"];
const BRACE = ["ahead", "behind"];
const EQUIP = "bent > folded (a cap: bent+1; leggings: slanted)";

const rows = {
  explore: ["upright", "level > raised", "bent+1", "slanted > straight", ...WALK],
  wander: ["upright > leaning", "level", "slanted > slanted+3", "slanted+3 > slanted", ...WALK],
  walkTo: ["leaning", "level", "bent > slanted+3", "slanted+3 > bent", ...WALK],
  walkToCampfire: ["leaning", "level", "bent", "bent", ...WALK],
  gather: ["leaning > stooped", "bowed", "slanted > bent", "bent > slanted", ...CROUCH],
  patrol: ["leaning > stooped", "bowed", "slanted > bent", "bent", `bent; walk between: ${WALK[0]}`, `bent; walk between: ${WALK[1]}`],
  drop: ["leaning > upright", "bowed > level", "bent > slanted+3 > slanted+1", "straight", ...BRACE],
  craftCampfire: ["stooped", "bowed", "slanted > bent", "bent > slanted", ...KNEEL],
  lightCampfire: ["leaning", "bowed", "slanted", "bent", ...KNEEL],
  lightItem: ["upright", "level", "bent", "bent", ...STAND],
  feedCampfire: ["leaning > stooped", "bowed", "bent > slanted", "bent", ...CROUCH],
  eat: ["upright", "bowed > level", "bent > folded", "bent", ...STAND],
  tend: ["leaning", "bowed", "folded > bent", "bent", ...KNEEL],
  strike: ["upright > leaning", "level", "slanted+2 > slanted+1 > slanted (a thrust: bent > straight+1)", "bent", ...BRACE],
  kick: ["upright", "level", "bent", "slanted+3", "bent > straight+1 > bent", "straight"],
  dodge: ["leaning", "level", "bent", "bent", "bent > ahead", "bent > ahead"],
  spark: ["upright > leaning", "level", "folded > straight+1", "slanted+3", ...BRACE],
  gust: ["upright > leaning", "level", "bent > straight+1", "bent > straight+1", ...BRACE],
  gale: ["upright > leaning", "raised > level", "straight+2 > slanted+1", "straight+2 > slanted+1", ...BRACE],
  pressure: ["leaning", "bowed", "folded", "bent", ...BRACE],
  equip: ["upright > leaning", "bowed", EQUIP, EQUIP, ...STAND],
  craft: ["leaning", "bowed", "bent+1 > bent", "bent", ...KNEEL],
  repair: ["leaning", "bowed", "bent > folded", "bent", ...KNEEL],
  wrap: ["upright", "bowed > raised", "slanted+1 > folded", "slanted+1 > folded", ...STAND],
  sense: ["leaning", "bowed > level", "slanted", "bent", ...KNEEL],
  renew: ["upright", "bowed", "bent", "bent > slanted", ...STAND],
};
const other = {
  hit: ["upright, moved back", "raised", "slanted+1", "slanted", "ahead", "straight"],
  "hit held off by a shield": ["leaning", "bowed", "bent", "bent > straight+1", ...BRACE],
  death: ["leaning > stooped > upright+3", "raised > bowed > level+3", "slanted > straight+1", "straight > straight+3", "bent > bent+3 > straight+3", "bent > straight+3"],
  standing: ["upright", "level", "straight", "straight", ...STAND],
};

let problems = 0;
const problem = (...words) => {
  problems += 1;
  console.log(...words);
};
const used = new Set();
for (const id of Object.keys(ACTIONS)) if (!rows[id]) problem("no row:", id);
for (const id of Object.keys(rows)) if (!ACTIONS[id]) problem("no action:", id);
for (const [id, cells] of Object.entries({ ...rows, ...other })) {
  cells.forEach((cell, column) => {
    const kind = FIGURE_PARTS[COLUMNS[column]].kind;
    const plain = cell.replace(
      /walk between:|a thrust:|a cap:|leggings:|, moved back|[()]/g,
      " ",
    );
    for (const token of plain.split(/[\s>;]+/).filter(Boolean)) {
      const [name, turn = "0"] = token.split("+");
      if (!PART_KINDS[kind].drawings.includes(name) || !/^[0-3]$/.test(turn))
        problem("unknown:", id, COLUMNS[column], token);
      used.add(`${kind}.${name}`);
    }
  });
  if (process.argv[2] === "--table") console.log(`| ${id} | ${cells.join(" | ")} |`);
}
for (const [kind, { drawings }] of Object.entries(PART_KINDS))
  for (const name of drawings)
    if (!used.has(`${kind}.${name}`)) problem("unused:", kind, name);
console.log(`${Object.keys(ACTIONS).length} actions, ${problems} problems`);
process.exitCode = problems ? 1 : 0;
