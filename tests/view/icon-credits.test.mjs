// Invariant icon-credits: for each SVG icon file directly in `assets/icons/` that is not a drawing of
// the product's own, the game's section of credits holds a credit that names the icon's title as its
// page on game-icons.net gives it, the icon's author, that page and the licence CC BY 3.0, and says how
// the icon file differs from its source. The own drawings are written out in OWN_DRAWINGS below, so
// that a file from game-icons.net cannot pass as one by what the product's data say.
//
// The section of credits is the React component `CreditsSection` of the built view, drawn with
// `renderToStaticMarkup` and read back through the page of tests/view/page-document.mjs (D-264), not
// through a parser of this file. The SVG files are the files with the extension `.svg` directly in
// `assets/icons/`.
//
// Reading of the sentence:
// - the section of credits: the element that `CreditsSection` renders, standing folded under the row
//   of its collapser (D-27, D-500). The row is the shared collapser, a `<button>` of the class
//   `collapser` named "Autorzy grafiki" that says by `aria-expanded="false"` that it stands folded,
//   and the caption "Autorzy grafiki" beside it; the list of the credits is a `<ul>` that stands in
//   the markup, whatever the state, with the attribute `hidden` while folded, so the credits are in
//   the text this check reads, and which the collapser names by `aria-controls`. No `<details>` and
//   no `<summary>` stands in it. That the login card and Siedziba draw it is held by D-27 and by
//   `tests/view/login-card.test.mjs` and `tests/view/headquarters-screen.test.mjs`, not by this
//   check;
// - shows: stands in the section's text, or, for a page, as the target of a link (`href`) or in text;
// - the icon's page on game-icons.net: `https://game-icons.net/1x1/<author folder>/<file name less
//   .svg>.html`, or the page written out in PAGE_STEMS for a file cut from an icon under another name;
// - a credit for a file: the largest element around that page's link or text that holds no page of
//   another icon file; everything the sentence asks of the credit stands inside it;
// - names the icon's title as its page on game-icons.net gives it: the credit's text, its white
//   space run together, holds the title written out per icon file in TITLES below, letter case as
//   written — the heading of the icon's page, as the environment facts `game-icons-<file name less
//   .svg>-title` quote it. An icon file with no title written out has no title fact, and the check
//   flags it as a gap instead of passing it;
// - names the icon's author: the credit's text holds the name of the author folder of the page,
//   letter case aside; and, for the files written out in AUTHORS below, the author named there, as
//   game-icons.net and the game-icons/icons licence file give it;
// - names the licence CC BY 3.0: the credit's text holds `CC BY 3.0`;
// - says how the file differs from its source: the credit's text holds a statement of change, one
//   of the stems written out in CHANGE_WORDS (Polish, the game's language, or English).
//
// Controls, so the check can fail: a made-up section built with `createElement` gives the HTML it
// means, and the comparison flags made-up credits lacking, in turn, a credit for one file, the title
// (also when another title or the title in other letter case stands there), the author, the page,
// the licence (also when it stands once outside the credits) and the statement of change, and an
// icon file with no title written out, while made-up credits holding all of them pass.
//
// Not covered: whether the statement of change is true of the file; how the section looks in a
// browser (it is not rendered); credits shown anywhere but the section; whether the login card or
// Siedziba draws the section.
import { assert, withPage } from "./page-document.mjs";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CreditsSection } from "../../dist/browser/view/credits-section.js";

const ICONS = fileURLToPath(new URL("../../assets/icons/", import.meta.url));
const SECTION_CAPTION = "Autorzy grafiki";
const LICENCE = "CC BY 3.0";
const PAGE = /https:\/\/game-icons\.net\/1x1\/([\w-]+)\/([\w-]+)\.html/g;
// Stems of a statement that a file was changed: zmienione, zmodyfikowane, przerobione; changed,
// modified, adapted.
const CHANGE_WORDS = [
  "zmienion",
  "zmodyfikowan",
  "przerobion",
  "changed",
  "modified",
  "adapted",
];
// Authors of the current icon files, as their pages on game-icons.net and the contributors' list
// of the game-icons/icons licence file give them.
const AUTHORS = {
  "wood-stick.svg": "Delapouite",
  "berry-bush.svg": "Delapouite",
  "fern.svg": "Delapouite",
  "flax.svg": "Delapouite",
  "campfire.svg": "Lorc",
  "furnace.svg": "Delapouite",
  "broadsword.svg": "Lorc",
  "breastplate.svg": "Lorc",
  "war-pick.svg": "Delapouite",
  "binoculars.svg": "Delapouite",
  "hiking.svg": "Delapouite",
  "direction-sign.svg": "Delapouite",
  "grab.svg": "Lorc",
  "claw-hammer.svg": "Lorc",
  "match-tip.svg": "Lorc",
  "logging.svg": "Skoll",
  "meal.svg": "Delapouite",
  "deadly-strike.svg": "Lorc",
  "boot-kick.svg": "Lorc",
  "dodge.svg": "Felbrigg",
  "wood-pile.svg": "Delapouite",
  "wolf-head.svg": "Lorc",
  "bandage-roll.svg": "Lorc",
  "first-aid-kit.svg": "Delapouite",
  "cultist.svg": "Lorc",
  "anvil.svg": "Lorc",
  "chef-toque.svg": "Delapouite",
  "lantern-flame.svg": "Lorc",
  "magnifying-glass.svg": "Lorc",
  "padlock.svg": "Lorc",
  "gloves.svg": "Delapouite",
  "rock.svg": "Lorc",
  "rope-coil.svg": "Delapouite",
  "wood-club.svg": "Delapouite",
  "fox-head.svg": "Lorc",
  "auto-repair.svg": "Lorc",
  "heat-haze.svg": "Lorc",
  "spark-spirit.svg": "Lorc",
  "wind-slap.svg": "Lorc",
  "whirlwind.svg": "Lorc",
  "burning-embers.svg": "Lorc",
  "frozen-orb.svg": "Lorc",
  "radar-sweep.svg": "Lorc",
  "glowing-hands.svg": "Lorc",
  "berries-bowl.svg": "Delapouite",
  "mushrooms.svg": "Delapouite",
  "log.svg": "Delapouite",
  "primitive-torch.svg": "Delapouite",
  "herbs-bundle.svg": "Delapouite",
  "arm-bandage.svg": "Delapouite",
  "animal-hide.svg": "Delapouite",
  "saber-tooth.svg": "Lorc",
  "paw.svg": "Lorc",
  "plain-dagger.svg": "Lorc",
  "stone-spear.svg": "Lorc",
  "bone-knife.svg": "Lorc",
  "winter-hat.svg": "Delapouite",
  "poncho.svg": "Delapouite",
  "trousers.svg": "Lorc",
  "leather-vest.svg": "Lorc",
  "fur-shirt.svg": "Delapouite",
  "tribal-shield.svg": "Delapouite",
  "hatchet.svg": "Delapouite",
  "trash-can.svg": "Delapouite",
  "knapsack.svg": "Lorc",
  "flint-spark.svg": "Delapouite",
  "sparkles.svg": "Delapouite",
  "stone-wheel.svg": "Delapouite",
  "ore.svg": "Faithtoken",
  "pickaxe.svg": "Lorc",
  "sewing-needle.svg": "Lorc",
  "crowbar.svg": "Delapouite",
  "foot-trip.svg": "Lorc",
  "anvil-impact.svg": "Lorc",
  "thrown-knife.svg": "Lorc",
  "magnet.svg": "Lorc",
  "candle-flame.svg": "Lorc",
  "flaming-arrow.svg": "Lorc",
  "ice-spear.svg": "Lorc",
  "sun.svg": "Lorc",
  "edge-crack.svg": "Lorc",
  "character.svg": "Delapouite",
  "camp-cooking-pot.svg": "Delapouite",
  "cauldron.svg": "Lorc",
  "teapot-leaves.svg": "Delapouite",
};
// The drawings of the product's own, which take no credit (D-27).
const OWN_DRAWINGS = ["split-rock.svg", "whetstone.svg"];
// The name of the page on game-icons.net of a file that is not named as its page is.
const PAGE_STEMS = { "pickaxe.svg": "mining" };
// Titles of the current icon files, as the headings of their pages on game-icons.net give them
// (the environment facts game-icons-<file name less .svg>-title).
const TITLES = {
  "wood-stick.svg": "Wood stick icon",
  "berry-bush.svg": "Berry bush icon",
  "fern.svg": "Fern icon",
  "flax.svg": "Flax icon",
  "campfire.svg": "Campfire icon",
  "furnace.svg": "Furnace icon",
  "broadsword.svg": "Broadsword icon",
  "breastplate.svg": "Breastplate icon",
  "war-pick.svg": "War pick icon",
  "binoculars.svg": "Binoculars icon",
  "hiking.svg": "Hiking icon",
  "direction-sign.svg": "Direction sign icon",
  "grab.svg": "Grab icon",
  "claw-hammer.svg": "Claw hammer icon",
  "match-tip.svg": "Match tip icon",
  "logging.svg": "Logging icon",
  "meal.svg": "Meal icon",
  "deadly-strike.svg": "Deadly strike icon",
  "boot-kick.svg": "Boot kick icon",
  "dodge.svg": "Dodge icon",
  "wood-pile.svg": "Wood Pile icon",
  "wolf-head.svg": "Wolf head icon",
  "bear-head.svg": "Bear head icon",
  "bandage-roll.svg": "Bandage roll icon",
  "first-aid-kit.svg": "First aid kit icon",
  "cultist.svg": "Cultist icon",
  "anvil.svg": "Anvil icon",
  "chef-toque.svg": "Chef toque icon",
  "lantern-flame.svg": "Lantern flame icon",
  "magnifying-glass.svg": "Magnifying glass icon",
  "padlock.svg": "Padlock icon",
  "gloves.svg": "Gloves icon",
  "rock.svg": "Rock icon",
  "rope-coil.svg": "Rope coil icon",
  "wood-club.svg": "Wood club icon",
  "fox-head.svg": "Fox head icon",
  "auto-repair.svg": "Auto repair icon",
  "heat-haze.svg": "Heat haze icon",
  "spark-spirit.svg": "Spark spirit icon",
  "wind-slap.svg": "Wind slap icon",
  "whirlwind.svg": "Whirlwind icon",
  "burning-embers.svg": "Burning embers icon",
  "frozen-orb.svg": "Frozen orb icon",
  "radar-sweep.svg": "Radar sweep icon",
  "glowing-hands.svg": "Glowing hands icon",
  "berries-bowl.svg": "Berries bowl icon",
  "mushrooms.svg": "Mushrooms icon",
  "log.svg": "Log icon",
  "primitive-torch.svg": "Primitive torch icon",
  "herbs-bundle.svg": "Herbs bundle icon",
  "arm-bandage.svg": "Arm bandage icon",
  "animal-hide.svg": "Animal hide icon",
  "saber-tooth.svg": "Saber tooth icon",
  "paw.svg": "Paw icon",
  "plain-dagger.svg": "Plain dagger icon",
  "stone-spear.svg": "Stone spear icon",
  "bone-knife.svg": "Bone knife icon",
  "winter-hat.svg": "Winter hat icon",
  "poncho.svg": "Poncho icon",
  "trousers.svg": "Trousers icon",
  "leather-vest.svg": "Leather vest icon",
  "fur-shirt.svg": "Fur shirt icon",
  "tribal-shield.svg": "Tribal shield icon",
  "hatchet.svg": "Hatchet icon",
  "trash-can.svg": "Trash can icon",
  "knapsack.svg": "Knapsack icon",
  "flint-spark.svg": "Flint spark icon",
  "sparkles.svg": "Sparkles icon",
  "stone-wheel.svg": "Stone wheel icon",
  "ore.svg": "Ore icon",
  "pickaxe.svg": "Mining icon",
  "sewing-needle.svg": "Sewing needle icon",
  "crowbar.svg": "Crowbar icon",
  "foot-trip.svg": "Foot trip icon",
  "anvil-impact.svg": "Anvil impact icon",
  "thrown-knife.svg": "Thrown knife icon",
  "magnet.svg": "Magnet icon",
  "candle-flame.svg": "Candle flame icon",
  "flaming-arrow.svg": "Flaming arrow icon",
  "ice-spear.svg": "Ice spear icon",
  "sun.svg": "Sun icon",
  "edge-crack.svg": "Edge crack icon",
  "character.svg": "Character icon",
  "camp-cooking-pot.svg": "Camp cooking pot icon",
  "cauldron.svg": "Cauldron icon",
  "teapot-leaves.svg": "Teapot leaves icon",
};

/** `html` read by the page's document: a container of the nodes it holds. */
function readHtml(document, html) {
  const container = document.createElement("div");
  container.innerHTML = html;
  return container;
}

/** The white space of the text run together. */
const together = (text) => text.split(/\s+/).filter(Boolean).join(" ");

/** The game-icons.net pages a node shows, as "folder/stem", in links' targets or in text. */
function pagesIn(node) {
  if (node.nodeType === 3) {
    return new Set([...node.data.matchAll(PAGE)].map((m) => `${m[1]}/${m[2]}`));
  }
  const found = new Set(
    [...(node.getAttribute("href") ?? "").matchAll(PAGE)].map(
      (m) => `${m[1]}/${m[2]}`,
    ),
  );
  for (const child of node.childNodes) {
    if (child.nodeType !== 1 && child.nodeType !== 3) continue;
    for (const page of pagesIn(child)) found.add(page);
  }
  return found;
}

const stemsOf = (pages) =>
  new Set([...pages].map((page) => page.split("/")[1]));

/** The largest element holding the page of `stem` and no page of another file, or null. */
function creditFor(node, stem) {
  if (node.nodeType !== 1) return null;
  const stems = stemsOf(pagesIn(node));
  if (!stems.has(stem)) return null;
  if (stems.size === 1) return node;
  for (const child of node.childNodes) {
    const found = creditFor(child, stem);
    if (found !== null) return found;
  }
  return null;
}

function violations(section, files, titles = TITLES) {
  const found = [];
  for (const name of files) {
    const stem = PAGE_STEMS[name] ?? name.slice(0, -".svg".length);
    const credit = creditFor(section, stem);
    if (credit === null) {
      found.push(
        `${name}: the section shows no credit with its page on game-icons.net`,
      );
      continue;
    }
    const text = together(credit.textContent);
    const pages = pagesIn(credit);
    if (!(name in titles)) {
      found.push(
        `${name}: no title is written out in the check, as no title fact names it; the title of this icon file stays unchecked`,
      );
    } else if (!text.includes(titles[name])) {
      found.push(
        `${name}: the credit does not name the title ${JSON.stringify(titles[name])}: ${JSON.stringify(text)}`,
      );
    }
    const folders = [...pages]
      .filter((page) => page.split("/")[1] === stem)
      .map((page) => page.split("/")[0]);
    const names = folders.map((folder) =>
      folder.replaceAll("-", " ").toLowerCase(),
    );
    const lower = text.toLowerCase();
    if (
      !names.some(
        (author) =>
          lower.includes(author) ||
          lower.replaceAll(" ", "").includes(author.replaceAll(" ", "")),
      )
    ) {
      found.push(
        `${name}: the credit does not name the author of ${JSON.stringify(folders)}: ${JSON.stringify(text)}`,
      );
    }
    if (name in AUTHORS && !text.includes(AUTHORS[name])) {
      found.push(
        `${name}: the credit does not name the author ${AUTHORS[name]}: ${JSON.stringify(text)}`,
      );
    }
    if (
      name in AUTHORS &&
      !pages.has(`${AUTHORS[name].toLowerCase()}/${stem}`)
    ) {
      found.push(
        `${name}: the credit does not show its page under the author's folder`,
      );
    }
    if (!text.includes(LICENCE)) {
      found.push(
        `${name}: the credit does not name the licence ${LICENCE}: ${JSON.stringify(text)}`,
      );
    }
    if (!CHANGE_WORDS.some((word) => lower.includes(word))) {
      found.push(
        `${name}: the credit does not say how the file differs: ${JSON.stringify(text)}`,
      );
    }
  }
  return found;
}

function iconFiles() {
  return readdirSync(ICONS)
    .filter((name) => name.endsWith(".svg") && !OWN_DRAWINGS.includes(name))
    .sort();
}

/** The HTML of one credit as the check's own controls write it; `title` and the rest are what a control breaks. */
function creditHtml(
  stem,
  {
    author = "Delapouite",
    folder = "delapouite",
    licence = LICENCE,
    change = "zmienione (bez tła)",
    title = TITLES[`${stem}.svg`],
  } = {},
) {
  return (
    `<li>${stem}: „${title}”, <a href="https://game-icons.net/1x1/${folder}/${stem}.html">` +
    `ikona</a>, ${author}, <a href="https://creativecommons.org/licenses/by/3.0/">` +
    `${licence}</a>, ${change}</li>`
  );
}

test("the section of credits credits each icon file with its title, author, page, licence and change", async () => {
  // invariant: icon-credits
  // decision: D-27 "On the login card the section of credits stands folded under the row of its collapser (D-500), whose caption reads „Autorzy grafiki”."
  const files = iconFiles();
  assert.ok(files.length > 0, "assets/icons/ holds no SVG file");
  const markup = renderToStaticMarkup(createElement(CreditsSection));
  assert.ok(!markup.includes("<details"), "the section is a `details` element");
  assert.ok(
    !markup.includes("<summary"),
    "the section holds a `summary` element",
  );
  await withPage(({ document }) => {
    const root = readHtml(document, markup);
    assert.equal(root.childNodes.length, 1, "the section is one element");
    const parts = [...root.firstElementChild.children];
    assert.equal(parts.length, 2, "the section is the row and the list");
    const [row, credits] = parts;
    assert.ok(
      row.classList.contains("collapser-row"),
      "the row is a collapser row",
    );
    assert.equal(row.textContent, SECTION_CAPTION, "the caption of the row");
    const collapser = [...row.children].find(
      (child) => child.localName === "button",
    );
    assert.ok(
      collapser.classList.contains("collapser"),
      "the row holds the collapser",
    );
    assert.equal(collapser.getAttribute("aria-label"), SECTION_CAPTION);
    assert.equal(
      collapser.getAttribute("aria-expanded"),
      "false",
      "the section is not folded",
    );
    assert.equal(
      credits.localName,
      "ul",
      "the list of credits follows the row",
    );
    assert.ok(
      credits.hasAttribute("hidden"),
      "the list of credits shows while folded",
    );
    assert.ok(
      credits.getAttribute("id"),
      "the list of credits has no id to name",
    );
    assert.equal(
      collapser.getAttribute("aria-controls"),
      credits.getAttribute("id"),
    );
    assert.deepEqual(violations(root, files), []);
  });
});

test("control: a made-up section renders to the HTML it means, and the comparison passes it and sees a missing credit", async () => {
  // invariant: icon-credits
  const item = (stem, ...rest) => createElement("li", { key: stem }, ...rest);
  const made = createElement(
    "div",
    null,
    createElement(
      "div",
      null,
      createElement("button", {
        type: "button",
        className: "collapser",
        "aria-label": "Autorzy grafiki",
        "aria-expanded": false,
        "aria-controls": "list",
      }),
      createElement("span", null, "Autorzy grafiki"),
    ),
    createElement(
      "ul",
      { id: "list", hidden: true },
      item(
        "fern",
        "Paproć: „Fern icon”, Delapouite, ",
        createElement(
          "a",
          { href: "https://game-icons.net/1x1/delapouite/fern.html" },
          "game-icons.net",
        ),
        ", CC BY 3.0, zmienione",
      ),
      item(
        "flax",
        "Len: „Flax icon”, Delapouite, ",
        createElement(
          "a",
          { href: "https://game-icons.net/1x1/delapouite/flax.html" },
          "game-icons.net",
        ),
        ", CC BY 3.0, zmienione",
      ),
    ),
  );
  const markup = renderToStaticMarkup(made);
  assert.equal(
    markup,
    '<div><div><button type="button" class="collapser" aria-label="Autorzy grafiki" ' +
      'aria-expanded="false" aria-controls="list"></button><span>Autorzy grafiki</span></div>' +
      '<ul id="list" hidden=""><li>Paproć: „Fern icon”, Delapouite, ' +
      '<a href="https://game-icons.net/1x1/delapouite/fern.html">game-icons.net</a>, CC BY 3.0, ' +
      "zmienione</li><li>Len: „Flax icon”, Delapouite, " +
      '<a href="https://game-icons.net/1x1/delapouite/flax.html">game-icons.net</a>, CC BY 3.0, ' +
      "zmienione</li></ul></div>",
  );
  await withPage(({ document }) => {
    assert.deepEqual(
      violations(readHtml(document, markup), ["fern.svg", "flax.svg"]),
      [],
    );
    const withoutFlax = markup.split("<li>Len")[0] + "</ul></div>";
    assert.ok(
      violations(readHtml(document, withoutFlax), ["flax.svg"]).length > 0,
      "a section without the credit of a file goes unseen",
    );
  });
});

test("control: the comparison flags a missing credit, title, author, page, licence and change, and an icon file with no title written out", async () => {
  // invariant: icon-credits
  const files = ["fern.svg", "flax.svg"];
  const section = (...credits) => `<section>${credits.join("")}</section>`;
  const good = `<section><ul>${creditHtml("fern")}${creditHtml("flax")}</ul></section>`;
  const broken = {
    "no credit for one file": section(creditHtml("fern")),
    "no author": section(
      creditHtml("fern", { author: "" }),
      creditHtml("flax"),
    ),
    "another author": section(
      creditHtml("fern", { author: "Lorc", folder: "lorc" }),
      creditHtml("flax"),
    ),
    "no title": section(creditHtml("fern", { title: "" }), creditHtml("flax")),
    "another title": section(
      creditHtml("fern", { title: "Flax icon" }),
      creditHtml("flax"),
    ),
    "the title in other letter case": section(
      creditHtml("fern", { title: "fern icon" }),
      creditHtml("flax"),
    ),
    "no page": section(
      "<li>fern: Fern icon, Delapouite, CC BY 3.0, zmienione</li>",
      creditHtml("flax"),
    ),
    "no licence": section(
      creditHtml("fern", { licence: "CC BY" }),
      creditHtml("flax"),
    ),
    "licence outside the credits": `<section><p>CC BY 3.0</p><ul>${creditHtml("fern", { licence: "licencja" })}${creditHtml("flax", { licence: "licencja" })}</ul></section>`,
    "no change": section(
      creditHtml("fern", { change: "" }),
      creditHtml("flax"),
    ),
  };
  await withPage(({ document }) => {
    assert.deepEqual(violations(readHtml(document, good), files), []);
    for (const [label, markup] of Object.entries(broken)) {
      assert.ok(
        violations(readHtml(document, markup), files).length > 0,
        `${label} goes unseen`,
      );
    }
    const noFact = Object.fromEntries(
      Object.entries(TITLES).filter(([name]) => name !== "flax.svg"),
    );
    assert.ok(
      violations(readHtml(document, good), files, noFact).length > 0,
      "an icon file with no title written out passes",
    );
  });
});
