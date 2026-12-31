// The badges of the backpack and the gear on the screen of a map run (D-311, D-467): pure functions
// giving each badge its icon and its text, the backpack by kind with its count under its heading and
// the gear with the main hand first, then the pockets, each toporek on its own. The expected values are
// written out here, not read back from the data: the stick withstands 8 blows, the club of the data 20
// and strikes for 12, and the icons are the file names of the data's rows in assets/icons.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGear } from "../../dist/browser/sim/character.js";
import { backpackBadges } from "../../dist/browser/view/backpack-badges.js";
import { gearBadges } from "../../dist/browser/view/gear-lines.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";

const NO_PIECES = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};
const NEW = { stick: 0 };

/** The character of a map run as the backpack reads it: its backpack and its carrying capacity. */
function carrying(backpack, carryingCapacity = 15, gear = newGear()) {
  return {
    id: 1,
    at: { q: 0, r: 0 },
    traits: { carryingCapacity },
    skills: {},
    gear,
    backpack: { stick: 0, berry: 0, moss: 0, fiber: 0, ...backpack },
  };
}

/** The character of a map run as the gear reads it: its gear, its pieces and its counts of blows lost. */
const holding = (gear, wear = NEW, gearPieces = NO_PIECES) => ({
  gear: { ...newGear(), ...gear },
  gearPieces,
  wear,
});

/** A club of the data in the hand, worn by `worn` of its 20 blows, as the simulation holds it. */
const clubPiece = (worn) => ({
  kind: "club",
  numbers: { damage: 12, blows: 20 },
  wear: worn,
});

/** A toporek of 4 minutes of shortening, worn by `worn` of its `uses`, as the simulation holds it. */
const toporekPiece = (worn, uses = 30) => ({
  kind: "stoneHatchet",
  numbers: { shortening: 4, uses },
  wear: worn,
});

// Catches a heading that drops the cap, an empty backpack that gets a badge or a „nic”, and a count of
// pieces that is not the sum over the kinds.
test("an empty backpack has the heading „Plecak 0/15” and no badge", () => {
  // decision: D-311 "The backpack stands under its heading „Plecak {places}/{cap}” (D-64) as badges, one for each kind it holds"
  assert.deepEqual(backpackBadges(carrying({})), {
    heading: "Plecak 0/15",
    badges: [],
  });
});

// Catches a badge written without its count, a count written after the name, and kinds standing in the
// order they were put in the backpack instead of the order of the items in the data.
test("a backpack of two kinds gives one badge for each, „{n} × {nazwa}” with the item's icon, in the order of the data", () => {
  // decision: D-311 "The backpack stands under its heading „Plecak {places}/{cap}” (D-64) as badges, one for each kind it holds, each with the icon of the item, its name and its count"
  assert.deepEqual(backpackBadges(carrying({ berry: 2, stick: 5 })), {
    heading: "Plecak 7/15",
    badges: [
      { icon: "stick", text: "5 × patyk" },
      { icon: "berry", text: "2 × jagoda" },
    ],
  });
  assert.deepEqual(backpackBadges(carrying({ fiber: 1, berry: 3 })), {
    heading: "Plecak 4/15",
    badges: [
      { icon: "berry", text: "3 × jagoda" },
      { icon: "fiber", text: "1 × włókno" },
    ],
  });
});

// Catches the count dropped for one piece, as a mockup would drop it, so that „1 × patyk” reads as
// the others do.
test("one piece of a kind reads „1 × patyk”, the count written too", () => {
  // decision: D-311 "The backpack stands under its heading „Plecak {places}/{cap}” (D-64) as badges, one for each kind it holds, each with the icon of the item, its name and its count"
  assert.deepEqual(backpackBadges(carrying({ stick: 1 })).badges, [
    { icon: "stick", text: "1 × patyk" },
  ]);
});

// Catches a cap read as a constant instead of the character's carrying capacity.
test("the cap in the heading is the character's carrying capacity", () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity"
  assert.equal(
    backpackBadges(carrying({ moss: 2 }, 20)).heading,
    "Plecak 2/20",
  );
  assert.deepEqual(backpackBadges(carrying({ moss: 2 }, 20)).badges, [
    { icon: "moss", text: "2 × mech" },
  ]);
});

// Catches two clubs of the backpack standing in two badges, where the backpack counts by kind.
test("two clubs of the backpack are one badge „2 × tłuk”", () => {
  // decision: D-311 "The backpack stands under its heading „Plecak {places}/{cap}” (D-64) as badges, one for each kind it holds"
  assert.deepEqual(backpackBadges(carrying({ club: 2 })), {
    heading: "Plecak 2/15",
    badges: [{ icon: "club", text: "2 × tłuk" }],
  });
});

// Catches the gear counted into the backpack: a stick in the main hand taking room of the cap or
// standing in a badge of the backpack.
test("the gear is no part of the backpack: a stick and a bandage held in the gear give no badge and no piece", () => {
  // decision: D-455 "The gear is no backpack: a piece in the gear takes no room of the backpack's cap (D-64), is counted by no condition „Zapas” and by no badge of the backpack on the screen of a map run (D-311)"
  const gear = { ...newGear(), mainHand: "stick", pocket1: "bandage" };
  assert.deepEqual(backpackBadges(carrying({}, 15, gear)), {
    heading: "Plecak 0/15",
    badges: [],
  });
});

// Catches the function changing the character it reads.
test("the badges of the backpack change nothing of the character", () => {
  const character = carrying({ stick: 3, club: 1 });
  const before = structuredClone(character);
  backpackBadges(character);
  assert.deepEqual(character, before);
});

// Catches a „nic” or an empty badge for a character with nothing on its gear: the heading alone stands then.
test("a character with nothing on its gear has no badge of it, whatever blows it has lost", () => {
  // decision: D-930 "The gear stands under the heading „Wyposażenie” as badges with the icons of their items, the main hand first, the pockets after it and then the other hand, the head, the torso, the legs and the back, each naming its piece and its place, such as „tłuk w ręku”, „2 × opatrunek pod ręką” or „kaftan z włókna na tułowiu”, with „nic” under the heading where the character has nothing on its gear."
  assert.deepEqual(gearBadges(holding({})), []);
  assert.deepEqual(gearBadges(holding({}, { stick: 7, club: 19 })), []);
});

// Catches a stick of the hand written without its place or without its blows left.
test("a new stick in the main hand is the badge „patyk w ręku (Patyk — 8/8 ciosów)”", () => {
  // decision: D-467 "The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give, in the form „{Przedmiot} — {n}/{limit} ciosów”, such as „Tłuk — 14/20 ciosów”."
  assert.deepEqual(gearBadges(holding({ mainHand: "stick" })), [
    { icon: "stick", text: "patyk w ręku (Patyk — 8/8 ciosów)" },
  ]);
  assert.deepEqual(gearBadges(holding({ mainHand: "stick" }, { stick: 3 })), [
    { icon: "stick", text: "patyk w ręku (Patyk — 5/8 ciosów)" },
  ]);
});

// Catches the damage of a piece left out of its badge, the limit taken from the data's club and not from
// its piece, and the count of the stick's lost blows taken for the club's.
test("a club worn by 6 blows is the badge „tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)”, the stick's lost blows not counted", () => {
  // decision: D-467 "Where the weapon is kept piece by piece, the blows left and the limit read are those of the piece in the main hand, its own wear and its own limit (D-471), and the words of that piece give its damage beside its wear, as one number, „{Przedmiot} — {n}/{limit} ciosów, {d} obrażeń”, such as „Tłuk — 16/22 ciosów, 14 obrażeń”, wherever they stand"
  assert.deepEqual(
    gearBadges(
      holding(
        { mainHand: "club" },
        { stick: 3 },
        {
          ...NO_PIECES,
          mainHand: clubPiece(6),
        },
      ),
    ),
    [
      {
        icon: "club",
        text: "tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)",
      },
    ],
  );
  const strongClub = {
    kind: "club",
    numbers: { damage: 14, blows: 22 },
    wear: 6,
  };
  assert.deepEqual(
    gearBadges(
      holding({ mainHand: "club" }, NEW, {
        ...NO_PIECES,
        mainHand: strongClub,
      }),
    ),
    [
      {
        icon: "club",
        text: "tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń)",
      },
    ],
  );
});

// Catches a count of blows shown for an item that wears none: a bandage in the main hand has no brackets.
test("a counted item that is no weapon in the main hand has its place and no words of wear", () => {
  // decision: D-467 "The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give"
  assert.deepEqual(gearBadges(holding({ mainHand: "bandage" })), [
    { icon: "bandage", text: "opatrunek w ręku" },
  ]);
});

// Catches the counted items of the pockets each in a badge of their own, the count dropped for several,
// and the count written for one.
test("bandages of the pockets stand in one badge with their count, „2 × opatrunek pod ręką”, and one bandage with no count", () => {
  // decision: D-930 "The gear stands under the heading „Wyposażenie” as badges with the icons of their items, the main hand first, the pockets after it and then the other hand, the head, the torso, the legs and the back, each naming its piece and its place, such as „tłuk w ręku”, „2 × opatrunek pod ręką” or „kaftan z włókna na tułowiu”, with „nic” under the heading where the character has nothing on its gear."
  assert.deepEqual(
    gearBadges(holding({ pocket1: "bandage", pocket2: "bandage" })),
    [{ icon: "bandage", text: "2 × opatrunek pod ręką" }],
  );
  assert.deepEqual(gearBadges(holding({ pocket3: "bandage" })), [
    { icon: "bandage", text: "opatrunek pod ręką" },
  ]);
  assert.deepEqual(
    gearBadges(
      holding({ pocket1: "bandage", pocket2: "bandage", pocket3: "bandage" }),
    ),
    [{ icon: "bandage", text: "3 × opatrunek pod ręką" }],
  );
  assert.deepEqual(
    gearBadges(holding({ pocket1: "bandage", pocket3: "bandage" })),
    [{ icon: "bandage", text: "2 × opatrunek pod ręką" }],
  );
});

// Catches the pockets standing before the main hand where the slots of the gear list them in another
// order, and the main hand's badge standing last.
test("the main hand comes first, then the pockets, whatever the order of the slots", () => {
  // decision: D-930 "The gear stands under the heading „Wyposażenie” as badges with the icons of their items, the main hand first, the pockets after it and then the other hand, the head, the torso, the legs and the back, each naming its piece and its place, such as „tłuk w ręku”, „2 × opatrunek pod ręką” or „kaftan z włókna na tułowiu”, with „nic” under the heading where the character has nothing on its gear."
  assert.deepEqual(
    gearBadges(
      holding(
        { pocket2: "bandage", mainHand: "club", pocket1: "bandage" },
        NEW,
        { ...NO_PIECES, mainHand: clubPiece(6) },
      ),
    ),
    [
      {
        icon: "club",
        text: "tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)",
      },
      { icon: "bandage", text: "2 × opatrunek pod ręką" },
    ],
  );
});

// Catches a worn thing left out, named without its place, or with its wear or its enchantment, and one
// standing before the pockets.
test("what is worn follows the pockets, each by its name and its place alone, however worn and enchanted", () => {
  // decision: D-930 "The badge of a piece in the other hand, on the head, the torso, the legs or the back gives neither its wear nor its enchantment."
  const worn = {
    secondHand: "hideShield",
    head: "fiberCap",
    torso: "fiberTunic",
    legs: "fiberLeggings",
    back: "hideCarrier",
  };
  const words = [
    "tarcza ze skóry w drugiej ręce",
    "czapka z włókna na głowie",
    "kaftan z włókna na tułowiu",
    "nogawice z włókna na nogach",
    "nosidło ze skóry na plecach",
  ];
  const pieces = {
    ...NO_PIECES,
    torso: {
      kind: "fiberTunic",
      numbers: { insulation: 12, minutes: 480 },
      wear: 200,
      enchantment: { kind: "warmth", value: 60 },
    },
  };
  const texts = (gear) =>
    gearBadges(holding(gear, NEW, pieces)).map(({ text }) => text);
  assert.deepEqual(texts(worn), words);
  assert.deepEqual(texts({ ...worn, mainHand: "stick", pocket1: "bandage" }), [
    "patyk w ręku (Patyk — 8/8 ciosów)",
    "opatrunek pod ręką",
    ...words,
  ]);
});

// Catches the words of a tool built with the minutes it shortens, which the badge leaves out, and a count
// that is not its uses less its wear.
test("a toporek of a pocket is the badge „toporek pod ręką (Toporek — 24/30 użyć)”, with no minutes", () => {
  // decision: D-930 "The badge of a weapon kept piece by piece in the main hand gives its damage beside its wear, and the badge of a tool kept piece by piece in a pocket, or of a pickaxe in the main hand, the uses it has left (D-467, D-957)."
  // decision: D-467 "On the screen of a map run each such hatchet stands in a badge of its own in the gear, in the order of the pockets, as „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, such as „toporek pod ręką (Toporek — 24/30 użyć)”, with no minutes."
  assert.deepEqual(
    gearBadges(
      holding({ mainHand: "stick", pocket1: "stoneHatchet" }, NEW, {
        ...NO_PIECES,
        pocket1: toporekPiece(6),
      }),
    ),
    [
      { icon: "stick", text: "patyk w ręku (Patyk — 8/8 ciosów)" },
      {
        icon: "stone-hatchet",
        text: "toporek pod ręką (Toporek — 24/30 użyć)",
      },
    ],
  );
});

// Catches two toporeks counted together as „2 × toporek pod ręką”, which hides that they differ in wear,
// and a bandage grouped at the wrong pocket, which moves the order of the badges.
test("each toporek of the pockets stands in a badge of its own in the order of the pockets, the bandages grouped at their first pocket", () => {
  // decision: D-467 "On the screen of a map run each such hatchet stands in a badge of its own in the gear, in the order of the pockets"
  assert.deepEqual(
    gearBadges(
      holding(
        {
          pocket1: "stoneHatchet",
          pocket2: "bandage",
          pocket3: "stoneHatchet",
        },
        NEW,
        {
          ...NO_PIECES,
          pocket1: toporekPiece(6),
          pocket3: toporekPiece(0, 33),
        },
      ),
    ),
    [
      {
        icon: "stone-hatchet",
        text: "toporek pod ręką (Toporek — 24/30 użyć)",
      },
      { icon: "bandage", text: "opatrunek pod ręką" },
      {
        icon: "stone-hatchet",
        text: "toporek pod ręką (Toporek — 33/33 użyć)",
      },
    ],
  );
  assert.deepEqual(
    gearBadges(
      holding(
        {
          pocket1: "bandage",
          pocket2: "stoneHatchet",
          pocket3: "bandage",
        },
        NEW,
        { ...NO_PIECES, pocket2: toporekPiece(29) },
      ),
    ),
    [
      { icon: "bandage", text: "2 × opatrunek pod ręką" },
      { icon: "stone-hatchet", text: "toporek pod ręką (Toporek — 1/30 użyć)" },
    ],
  );
});

// Catches a throw for a counted weapon where the gear has the stick and no piece, and a change of the
// gear, the pieces or the counts the function is given.
test("the badges of the gear change neither the gear, the pieces nor the counts they are given", () => {
  const character = holding(
    { mainHand: "club", pocket1: "bandage", pocket2: "stoneHatchet" },
    { stick: 2 },
    { ...NO_PIECES, mainHand: clubPiece(6), pocket2: toporekPiece(6) },
  );
  const before = structuredClone(character);
  gearBadges(character);
  assert.deepEqual(character, before);
});

// Catches a limit of a club taken from the character's bought ranks: a piece's blows are its own, given at
// its making (D-473), so a rank bought after the making does not raise the piece in the hand. The stick,
// which carries no mark of binding, keeps its 8 whatever the ranks.
test("a club's limit is its piece's own blows, whatever ranks of binding the character bought; a stick of the same skills reads „5/8”", () => {
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece"
  const skills = {
    weaponCrafting: { practice: 35, ranks: { strongBinding: 1 } },
  };
  assert.deepEqual(
    gearBadges({
      ...holding({ mainHand: "club" }, NEW, {
        ...NO_PIECES,
        mainHand: clubPiece(6),
      }),
      skills,
    }),
    [
      {
        icon: "club",
        text: "tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)",
      },
    ],
  );
  assert.deepEqual(
    gearBadges({ ...holding({ mainHand: "stick" }, { stick: 3 }), skills }),
    [{ icon: "stick", text: "patyk w ręku (Patyk — 5/8 ciosów)" }],
  );
});

// Catches the blows of a club in the hand read from the counts of the character, so that the wear of the
// stick or of another club changes the words of this one.
test("the blows of a club in the hand are its piece's, whatever counts the character holds", () => {
  // decision: D-467 "Where the weapon is kept piece by piece, the blows left and the limit read are those of the piece in the main hand"
  const strongClub = {
    kind: "club",
    numbers: { damage: 14, blows: 22 },
    wear: 6,
  };
  assert.deepEqual(
    gearBadges(
      holding(
        { mainHand: "club" },
        { stick: 3, club: 19 },
        { ...NO_PIECES, mainHand: strongClub },
      ),
    ),
    [
      {
        icon: "club",
        text: "tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń)",
      },
    ],
  );
});

// Catches a club in the hand with no piece of it read from the count, as if the piece were there: a hand
// that holds a kind kept piece by piece with no piece is a fault, not a count of blows.
test("a club in the hand with no piece of it is a fault, not read from the count", () => {
  assert.throws(
    () =>
      gearBadges(
        holding({ mainHand: "club" }, { stick: 0, club: 6 }, NO_PIECES),
      ),
    /no piece of club/,
  );
});

// Catches the wear of a shield and of a clothing standing in the badge of a map run beside that of the
// weapon.
test("the badges of a map run give the numbers of the weapon and none of a shield and a cap", () => {
  // decision: D-930 "The badge of a piece in the other hand, on the head, the torso, the legs or the back gives neither its wear nor its enchantment."
  const club = { kind: "club", numbers: { damage: 14, blows: 22 }, wear: 6 };
  const cap = {
    kind: "fiberCap",
    numbers: { insulation: 9, minutes: 500 },
    wear: 20,
  };
  const shield = {
    kind: "hideShield",
    numbers: { reduction: 2, blows: 20 },
    wear: 6,
  };
  assert.deepEqual(
    gearBadges(
      holding(
        {
          mainHand: "club",
          secondHand: "hideShield",
          head: "fiberCap",
          pocket1: "bandage",
        },
        { stick: 0 },
        { ...NO_PIECES, mainHand: club, secondHand: shield, head: cap },
      ),
    ),
    [
      {
        icon: "club",
        text: "tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń)",
      },
      { icon: "bandage", text: "opatrunek pod ręką" },
      { icon: "hide-shield", text: "tarcza ze skóry w drugiej ręce" },
      { icon: "fiber-cap", text: "czapka z włókna na głowie" },
    ],
  );
});

// Catches the words of a silent power left out on a map that suppresses enchanting, written with a comma,
// written for a weapon with no power, or written on a map that lets the power act.
test("the badge of an enchanted club says „tu nie działa” on Martwa strefa alone, and a club with no power never", () => {
  // decision: D-467 "On a map that suppresses „Zaklinanie przedmiotów” (D-120) the badge of the main hand in a map run gives „tu nie działa” after it, as „szron tu nie działa”, which Postać and the chest do not."
  const frostClub = {
    kind: "club",
    numbers: { damage: 14, blows: 22 },
    wear: 6,
    enchantment: { kind: "frost", value: 1 },
  };
  const badge = (piece, mapId) =>
    gearBadges(
      holding({ mainHand: "club" }, NEW, { ...NO_PIECES, mainHand: piece }),
      suppressedOn(mapId),
    )[0].text;

  assert.equal(
    badge(frostClub, "deadZone"),
    "tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń, szron tu nie działa)",
  );
  assert.equal(
    badge(frostClub, "forest"),
    "tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń, szron)",
  );
  assert.equal(
    badge(clubPiece(6), "deadZone"),
    "tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)",
  );
});
