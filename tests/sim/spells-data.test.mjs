import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS, ACTION_GROUPS } from "../../dist/browser/sim/data/actions.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";

const SPELLS = ["wrap", "spark", "gust", "gale", "sense", "renew"];

test("the eight spells stand in the data with their labels, prices and times", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  assert.deepEqual(
    SPELLS.map((id) => ACTIONS[id]?.label),
    ["Otul", "Iskra", "Podmuch", "Zawierucha", "Wyczuj", "Odnów"],
  );
  assert.deepEqual(
    { ...pick(ACTIONS.wrap, ["group", "status", "minutes", "natureEnergy"]) },
    { group: "spells", status: "Otula", minutes: 5, natureEnergy: 25 },
  );
  assert.deepEqual(pick(ACTIONS.spark, ["group", "minutes", "natureEnergy"]), {
    group: "combat",
    minutes: null,
    natureEnergy: 10,
  });
  assert.deepEqual(pick(ACTIONS.gust, ["group", "minutes", "natureEnergy"]), {
    group: "combat",
    minutes: null,
    natureEnergy: 20,
  });
  assert.deepEqual(pick(ACTIONS.gale, ["group", "minutes", "natureEnergy"]), {
    group: "combat",
    minutes: null,
    natureEnergy: 30,
  });
  assert.deepEqual(pick(ACTIONS.sense, ["group", "minutes", "natureEnergy"]), {
    group: "spells",
    minutes: 5,
    natureEnergy: 10,
  });
  assert.deepEqual(pick(ACTIONS.renew, ["group", "minutes", "natureEnergy"]), {
    group: "spells",
    minutes: 10,
    natureEnergy: 15,
  });
  assert.deepEqual(
    ["ember", "frost"].map((id) => [
      ACTIONS[id].label,
      pick(ACTIONS[id], ["group", "minutes", "natureEnergy"]),
    ]),
    [
      ["Żar", { group: "combat", minutes: null, natureEnergy: 15 }],
      ["Szron", { group: "combat", minutes: null, natureEnergy: 25 }],
    ],
  );
});

test("each spell has its icon and the title its game-icons.net page gives", () => {
  assert.deepEqual(
    [...SPELLS, "ember", "frost"].map((id) => [
      ACTIONS[id].icon,
      ACTIONS[id].iconTitle,
    ]),
    [
      ["heat-haze", "Heat haze icon"],
      ["spark-spirit", "Spark spirit icon"],
      ["wind-slap", "Wind slap icon"],
      ["whirlwind", "Whirlwind icon"],
      ["radar-sweep", "Radar sweep icon"],
      ["glowing-hands", "Glowing hands icon"],
      ["burning-embers", "Burning embers icon"],
      ["frozen-orb", "Frozen orb icon"],
    ],
  );
});

test("the five actions name their own icon file and the title its game-icons.net page gives", () => {
  assert.deepEqual(
    [
      "dismantleCampfire",
      "kickPaw",
      "greatRenewal",
      "throwWeapon",
      "summon",
    ].map((id) => [ACTIONS[id].icon, ACTIONS[id].iconTitle]),
    [
      ["crowbar", "Crowbar icon"],
      ["foot-trip", "Foot trip icon"],
      ["anvil-impact", "Anvil impact icon"],
      ["thrown-knife", "Thrown knife icon"],
      ["magnet", "Magnet icon"],
    ],
  );
});

test("each spell is revealed by the event of its row in To do 9", () => {
  // decision: D-143 "The first attack of any creature brings the spells „Iskra” and „Podmuch” into the Understanding as well."
  // decision: D-121 "The first attack of the bear brings the bear and the spells „Żar” and „Szron”, beside what the first attack of any creature brings (D-143)."
  assert.deepEqual(ACTIONS.wrap.revealedBy, { kind: "chilled" });
  assert.deepEqual(ACTIONS.sense.revealedBy, { kind: "explored" });
  assert.deepEqual(ACTIONS.spark.revealedBy, { kind: "attackedByAny" });
  assert.deepEqual(ACTIONS.gust.revealedBy, { kind: "attackedByAny" });
  for (const id of ["ember", "frost"])
    assert.deepEqual(
      ACTIONS[id].revealedBy,
      { kind: "attacked", creature: "bear" },
      id,
    );
  assert.deepEqual(ACTIONS.renew.revealedBy, { kind: "crafted", item: "club" });
  assert.deepEqual(ACTIONS.gale.revealedBy, {
    kind: "treeDiscovered",
    skill: "gustSpell",
  });
});

test("Odnów takes the targets of the mark of repair, as Napraw does", () => {
  assert.deepEqual(ACTIONS.renew.itemTargets, { property: "repair" });
  assert.deepEqual(ACTIONS.repair.itemTargets, { property: "repair" });
  assert.equal(ACTIONS.wrap.itemTargets, undefined);
  assert.equal(ACTIONS.sense.itemTargets, undefined);
});

test("the five spells of combat each carry their combat effect and no minutes", () => {
  // decision: D-582 "The mage uses the spells „Żar” and „Szron” in combat as well, each with no target: „Żar” sets the creature burning, taking a base 3 of its health a turn for a base 4 of its turns"
  // decision: D-144 "The mage uses the spells „Iskra”, „Podmuch” and „Zawierucha” in combat as well"
  assert.deepEqual(ACTIONS.spark.combat, { damage: 6 });
  assert.deepEqual(ACTIONS.gust.combat, { endsInFlight: true });
  assert.deepEqual(ACTIONS.gale.combat, {
    leaves: { kind: "stun", turns: 2, recast: "refreshes" },
  });
  assert.deepEqual(ACTIONS.ember.combat, {
    leaves: { kind: "burn", turns: 4, damage: 3, recast: "refused" },
  });
  assert.deepEqual(ACTIONS.frost.combat, {
    leaves: { kind: "slow", turns: 2, recast: "refused" },
  });
  assert.deepEqual(ACTIONS.kick.combat, { damage: 3 });
  for (const id of ["wrap", "sense", "renew"])
    assert.equal(ACTIONS[id].combat, undefined, id);
});

test("the spells' status words read as the combat record and the pick need them", () => {
  // decision: D-144 "The mage uses the spells „Iskra”, „Podmuch” and „Zawierucha” in combat as well"
  assert.deepEqual(
    ["spark", "gust", "gale", "ember", "frost"].map((id) => ACTIONS[id].status),
    [
      "Rzuca iskrę",
      "Rzuca podmuch",
      "Rzuca zawieruchę",
      "Rzuca żar",
      "Rzuca szron",
    ],
  );
  assert.equal(ACTIONS.sense.status, "Wyczuwa");
  assert.equal(ACTIONS.renew.status, "Odnawia");
});

test("the group Czary is the seventh, after Wytwarzanie, and holds the three ordinary spells with the two that branches open and the four enchantings, last", () => {
  // decision: D-290 "„Rozbierz — ognisko” stands last in Ogień, „Rzuć” right after „Uderz” and „Kopnij w łapę” right after „Kopnij” in Walka, „Przywołaj” right after „Wyczuj” and „Wielka odnowa” right after „Odnów” in Czary"
  // decision: D-290 "The pick of an action sets the actions in seven named groups"
  assert.deepEqual(Object.keys(ACTION_GROUPS), [
    "move",
    "gather",
    "fire",
    "food",
    "combat",
    "crafting",
    "spells",
  ]);
  assert.equal(ACTION_GROUPS.spells.label, "Czary");
  assert.deepEqual(
    Object.keys(ACTIONS).filter((id) => ACTIONS[id].group === "spells"),
    [
      "wrap",
      "sense",
      "summon",
      "renew",
      "greatRenewal",
      "enchantFlame",
      "enchantEmber",
      "enchantFrost",
      "enchantWarmth",
    ],
  );
});

test("the combat spells stand in Walka after Odskocz and before Ucisk and Opatrz, Załóż last", () => {
  // decision: D-290 "„Rozbierz — ognisko” stands last in Ogień, „Rzuć” right after „Uderz” and „Kopnij w łapę” right after „Kopnij” in Walka, „Przywołaj” right after „Wyczuj” and „Wielka odnowa” right after „Odnów” in Czary"
  // decision: D-290 "The pick of an action sets the actions in seven named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Odłup”, „Rozłup”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Zasil”; Żywność — „Zjedz”; Walka — „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron”, „Ucisk”, „Opatrz”, „Załóż”; Wytwarzanie — „Wytwórz”, „Napraw”"
  assert.deepEqual(
    Object.keys(ACTIONS).filter((id) => ACTIONS[id].group === "combat"),
    [
      "strike",
      "throwWeapon",
      "kick",
      "kickPaw",
      "dodge",
      "spark",
      "gust",
      "gale",
      "ember",
      "frost",
      "pressure",
      "tend",
      "equip",
    ],
  );
});

test("the seven spell trees stand after „Płomyk” and before „Zaklinanie przedmiotów”, which is the last of the mage's, with their thresholds and pairs", () => {
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  const ids = Object.keys(SKILLS);
  const spellTrees = [
    "wrapSpell",
    "sparkSpell",
    "gustSpell",
    "senseSpell",
    "renewSpell",
    "emberSpell",
    "frostSpell",
  ];
  assert.deepEqual(ids.slice(-9, -2), spellTrees);
  assert.equal(ids.at(-2), "enchanting");
  // The cook's tree „Gotowanie” (D-1022) stands after the trees of all three archetypes.
  assert.equal(ids.at(-1), "cooking");
  // The character skills of D-495, the trees of the craftsman „Krzesanie ognia” (D-560),
  // „Wydobycie” (D-953) and „Praca przy piecu” (D-995) among them.
  assert.equal(ids.length, 24);
  assert.deepEqual(
    spellTrees.map((id) => [SKILLS[id].name, SKILLS[id].thresholds]),
    [
      ["Rzucanie czaru Otulina", [5, 15, 35, 80, 140, 220]],
      ["Rzucanie czaru Iskra", [10, 30, 70, 130, 220]],
      ["Rzucanie czaru Podmuch", [5, 15, 30, 55, 90]],
      ["Rzucanie czaru Wyczucie", [10, 30, 70, 130, 220, 340, 500, 710]],
      ["Rzucanie czaru Odnowa", [5, 15, 35, 80, 140, 220, 325]],
      ["Rzucanie czaru Żar", [5, 15, 30, 55, 90]],
      ["Rzucanie czaru Szron", [5, 15, 30, 55, 90]],
    ],
  );
  assert.deepEqual(SKILLS.gustSpell.grownBy, [
    { action: "gust" },
    { action: "gale" },
  ]);
  assert.deepEqual(SKILLS.wrapSpell.grownBy, [{ action: "wrap" }]);
  assert.deepEqual(SKILLS.renewSpell.grownBy, [
    { action: "renew" },
    { action: "greatRenewal" },
  ]);
  assert.deepEqual(SKILLS.emberSpell.grownBy, [{ action: "ember" }]);
  assert.deepEqual(SKILLS.frostSpell.grownBy, [{ action: "frost" }]);
});

test("the seven trees are among the elemental mage's predispositions, after the others, and „Zaklinanie przedmiotów” is the last of them", () => {
  // decision: D-150 "„Żar” grows „Rzucanie czaru Żar” and „Szron” grows „Rzucanie czaru Szron”, both trees standing among the elemental mage’s predispositions."
  // decision: D-150 "„Iskra” grows „Rzucanie czaru Iskra”, „Podmuch” grows „Rzucanie czaru Podmuch”, and „Zawierucha”, which a branch of that tree opens, grows „Rzucanie czaru Podmuch” as well, both trees standing among the elemental mage’s predispositions"
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  assert.deepEqual(ARCHETYPES.elementalMage.predispositions.slice(-8), [
    "wrapSpell",
    "sparkSpell",
    "gustSpell",
    "senseSpell",
    "renewSpell",
    "emberSpell",
    "frostSpell",
    "enchanting",
  ]);
});

test("the branches of the spell trees keep their names, prices and descriptions", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // decision: D-581 "Each rank of a branch below gives the effect named, and the ranks of a branch cost the points listed, in order"
  const expected = [
    [
      "longerWrap",
      "wrapSpell",
      "Dłuższa otulina",
      [1, 1],
      "Otulina trwa dłużej niż zwykłe 60 min",
    ],
    [
      "cheaperWrap",
      "wrapSpell",
      "Tańsza otulina",
      [1, 1],
      "Otul kosztuje mniej energii natury",
    ],
    [
      "secondSkin",
      "wrapSpell",
      "Druga skóra",
      [3],
      "Otulina nie mija z czasem, pęka po 3 ciosach",
    ],
    [
      "strongerSpark",
      "sparkSpell",
      "Mocniejsza iskra",
      [1, 1, 1],
      "Większe obrażenia Iskrą",
    ],
    [
      "firstBlow",
      "sparkSpell",
      "Rozbłysk",
      [3],
      "Pierwszy cios starcia zawsze należy do postaci, także napadniętej",
    ],
    [
      "galeOpening",
      "gustSpell",
      "Zawierucha",
      [3],
      "Odbiera stworzeniu dwie najbliższe tury, a starcie trwa",
    ],
    [
      "furtherSense",
      "senseSpell",
      "Dalsze wyczucie",
      [1, 2],
      "Wyczucie sięga dalej",
    ],
    [
      "widerSense",
      "senseSpell",
      "Szersze wyczucie",
      [1, 2],
      "Więcej pól odsłoniętych jednym Wyczuciem",
    ],
    [
      "deeperRenew",
      "renewSpell",
      "Głębsza odnowa",
      [1, 1, 1],
      "Odnowa cofa więcej ciosów zużycia",
    ],
    [
      "cheaperFlame",
      "flameSpell",
      "Tańszy płomyk",
      [1, 1],
      "Zapalanie kosztuje mniej energii natury",
    ],
    [
      "cheaperSpark",
      "sparkSpell",
      "Tańsza iskra",
      [1, 1],
      "Iskra kosztuje mniej energii natury",
    ],
    [
      "cheaperGust",
      "gustSpell",
      "Tańszy podmuch",
      [1, 1],
      "Podmuch kosztuje mniej energii natury",
    ],
    [
      "cheaperGale",
      "gustSpell",
      "Tańsza zawierucha",
      [1, 2],
      "Zawierucha kosztuje mniej energii natury",
    ],
    [
      "cheaperSense",
      "senseSpell",
      "Tańsze wyczucie",
      [1, 2],
      "Wyczucie kosztuje mniej energii natury",
    ],
    [
      "enduringWrap",
      "wrapSpell",
      "Trwała otulina",
      [2],
      "Otulina trwa jeszcze dłużej",
    ],
    [
      "quickRenew",
      "renewSpell",
      "Szybka odnowa",
      [2, 3],
      "Krótsze rzucanie Odnowy",
    ],
    [
      "strongerEmber",
      "emberSpell",
      "Mocniejszy żar",
      [1, 1],
      "Żar parzy mocniej",
    ],
    ["longerEmber", "emberSpell", "Dłuższy żar", [1, 2], "Żar tli się dłużej"],
    ["emberFeeding", "emberSpell", "Podsycenie", [3], "Iskra podsyca żar"],
    [
      "cheaperFrost",
      "frostSpell",
      "Tańszy szron",
      [1, 1],
      "Szron kosztuje mniej energii natury",
    ],
    [
      "longerFrost",
      "frostSpell",
      "Dłuższy szron",
      [1, 2],
      "Szron trzyma dłużej",
    ],
    [
      "brittleIce",
      "frostSpell",
      "Kruchy lód",
      [3],
      "Iskra mocniej rani spowolnione stworzenie",
    ],
  ];
  for (const [id, skill, name, costs, description] of expected) {
    assert.equal(BRANCHES[id].skill, skill, id);
    assert.equal(BRANCHES[id].name, name, id);
    assert.deepEqual(BRANCHES[id].costs, costs, id);
    assert.equal(BRANCHES[id].description, description, id);
  }
});

test("the numeric branches carry their unit and preview, the others none", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  const previews = {
    longerWrap: { base: 0, step: 20, unit: "min dłużej" },
    cheaperWrap: { base: 25, step: -5, unit: "energii natury" },
    strongerSpark: {
      base: 6,
      step: 2,
      unit: { one: "obrażenie", few: "obrażenia", many: "obrażeń" },
    },
    furtherSense: {
      base: 2,
      step: 1,
      unit: { one: "krok", few: "kroki", many: "kroków" },
    },
    widerSense: { base: 1, step: 1, unit: "szt." },
    cheaperFlame: { base: 10, step: -3, unit: "energii natury" },
    cheaperSpark: { base: 10, step: -3, unit: "energii natury" },
    cheaperGust: { base: 20, step: -5, unit: "energii natury" },
    cheaperGale: { base: 30, step: -5, unit: "energii natury" },
    cheaperSense: { base: 10, step: -3, unit: "energii natury" },
    deeperRenew: {
      base: 4,
      step: 2,
      unit: { one: "cios", few: "ciosy", many: "ciosów" },
    },
    enduringWrap: { base: 0, step: 30, unit: "min dłużej" },
    quickRenew: { base: 10, step: -3, unit: "min", minimum: 1 },
    strongerEmber: {
      base: 3,
      step: 1,
      unit: { one: "obrażenie", few: "obrażenia", many: "obrażeń" },
    },
    longerEmber: {
      base: 4,
      step: 1,
      unit: { one: "tura", few: "tury", many: "tur" },
    },
    cheaperFrost: { base: 25, step: -5, unit: "energii natury" },
    longerFrost: {
      base: 2,
      step: 2,
      unit: { one: "tura", few: "tury", many: "tur" },
    },
  };
  for (const id of Object.keys(previews))
    assert.deepEqual(BRANCHES[id].preview, previews[id], id);
  for (const id of [
    "secondSkin",
    "firstBlow",
    "galeOpening",
    "emberFeeding",
    "brittleIce",
  ])
    assert.equal(BRANCHES[id].preview, undefined, id);
});

// Catches a unit given in its three forms for a preview whose values are not whole numbers, for which
// the Polish forms of the count do not hold (0,05 stands with the genitive), and a form left empty.
test("a preview whose unit has the forms of a count holds whole numbers and three non-empty forms", () => {
  // decision: D-199 "A unit after a number that inflects takes its Polish form by the value shown, „1 cios”, „4 ciosy”, „6 ciosów”, „3 obrażenia”, „5 obrażeń”, the forms standing in the data of the branch"
  let withForms = 0;
  for (const [id, { preview }] of Object.entries(BRANCHES)) {
    if (preview === undefined || typeof preview.unit === "string") continue;
    withForms += 1;
    assert.deepEqual(Object.keys(preview.unit), ["one", "few", "many"], id);
    for (const form of Object.values(preview.unit))
      assert.notEqual(form.trim(), "", `${id} has an empty form`);
    assert.ok(Number.isInteger(preview.base), `${id} base is whole`);
    assert.ok(Number.isInteger(preview.step), `${id} step is whole`);
  }
  // The ten of the fighting and spell branches, and the three of the making that name a count of their
  // own: „Ostra krawędź”, „Wytrzymałe narzędzia” and „Mocna tarcza” (D-562). The
  // three of „Żar” and „Szron” that count damage or turns (D-581). The one of „Mocniejszy płomyk”,
  // which counts the damage it takes off (D-793).
  // The one of „Lekka ręka”, which counts the uses of the pickaxe (D-954).
  // The one of „Hartowanie”, which counts the blows of the sword (D-995).
  assert.equal(withForms, 19, "the inflecting units of the data");
});

test("the branch effects of the spells: damage, the opening of Odnów and Zawierucha, and the new kinds", () => {
  assert.deepEqual(BRANCHES.strongerSpark.effect, {
    kind: "damage",
    actions: ["spark"],
    amount: 2,
  });
  assert.deepEqual(BRANCHES.galeOpening.effect, {
    kind: "action",
    action: "gale",
  });
  assert.deepEqual(BRANCHES.longerWrap.effect, {
    kind: "wrapMinutes",
    amount: 20,
  });
  assert.deepEqual(BRANCHES.cheaperWrap.effect, {
    kind: "wrapEnergy",
    amount: 5,
  });
  assert.deepEqual(BRANCHES.secondSkin.effect, {
    kind: "lastingWrap",
    blows: 3,
  });
  assert.deepEqual(BRANCHES.firstBlow.effect, { kind: "firstStrike" });
  assert.deepEqual(BRANCHES.furtherSense.effect, {
    kind: "senseRadius",
    amount: 1,
  });
  assert.deepEqual(BRANCHES.widerSense.effect, {
    kind: "senseTiles",
    amount: 1,
  });
  assert.deepEqual(BRANCHES.deeperRenew.effect, {
    kind: "renewBlows",
    amount: 2,
  });
  // decision: D-581 "Each rank of a branch below gives the effect named, and the ranks of a branch cost the points listed, in order: „Mocniejszy żar” +1 damage of the burning a turn, prices 1, 1"
  assert.deepEqual(
    [
      "strongerEmber",
      "longerEmber",
      "emberFeeding",
      "cheaperFrost",
      "longerFrost",
      "brittleIce",
    ].map((id) => BRANCHES[id].effect),
    [
      { kind: "burnDamage", amount: 1 },
      { kind: "burnTurns", amount: 1 },
      { kind: "burnFeed", actions: ["spark"], amount: 1 },
      { kind: "spellEnergy", actions: ["frost"], amount: 5 },
      { kind: "slowTurns", amount: 2 },
      { kind: "slowedDamage", actions: ["spark"], amount: 3 },
    ],
  );
});

test("the numbers the later code reads are in the data, and the previews agree with them", () => {
  // decision: D-379 "These numbers stand in the data of the character skills (D-18)"
  assert.equal(ACTIONS.wrap.spell.lastingMinutes, 60);
  assert.equal(ACTIONS.sense.spell.radius, 2);
  assert.equal(ACTIONS.sense.spell.tiles, 1);
  assert.equal(ACTIONS.renew.spell.blows, 4);
  // „Dłuższa otulina” previews its change alone, and its description names the minutes it adds to.
  assert.ok(
    BRANCHES.longerWrap.description.includes(
      `${ACTIONS.wrap.spell.lastingMinutes} min`,
    ),
  );
  assert.equal(BRANCHES.cheaperWrap.preview.base, ACTIONS.wrap.natureEnergy);
  assert.equal(
    BRANCHES.strongerSpark.preview.base,
    ACTIONS.spark.combat.damage,
  );
  assert.equal(BRANCHES.furtherSense.preview.base, ACTIONS.sense.spell.radius);
  assert.equal(BRANCHES.widerSense.preview.base, ACTIONS.sense.spell.tiles);
  assert.equal(BRANCHES.deeperRenew.preview.base, ACTIONS.renew.spell.blows);
  assert.equal(BRANCHES.secondSkin.effect.blows, 3);
  assert.equal(
    BRANCHES.strongerEmber.preview.base,
    ACTIONS.ember.combat.leaves.damage,
  );
  assert.equal(
    BRANCHES.longerEmber.preview.base,
    ACTIONS.ember.combat.leaves.turns,
  );
  assert.equal(BRANCHES.cheaperFrost.preview.base, ACTIONS.frost.natureEnergy);
  assert.equal(
    BRANCHES.longerFrost.preview.base,
    ACTIONS.frost.combat.leaves.turns,
  );
});

function pick(object, keys) {
  return Object.fromEntries(keys.map((key) => [key, object[key]]));
}
