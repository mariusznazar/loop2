// The content of an item's details (D-503, D-475, D-467, D-416, D-487): the shared part that draws the icon,
// the name, the count in the chest, the description, the numbers of a piece and the pairs of facts, with no
// window and no control around them. The part is drawn on jsdom through tests/view/page-document.mjs (D-264);
// the values of the stylesheet are written out from the decisions and the mockup, not computed (D-73). The
// look and the pointing in a real browser are checked there (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  ItemDetails,
  ThingDetails,
} from "../../dist/browser/view/item-details.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { KnowledgeCard } from "../../dist/browser/view/knowledge-card.js";
import { itemFacts } from "../../dist/browser/view/knowledge-card-facts.js";

/** The values of the stick that the shared part takes from its caller, written out from the game's data (D-503). */
const STICK = {
  icon: "stick",
  name: "Patyk",
  description: "Sucha gałązka: paliwo do ognia i najprostsza broń.",
};

const TOKENS = readFileSync(
  new URL("../../src/browser/tokens.css", import.meta.url),
  "utf8",
);
const DETAILS_CSS = readFileSync(
  new URL("../../src/browser/item-details.css", import.meta.url),
  "utf8",
);

/** The value a token of tokens.css holds, read as the file writes it. */
function tokenValue(name) {
  const match = TOKENS.match(new RegExp(`--${name}:\\s*([^;]+);`));
  assert.ok(match, `the token --${name} is in tokens.css`);
  return match[1].trim();
}

/** The text of the rule whose selector is `selector` in the details' stylesheet, whitespace collapsed. */
function ruleOf(selector) {
  const css = DETAILS_CSS.replace(/\s+/g, " ");
  const start = css.indexOf(`${selector} {`);
  assert.ok(start >= 0, `the stylesheet has the rule ${selector}`);
  return css.slice(start, css.indexOf("}", start));
}

async function draw(document, element) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await inAct(() => root.render(element));
  return { host, root };
}

/** The text of each element of `selector` in `host`, in the order they stand. */
function texts(host, selector) {
  return [...host.querySelectorAll(selector)].map((node) => node.textContent);
}

// --- the look -------------------------------------------------------------------------------

// Catches the square of the icon counted with the frame and the padding outside its size, which would make
// the square larger than 40 px with an icon of 32 px in it, and an icon missing its square on highlight.
test("the icon square is 40 by 40 px in all on highlight framed in divider, with radius 6 px and padding 3 px, its icon 32 px", () => {
  // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click"
  assert.equal(tokenValue("icon-size-large"), "32px");
  // The size of the square and its corners are the mockup's (siedziba.html, line 134, `.itempop .hd img` under `#app * { box-sizing:border-box }`, line 42), each with its source in tokens.css.
  assert.equal(tokenValue("item-details-icon-square"), "40px");
  assert.equal(tokenValue("item-details-icon-padding"), "3px");
  assert.equal(tokenValue("frame-width"), "1px");
  assert.equal(tokenValue("radius-item-details-icon"), "6px");
  assert.match(ruleOf(".item-details-icon"), /box-sizing: border-box/);
  assert.match(
    ruleOf(".item-details-icon"),
    /width: var\(--item-details-icon-square\); height: var\(--item-details-icon-square\)/,
  );
  assert.match(
    ruleOf(".item-details-icon"),
    /padding: var\(--item-details-icon-padding\)/,
  );
  assert.match(
    ruleOf(".item-details-icon"),
    /border: var\(--frame-width\) solid var\(--divider\)/,
  );
  assert.match(
    ruleOf(".item-details-icon"),
    /border-radius: var\(--radius-item-details-icon\)/,
  );
  assert.match(
    ruleOf(".item-details-icon"),
    /background-color: var\(--highlight\)/,
  );
});

// Catches the name in a text size of its own, a name not in text-strong, and the count in the name's role.
test("the name stands in text-strong at the size of a name, the count in the chest under it in text-secondary at the small size", () => {
  // decision: D-503 "The details give how many of the item the chest holds as „w skrzynce: {n}”, {n} counting the pieces of that item in the chest, in the details of a piece too"
  assert.match(ruleOf(".item-details-name"), /color: var\(--text-strong\)/);
  assert.match(
    ruleOf(".item-details-name"),
    /font-size: var\(--font-size-heading\)/,
  );
  assert.match(ruleOf(".item-details-count"), /color: var\(--text-secondary\)/);
  assert.match(
    ruleOf(".item-details-count"),
    /font-size: var\(--font-size-label\)/,
  );
});

// Catches the names of the pairs and their values swapped in their roles, the name in text where it is a
// field's name, and the value in text-label.
test("the pairs take the name in text-label and the value in text", () => {
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first, `text` content to read, `text-secondary` a description, explanation or note, `text-label` the name of a field, a date, a number or measure beside the content, or a word joining conditions, or a condition to an action, „i”, „lub” or „→”, and `text-disabled` that this cannot be used now"
  assert.match(ruleOf(".item-details-facts dt"), /color: var\(--text-label\)/);
  assert.match(ruleOf(".item-details-facts dd"), /color: var\(--text\)/);
});

// --- the content ----------------------------------------------------------------------------

// Catches a counted item drawn with the numbers of a piece, a count that is not the pieces of that item in
// the chest, a description not read from the data, and a pair for an origin the screen Wiedza does not write.
test("the details of a counted item show its icon, its name, the count in the chest, its description and its pairs, and no numbers", async () => {
  // decision: D-503 "The details give how many of the item the chest holds as „w skrzynce: {n}”"
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(ItemDetails, { item: "stick", piece: null, inChest: 4 }),
    );
    const picture = host.querySelector(".item-details-icon .game-icon");
    assert.ok(picture, "the icon stands in its square");
    assert.match(picture.getAttribute("style"), /\/icons\/stick\.svg/);
    assert.deepEqual(texts(host, ".item-details-name"), ["Patyk"]);
    assert.deepEqual(texts(host, ".item-details-count"), ["w skrzynce: 4"]);
    assert.deepEqual(texts(host, ".item-details-description"), [
      "Sucha gałązka: paliwo do ognia i najprostsza broń.",
    ]);
    assert.deepEqual(texts(host, ".item-details-piece"), []);
    assert.deepEqual(texts(host, ".item-details-facts dt"), [
      "Skąd",
      "Bazowo, bez wprawy i umiejętności",
    ]);
    assert.deepEqual(texts(host, ".item-details-facts dd"), [
      "Zbierz z kafelków mapy",
      "w ognisku +20 min palenia · po zapaleniu pali się 3 min · grzeje 0,15 °C na minutę · 6 obrażeń na cios · wytrzymuje 8 ciosów",
    ]);
    await inAct(() => root.unmount());
  });
});

// Catches the words of the piece's line with the name of the item in front of them, which the name above
// already gives, a count of the piece's own in place of the count of the item in the chest, and a missing
// count for the second of two clubs. The origin line reads as the card of Wiedza reads it, a number joined to its noun.
test("the details of a club give its numbers in one line with no name of a field, and the count of the clubs in the chest", async () => {
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416), and of a piece its numbers in the words of its kind (D-471), and they close with „✕”, with a click outside them and with Escape."
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(ItemDetails, {
        item: "club",
        piece: { kind: "club", numbers: { damage: 14, blows: 22 }, wear: 6 },
        inChest: 2,
      }),
    );
    assert.deepEqual(texts(host, ".item-details-name"), ["Tłuk"]);
    assert.deepEqual(texts(host, ".item-details-count"), ["w skrzynce: 2"]);
    assert.deepEqual(texts(host, ".item-details-piece"), [
      "16/22 ciosów, 14 obrażeń",
    ]);
    assert.deepEqual(
      texts(host, ".item-details-facts dd")[0],
      "Wytwórz (1\u00a0kamień, 1\u00a0patyk, 1\u00a0sznur)",
    );
    await inAct(() => root.unmount());
  });
});

// Catches a control drawn inside the content: the window around the details closes with „✕”, a click
// outside or Escape, and none of that belongs to the part that draws the content.
test("the content of the details draws no button and no control of its own", async () => {
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416), and of a piece its numbers in the words of its kind (D-471), and they close with „✕”, with a click outside them and with Escape."
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(ItemDetails, { item: "stick", piece: null, inChest: 1 }),
    );
    assert.equal(host.querySelector("button, a, input"), null);
    await inAct(() => root.unmount());
  });
});

// --- the shared content of a card of a thing (D-503, D-535) ---------------------------------

// Catches a count line drawn where the card of Wiedza gives no count, and a count that is not `null`-aware.
test("the shared content with no count draws no line under the name and no plaque", async () => {
  // decision: D-503 "The details give how many of the item the chest holds as „w skrzynce: {n}”"
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(ThingDetails, {
        ...STICK,
        piece: null,
        facts: [],
        inChest: null,
      }),
    );
    assert.deepEqual(texts(host, ".item-details-name"), ["Patyk"]);
    assert.deepEqual(texts(host, ".item-details-count"), []);
    assert.equal(host.querySelector(".plaque-new"), null);
    assert.equal(host.querySelector(".item-details-closing"), null);
    await inAct(() => root.unmount());
  });
});

// Catches a plaque drawn after the description or outside the head, a word other than „nowe”, and a plaque
// missing where the thing is new.
test("the plaque „nowe” stands beside the name in the head where the thing is new", async () => {
  // decision: D-535 "The tile of a thing is a kind of the shared button (D-44) that stands in a grid: the icon of the thing over its name, its width taken from its grid, and the plaque „nowe” in its corner where the thing is new, a pill filled with `discovery` with its words in `page`."
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(ThingDetails, {
        ...STICK,
        piece: null,
        facts: [],
        inChest: null,
        isNew: true,
      }),
    );
    assert.deepEqual(texts(host, ".item-details-head .plaque-new"), ["nowe"]);
    assert.equal(host.querySelectorAll(".plaque-new").length, 1);
    const head = host.querySelector(".item-details-head");
    assert.ok(head.contains(host.querySelector(".plaque-new")));
    await inAct(() => root.unmount());
  });
});

// Catches a closing sentence drawn in the colour of the text instead of text-secondary, one drawn before the
// facts, and a sentence missing where it is given.
test("the closing sentence stands last, after the facts, in text-secondary", async () => {
  // The sentence is the one the card of Wiedza gives under the facts of a number (D-503, to be settled by the task).
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(ThingDetails, {
        ...STICK,
        piece: null,
        facts: [{ name: "Skąd", value: "Zbierz z kafelków mapy" }],
        inChest: null,
        closing: "Liczby bazowe, bez wprawy i umiejętności.",
      }),
    );
    assert.deepEqual(texts(host, ".item-details-closing"), [
      "Liczby bazowe, bez wprawy i umiejętności.",
    ]);
    const details = host.querySelector(".item-details");
    assert.equal(details.lastElementChild.className, "item-details-closing");
    await inAct(() => root.unmount());
  });
});

// Catches the closing sentence's colour, which is the one the decision gives it, set to another role.
test("the closing sentence takes text-secondary in its stylesheet rule", () => {
  // The role of a note is `text-secondary` (the styleguide's Roles table, D-40 behind it).
  assert.match(
    ruleOf(".item-details-closing"),
    /color: var\(--text-secondary\)/,
  );
});

// Catches the phone layout that keeps the value beside its name, where a long name leaves the value a
// column a word wide. jsdom lays nothing out, so the case reads the rule; the layout is the walk's.
test("in the phone layout the facts stand in one column, the value under its name", () => {
  const css = DETAILS_CSS.replace(/\s+/g, " ");
  const phone = css.indexOf("@media (width < 1280px) {");
  assert.ok(phone >= 0, "the stylesheet has a block of the phone layout");
  assert.match(
    css.slice(phone),
    /\.item-details-facts \{ grid-template-columns: 1fr; \}/,
  );
});

// Catches the chest's details drawn differently from the shared part they are built on, and a count of the
// chest lost on the way from ItemDetails to the shared part.
test("ItemDetails of the chest draws the same content as the shared part with the same count", async () => {
  // decision: D-503 "The details give how many of the item the chest holds as „w skrzynce: {n}”"
  await withPage(async ({ document }) => {
    const chest = await draw(
      document,
      createElement(ItemDetails, { item: "stick", piece: null, inChest: 4 }),
    );
    const shared = await draw(
      document,
      createElement(ThingDetails, {
        ...STICK,
        piece: null,
        facts: itemFacts("stick").facts,
        inChest: 4,
      }),
    );
    assert.equal(texts(chest.host, ".item-details-count")[0], "w skrzynce: 4");
    assert.equal(
      chest.host.querySelector(".item-details").outerHTML,
      shared.host.querySelector(".item-details").outerHTML,
    );
    await inAct(() => chest.root.unmount());
    await inAct(() => shared.root.unmount());
  });
});

// Catches the chest's details and the card of Wiedza that give the same item different words, such as a number
// joined to its noun in one and not in the other.
test("for every item the chest's details and the card of Wiedza hold the same facts, word for word", async () => {
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416)"
  const factsOf = (host) =>
    [
      ...host.querySelectorAll(
        ".item-details-facts dt, .item-details-facts dd",
      ),
    ].map((node) => node.textContent);
  await withPage(async ({ document }) => {
    for (const id of Object.keys(ITEMS)) {
      const chest = await draw(
        document,
        createElement(ItemDetails, { item: id, piece: null, inChest: 1 }),
      );
      const card = await draw(
        document,
        createElement(KnowledgeCard, {
          thing: { kind: "item", id },
          solvedMaps: [],
        }),
      );
      assert.deepEqual(factsOf(chest.host), factsOf(card.host), id);
      await inAct(() => chest.root.unmount());
      await inAct(() => card.root.unmount());
    }
  });
});
