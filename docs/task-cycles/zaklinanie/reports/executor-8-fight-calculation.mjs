// Fights of the built game that show each power of an enchanted weapon has its place (D-791).
// Run from the root of the repository after `npm run build`:
//   node <path to this file> > table.md
// The powers are put into the pieces by `enchanted()` of the game, so their numbers are the game's.
// Standard output is the table and the checks in Polish; the exit code is 1 where a check fails.
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const load = (file) =>
  import(pathToFileURL(resolve("dist/browser/sim", file)).href);
const { MAPS } = await load("data/maps.js");
const { CREATURES } = await load("data/creatures.js");
const { ENCHANTING_PIECE } = await load("data/enchanting.js");
const { enchanted } = await load("enchanting.js");
const { resolveCombat } = await load("combat.js");
const { pieceOfKind } = await load("pieces.js");
const { newMapRun } = await load("run.js");
const { programFromRules } = await import(
  pathToFileURL(resolve("tests/sim/program-fixture.mjs")).href
);

const WEAPONS = ["club", "stoneKnife", "spear", "fangKnife"];
const WEAPON_NAMES = {
  club: "tłuk",
  stoneKnife: "kamienny nóż",
  spear: "włócznia",
  fangKnife: "nóż z kła",
};
const FOES = ["wolf", "fox", "bear"];
// Above the 100 of a full character, so that a loss that means a lost fight is still counted whole.
const HEALTH = 1000;
const FULL = 100;
const ALWAYS = { kind: "always" };
const WHOLE_FLAME = {
  enchanting: { practice: 1000, ranks: { strongerWeaponFlame: 2 } },
};
const PARRY = { oneHandedCombat: { practice: 1000, ranks: { parry: 2 } } };
const ACTION_OF = {
  flame: "enchantFlame",
  ember: "enchantEmber",
  frost: "enchantFrost",
};

/** A new piece of the middle numbers of its kind, with the power a mage of `mageSkills` puts in. */
function weaponPiece(item, power, mageSkills = {}) {
  const piece = pieceOfKind(item);
  if (power === null) return piece;
  const made = enchanted(
    {
      gear: { mainHand: item },
      gearPieces: { mainHand: piece },
      backpack: { [ENCHANTING_PIECE.item]: ENCHANTING_PIECE.count },
      skills: mageSkills,
    },
    { kind: ACTION_OF[power], item },
  );
  if (made === null) throw new Error(`cannot enchant ${item} with ${power}`);
  return made.gearPieces.mainHand;
}

/** A fight of a character with the piece in the main hand, no shield and only the rules given. */
function fight(piece, creature, { rules, skills = {}, natureEnergy = 0 } = {}) {
  const program = programFromRules(
    ...(rules ?? [
      { condition: ALWAYS, action: { kind: "strike", item: piece.kind } },
    ]),
  );
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills, hasNatureEnergy: natureEnergy > 0 },
  );
  const character = {
    ...run.character,
    gear: { ...run.character.gear, mainHand: piece.kind, secondHand: null },
    gearPieces: {
      ...run.character.gearPieces,
      mainHand: piece,
      secondHand: null,
    },
  };
  return resolveCombat(
    {
      ...run,
      character,
      natureEnergy,
      body: { ...run.body, health: HEALTH },
    },
    creature,
    program,
  );
}

const COLUMNS = [
  ["none", null, {}],
  ["flame", "flame", {}],
  ["flame6", "flame", WHOLE_FLAME],
  ["ember", "ember", {}],
  ["frost", "frost", {}],
];

const pairs = [];
for (const item of WEAPONS)
  for (const creature of FOES) {
    const cells = {};
    for (const [column, power, mageSkills] of COLUMNS) {
      const piece = weaponPiece(item, power, mageSkills);
      const result = fight(piece, creature);
      if (result.outcome !== "creatureDefeated")
        throw new Error(`${item}/${creature}/${column}: ${result.outcome}`);
      cells[column] = {
        value: piece.enchantment?.value,
        loss: HEALTH - result.characterHealth,
        turns: result.exchanges.length,
        // A creature strike in a turn after that of the first blow (the creature acts first).
        strikesLater: result.exchanges
          .slice(1)
          .some((turn) => turn.creatureAction?.kind === "strike"),
      };
    }
    pairs.push({ item, creature, cells });
  }

const name = ({ item, creature }) =>
  `${WEAPON_NAMES[item]} na: ${CREATURES[creature].name}`;
const out = [];
const failures = [];
const check = (label, passed, detail) => {
  out.push(`- ${label}: ${passed ? "TAK" : "NIE"}. ${detail}`);
  if (!passed) failures.push(label);
};

const value = (column) => pairs[0].cells[column].value;
out.push(
  "Zdrowie, które traci postać bez gałęzi, bijąc samą bronią o środkowych liczbach swojego rodzaju, " +
    "i liczba tur walki. Stworzenie zaczyna. Liczby z kodu gry, nie z modelu. " +
    `Strata ${FULL} i więcej to przegrana walka postaci z pełnym zdrowiem (oznaczona gwiazdką), liczona tu do końca dla porównania.`,
  "",
  `| Broń, obrażenia | Stworzenie | Bez mocy | Płomyk ${value("flame")} | Płomyk ${value("flame6")} (cała gałąź) | Żar ${value("ember")} × 4 | Szron, ${value("frost")} tura |`,
  "|---|---|---|---|---|---|---|",
);
for (const pair of pairs) {
  const shown = COLUMNS.map(([column]) => {
    const { loss, turns } = pair.cells[column];
    return `${loss}${loss >= FULL ? "*" : ""} (${turns} t.)`;
  });
  out.push(
    `| ${WEAPON_NAMES[pair.item]}, ${pieceOfKind(pair.item).numbers.damage} | ${CREATURES[pair.creature].name} | ${shown.join(" | ")} |`,
  );
}
out.push("", "Sprawdzenia:", "");

// (1) ember and frost each have a pair where the loss is below that of the other and of the flame.
for (const [own, other, label] of [
  ["ember", "frost", "Żar"],
  ["frost", "ember", "Szron"],
]) {
  const won = pairs.filter(
    ({ cells }) =>
      cells[own].loss < cells[other].loss &&
      cells[own].loss < cells.flame.loss,
  );
  check(
    `1. ${label} ma swoje miejsce`,
    won.length > 0,
    `Najlepszy w parach: ${won.map(name).join(", ") || "żadnej"}.`,
  );
}

// (2) the flame lowers the loss wherever the creature strikes later, and is never better than frost.
for (const column of ["flame", "flame6"]) {
  const later = pairs.filter(({ cells }) => cells.none.strikesLater);
  const helped = later.filter(
    ({ cells }) => cells[column].loss < cells.none.loss,
  );
  check(
    `2. Płomyk ${value(column)} zmniejsza stratę`,
    later.length > 0 && helped.length === later.length,
    `W ${helped.length} z ${later.length} par, w których stworzenie bije po pierwszym ciosie.`,
  );
  const better = pairs.filter(
    ({ cells }) => cells[column].loss < cells.frost.loss,
  );
  check(
    `2. Płomyk ${value(column)} nigdzie nie jest lepszy od szronu`,
    better.length === 0,
    `Pary, w których jest lepszy: ${better.map(name).join(", ") || "żadna"}.`,
  );
}

// (3) with „Parowanie” of 4 and no shield, the blow of the wolf under the flame takes at least 1.
for (const mageSkills of [{}, WHOLE_FLAME]) {
  const seen = WEAPONS.map((item) => {
    const piece = weaponPiece(item, "flame", mageSkills);
    const result = fight(piece, "wolf", { skills: PARRY });
    const acted = result.exchanges.findIndex(
      (turn) => turn.characterAction?.power === "flame",
    );
    const next = result.exchanges
      .slice(acted + 1)
      .find((turn) => turn.creatureAction?.kind === "strike");
    if (acted < 0 || !next) throw new Error(`no blow under the flame: ${item}`);
    return {
      item,
      under: next.creatureAction.damage,
      value: piece.enchantment.value,
    };
  });
  check(
    `3. „Parowanie” 4 i płomyk ${seen[0].value}, bez tarczy: cios wilka zabiera co najmniej 1`,
    seen.every(({ under }) => under >= 1),
    seen
      .map(({ item, under }) => `${WEAPON_NAMES[item]}: ${under}`)
      .join(", ") + ".",
  );
}

// (4) after „Zawierucha” the frost of a weapon takes a third turn of the bear right after the two.
{
  const seen = WEAPONS.map((item) => {
    const result = fight(weaponPiece(item, "frost"), "bear", {
      natureEnergy: 30,
      rules: [
        { condition: ALWAYS, action: { kind: "gale" } },
        { condition: ALWAYS, action: { kind: "strike", item } },
      ],
    });
    const parts = result.exchanges
      .slice(0, 5)
      .map((turn) =>
        turn.creatureAction.kind === "strike"
          ? String(turn.creatureAction.damage)
          : "stracona",
      );
    const frostTurn = result.exchanges.findIndex(
      (turn) => turn.characterAction?.power === "frost",
    );
    return { item, parts, frostTurn };
  });
  const strike = String(CREATURES.bear.strikeDamage);
  check(
    "4. Po „Zawierusze” szron z broni zabiera niedźwiedziowi trzecią turę z rzędu",
    seen.every(
      ({ parts, frostTurn }) =>
        frostTurn === 2 &&
        parts.join() ===
          [strike, "stracona", "stracona", "stracona", strike].join(),
    ),
    seen
      .map(
        ({ item, parts }) => `${WEAPON_NAMES[item]}: ${parts.join(", ")}`,
      )
      .join("; ") + ".",
  );
}

console.log(out.join("\n"));
process.exitCode = failures.length === 0 ? 0 : 1;
