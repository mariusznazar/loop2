// Writes one variant file of the screening per patch of Martwa strefa given below, and the list of
// their names. usage: node variants.mjs <dir> <round>
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const wolf = (chancePerMinute, cooldownMinutes) => ({
  attackers: [{ id: "wolf", chancePerMinute, cooldownMinutes }],
});
const quiet = (m) => [`cooldown-${m}`, wolf(0.03, m)];
const chance = (c) => [`chance-${c}`, wolf(c, 29)];
const streak = (s) => [`streak-${s}`, { solving: { streak: s } }];
const attacks = (n) => [`attacks-${n}`, { solving: { defeatedAttacks: n } }];

const ROUNDS = {
  a: [
    ["base", {}],
    quiet(28),
    quiet(27),
    quiet(26),
    chance(0.031),
    chance(0.032),
    chance(0.033),
    streak(541),
    streak(545),
    streak(550),
    streak(560),
    streak(570),
    attacks(4),
    attacks(6),
    attacks(7),
    attacks(8),
    attacks(9),
  ],
};

const [dir, round, extra] = process.argv.slice(2);
mkdirSync(dir, { recursive: true });
const list = extra
  ? JSON.parse(extra).map(([kind, value]) => ({ quiet, chance, streak, attacks })[kind](value))
  : ROUNDS[round];
for (const [name, patch] of list)
  writeFileSync(join(dir, `${name}.json`), JSON.stringify({ name, patch }));
console.log(list.map(([name]) => name).join("\n"));
