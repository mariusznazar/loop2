// The backpack and the gear as badges beside the drawing of the map, on the screen of a map run
// (D-311, D-455, D-467, D-186) on jsdom through tests/view/page-document.mjs (D-264): the element of the
// two cards under the body row, the first with „Plecak {pieces}/{cap}”, its badges, „Wyposażenie”, its
// badges or „nic”, and the lines below the backpack, the second with „Rysunek mapy”, the drawing and the
// line of a tile. The words of the badges are held in item-badges.test.mjs; here they are read as the
// screen draws them. The look and the place of the cards are checked in the browser (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { WorldArea } from "../../dist/browser/view/world-area.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };

/** A map run of the character „Ala” on Las, holding nothing and carrying nothing. */
function sent() {
  const state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  return send(state, SENT, 1760000000000).state;
}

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

/** The same game with the character of its map run holding what is given: its backpack, gear and pieces of the gear. */
function holding({ backpack = {}, gear = {}, gearPieces = {}, wear = {} }) {
  const base = sent();
  const character = base.run.character;
  return {
    ...base,
    run: {
      ...base.run,
      character: {
        ...character,
        backpack: { ...character.backpack, stick: 0, ...backpack },
        gear: { ...character.gear, ...gear },
        gearPieces: { ...NO_PIECES, ...gearPieces },
        wear: { ...character.wear, ...wear },
      },
    },
  };
}

const clubPiece = (worn) => ({
  kind: "club",
  numbers: { damage: 12, blows: 20 },
  wear: worn,
});
const toporekPiece = (worn) => ({
  kind: "stoneHatchet",
  numbers: { shortening: 4, uses: 30 },
  wear: worn,
});

/** Draws the world area of the state in a root of its own and gives the container. */
async function draw(document, state) {
  const container = document.createElement("div");
  document.body.append(container);
  await inAct(() =>
    createRoot(container).render(
      createElement(WorldArea, {
        state,
        events: [],
        hovered: null,
        onHover: () => {},
        onTap: () => {},
        onShowRule: () => {},
        onEffectEnd: () => {},
      }),
    ),
  );
  return container;
}

const goodsOf = (container) =>
  container.querySelector(".world-area > .world-goods");
const cardsOf = (container) => [...goodsOf(container).children];
const namesOf = (card) =>
  [...card.querySelectorAll(".part-name")].map((name) => name.textContent);
const iconOf = (badge) =>
  badge.querySelector(".icon-mask").style.getPropertyValue("--icon");

/** The badges that stand right under the part name with this text, as [text, icon] pairs. */
function badgesUnder(card, name) {
  const heading = [...card.querySelectorAll(".part-name")].find(
    (part) => part.textContent === name,
  );
  const list = heading.nextElementSibling;
  if (!list.classList.contains("item-badges")) return [];
  return [...list.querySelectorAll(".item-badge")].map((badge) => [
    badge.textContent,
    iconOf(badge),
  ]);
}

// Catches the backpack drawn as a line of text, a heading that drops its cap, a kind split into one badge
// for each piece, or the items out of the order of the data.
test("the backpack stands under „Plecak 3/15” as one badge for each kind, with its icon, its count and its name", async () => {
  // decision: D-311 "The backpack stands under its heading „Plecak {pieces}/{cap}” as badges, one for each kind it holds, each with the icon of the item, its name and its count, and the gear under the heading „Wyposażenie” as badges with the icons of their items, the main hand first and the pockets after it, each naming its piece and its place, such as „tłuk w ręku” or „2 × opatrunek pod ręką”, with „nic” under the heading where the character holds nothing."
  await withPage(async ({ document }) => {
    const container = await draw(
      document,
      holding({ backpack: { stick: 1, club: 2 } }),
    );
    const [pack] = cardsOf(container);
    assert.equal(namesOf(pack)[0], "Plecak 3/15");
    assert.deepEqual(badgesUnder(pack, "Plecak 3/15"), [
      ["1 × patyk", 'url("/icons/wood-stick.svg")'],
      ["2 × tłuk", 'url("/icons/wood-club.svg")'],
    ]);
  });
});

// Catches a „nic” under an empty backpack, which D-311 gives to the gear alone, or a badge of no kind.
test("an empty backpack is the heading „Plecak 0/15” alone, with no badge and no „nic”", async () => {
  // decision: D-311 "The backpack stands under its heading „Plecak {pieces}/{cap}” as badges, one for each kind it holds, each with the icon of the item, its name and its count, and the gear under the heading „Wyposażenie” as badges with the icons of their items, the main hand first and the pockets after it, each naming its piece and its place, such as „tłuk w ręku” or „2 × opatrunek pod ręką”, with „nic” under the heading where the character holds nothing."
  await withPage(async ({ document }) => {
    const container = await draw(document, holding({}));
    const [pack] = cardsOf(container);
    assert.equal(namesOf(pack)[0], "Plecak 0/15");
    assert.deepEqual(badgesUnder(pack, "Plecak 0/15"), []);
    assert.equal(
      pack.querySelector(".part-name").nextElementSibling.textContent,
      "Wyposażenie",
    );
  });
});

// Catches the gear counted into the backpack (D-455), a gear badge missing its place, and a pocket item
// counted once for each pocket.
test("the gear stands under „Wyposażenie” as badges, the main hand first and two bandages as one, and none of it is in the backpack", async () => {
  // decision: D-311 "The backpack stands under its heading „Plecak {pieces}/{cap}” as badges, one for each kind it holds, each with the icon of the item, its name and its count, and the gear under the heading „Wyposażenie” as badges with the icons of their items, the main hand first and the pockets after it, each naming its piece and its place, such as „tłuk w ręku” or „2 × opatrunek pod ręką”, with „nic” under the heading where the character holds nothing."
  // decision: D-455 "The gear is no backpack: a piece in the gear takes no room of the backpack's cap (D-64), is counted by no condition „Zapas poniżej” and by no badge of the backpack on the screen of a map run (D-311)"
  await withPage(async ({ document }) => {
    const container = await draw(
      document,
      holding({
        gear: { mainHand: "stick", pocket1: "bandage", pocket2: "bandage" },
      }),
    );
    const [pack] = cardsOf(container);
    assert.deepEqual(namesOf(pack), ["Plecak 0/15", "Wyposażenie"]);
    assert.deepEqual(badgesUnder(pack, "Plecak 0/15"), []);
    assert.deepEqual(badgesUnder(pack, "Wyposażenie"), [
      ["patyk w ręku (Patyk — 8/8 ciosów)", 'url("/icons/wood-stick.svg")'],
      ["2 × opatrunek pod ręką", 'url("/icons/first-aid-kit.svg")'],
    ]);
    assert.equal(pack.querySelector(".gear-nothing"), null);
  });
});

// Catches the damage of a piece left out, each toporek not standing on its own and a toporek showing minutes.
test("a club in the hand gives its damage beside its wear, and each toporek of the pockets stands in a badge of its own", async () => {
  // decision: D-467 "On the screen of a map run each such hatchet stands in a badge of its own in the gear, in the order of the pockets, as „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, such as „toporek pod ręką (Toporek — 24/30 użyć)”, with no minutes."
  await withPage(async ({ document }) => {
    const container = await draw(
      document,
      holding({
        gear: {
          mainHand: "club",
          pocket1: "stoneHatchet",
          pocket2: "bandage",
          pocket3: "stoneHatchet",
        },
        gearPieces: {
          mainHand: clubPiece(6),
          pocket1: toporekPiece(6),
          pocket3: toporekPiece(10),
        },
      }),
    );
    const [pack] = cardsOf(container);
    assert.deepEqual(badgesUnder(pack, "Wyposażenie"), [
      [
        "tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)",
        'url("/icons/wood-club.svg")',
      ],
      ["toporek pod ręką (Toporek — 24/30 użyć)", 'url("/icons/hatchet.svg")'],
      ["opatrunek pod ręką", 'url("/icons/first-aid-kit.svg")'],
      ["toporek pod ręką (Toporek — 20/30 użyć)", 'url("/icons/hatchet.svg")'],
    ]);
  });
});

// Catches the word „nic” missing under the heading, or standing among badges, where the character holds
// nothing.
test("a character holding nothing has „nic” under „Wyposażenie” and no badge", async () => {
  // decision: D-311 "The backpack stands under its heading „Plecak {pieces}/{cap}” as badges, one for each kind it holds, each with the icon of the item, its name and its count, and the gear under the heading „Wyposażenie” as badges with the icons of their items, the main hand first and the pockets after it, each naming its piece and its place, such as „tłuk w ręku” or „2 × opatrunek pod ręką”, with „nic” under the heading where the character holds nothing."
  await withPage(async ({ document }) => {
    const container = await draw(document, holding({}));
    const [pack] = cardsOf(container);
    const heading = [...pack.querySelectorAll(".part-name")][1];
    assert.equal(heading.textContent, "Wyposażenie");
    assert.equal(heading.nextElementSibling.className, "gear-nothing");
    assert.equal(heading.nextElementSibling.textContent, "nic");
    assert.equal(pack.querySelectorAll(".item-badge").length, 0);
  });
});

// Catches the parts of the two cards out of their order or in the wrong card: the lines below the
// backpack above the gear, the line of a tile in the first card, a name of a part that is not the shared
// class, or the drawing without its name.
test("the first card holds the backpack, the gear and then the lines below the backpack, the second „Rysunek mapy”, the drawing and the line of a tile", async () => {
  // decision: D-186 "During a map run, below the backpack, „Wyniesie: {item} {count}, …” in `text-secondary` gives what completion in that game minute would put in the chest from the frozen bring list"
  // decision: D-311 "The badge of a piece kept piece by piece gives its damage beside its wear (D-467), while the backpack counts by kind, and the lines below the backpack (D-186) stand under the badges of the gear."
  await withPage(async ({ document }) => {
    const base = holding({
      backpack: { stick: 5 },
      gear: { mainHand: "stick" },
    });
    const state = {
      ...base,
      run: {
        ...base.run,
        practice: { exploration: 12 },
      },
    };
    const container = await draw(document, state);
    const [pack, drawing] = cardsOf(container);
    assert.equal(cardsOf(container).length, 2);
    assert.deepEqual(
      [...pack.children].map((part) => part.className),
      ["part-name", "item-badges", "part-name", "item-badges", "run-practice"],
    );
    assert.deepEqual(
      [...drawing.children].map((part) => part.className),
      ["part-name", "world-drawing", "tile-line"],
    );
    assert.deepEqual(namesOf(drawing), ["Rysunek mapy"]);
    assert.ok(drawing.querySelector(".world-drawing .terrain-drawing"));
  });
});

// Catches the goods standing above the body row or the explanation of an open cell, and the line of the
// backpack left in the body row.
test("the cards stand right under the body row, which no longer holds a line of the backpack", async () => {
  // decision: D-311 "The world shows all its parts at once, from the top: the scene with the frame „Teraz / Potem” under it in one block (D-334, D-335), the body row as four cards, each with the bar of its value and the minutes its need lasts (D-337), the explanation of a value right under the cards while the player has one open (D-450), and under them the backpack and the gear beside the drawing of the map, with the line of a tile under the drawing."
  await withPage(async ({ document }) => {
    const container = await draw(document, holding({ backpack: { stick: 5 } }));
    const world = container.querySelector(".world-area");
    const names = [...world.children].map((part) => part.className);
    assert.deepEqual(names, ["card now-frame", "body-row", "world-goods"]);
    assert.equal(world.querySelector(".backpack-text"), null);
    assert.equal(
      world.querySelector(".body-row").nextElementSibling,
      goodsOf(container),
    );
  });
});
