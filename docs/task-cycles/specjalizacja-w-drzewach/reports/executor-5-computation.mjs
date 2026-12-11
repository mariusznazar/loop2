// The computation of To do 14: „Zawsze → Odskocz” against „Zawsze → Uderz — {weapon}” with the same
// number of bought ranks, by the game's own `resolveCombat`, at full health and with no shield, for every
// creature of the data. Not a test of the repository. Run from the worktree's root after `npm run build`:
//   node .runs/task-cycles/specjalizacja-w-drzewach/reports/executor-5-computation.mjs
import { BRANCHES, SKILLS } from "../../../../dist/browser/sim/data/skills.js";
import { CREATURES } from "../../../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../../../dist/browser/sim/data/items.js";
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../../../dist/browser/sim/combat.js";
import { newMapRun } from "../../../../dist/browser/sim/run.js";

const START_HEALTH = 100;
const SPARES = 5;
const weapons = Object.keys(ITEMS).filter((id) => ITEMS[id].weapon);

const program = (action) => ({
  groups: [
    {
      id: 1,
      name: "Program",
      condition: { kind: "always" },
      rules: [{ id: 1, condition: { kind: "always" }, action }],
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: 2,
});

const pieceOf = (kind) => ({
  kind,
  numbers: {
    damage: ITEMS[kind].weapon.damage,
    blows: ITEMS[kind].weapon.blows,
  },
  wear: 0,
});

/** One fight of the program against the creature; `weapon` in the main hand with `spares` more carried. */
function fight(creatureId, rules, skills, weapon = null, spares = 0) {
  const { run } = newMapRun(
    MAPS.forest,
    1,
    rules,
    { mapId: "forest", characterId: 1 },
    undefined,
    skills,
  );
  const character = run.character;
  let held = character;
  if (weapon !== null) {
    const byPiece = ITEMS[weapon].keeping === "piece-by-piece";
    held = {
      ...character,
      gear: { ...character.gear, mainHand: weapon },
      gearPieces: {
        ...character.gearPieces,
        mainHand: byPiece ? pieceOf(weapon) : null,
      },
      backpack: { ...character.backpack, [weapon]: spares },
      backpackPieces: byPiece
        ? Array.from({ length: spares }, () => pieceOf(weapon))
        : [],
    };
  }
  if (run.body.health !== START_HEALTH)
    throw new Error("the run does not start at full health");
  const result = resolveCombat({ ...run, character: held }, creatureId, rules);
  return {
    won: result.outcome === "creatureDefeated",
    outcome: result.outcome,
    lost: START_HEALTH - result.characterHealth,
  };
}

const points = SKILLS.dodging.thresholds.length;
const spent = (branch, ranks) =>
  BRANCHES[branch].costs.slice(0, ranks).reduce((sum, cost) => sum + cost, 0);

/** Every layout of „Zwinny odskok” and „Kontra” the points of the dodge tree buy, with `ranks` ranks. */
function dodgeLayouts(ranks) {
  const layouts = [];
  for (let agile = 0; agile <= BRANCHES.agileDodge.costs.length; agile += 1) {
    const counter = ranks - agile;
    if (counter < 0 || counter > BRANCHES.counter.costs.length) continue;
    if (spent("agileDodge", agile) + spent("counter", counter) > points)
      continue;
    layouts.push({ agile, counter });
  }
  return layouts;
}

/** Every split of `ranks` ranks between „Mocniejszy cios” and „Parowanie”, whatever their prices. */
function weaponSplits(ranks) {
  const splits = [];
  for (let strong = 0; strong <= ranks; strong += 1) {
    const parry = ranks - strong;
    if (strong > BRANCHES.strongerStrike.costs.length) continue;
    if (parry > BRANCHES.parry.costs.length) continue;
    splits.push({ strong, parry });
  }
  return splits;
}

const least = (rows) =>
  rows.filter((row) => row.won).sort((a, b) => a.lost - b.lost)[0] ?? null;

const describeLoss = (row) =>
  row.won
    ? String(row.lost)
    : row.outcome === "characterDied"
      ? "ginie"
      : `nie pokonuje (traci ${row.lost})`;

let maxRanks = 0;
while (dodgeLayouts(maxRanks + 1).length > 0) maxRanks += 1;

const numbers = (id) =>
  `${BRANCHES[id].name}: ${BRANCHES[id].costs.length} st., ceny ${BRANCHES[id].costs.join(", ")}, od poziomu ${BRANCHES[id].tier}`;
console.log(
  `Liczby: ${numbers("agileDodge")}; ${numbers("counter")}, ${BRANCHES.counter.effect.amount} obrażenia na stopień; progi Uniku ${SKILLS.dodging.thresholds.join(", ")} (${points} punkty).`,
);
console.log(
  `Największa liczba stopni strony „Odskocz”: ${maxRanks}. Broń z danych: ${weapons.map((id) => `${ITEMS[id].name} ${ITEMS[id].weapon.damage}`).join(", ")}.\n`,
);
console.log(
  `Strata zdrowia (ze ${START_HEALTH}), bez tarczy. Z = stopnie „Zwinnego odskoku”, K = „Kontry”; przy broni M = „Mocniejszy cios”, P = „Parowanie” (podział, który traci najmniej).\n`,
);
console.log(
  `| Stworzenie | Stopnie | Sam „Odskocz” (każdy układ) | ${weapons.map((id) => ITEMS[id].name).join(" | ")} | Najlepsza broń | Warunek |`,
);
console.log(`|${"---|".repeat(weapons.length + 5)}`);

const failures = [];
const differences = [];
for (const creatureId of Object.keys(CREATURES)) {
  for (let ranks = 1; ranks <= maxRanks; ranks += 1) {
    const dodge = dodgeLayouts(ranks).map((layout) => ({
      ...layout,
      ...fight(creatureId, program({ kind: "dodge" }), {
        dodging: {
          practice: 1000,
          ranks: { agileDodge: layout.agile, counter: layout.counter },
        },
      }),
    }));
    const armed = (spares) =>
      weapons.map((weapon) => {
        const rows = weaponSplits(ranks).map((split) => ({
          weapon,
          ...split,
          ...fight(
            creatureId,
            program({ kind: "strike", item: weapon }),
            {
              oneHandedCombat: {
                practice: 1000,
                ranks: { strongerStrike: split.strong, parry: split.parry },
              },
            },
            weapon,
            spares,
          ),
        }));
        return least(rows) ?? rows.sort((a, b) => a.lost - b.lost)[0];
      });
    const stocked = armed(SPARES);
    const best = least(stocked);
    const single = least(armed(0));
    if (best?.lost !== single?.lost)
      differences.push(`${creatureId}, ${ranks}: ${best?.lost}/${single?.lost}`);
    const dodgeBest = least(dodge);
    const holds =
      dodgeBest === null || (best !== null && dodgeBest.lost > best.lost);
    if (!holds) failures.push(`${creatureId}, ${ranks}`);
    const dodgeCell = dodge
      .map((row) => `Z${row.agile}+K${row.counter}: ${describeLoss(row)}`)
      .join("; ");
    const weaponCells = stocked.map((row) =>
      row.won
        ? `${row.lost} (M${row.strong}+P${row.parry})`
        : describeLoss(row),
    );
    const bestCell = best
      ? `${ITEMS[best.weapon].name} ${best.lost}`
      : "żadna nie pokonuje";
    console.log(
      `| ${CREATURES[creatureId].name} | ${ranks} | ${dodgeCell} | ${weaponCells.join(" | ")} | ${bestCell} | ${holds ? "trzyma" : "ZŁAMANY"} |`,
    );
  }
}

console.log(
  `\nStrata najlepszej broni przy jednej sztuce bez zapasu a przy zapasie ${SPARES} sztuk w plecaku: ${differences.length === 0 ? "ta sama w każdym wierszu" : differences.join("; ")}.`,
);
console.log(
  failures.length === 0
    ? "Warunek trzyma się w każdym wierszu."
    : `Warunek złamany: ${failures.join("; ")}.`,
);
process.exitCode = failures.length === 0 ? 0 : 1;
