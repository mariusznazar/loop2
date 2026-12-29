// Icon files as untrusted input (D-27, `icon-file-content`): the check is run on the real files
// and on made-up files holding each forbidden form, so that it can fail.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  ICON_CREDITS,
  ICON_SOURCE_COMMIT,
  SEARCH_ICON,
} from "../../dist/browser/view/credits.js";
import * as maps from "../../dist/browser/sim/data/map-defs.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { CAMPFIRE } from "../../dist/browser/sim/data/campfire.js";
import { FURNACE } from "../../dist/browser/sim/data/furnace.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { SCENE_KINDS } from "../../dist/browser/sim/data/scene-landscape.js";
import { CreditsSection } from "../../dist/browser/view/credits-section.js";

const ICONS = fileURLToPath(new URL("../../assets/icons/", import.meta.url));

const NAMESPACES = [
  ' xmlns="http://www.w3.org/2000/svg"',
  ' xmlns:xlink="http://www.w3.org/1999/xlink"',
];

/** Returns the reasons an SVG text is not safe to draw; an empty list means it passes. */
function violations(svg) {
  let text = svg;
  for (const declaration of NAMESPACES) text = text.replace(declaration, "");
  const found = [];
  if (!/^\s*<svg[\s>]/.test(text)) found.push("not an svg document");
  if (/<script/i.test(text)) found.push("script element");
  if (/<foreignObject/i.test(text)) found.push("foreignObject element");
  if (/\son[a-z]+\s*=/i.test(text)) found.push("event attribute");
  if (/<!DOCTYPE/i.test(text)) found.push("document type declaration");
  if (/<!ENTITY/i.test(text)) found.push("entity declaration");
  if (/<\?xml-stylesheet/i.test(text)) found.push("style sheet instruction");
  if (/<style/i.test(text)) found.push("style element");
  if (/@import/i.test(text)) found.push("css import");
  if (/(?:xlink:)?href\s*=(?!\s*["'])/i.test(text)) found.push("unquoted href");
  for (const match of text.matchAll(/(?:xlink:)?href\s*=\s*(["'])(.*?)\1/gi)) {
    if (!match[2].startsWith("#")) found.push("href outside the file");
  }
  for (const match of text.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/gi)) {
    if (!match[2].startsWith("#")) found.push("url( outside the file");
  }
  if (/https?:|data:|\/\//i.test(text)) found.push("external reference");
  return found;
}

const files = readdirSync(ICONS).filter((name) => name.endsWith(".svg"));

test("every icon file passes the untrusted-input rules", () => {
  assert.ok(files.length > 0, "no icon files found");
  for (const name of files) {
    assert.deepEqual(violations(readFileSync(ICONS + name, "utf8")), [], name);
  }
});

const OPEN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8">';
const CRAFTED = {
  "a script": `${OPEN}<script>alert(1)</script></svg>`,
  "an onload attribute": `<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"></svg>`,
  "a foreignObject": `${OPEN}<foreignObject><div/></foreignObject></svg>`,
  "an external href": `${OPEN}<image href="https://example.com/a.png"/></svg>`,
  "an external xlink:href": `${OPEN}<use xlink:href="other.svg#a"/></svg>`,
  "an external url(": `${OPEN}<path style="fill:url(https://example.com/a)"/></svg>`,
  "a data: URI": `${OPEN}<image href="data:image/png;base64,AAAA"/></svg>`,
  "a protocol-relative address": `${OPEN}<path d="M0 0" data-x="//example.com"/></svg>`,
  "an xmlns with another value": '<svg xmlns="http://example.com/svg"></svg>',
  "a <!DOCTYPE": `${OPEN}<!DOCTYPE svg></svg>`,
  "an <!ENTITY": `${OPEN}<!ENTITY x SYSTEM "file.txt"></svg>`,
  "an <?xml-stylesheet": `${OPEN}<?xml-stylesheet type="text/css" href="#s"?></svg>`,
  "a <style element": `${OPEN}<style>path{fill:red}</style></svg>`,
  "an @import": `${OPEN}<path style="@import 'a.css'"/></svg>`,
  "an unquoted href": `${OPEN}<use href=other.svg#a /></svg>`,
  "an unquoted xlink:href": `${OPEN}<use xlink:href=other.svg#a /></svg>`,
};

for (const [form, svg] of Object.entries(CRAFTED)) {
  test(`the check rejects an svg holding ${form}`, () => {
    assert.notDeepEqual(violations(svg), []);
  });
}

test("the check passes an svg holding only the two allowed namespace declarations", () => {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><use xlink:href="#a"/><path style="fill:url(#a)"/></svg>';
  assert.deepEqual(violations(svg), []);
});

/** The one colour the icon shapes are drawn in, light on the grey revealed tile. */
const LIGHT = "#f4f4f5";
const ALLOWED_ATTRIBUTES = ["xmlns", "viewBox", "d", "fill"];

test("every icon file is a light shape without a background: svg and path elements, allowed attributes only", () => {
  assert.ok(files.length > 0, "no icon files found");
  for (const name of files) {
    const svg = readFileSync(ICONS + name, "utf8");
    const elements = new Set(
      [...svg.matchAll(/<([A-Za-z][\w:-]*)/g)].map((match) => match[1]),
    );
    assert.deepEqual([...elements].sort(), ["path", "svg"], name);
    for (const match of svg.matchAll(/\s([A-Za-z][\w:-]*)\s*=/g)) {
      assert.ok(
        ALLOWED_ATTRIBUTES.includes(match[1]),
        `${name}: attribute ${match[1]}`,
      );
    }
    assert.doesNotMatch(svg, /d="M0 0h512v512H0z"/, `${name}: background path`);
    const paths = [...svg.matchAll(/<path\b([^>]*)>/g)];
    assert.ok(paths.length > 0, name);
    for (const path of paths)
      assert.match(
        path[1],
        new RegExp(`\\sfill="${LIGHT}"`),
        `${name}: a path not filled ${LIGHT}`,
      );
  }
});

const CHANGES = "zmienione (bez tła, jasny kolor)";

/**
 * How each icon file differs from its source. The files copied from the source repository had a
 * black background removed and the shape drawn light; `wood-pile.svg` was taken from its page as
 * the download with no background, so only its colour was changed; `hatchet.svg`, `trash-can.svg` and
 * `knapsack.svg` the same way.
 */
const CHANGES_OF = {
  "wood-pile": "zmienione (zmieniony kolor)",
  hatchet: "zmienione (zmieniony kolor)",
  pickaxe: "zmienione (bez tła, jasny kolor, bez skały)",
  "trash-can": "zmienione (zmieniony kolor)",
  knapsack: "zmienione (zmieniony kolor)",
};
const changesOf = (icon) => CHANGES_OF[icon] ?? CHANGES;

test("each icon credit says how the file differs from its source, those taken with no background by their colour alone", () => {
  for (const [icon, credit] of Object.entries(ICON_CREDITS))
    assert.equal(credit.changes, changesOf(icon), icon);
});

// --- the folded credits: a React section, read as markup, which needs no document ---------------

/** The section as markup; no `document` stands, as the section needs none. */
const sectionMarkup = () => renderToStaticMarkup(createElement(CreditsSection));

/** The text of a piece of markup: its tags dropped, its entities left as written. */
const textOfMarkup = (markup) => markup.replace(/<[^>]*>/g, "");

/** The `<li>` elements of the section's markup. */
const itemsOf = (markup) =>
  [...markup.matchAll(/<li>(.*?)<\/li>/g)].map((match) => match[1]);

/** The links of one credit: their attribute text and their text. */
const linksOf = (item) =>
  [...item.matchAll(/<a ([^>]*)>(.*?)<\/a>/g)].map((match) => ({
    attributes: match[1],
    text: match[2],
  }));

/** Each icon's title as its page on game-icons.net gives it (environment facts game-icons-*-title). */
const TITLES = {
  "wood-stick": "Wood stick icon",
  "berry-bush": "Berry bush icon",
  fern: "Fern icon",
  flax: "Flax icon",
  campfire: "Campfire icon",
  furnace: "Furnace icon",
  broadsword: "Broadsword icon",
  breastplate: "Breastplate icon",
  "war-pick": "War pick icon",
  binoculars: "Binoculars icon",
  hiking: "Hiking icon",
  "direction-sign": "Direction sign icon",
  grab: "Grab icon",
  "claw-hammer": "Claw hammer icon",
  "match-tip": "Match tip icon",
  logging: "Logging icon",
  meal: "Meal icon",
  "deadly-strike": "Deadly strike icon",
  "boot-kick": "Boot kick icon",
  dodge: "Dodge icon",
  "wood-pile": "Wood Pile icon",
  "wolf-head": "Wolf head icon",
  "bear-head": "Bear head icon",
  "bandage-roll": "Bandage roll icon",
  "first-aid-kit": "First aid kit icon",
  cultist: "Cultist icon",
  anvil: "Anvil icon",
  "chef-toque": "Chef toque icon",
  "magnifying-glass": "Magnifying glass icon",
  padlock: "Padlock icon",
  gloves: "Gloves icon",
  rock: "Rock icon",
  "rope-coil": "Rope coil icon",
  "wood-club": "Wood club icon",
  "fox-head": "Fox head icon",
  "auto-repair": "Auto repair icon",
  "heat-haze": "Heat haze icon",
  "spark-spirit": "Spark spirit icon",
  "wind-slap": "Wind slap icon",
  whirlwind: "Whirlwind icon",
  "burning-embers": "Burning embers icon",
  "frozen-orb": "Frozen orb icon",
  "radar-sweep": "Radar sweep icon",
  "glowing-hands": "Glowing hands icon",
  "berries-bowl": "Berries bowl icon",
  mushrooms: "Mushrooms icon",
  log: "Log icon",
  "primitive-torch": "Primitive torch icon",
  "herbs-bundle": "Herbs bundle icon",
  "arm-bandage": "Arm bandage icon",
  "animal-hide": "Animal hide icon",
  "saber-tooth": "Saber tooth icon",
  paw: "Paw icon",
  "plain-dagger": "Plain dagger icon",
  "stone-spear": "Stone spear icon",
  "bone-knife": "Bone knife icon",
  "winter-hat": "Winter hat icon",
  poncho: "Poncho icon",
  trousers: "Trousers icon",
  "leather-vest": "Leather vest icon",
  "fur-shirt": "Fur shirt icon",
  "tribal-shield": "Tribal shield icon",
  hatchet: "Hatchet icon",
  "trash-can": "Trash can icon",
  knapsack: "Knapsack icon",
  "flint-spark": "Flint spark icon",
  "lantern-flame": "Lantern flame icon",
  sparkles: "Sparkles icon",
  "stone-wheel": "Stone wheel icon",
  ore: "Ore icon",
  pickaxe: "Mining icon",
  "sewing-needle": "Sewing needle icon",
  crowbar: "Crowbar icon",
  "foot-trip": "Foot trip icon",
  "anvil-impact": "Anvil impact icon",
  "thrown-knife": "Thrown knife icon",
  magnet: "Magnet icon",
  "candle-flame": "Candle flame icon",
  "flaming-arrow": "Flaming arrow icon",
  "ice-spear": "Ice spear icon",
  sun: "Sun icon",
  "edge-crack": "Edge crack icon",
  character: "Character icon",
  "camp-cooking-pot": "Camp cooking pot icon",
  cauldron: "Cauldron icon",
  "teapot-leaves": "Teapot leaves icon",
};

/** The icon files that are the product's own drawings, which take no credit (D-27). */
const OWN_DRAWINGS = ["split-rock", "whetstone"];

/**
 * The icons of the items, one line each, the first lines of the section: the resources', the rope's
 * and the club's, the bandage's, whose icon is the first aid kit's and which no map holds, then
 * those of the dried berry, the mushroom, the two dishes of the cook, the log, the torch, the herb and
 * the poultice, then the loot of the beaten creatures, the four weapons, the five pieces of
 * clothing, the shield, the breastplate, the hatchet, the flint and the lantern, and last the item of
 * „Plecy”, in the order of the data (items.ts).
 * The mushroom and the herb are resources, so they take their words from their resource row.
 */
const ITEM_ICONS = [
  { name: "patyk", icon: "wood-stick" },
  { name: "jagoda", icon: "berry-bush" },
  { name: "mech", icon: "fern" },
  { name: "włókno", icon: "flax" },
  { name: "kamień", icon: "rock" },
  { name: "sznur", icon: "rope-coil" },
  { name: "tłuk", icon: "wood-club" },
  { name: "opatrunek", icon: "first-aid-kit" },
  { name: "suszona jagoda", icon: "berries-bowl" },
  { name: "grzyb", icon: "mushrooms" },
  { name: "zupa jagodowa", icon: "cauldron" },
  { name: "gorący wywar z mchu", icon: "teapot-leaves" },
  { name: "szczapa", icon: "log" },
  { name: "pochodnia", icon: "primitive-torch" },
  { name: "zioło", icon: "herbs-bundle" },
  { name: "okład z ziół", icon: "arm-bandage" },
  { name: "skóra wilka", icon: "animal-hide" },
  { name: "kieł wilka", icon: "saber-tooth" },
  { name: "futro niedźwiedzia", icon: "paw" },
  { name: "kamienny nóż", icon: "plain-dagger" },
  { name: "włócznia", icon: "stone-spear" },
  { name: "nóż z kła", icon: "bone-knife" },
  { name: "miecz", icon: "broadsword" },
  { name: "czapka z włókna", icon: "winter-hat" },
  { name: "kaftan z włókna", icon: "poncho" },
  { name: "nogawice z włókna", icon: "trousers" },
  { name: "kaftan ze skóry", icon: "leather-vest" },
  { name: "kaftan z futra", icon: "fur-shirt" },
  { name: "tarcza ze skóry", icon: "tribal-shield" },
  { name: "napierśnik", icon: "breastplate" },
  { name: "toporek", icon: "hatchet" },
  { name: "krzesiwo", icon: "flint-spark" },
  { name: "latarenka", icon: "lantern-flame" },
  { name: "ruda", icon: "ore" },
  { name: "kilof", icon: "pickaxe" },
  { name: "żelazny kilof", icon: "war-pick" },
  { name: "nosidło ze skóry", icon: "knapsack" },
];

/** Where the lines of the section after the items' stand: the two campfires', the furnace's and the actions'. */
const CAMPFIRE_AT = ITEM_ICONS.length;
const ACTIONS_AT = CAMPFIRE_AT + 3;

/**
 * The icons of the actions, one line each in the section, after the furnace's: named by the actions
 * that show the icon, in the order of the data (actions.ts); „Ucisk” and „Opatrz” bring the roll of
 * bandage, and „Wytwórz” and „Przekuj” join „Wytwórz — ognisko”, whose icon they share, as the
 * other actions at the furnace join the ones at the campfire.
 */
const ACTION_ICONS = [
  { name: "Eksploruj", icon: "binoculars" },
  { name: "Wędruj", icon: "hiking" },
  { name: "Idź, Idź — ognisko, Idź — piec", icon: "direction-sign" },
  { name: "Zbierz, Obchód", icon: "grab" },
  { name: "Odłup", icon: "edge-crack" },
  { name: "Wyrzuć", icon: "trash-can" },
  { name: "Wytwórz — ognisko, Wytwórz, Przekuj", icon: "claw-hammer" },
  { name: "Zapal — ognisko, Zapal, Rozdmuchaj — piec", icon: "match-tip" },
  { name: "Skrzesaj — ognisko, Skrzesaj, Rozpal — piec", icon: "sparkles" },
  { name: "Rozpal latarenką — ognisko", icon: "lantern-flame" },
  { name: "Zasil, Dołóż do pieca", icon: "logging" },
  { name: "Rozbierz — ognisko", icon: "crowbar" },
  { name: "Zjedz", icon: "meal" },
  { name: "Ugotuj, Ugotuj garnek", icon: "camp-cooking-pot" },
  { name: "Uderz", icon: "deadly-strike" },
  { name: "Rzuć", icon: "thrown-knife" },
  { name: "Kopnij", icon: "boot-kick" },
  { name: "Kopnij w łapę", icon: "foot-trip" },
  { name: "Odskocz", icon: "dodge" },
  { name: "Iskra", icon: "spark-spirit" },
  { name: "Podmuch", icon: "wind-slap" },
  { name: "Zawierucha", icon: "whirlwind" },
  { name: "Żar", icon: "burning-embers" },
  { name: "Szron", icon: "frozen-orb" },
  { name: "Ucisk, Opatrz", icon: "bandage-roll" },
  { name: "Załóż", icon: "gloves" },
  { name: "Napraw", icon: "auto-repair" },
  { name: "Naostrz", icon: "stone-wheel" },
  { name: "Załataj", icon: "sewing-needle" },
  { name: "Otul", icon: "heat-haze" },
  { name: "Wyczuj", icon: "radar-sweep" },
  { name: "Przywołaj", icon: "magnet" },
  { name: "Odnów", icon: "glowing-hands" },
  { name: "Wielka odnowa", icon: "anvil-impact" },
  { name: "Zaklnij płomykiem", icon: "candle-flame" },
  { name: "Zaklnij żarem", icon: "flaming-arrow" },
  { name: "Zaklnij szronem", icon: "ice-spear" },
  { name: "Zaklnij ciepłem", icon: "sun" },
];

/** The icons of the creatures, one line each after the actions' and in the order of the data: the wolf's, the bear's, then the fox's (creatures.ts). */
const CREATURE_ICONS = [
  { name: "wilk", icon: "wolf-head" },
  { name: "niedźwiedź", icon: "bear-head" },
  { name: "lis", icon: "fox-head" },
];

/** The icon of the archetypes, one line after the creatures' (archetypes.ts). */
const ARCHETYPE_ICONS = [
  { name: "Mag żywiołów", icon: "cultist" },
  { name: "Kucharz", icon: "chef-toque" },
  { name: "Rzemieślnik", icon: "anvil" },
];

/**
 * The icons of the interface, which stand for no thing of the game's data, one line each after the
 * archetypes': the magnifying glass of the search fields of the catalog of maps and of a pick of a
 * thing, the padlock of a map not open yet on the strip of its region (D-149), and the bust of a map
 * with somebody not met (D-331).
 */
const INTERFACE_ICONS = [
  { name: "szukanie mapy, zasobu albo rzeczy", icon: "magnifying-glass" },
  { name: "kłódka mapy", icon: "padlock" },
  { name: "znak, że ktoś jest na mapie", icon: "character" },
];

/**
 * Every icon the section credits, in its order: the items, the campfire, the extinguished campfire, the
 * furnace, the actions, the creatures, the archetypes, then the icons of the interface.
 */
const NAMED = [
  ...ITEM_ICONS,
  CAMPFIRE,
  CAMPFIRE.extinguished,
  FURNACE,
  ...ACTION_ICONS,
  ...CREATURE_ICONS,
  ...ARCHETYPE_ICONS,
  ...INTERFACE_ICONS,
];

test("the section credits the campfire's icon, by Lorc, after the five items' icons", () => {
  const items = itemsOf(sectionMarkup());
  assert.equal(items.length, NAMED.length);
  assert.equal(
    textOfMarkup(items[CAMPFIRE_AT]),
    "ognisko: „Campfire icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[CAMPFIRE_AT])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/lorc\/campfire\.html"/,
  );
});

test("the section credits the extinguished campfire's icon, by Delapouite, right after the campfire's", () => {
  const items = itemsOf(sectionMarkup());
  assert.equal(
    textOfMarkup(items[CAMPFIRE_AT + 1]),
    "ognisko wygasłe: „Wood Pile icon”, Delapouite, game-icons.net, CC BY 3.0, zmienione (zmieniony kolor)",
  );
  assert.match(
    linksOf(items[CAMPFIRE_AT + 1])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/delapouite\/wood-pile\.html"/,
  );
});

test("the section credits the furnace's icon, by Delapouite, right after the extinguished campfire's", () => {
  const items = itemsOf(sectionMarkup());
  assert.equal(
    textOfMarkup(items[CAMPFIRE_AT + 2]),
    "piec: „Furnace icon”, Delapouite, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[CAMPFIRE_AT + 2])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/delapouite\/furnace\.html"/,
  );
});

test("the section credits the bandage's icon, the first aid kit by Delapouite, among the items' lines, before the catalog's six and the campfire's", () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source"
  const items = itemsOf(sectionMarkup());
  const bandageAt = ITEM_ICONS.findIndex(
    (item) => item.icon === "first-aid-kit",
  );
  assert.equal(bandageAt, 7);
  assert.equal(
    textOfMarkup(items[bandageAt]),
    "opatrunek: „First aid kit icon”, Delapouite, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[bandageAt])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/delapouite\/first-aid-kit\.html"/,
  );
});

test("the section credits „Opatrz”'s icon, the roll of bandage by Lorc, once, among the actions' icons after „Szron”", () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source"
  const items = itemsOf(sectionMarkup());
  const at =
    ACTIONS_AT + ACTION_ICONS.findIndex((a) => a.name === "Ucisk, Opatrz");
  assert.equal(
    textOfMarkup(items[at]),
    "Ucisk, Opatrz: „Bandage roll icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[at])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/lorc\/bandage-roll\.html"/,
  );
  assert.match(textOfMarkup(items[at - 1]), /^Szron: /);
  assert.equal(
    items.filter((item) => item.includes("bandage-roll.html")).length,
    1,
  );
});

test("the bandage's data names the icon file first-aid-kit.svg and its title on game-icons.net, and the file exists", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  assert.equal(ITEMS.bandage.icon, "first-aid-kit");
  assert.equal(ITEMS.bandage.iconTitle, "First aid kit icon");
  assert.ok(existsSync(`${ICONS}first-aid-kit.svg`));
});

test("the icons of ore and pickaxe are credited with their author, their page on game-icons.net and their change", () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source"
  assert.deepEqual(ICON_CREDITS.ore, {
    author: "Faithtoken",
    sourceUrl: "https://game-icons.net/1x1/faithtoken/ore.html",
    changes: CHANGES,
  });
  assert.deepEqual(ICON_CREDITS.pickaxe, {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/mining.html",
    changes: CHANGES_OF.pickaxe,
  });
});

test("the icon of Odłup is credited with its author, their page on game-icons.net and their change", () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source"
  assert.deepEqual(ICON_CREDITS["edge-crack"], {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/edge-crack.html",
    changes: CHANGES,
  });
});

test("the actions Odłup and Rozłup name their own icons with their titles, and the files exist", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  assert.equal(ACTIONS.chip.icon, "edge-crack");
  assert.equal(ACTIONS.chip.iconTitle, "Edge crack icon");
  assert.equal(ACTIONS.split.icon, "split-rock");
  assert.equal(ACTIONS.split.iconTitle, null);
  for (const icon of ["edge-crack", "split-rock"])
    assert.ok(existsSync(`${ICONS}${icon}.svg`), icon);
});

test("the data names the icons of ore, pickaxe and whetstone, the titles of the first two, and their files exist", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  assert.equal(ITEMS.ore.icon, "ore");
  assert.equal(ITEMS.ore.iconTitle, "Ore icon");
  assert.equal(ITEMS.pickaxe.icon, "pickaxe");
  assert.equal(ITEMS.pickaxe.iconTitle, "Mining icon");
  assert.equal(ITEMS.whetstone.icon, "whetstone");
  assert.equal(ITEMS.whetstone.iconTitle, null);
  for (const icon of ["ore", "pickaxe", "whetstone"])
    assert.ok(existsSync(`${ICONS}${icon}.svg`), icon);
});

test("the section credits the actions' icons after the campfires' and the furnace's, one line each, in the order of the data", () => {
  const items = itemsOf(sectionMarkup());
  assert.deepEqual(
    items
      .slice(ACTIONS_AT, ACTIONS_AT + ACTION_ICONS.length)
      .map((item) => textOfMarkup(item).split(":")[0]),
    ACTION_ICONS.map((action) => action.name),
  );
});

test("the section credits the wolf's icon, by Lorc, after the actions' icons and before the bear's", () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source"
  const items = itemsOf(sectionMarkup());
  const at = ACTIONS_AT + ACTION_ICONS.length;
  assert.equal(
    textOfMarkup(items[at]),
    "wilk: „Wolf head icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[at])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/lorc\/wolf-head\.html"/,
  );
  assert.match(textOfMarkup(items[at + 1]), /^niedźwiedź: /);
});

test("the section credits the bear's icon, by Delapouite, after the wolf's and before the fox's", () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source"
  const items = itemsOf(sectionMarkup());
  const at = ACTIONS_AT + ACTION_ICONS.length + 1;
  assert.equal(
    textOfMarkup(items[at]),
    "niedźwiedź: „Bear head icon”, Delapouite, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[at])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/delapouite\/bear-head\.html"/,
  );
  assert.match(textOfMarkup(items[at + 1]), /^lis: /);
});

test("the section credits the fox's icon, by Lorc, after the bear's and before the archetype's", () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source"
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name"
  const items = itemsOf(sectionMarkup());
  const at = ACTIONS_AT + ACTION_ICONS.length + 2;
  assert.equal(
    textOfMarkup(items[at]),
    "lis: „Fox head icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[at])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/lorc\/fox-head\.html"/,
  );
  assert.match(textOfMarkup(items[at + 1]), /^Mag żywiołów: /);
});

test("the fox's data names the icon file fox-head.svg and its title on game-icons.net, and the file exists", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name"
  assert.equal(CREATURES.fox.icon, "fox-head");
  assert.equal(CREATURES.fox.iconTitle, "Fox head icon");
  assert.ok(existsSync(`${ICONS}fox-head.svg`));
});

test("the section credits the archetypes' icons, the mage's cultist, the cook's chef toque and the craftsman's anvil, after the creatures' and before the icons of the interface", () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source"
  // decision: D-446 "The icon of an archetype is an icon of game-icons.net (D-27) whose file the archetype's data names"
  const items = itemsOf(sectionMarkup());
  const at = ACTIONS_AT + ACTION_ICONS.length + CREATURE_ICONS.length;
  assert.equal(
    textOfMarkup(items[at]),
    "Mag żywiołów: „Cultist icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[at])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/lorc\/cultist\.html"/,
  );
  assert.equal(
    textOfMarkup(items[at + 1]),
    "Kucharz: „Chef toque icon”, Delapouite, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[at + 1])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/delapouite\/chef-toque\.html"/,
  );
  assert.equal(
    textOfMarkup(items[at + 2]),
    "Rzemieślnik: „Anvil icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[at + 2])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/lorc\/anvil\.html"/,
  );
  assert.match(
    textOfMarkup(items[at + 3]),
    /^szukanie mapy, zasobu albo rzeczy: /,
  );
});

test("the section credits the magnifying glass of the search field, by Lorc, after the archetype's", () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source"
  const items = itemsOf(sectionMarkup());
  const at =
    ACTIONS_AT +
    ACTION_ICONS.length +
    CREATURE_ICONS.length +
    ARCHETYPE_ICONS.length;
  assert.equal(
    textOfMarkup(items[at]),
    "szukanie mapy, zasobu albo rzeczy: „Magnifying glass icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[at])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/lorc\/magnifying-glass\.html"/,
  );
  assert.match(textOfMarkup(items[at + 1]), /^kłódka mapy: /);
  assert.equal(items.length, at + 3);
});

test("the section credits the padlock of a map not open yet, by Lorc, right after the magnifying glass's", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  // decision: D-149 "A map whose opening map is still unsolved stands on the strip of its region in the tab „Krainy” as a circle on `panel` framed in `divider`, with a padlock in `text-label` and no name"
  const items = itemsOf(sectionMarkup());
  const at =
    ACTIONS_AT +
    ACTION_ICONS.length +
    CREATURE_ICONS.length +
    ARCHETYPE_ICONS.length +
    1;
  assert.equal(
    textOfMarkup(items[at]),
    "kłódka mapy: „Padlock icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  );
  assert.match(
    linksOf(items[at])[0].attributes,
    /^href="https:\/\/game-icons\.net\/1x1\/lorc\/padlock\.html"/,
  );
});

test("the padlock's credit names the file padlock.svg and its title on game-icons.net, and the file exists", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  // decision: D-149 "A map whose opening map is still unsolved stands on the strip of its region in the tab „Krainy” as a circle on `panel` framed in `divider`, with a padlock in `text-label` and no name"
  assert.equal(ICON_CREDITS.padlock?.author, "Lorc");
  assert.equal(TITLES.padlock, "Padlock icon");
  assert.ok(INTERFACE_ICONS.some((named) => named.icon === "padlock"));
  assert.ok(existsSync(`${ICONS}padlock.svg`));
});

test("the search field's icon names the file magnifying-glass.svg and its title on game-icons.net, and the file exists", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  assert.equal(SEARCH_ICON.icon, "magnifying-glass");
  assert.equal(SEARCH_ICON.iconTitle, "Magnifying glass icon");
  assert.ok(existsSync(`${ICONS}magnifying-glass.svg`));
});

test("the craftsman's data names the icon file anvil.svg and its title on game-icons.net, and the file exists", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  // decision: D-446 "The icon of an archetype is an icon of game-icons.net (D-27) whose file the archetype's data names, and it stands before the archetype's name, drawn as a mask in the colour of that name"
  assert.ok(ARCHETYPES.craftsman, "the craftsman is in the data");
  assert.equal(ARCHETYPES.craftsman.icon, "anvil");
  assert.equal(ARCHETYPES.craftsman.iconTitle, "Anvil icon");
  assert.ok(existsSync(`${ICONS}anvil.svg`));
});

test("the elemental mage's data names the icon file cultist.svg and its title on game-icons.net, and the file exists", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  // decision: D-446 "The icon of an archetype is an icon of game-icons.net (D-27) whose file the archetype's data names, and it stands before the archetype's name, drawn as a mask in the colour of that name"
  assert.equal(ARCHETYPES.elementalMage.icon, "cultist");
  assert.equal(ARCHETYPES.elementalMage.iconTitle, "Cultist icon");
  assert.ok(existsSync(`${ICONS}cultist.svg`));
});

test("the wolf's data names the icon file wolf-head.svg and its title on game-icons.net, and the file exists", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop"
  assert.equal(CREATURES.wolf.icon, "wolf-head");
  assert.equal(CREATURES.wolf.iconTitle, "Wolf head icon");
  assert.ok(existsSync(`${ICONS}wolf-head.svg`));
});

test("the bear's data names the icon file bear-head.svg and its title on game-icons.net, and the file exists", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name"
  assert.equal(CREATURES.bear.icon, "bear-head");
  assert.equal(CREATURES.bear.iconTitle, "Bear head icon");
  assert.ok(existsSync(`${ICONS}bear-head.svg`));
});

test("the campfire's data names the icon file campfire.svg and its title on game-icons.net", () => {
  assert.equal(CAMPFIRE.icon, "campfire");
  assert.equal(CAMPFIRE.iconTitle, "Campfire icon");
});

test("the extinguished campfire's data names the icon file wood-pile.svg and its title on game-icons.net", () => {
  assert.equal(CAMPFIRE.extinguished.icon, "wood-pile");
  assert.equal(CAMPFIRE.extinguished.iconTitle, "Wood Pile icon");
});

test("each icon the data names, the campfire's included, exists as a file", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  const names = NAMED.map((named) => named.icon);
  assert.ok(names.includes(CAMPFIRE.icon));
  for (const icon of names) assert.ok(existsSync(`${ICONS}${icon}.svg`), icon);
});

test("each action of the data names an icon and its title, and the icon file exists", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`"
  // decision: D-291 "Each action has one icon, which stands for it in a program rule's row, in its cell of the pick, over the mage's head, in the rows „Teraz” and „Potem” under the scene and on the screen Wiedza, above its name on a tile and beside its name in its card; an action with a target shows the icon of the action, never one of its target"
  for (const [id, action] of Object.entries(ACTIONS)) {
    assert.ok(action.icon, `${id} names no icon`);
    assert.equal(
      action.iconTitle === null,
      OWN_DRAWINGS.includes(action.icon),
      `${id}: a title exactly where the icon is no own drawing`,
    );
    assert.ok(
      existsSync(`${ICONS}${action.icon}.svg`),
      `${id}: ${action.icon}`,
    );
  }
});

test("each icon file has a credit with an author and the source commit", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose"
  assert.match(ICON_SOURCE_COMMIT, /^[0-9a-f]{40}$/);
  for (const named of NAMED) {
    const credit = ICON_CREDITS[named.icon];
    assert.ok(credit, named.icon);
    assert.ok(credit.author.length > 0, named.icon);
    assert.match(credit.sourceUrl, /^https:\/\/game-icons\.net\//, named.icon);
  }
  for (const name of files) {
    const stem = name.replace(/\.svg$/, "");
    assert.equal(
      stem in ICON_CREDITS,
      !OWN_DRAWINGS.includes(stem),
      `${name}: a credit exactly where the icon is no own drawing`,
    );
  }
});

test("the product's own drawings stand in the icon directory, and the section credits none of them", () => {
  // decision: D-27 "The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose"
  const markup = sectionMarkup();
  for (const icon of OWN_DRAWINGS) {
    assert.ok(existsSync(`${ICONS}${icon}.svg`), icon);
    assert.equal(ICON_CREDITS[icon], undefined, icon);
  }
  // The whetstone and „Rozłup” show own drawings, so no line names either.
  assert.doesNotMatch(markup, /<li>(osełka|Rozłup)\b/u);
});

test("the section is the row of a folded collapser named Autorzy grafiki with its caption, and the list of credits stays in the markup, hidden, which the collapser names", () => {
  // decision: D-27 "On the login card the section of credits stands folded under the row of its collapser (D-500), whose caption reads „Autorzy grafiki”."
  assert.equal(globalThis.document, undefined);
  const markup = sectionMarkup();
  const listId = /aria-controls="([^"]+)"/.exec(markup)?.[1];
  assert.ok(listId, "the collapser names the list it folds");
  assert.match(
    markup,
    new RegExp(
      `^<div class="credits-section"><div class="credits-row collapser-row"><button type="button" class="button collapser" aria-label="Autorzy grafiki" aria-expanded="false" aria-controls="${listId}"><svg [^>]*>.*?</svg></button><span class="credits-caption">Autorzy grafiki</span></div><ul class="credits" id="${listId}" hidden="">.*</ul></div>$`,
    ),
  );
  assert.doesNotMatch(markup, /<details|<summary/, "no details element");
  assert.doesNotMatch(markup, /\son[a-z]+=|<script/i, "no script");
  assert.equal(
    itemsOf(markup).length,
    NAMED.length,
    "every credit stands in the markup while the section is folded",
  );
});

test("each line of the section holds the icon's title, author, game-icons.net, CC BY 3.0 and the change, for the icon of each credit", () => {
  const items = itemsOf(sectionMarkup());
  assert.equal(items.length, NAMED.length);
  NAMED.forEach((named, i) => {
    assert.equal(
      textOfMarkup(items[i]),
      `${named.name}: „${TITLES[named.icon]}”, ${ICON_CREDITS[named.icon].author}, game-icons.net, CC BY 3.0, ${changesOf(named.icon)}`,
    );
  });
});

// --- where the pictures in assets/sprites come from: each file has its source, each pack that asks, its line --

const SPRITES = fileURLToPath(
  new URL("../../assets/sprites/", import.meta.url),
);

/** The source of a picture drawn for this game, beside the packs; it owes no credit. */
const OWN_DRAWING = "the game's own drawings";

/**
 * Where the scene's pictures come from (D-271), the pack and the game's own drawings, and whether a
 * credit is asked for: Pixel Crawler asks for none but of a project with a saxophone solo, which the game
 * has not (environment fact pixel-crawler-terms), and the game's own drawings are of no pack.
 */
const SPRITE_PACKS = {
  "Pixel Crawler": { asksForCredit: false },
  [OWN_DRAWING]: { asksForCredit: false },
};

/**
 * The source of each PNG file directly in assets/sprites/: its pack, or the game's own drawings. A new
 * file is added here with what it was made from, which is how the credits come to be asked about it. The
 * own drawings of a kind of place do not stand here: the data of the kind name them (D-622).
 */
const PACK_OF_SPRITE = {
  "bear-bite.png": OWN_DRAWING,
  "bear-death.png": OWN_DRAWING,
  "bear-idle.png": OWN_DRAWING,
  "bear-poses.png": OWN_DRAWING,
  "bear-run.png": OWN_DRAWING,
  "berry-bush.png": OWN_DRAWING,
  "camp-clearing.png": "Pixel Crawler",
  "chest.png": "Pixel Crawler",
  "cook-body-parts.png": OWN_DRAWING,
  "cook-body.png": OWN_DRAWING,
  "cook-breastplate-parts.png": OWN_DRAWING,
  "cook-breastplate.png": OWN_DRAWING,
  "cook-fiber-cap-parts.png": OWN_DRAWING,
  "cook-fiber-cap.png": OWN_DRAWING,
  "cook-fiber-leggings-parts.png": OWN_DRAWING,
  "cook-fiber-leggings.png": OWN_DRAWING,
  "cook-fiber-tunic-parts.png": OWN_DRAWING,
  "cook-fiber-tunic.png": OWN_DRAWING,
  "cook-fur-tunic-parts.png": OWN_DRAWING,
  "cook-fur-tunic.png": OWN_DRAWING,
  "cook-hide-carrier-parts.png": OWN_DRAWING,
  "cook-hide-carrier.png": OWN_DRAWING,
  "cook-hide-shield-parts.png": OWN_DRAWING,
  "cook-hide-shield.png": OWN_DRAWING,
  "cook-leather-tunic-parts.png": OWN_DRAWING,
  "cook-leather-tunic.png": OWN_DRAWING,
  "cook-start-head-parts.png": OWN_DRAWING,
  "cook-start-head.png": OWN_DRAWING,
  "cook-start-legs-parts.png": OWN_DRAWING,
  "cook-start-legs.png": OWN_DRAWING,
  "cook-start-torso-parts.png": OWN_DRAWING,
  "cook-start-torso.png": OWN_DRAWING,
  "craftsman-body-parts.png": OWN_DRAWING,
  "craftsman-body.png": OWN_DRAWING,
  "craftsman-breastplate-parts.png": OWN_DRAWING,
  "craftsman-breastplate.png": OWN_DRAWING,
  "craftsman-fiber-cap-parts.png": OWN_DRAWING,
  "craftsman-fiber-cap.png": OWN_DRAWING,
  "craftsman-fiber-leggings-parts.png": OWN_DRAWING,
  "craftsman-fiber-leggings.png": OWN_DRAWING,
  "craftsman-fiber-tunic-parts.png": OWN_DRAWING,
  "craftsman-fiber-tunic.png": OWN_DRAWING,
  "craftsman-fur-tunic-parts.png": OWN_DRAWING,
  "craftsman-fur-tunic.png": OWN_DRAWING,
  "craftsman-hide-carrier-parts.png": OWN_DRAWING,
  "craftsman-hide-carrier.png": OWN_DRAWING,
  "craftsman-hide-shield-parts.png": OWN_DRAWING,
  "craftsman-hide-shield.png": OWN_DRAWING,
  "craftsman-leather-tunic-parts.png": OWN_DRAWING,
  "craftsman-leather-tunic.png": OWN_DRAWING,
  "craftsman-start-head-parts.png": OWN_DRAWING,
  "craftsman-start-head.png": OWN_DRAWING,
  "craftsman-start-legs-parts.png": OWN_DRAWING,
  "craftsman-start-legs.png": OWN_DRAWING,
  "craftsman-start-torso-parts.png": OWN_DRAWING,
  "craftsman-start-torso.png": OWN_DRAWING,
  "dry-grass.png": OWN_DRAWING,
  "dust.png": OWN_DRAWING,
  "fight-signs.png": OWN_DRAWING,
  "fight-spells.png": OWN_DRAWING,
  "fire-small.png": OWN_DRAWING,
  "fire.png": OWN_DRAWING,
  "forest-ground.png": "Pixel Crawler",
  "forest-pine-low.png": "Pixel Crawler",
  "forest-pine-low2.png": "Pixel Crawler",
  "forest-pine-tall.png": "Pixel Crawler",
  "forest-pine-tall2.png": "Pixel Crawler",
  "forest-sapling-snow.png": "Pixel Crawler",
  "forest-scene.png": "Pixel Crawler",
  "forest-tree-snow.png": "Pixel Crawler",
  "fox-bite.png": OWN_DRAWING,
  "fox-death.png": OWN_DRAWING,
  "fox-idle.png": OWN_DRAWING,
  "fox-poses.png": OWN_DRAWING,
  "fox-run.png": OWN_DRAWING,
  "furnace.png": OWN_DRAWING,
  "held-bandage.png": OWN_DRAWING,
  "held-bell.png": OWN_DRAWING,
  "held-belt.png": OWN_DRAWING,
  "held-berry-bite.png": OWN_DRAWING,
  "held-bowl.png": OWN_DRAWING,
  "held-burning-branch.png": OWN_DRAWING,
  "held-cloth-piece.png": OWN_DRAWING,
  "held-cord-ball.png": OWN_DRAWING,
  "held-corded-handle.png": OWN_DRAWING,
  "held-crowbar.png": OWN_DRAWING,
  "held-dowsing-rod.png": OWN_DRAWING,
  "held-dry-grass.png": OWN_DRAWING,
  "held-fire-steel.png": OWN_DRAWING,
  "held-ladle.png": OWN_DRAWING,
  "held-lantern.png": OWN_DRAWING,
  "held-hammer.png": OWN_DRAWING,
  "held-hatchet.png": OWN_DRAWING,
  "held-hearth-ring.png": OWN_DRAWING,
  "held-hearth-stone.png": OWN_DRAWING,
  "held-iron-pickaxe.png": OWN_DRAWING,
  "held-light-hoop.png": OWN_DRAWING,
  "held-light-orb.png": OWN_DRAWING,
  "held-light-ribbon.png": OWN_DRAWING,
  "held-needle.png": OWN_DRAWING,
  "held-palm-flame.png": OWN_DRAWING,
  "held-pickaxe.png": OWN_DRAWING,
  "held-plain-handle.png": OWN_DRAWING,
  "held-pot.png": OWN_DRAWING,
  "held-poultice.png": OWN_DRAWING,
  "held-sack.png": OWN_DRAWING,
  "held-split-log.png": OWN_DRAWING,
  "held-spyglass.png": OWN_DRAWING,
  "held-staff.png": OWN_DRAWING,
  "held-sword.png": OWN_DRAWING,
  "held-tinder-branch.png": OWN_DRAWING,
  "held-weapons.png": OWN_DRAWING,
  "held-whetstone.png": OWN_DRAWING,
  "held-wood-block.png": OWN_DRAWING,
  "herb.png": OWN_DRAWING,
  "login-backdrop.png": "Pixel Crawler",
  "mage-body-parts.png": OWN_DRAWING,
  "mage-body.png": OWN_DRAWING,
  "mage-breastplate-parts.png": OWN_DRAWING,
  "mage-breastplate.png": OWN_DRAWING,
  "mage-fiber-cap-parts.png": OWN_DRAWING,
  "mage-fiber-cap.png": OWN_DRAWING,
  "mage-fiber-leggings-parts.png": OWN_DRAWING,
  "mage-fiber-leggings.png": OWN_DRAWING,
  "mage-fiber-tunic-parts.png": OWN_DRAWING,
  "mage-fiber-tunic.png": OWN_DRAWING,
  "mage-fur-tunic-parts.png": OWN_DRAWING,
  "mage-fur-tunic.png": OWN_DRAWING,
  "mage-hide-carrier-parts.png": OWN_DRAWING,
  "mage-hide-carrier.png": OWN_DRAWING,
  "mage-hide-shield-parts.png": OWN_DRAWING,
  "mage-hide-shield.png": OWN_DRAWING,
  "mage-leather-tunic-parts.png": OWN_DRAWING,
  "mage-leather-tunic.png": OWN_DRAWING,
  "mage-start-head-parts.png": OWN_DRAWING,
  "mage-start-head.png": OWN_DRAWING,
  "mage-start-legs-parts.png": OWN_DRAWING,
  "mage-start-legs.png": OWN_DRAWING,
  "mage-start-torso-parts.png": OWN_DRAWING,
  "mage-start-torso.png": OWN_DRAWING,
  "moss.png": OWN_DRAWING,
  "mushrooms.png": OWN_DRAWING,
  "ore.png": OWN_DRAWING,
  "region-las.png": "Pixel Crawler",
  "region-pustkowie.png": "Pixel Crawler",
  "region-zbocze.png": "Pixel Crawler",
  "sticks.png": OWN_DRAWING,
  "stones.png": OWN_DRAWING,
  "wolf-bite.png": OWN_DRAWING,
  "wolf-death.png": OWN_DRAWING,
  "wolf-idle.png": OWN_DRAWING,
  "wolf-poses.png": OWN_DRAWING,
  "wolf-run.png": OWN_DRAWING,
};

const spriteFiles = readdirSync(SPRITES, { withFileTypes: true })
  .filter((entry) => entry.isFile() && /\.png$/i.test(entry.name))
  .map((entry) => entry.name)
  .sort();

/** The files that a kind of place names in the data: its pictures, its tile and its still picture. */
const filesOfKind = ({ pictures, ground, still }) => [
  ...Object.values(pictures).map(({ file }) => file),
  ground.file,
  still,
];

/** The own drawings of the game: every file a kind of place names, but those of the forest, which is a pack's. */
const ownDrawings = (kinds) =>
  Object.entries(kinds)
    .filter(([id]) => id !== "forest")
    .flatMap(([, kind]) => filesOfKind(kind));

/** Where each sprite file comes from: the packs' files as listed, and the own drawings of the kinds. */
const originsOf = (kinds) => ({
  ...PACK_OF_SPRITE,
  ...Object.fromEntries(ownDrawings(kinds).map((file) => [file, OWN_DRAWING])),
});

/** The files of a pack that a kind of place other than the forest names. */
const packFilesOfOwnKinds = (kinds) =>
  ownDrawings(kinds).filter((file) => Object.hasOwn(PACK_OF_SPRITE, file));

/**
 * The pack of each sprite file as the list of the sprite files in README.md names it: point 2 of the
 * list ("First run") tells of the pack first and then, in one sentence, of the game's own drawings, and a file named
 * in a part comes from the source that part is about.
 */
function originsInReadme(readme) {
  const point = readme.match(/^2\. The graphics in `assets\/sprites\/`.*$/m);
  assert.ok(
    point,
    "README.md has no point 2 on the graphics in assets/sprites",
  );
  const packs = {};
  for (const sentence of point[0].split(
    /(?=The own drawings of the game are )/,
  )) {
    const named = sentence.startsWith("The own drawings of the game are ")
      ? [OWN_DRAWING]
      : Object.keys(SPRITE_PACKS).filter((pack) => sentence.includes(pack));
    assert.equal(named.length, 1, `packs named in: ${sentence.slice(0, 60)}`);
    for (const [, name] of sentence.matchAll(
      /`assets\/sprites\/([^`/]+\.png)`/g,
    ))
      packs[name] = named[0];
  }
  return packs;
}

const README = readFileSync(
  fileURLToPath(new URL("../../README.md", import.meta.url)),
  "utf8",
);

// invariant: sprite-credits
test("each PNG file directly in assets/sprites is assigned to a pack or to the game's own drawings, or named in the data as an own drawing of a kind of place, a file with no assignment fails naming it, and README.md names for each file the same origin", () => {
  // decision: D-271 "The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game."
  assert.ok(spriteFiles.length > 0, "no sprite files found");
  const origins = originsOf(SCENE_KINDS);
  assert.deepEqual(
    spriteFiles.filter((name) => !Object.hasOwn(origins, name)),
    [],
    "files of assets/sprites with no pack assigned in PACK_OF_SPRITE and named by no kind of place",
  );
  for (const [name, pack] of Object.entries(PACK_OF_SPRITE))
    assert.ok(Object.hasOwn(SPRITE_PACKS, pack), `${name}: pack ${pack}`);
  assert.deepEqual(
    originsInReadme(README),
    origins,
    "the origin each sprite file has in the list of README.md, against PACK_OF_SPRITE and the kinds of place",
  );
});

// A kind of place that exists only for these tests, with own drawings.
const BOG = {
  pictures: { reed: { file: "bog-reed.png" } },
  ground: { file: "bog-ground.png" },
  still: "bog-scene.png",
};

// invariant: sprite-credits
test("a kind of place other than the forest names only own drawings, so a picture of a pack in it is refused", () => {
  // decision: D-271 "The landscapes of the scene, that of the forest (D-314) aside, are the game's own drawings"
  assert.deepEqual(packFilesOfOwnKinds(SCENE_KINDS), []);
  const withForest = (bog) => ({ ...SCENE_KINDS, bog });
  assert.deepEqual(packFilesOfOwnKinds(withForest(BOG)), []);
  assert.deepEqual(
    packFilesOfOwnKinds(
      withForest({
        ...BOG,
        pictures: { ...BOG.pictures, pine: { file: "forest-pine-low.png" } },
        ground: { file: "forest-ground.png" },
        still: "forest-scene.png",
      }),
    ),
    ["forest-pine-low.png", "forest-ground.png", "forest-scene.png"],
  );
});

// invariant: sprite-credits
test("the pictures, the tile and the still picture of a kind of place are own drawings by the data alone, and README.md has to name each of them as one", () => {
  const origins = originsOf({ ...SCENE_KINDS, bog: BOG });
  assert.notDeepEqual(originsInReadme(README), origins);
  const sentence =
    " The own drawings of the game are `assets/sprites/bog-reed.png`, `assets/sprites/bog-ground.png` and `assets/sprites/bog-scene.png`.";
  const named = README.replace(
    /^2\. The graphics in `assets\/sprites\/`.*$/m,
    (point) => point + sentence,
  );
  assert.deepEqual(originsInReadme(named), origins);
});

// invariant: sprite-credits
test("each region of the data has its picture file in assets/sprites, Las, Zbocze and Pustkowie each with its own file, every one from the pack Pixel Crawler", () => {
  // decision: D-271 "The picture of each region on the screen Mapy and at the top of the page of a map"
  // Precondition: the regions of the data are the three of the task; the names of their files are the sample's, as the Choices of the task give them.
  assert.deepEqual(maps.REGIONS, ["Las", "Zbocze", "Pustkowie"]);
  assert.deepEqual(maps.REGION_PICTURES, {
    Las: "region-las.png",
    Zbocze: "region-zbocze.png",
    Pustkowie: "region-pustkowie.png",
  });
  for (const region of maps.REGIONS) {
    const file = maps.REGION_PICTURES[region];
    assert.ok(
      existsSync(`${SPRITES}${file}`),
      `${region}: ${file} in assets/sprites`,
    );
    assert.equal(PACK_OF_SPRITE[file], "Pixel Crawler", file);
  }
});

/** The packs that a file of `origins` comes from, that ask for a credit and that no line of `lines` names. */
const uncredited = (packs, origins, lines) =>
  [...new Set(Object.values(origins))].filter(
    (pack) =>
      packs[pack].asksForCredit &&
      !lines.some((line) => line.includes(`„${pack}”`)),
  );

// invariant: sprite-credits
test("each pack with a file in assets/sprites whose licence asks for a credit has a line among the credits of the section, and a pack without one fails by name", () => {
  // decision: D-271 "The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game."
  const lines = itemsOf(sectionMarkup()).map(textOfMarkup);
  assert.deepEqual(
    uncredited(SPRITE_PACKS, originsOf(SCENE_KINDS), lines),
    [],
    "packs whose licence asks for a credit with no line among the credits of the section",
  );
  // No pack in use asks for a credit, so a made one shows that the check names a pack with no line.
  const packs = { ...SPRITE_PACKS, "Made pack": { asksForCredit: true } };
  const origins = { ...originsOf(SCENE_KINDS), "made.png": "Made pack" };
  assert.deepEqual(uncredited(packs, origins, lines), ["Made pack"]);
  const credited = [...lines, "Kurz: „Made pack”, Ala"];
  assert.deepEqual(uncredited(packs, origins, credited), []);
});

test("the section links each icon's page and the licence, each opening in a new tab without opener or referrer", () => {
  const items = itemsOf(sectionMarkup()).slice(0, NAMED.length);
  items.forEach((item, i) => {
    const links = [...item.matchAll(/<a ([^>]*)>(.*?)<\/a>/g)];
    assert.equal(links.length, 2, NAMED[i].icon);
    assert.equal(
      links[0][1],
      `href="${ICON_CREDITS[NAMED[i].icon].sourceUrl}" target="_blank" rel="noopener noreferrer"`,
    );
    assert.equal(links[0][2], "game-icons.net");
    assert.equal(
      links[1][1],
      'href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer"',
    );
    assert.equal(links[1][2], "CC BY 3.0");
  });
});
