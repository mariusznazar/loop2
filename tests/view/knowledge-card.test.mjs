// The card of one thing of Wiedza (D-416, D-534, D-535): the icon, the name, the description, the facts and the
// closing sentence from the game's data, and the plaque „nowe” where the thing is new. Every expected value is
// written out here from the data the case names, not computed by the code under test, except the open maps of a
// creature, which come from the maps' data the same way knowledge-card-facts.test.mjs reads them. The card is drawn
// on jsdom through tests/view/page-document.mjs (D-264); its look and its place in a real browser are checked there.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { KnowledgeCard } from "../../dist/browser/view/knowledge-card.js";

/** `text` with each „_” a no-break space, the one that joins a number to its unit or noun. */
const joined = (text) => text.replaceAll("_", "\u00a0");

/** The names of the maps of the data whose attackers hold the creature, in the data's order. */
const mapsAttacking = (creature) =>
  Object.values(MAPS)
    .filter((map) => (map.attackers ?? []).some((a) => a.id === creature))
    .map((map) => map.name)
    .join(", ");

async function drawCard(document, props) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await inAct(() => root.render(createElement(KnowledgeCard, props)));
  return { host, root };
}

/** What the card shows, read from the drawn elements in the order the card stands. */
function readCard(host) {
  const picture = host.querySelector(
    ".item-details-icon .item-details-picture",
  );
  const text = (selector) =>
    [...host.querySelectorAll(selector)].map((node) => node.textContent);
  const iconStyle = picture === null ? null : picture.getAttribute("style");
  const iconMatch =
    iconStyle === null ? null : iconStyle.match(/\/icons\/([^"]+)\.svg/);
  return {
    icon: iconMatch === null ? null : iconMatch[1],
    name: text(".item-details-name"),
    description: text(".item-details-description"),
    plaque: text(".item-details-head .plaque-new"),
    count: text(".item-details-count"),
    piece: text(".item-details-piece"),
    facts: [...host.querySelectorAll(".item-details-facts dt")].map(
      (dt, index) => ({
        name: dt.textContent,
        value: host.querySelectorAll(".item-details-facts dd")[index]
          .textContent,
      }),
    ),
    closing: text(".item-details-closing"),
  };
}

// Catches an action's card that drops its minutes or its closing sentence, or that shows a plaque while the
// action is not new.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game; and for a creature the open maps it attacks on, „Skąd”, and what it leaves when beaten, „Łup”; each number with no practice or skill counted in, which the card says."
test("the card of an action shows its icon, name, description and Czas with the closing sentence, and no plaque while it is not new", async () => {
  await withPage(async ({ document }) => {
    const { host, root } = await drawCard(document, {
      thing: { kind: "action", id: "explore" },
    });
    assert.deepEqual(readCard(host), {
      icon: "binoculars",
      name: ["Eksploruj"],
      description: [
        "Odkrywa kafelek, na którym stoi postać, i to, co na nim leży.",
      ],
      plaque: [],
      count: [],
      piece: [],
      facts: [{ name: "Czas", value: joined("20_min") }],
      closing: ["Liczby bazowe, bez wprawy i umiejętności."],
    });
    await inAct(() => root.unmount());
  });
});

// Catches an action that is new without its plaque beside the name, or a plaque put anywhere but the head.
// decision: D-416 "A thing the Understanding gained since the player's last visit to the screen carries the plaque „nowe” in `discovery` on its tile and in its card."
// decision: D-534 "The plaque „nowe” of a thing new since that visit stands in its card as well, and in the card and beside the name of a tree it is a pill filled with `discovery` with its words in `page`."
test("the card of a new action carries the plaque beside its name", async () => {
  await withPage(async ({ document }) => {
    const { host, root } = await drawCard(document, {
      thing: { kind: "action", id: "explore" },
      isNew: true,
    });
    const card = readCard(host);
    assert.deepEqual(card.name, ["Eksploruj"]);
    assert.deepEqual(card.plaque, ["nowe"]);
    const head = host.querySelector(".item-details-head");
    assert.ok(head.contains(host.querySelector(".plaque-new")));
    await inAct(() => root.unmount());
  });
});

// Catches an item's card that shows a count in the chest, the numbers of a piece, or a closing sentence it must
// not have, and a base value line that drops its „Bazowo, bez wprawy i umiejętności” lead.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game; and for a creature the open maps it attacks on, „Skąd”, and what it leaves when beaten, „Łup”; each number with no practice or skill counted in, which the card says."
test("the card of an item shows its icon, name, description and its two pairs, with no count, no piece and no closing sentence", async () => {
  await withPage(async ({ document }) => {
    const { host, root } = await drawCard(document, {
      thing: { kind: "item", id: "stick" },
    });
    assert.deepEqual(readCard(host), {
      icon: "wood-stick",
      name: ["Patyk"],
      description: ["Sucha gałązka: paliwo do ognia i najprostsza broń."],
      plaque: [],
      count: [],
      piece: [],
      facts: [
        { name: "Skąd", value: "Zbierz z kafelków mapy" },
        {
          name: "Bazowo, bez wprawy i umiejętności",
          value: joined(
            "w ognisku +20_min palenia · po zapaleniu pali się 3_min · grzeje 0,15_°C na minutę · 6_obrażeń na cios · wytrzymuje 8_ciosów",
          ),
        },
      ],
      closing: [],
    });
    await inAct(() => root.unmount());
  });
});

// Catches an item that is new without its plaque, and a plaque added to an item that is not new.
// decision: D-416 "A thing the Understanding gained since the player's last visit to the screen carries the plaque „nowe” in `discovery` on its tile and in its card."
test("the card of a new item carries the plaque, and the card of an old one carries none", async () => {
  await withPage(async ({ document }) => {
    const fresh = await drawCard(document, {
      thing: { kind: "item", id: "stick" },
      isNew: true,
    });
    assert.deepEqual(readCard(fresh.host).plaque, ["nowe"]);
    const old = await drawCard(document, {
      thing: { kind: "item", id: "stick" },
      isNew: false,
    });
    assert.deepEqual(readCard(old.host).plaque, []);
    await inAct(() => fresh.root.unmount());
    await inAct(() => old.root.unmount());
  });
});

// Catches the campfire's card that drops its origin or its base values, or that gains a closing sentence.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
// decision: D-416 "A thing the Understanding gained since the player's last visit to the screen carries the plaque „nowe” in `discovery` on its tile and in its card."
test("the card of the campfire shows its icon, name, origin and base values, the plaque when new, and no closing sentence", async () => {
  await withPage(async ({ document }) => {
    const { host, root } = await drawCard(document, {
      thing: { kind: "campfire" },
      isNew: true,
    });
    assert.deepEqual(readCard(host), {
      icon: "campfire",
      name: ["Ognisko"],
      description: [
        "Ognisko, które po zapaleniu grzeje postać na swoim kafelku.",
      ],
      plaque: ["nowe"],
      count: [],
      piece: [],
      facts: [
        { name: "Skąd", value: joined("Wytwórz — ognisko (6_patyków)") },
        {
          name: "Bazowo, bez wprawy i umiejętności",
          value: joined(
            "pali się 60_min · grzeje 0,5_°C na minutę na swoim kafelku · zapalenie zużywa 2_patyki · wytwarzanie 20_min",
          ),
        },
      ],
      closing: [],
    });
    await inAct(() => root.unmount());
  });
});

// Catches a creature's card that drops its open maps or its loot, or that shows the closing sentence over a loot
// it does not have.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game; and for a creature the open maps it attacks on, „Skąd”, and what it leaves when beaten, „Łup”; each number with no practice or skill counted in, which the card says."
test("the card of a creature shows its open maps as Skąd and its loot as Łup, the plaque when new, and the closing sentence", async () => {
  await withPage(async ({ document }) => {
    const { host, root } = await drawCard(document, {
      thing: { kind: "creature", id: "wolf" },
      isNew: true,
    });
    assert.deepEqual(readCard(host), {
      icon: "wolf-head",
      name: ["Wilk"],
      description: ["Zwinny drapieżnik, który napada postać."],
      plaque: ["nowe"],
      count: [],
      piece: [],
      facts: [
        { name: "Skąd", value: mapsAttacking("wolf") },
        { name: "Łup", value: joined("1_skóra wilka, 1_kieł wilka") },
      ],
      closing: ["Liczby bazowe, bez wprawy i umiejętności."],
    });
    await inAct(() => root.unmount());
  });
});

// Catches a creature with no loot that shows a Łup line, a closing sentence, or a plaque while it is not new.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game; and for a creature the open maps it attacks on, „Skąd”, and what it leaves when beaten, „Łup”; each number with no practice or skill counted in, which the card says."
test("the card of a creature with no loot shows no Łup, no closing sentence and no plaque while it is not new", async () => {
  await withPage(async ({ document }) => {
    const { host, root } = await drawCard(document, {
      thing: { kind: "creature", id: "fox" },
      isNew: false,
    });
    assert.deepEqual(readCard(host), {
      icon: "fox-head",
      name: ["Lis"],
      description: ["Chytry drapieżnik, który napada postać."],
      plaque: [],
      count: [],
      piece: [],
      facts: [{ name: "Skąd", value: mapsAttacking("fox") }],
      closing: [],
    });
    await inAct(() => root.unmount());
  });
});
