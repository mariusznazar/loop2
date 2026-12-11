// The catalog of the screen Mapy (D-325, D-331, D-134, D-149) on jsdom through
// tests/view/page-document.mjs (D-264): the views, the search, the folding of the solved maps, the
// empty places, the sentence of nothing found, the picked row and the links of the rows. The lines the
// catalog draws are tested apart in catalog-lines.test.mjs; this file holds what the component adds:
// the state it keeps, what it draws from the lines, and what a click or a typed text changes. The
// expected values are written out by hand from the data of Las and its maps. Real focus and
// rendering are the browser check's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { MapCatalog } from "../../dist/browser/view/map-catalog.js";

const EDGE = ["forestEdge"];
const FOUR = ["forestEdge", "forest", "forestDeep", "forestPack"];

const all = (root, selector) => [...root.querySelectorAll(selector)];
const texts = (root, selector) =>
  all(root, selector).map((node) => node.textContent);
const names = (root) => texts(root, ".maps-catalog-name");
const tab = (root, label) =>
  all(root, ".maps-catalog-views button").find(
    (button) => button.textContent === label,
  );
const fold = (root) => root.querySelector(".maps-catalog-fold button");
const foldRow = (root) => root.querySelector(".maps-catalog-fold");
const field = (root) => root.querySelector(".input-field input");

/**
 * Puts the game's stylesheets in the page and gives a reader of the last value their plain rules
 * declare for an element as the first of `properties` a rule holds, or null: jsdom drops a
 * declaration that holds `var()` in a shorthand from its computed style. Blocks of `@media` are
 * left out, as jsdom leaves them out.
 */
function styled({ document }) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  return (element, ...properties) => {
    let last = null;
    for (const rule of document.styleSheets[0].cssRules) {
      if (
        rule.selectorText === undefined ||
        !element.matches(rule.selectorText)
      )
        continue;
      const value = properties
        .map((property) => rule.style.getPropertyValue(property))
        .find((each) => each !== "");
      if (value !== undefined) last = value;
    }
    return last;
  };
}

/** Mounts the catalog in the page's body; `draw` draws it again with other props, `unmount` takes it down. */
async function mount({ root }, props) {
  const host = root.ownerDocument.createElement("div");
  root.append(host);
  const reactRoot = createRoot(host);
  const draw = (next) =>
    inAct(() =>
      flushSync(() =>
        reactRoot.render(
          createElement(MapCatalog, { recordOf: () => null, ...next }),
        ),
      ),
    );
  await draw(props);
  return {
    draw,
    unmount: () => inAct(() => reactRoot.unmount()),
  };
}

// Catches a catalog that opens on another view, views that do not say which one is picked or stand as
// underlined tabs in place of buttons, and a search field without its magnifying glass (D-325).
test("the catalog opens on „Dokąd” among three buttons of a group, with the search and its magnifying glass above them and the counter of the view under them", async () => {
  // decision: D-325 "The catalog groups the maps by their region, each region with a header and a counter of its solved maps over all its maps in the game's data, those not yet opened included, and offers a search that finds the open maps by a fragment of the name of the map or of a resource, and three views of one list, „Dokąd”, „Co daje” and „Postęp”, in the last of which a map not yet opened stands as an empty place with no name"
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR, selected: null });
    const catalog = page.root.querySelector(".maps-catalog");
    assert.deepEqual(
      [...catalog.children].map((child) => child.className.split(" ")[0]),
      [
        "maps-catalog-search",
        "maps-catalog-views",
        "maps-catalog-counter",
        "maps-catalog-region",
        "maps-catalog-region",
        "maps-catalog-region",
      ],
      "the search, the views, the counter, then the regions: Las, Zbocze and Pustkowie",
    );
    const search = page.root.querySelector(".maps-catalog-search");
    assert.deepEqual(
      [...search.children].map((child) => child.className),
      ["icon-mask maps-catalog-search-icon", "input-field"],
      "the magnifying glass stands before the field",
    );
    assert.equal(
      search
        .querySelector(".maps-catalog-search-icon")
        .style.getPropertyValue("--icon"),
      'url("/icons/magnifying-glass.svg")',
    );
    assert.equal(
      search
        .querySelector(".maps-catalog-search-icon")
        .getAttribute("aria-hidden"),
      "true",
      "the glass is no text for a reader of the screen; the field keeps its name",
    );
    assert.deepEqual(texts(page.root, ".maps-catalog-views button"), [
      "Dokąd",
      "Co daje",
      "Postęp",
    ]);
    assert.deepEqual(
      all(page.root, ".maps-catalog-views button").map((button) =>
        button.getAttribute("aria-pressed"),
      ),
      ["true", "false", "false"],
      "„Dokąd” is the one picked",
    );
    assert.deepEqual(
      all(page.root, ".maps-catalog-views button").map(
        (button) => button.className,
      ),
      ["button selected", "button", "button"],
      "the views are buttons selected in their group, framed, and no tabs",
    );
    assert.equal(
      page.root.querySelector(".maps-catalog-views").classList.contains("tabs"),
      false,
    );
    assert.equal(field(page.root).value, "", "the search opens empty");
    assert.equal(
      field(page.root).getAttribute("aria-label"),
      "Szukaj mapy albo zasobu",
    );
    assert.deepEqual(texts(page.root, ".maps-catalog-counter"), [
      "10 poznanych · 4 rozwiązane",
    ]);
    // The counts follow the data: Las holds fifteen maps (seven in maps.ts and the eight rungs of its lines, D-466),
    // Zbocze six and Pustkowie eight, Martwa strefa and its rungs included (maps.ts, rows of the three regions).
    assert.deepEqual(texts(page.root, ".maps-catalog-region-header"), [
      "Las · 4 z 15",
      "Zbocze · 0 z 6",
      "Pustkowie · 0 z 8",
    ]);
  });
});

// Catches a row that lacks one of its parts: the circle, the name, the facts, the icon of the creature.
test("a row holds the state circle, the name, the facts in their roles and the icon of the creature that attacks", async () => {
  // decision: D-331 "A row of the list is a link to `#/mapy/{map}` with the name of the map, the state circle of the map at its left, filled at a solved map and empty at an open one, and the short demand of the map"
  // decision: D-325 "A map whose data name a creature for the record shows the number of D-440 in its row."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR, selected: null });
    const lair = all(page.root, ".maps-list-item").find(
      (row) => row.getAttribute("href") === "#/mapy/forestLair",
    );
    assert.equal(
      lair.querySelector(".maps-catalog-name").textContent,
      "Las — matecznik",
    );
    assert.equal(lair.querySelector(".maps-catalog-state").textContent, "○");
    assert.equal(
      lair.querySelector(".maps-catalog-facts").textContent,
      "10 h · 1 do pokonania · ⊘ wnosisz 0 · bez ognia 33 min",
      "the demand first, then what the map takes, then the terrain",
    );
    assert.deepEqual(
      texts(lair, ".maps-card-warning"),
      ["⊘ wnosisz 0"],
      "what the map takes stands in the element of the role warning",
    );
    assert.deepEqual(
      texts(lair, ".maps-catalog-fact"),
      ["10 h", "1 do pokonania", "⊘ wnosisz 0", "bez ognia 33 min"],
      "each fact is an element of its own, the separators outside, so a narrow row breaks between facts and never inside one",
    );
    assert.equal(
      lair.querySelector(".maps-catalog-state").classList.contains("solved"),
      false,
      "the circle of an open map is not marked solved",
    );
    assert.deepEqual(
      all(lair, ".icon-mask").map((icon) =>
        icon.style.getPropertyValue("--icon"),
      ),
      ['url("/icons/bear-head.svg")'],
      "the icon its data names, drawn as a mask",
    );
    assert.equal(lair.querySelector("img"), null, "no icon is a picture");
  });
});

// D-325: the row of Zbocze, whose condition asks pieces in the backpack, stands in the region of Zbocze and
// draws the fact „10 × Kamień” as an element of its own after the streak, in the role of the other facts,
// not as a warning and not as the record. Catches the fact drawn in no element of its own, in the warning's
// role, or in the record's, and the row drawn under the region of Las.
test("the row of Zbocze stands in its own region and draws „10 × Kamień” as a fact of its own after the streak, in the role of the other facts", async () => {
  // decision: D-325 "The catalog groups the maps by their region, each region with a header and a counter of its solved maps over all its maps in the game's data, those not yet opened included, and offers a search that finds the open maps by a fragment of the name of the map or of a resource, and three views of one list, „Dokąd”, „Co daje” and „Postęp”, in the last of which a map not yet opened stands as an empty place with no name"
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR, selected: null });
    const regions = all(page.root, ".maps-catalog-region");
    assert.equal(regions.length, 3, "Las, Zbocze and Pustkowie");
    const slope = all(regions[1], ".maps-list-item");
    assert.deepEqual(
      slope.map((row) => row.getAttribute("href")),
      ["#/mapy/slope"],
      "the row of Zbocze alone stands in its region",
    );
    assert.equal(
      all(regions[0], ".maps-list-item").some(
        (row) => row.getAttribute("href") === "#/mapy/slope",
      ),
      false,
      "and not in the region of Las",
    );
    assert.equal(
      slope[0].querySelector(".maps-catalog-facts").textContent,
      "8 h · 10 × Kamień · bez ognia 33 min · krok 8 min",
      "the streak, then the pieces to hold, then the terrain",
    );
    assert.deepEqual(
      texts(slope[0], ".maps-catalog-fact"),
      ["8 h", "10 × Kamień", "bez ognia 33 min", "krok 8 min"],
      "each fact is an element of its own",
    );
    assert.deepEqual(
      texts(slope[0], ".maps-card-warning"),
      [],
      "the pieces to hold are no warning",
    );
    assert.deepEqual(
      texts(slope[0], ".maps-catalog-record"),
      [],
      "and no record",
    );
  });
});

// Catches a solved map that stands among the open ones, a fold that does not fold, and a fold that
// does not unfold (D-325); a fold drawn as a plain button with a sign „▸” or „▾”, a row that is not the
// row of its collapser, a click beside the collapser that does nothing, and a row with a second stop of
// the keyboard (D-500). The folded row names how many maps it holds.
test("the solved maps of a region stand folded under one row with the collapser at its start, which the whole row unfolds and folds again", async () => {
  // decision: D-325 "The catalog groups the maps by their region, each region with a header and a counter of its solved maps over all its maps in the game's data, those not yet opened included, and offers a search that finds the open maps by a fragment of the name of the map or of a resource, and three views of one list, „Dokąd”, „Co daje” and „Postęp”, in the last of which a map not yet opened stands as an empty place with no name"
  // decision: D-500 "No fold of a tree, a rule group, a section or a list stands as a bare sign „▸” or „▾” or as the marker of a `details` element, while a pick or a select that opens its choices keeps its sign."
  // decision: D-500 "The whole row of a collapser takes `highlight` under the pointer and folds or unfolds as the collapser does on a click or a touch, while the keyboard stops at the collapser alone, which says by `aria-expanded` whether what it folds stands open"
  await withPage(async (page) => {
    await mount(page, { solvedMaps: EDGE, selected: null });
    assert.deepEqual(names(page.root), ["Las"], "the open map alone");
    const row = foldRow(page.root);
    assert.equal(row.classList.contains("collapser-row"), true);
    assert.equal(row.firstElementChild, fold(page.root), "at the start");
    assert.equal(fold(page.root).className, "button collapser");
    assert.ok(fold(page.root).querySelector("svg.collapser-chevron"));
    assert.equal(row.textContent, "1 rozwiązana", "the text of the row");
    assert.equal(fold(page.root).getAttribute("aria-label"), "1 rozwiązana");
    const stops = all(row, "button, a, input, select, [tabindex]");
    assert.equal(stops.length, 1);
    assert.equal(stops[0], fold(page.root));
    assert.doesNotMatch(page.root.textContent, /[▸▾]/);
    assert.equal(fold(page.root).getAttribute("aria-expanded"), "false");
    await press(fold(page.root));
    assert.equal(fold(page.root).getAttribute("aria-expanded"), "true");
    assert.deepEqual(names(page.root), ["Las", "Skraj lasu"]);
    await press(fold(page.root));
    assert.deepEqual(names(page.root), ["Las"], "folded again");
    assert.equal(fold(page.root).getAttribute("aria-expanded"), "false");
    // A click beside the collapser, on the row's text, folds as the collapser does, once.
    await press(foldRow(page.root).lastElementChild);
    assert.deepEqual(names(page.root), ["Las", "Skraj lasu"]);
    await press(foldRow(page.root));
    assert.deepEqual(names(page.root), ["Las"]);
  });
});

// Catches a region header left in the grey of labels, with no belt or not in the size of a section's
// heading, in any of the three views, a count beside the heading, that of „Co daje” or that ending a
// region header of „Dokąd” or „Postęp”, in the colour of the heading, a region drawn as a card inside the
// block of the catalog, and the row „{n} rozwiązane” drawn as a section.
test("each region header of every view stands as a section heading with no card of its own, the count beside it in text-secondary, and the row of the solved maps is no heading", async () => {
  // decision: D-499 "As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading"
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  await withPage(async (page) => {
    const declared = styled(page);
    await mount(page, { solvedMaps: FOUR, selected: null });
    for (const label of ["Dokąd", "Postęp", "Co daje"]) {
      await press(tab(page.root, label));
      const headings = all(page.root, ".maps-catalog-region-header");
      assert.ok(headings.length > 0, label);
      for (const heading of headings) {
        assert.equal(
          heading.classList.contains("section-heading"),
          true,
          label,
        );
        assert.equal(declared(heading, "color"), "var(--text-strong)");
        assert.equal(
          declared(heading, "font-size"),
          "var(--font-size-section)",
        );
        assert.equal(
          declared(heading, "border-left", "border"),
          "var(--section-belt-width) solid var(--accent)",
        );
        assert.equal(heading.closest(".card"), null, "no card of its own");
      }
      const counts = all(
        page.root,
        ".maps-catalog-group-count, .maps-catalog-region-count",
      );
      assert.equal(counts.length, headings.length, label);
      for (const count of counts) {
        assert.equal(declared(count, "color"), "var(--text-secondary)");
        assert.ok(
          headings.some((heading) => heading.contains(count)),
          label,
        );
      }
      if (label !== "Co daje")
        for (const heading of headings)
          assert.equal(
            heading.nextElementSibling.getAttribute("aria-label"),
            heading.textContent,
            "the list is named by the words of the header, as before the count had a colour of its own",
          );
    }
    await press(tab(page.root, "Dokąd"));
    const row = foldRow(page.root);
    assert.equal(row.querySelector(".section-heading, h3, h4"), null);
    assert.equal(row.classList.contains("section-heading"), false);
    assert.equal(declared(row, "border-left", "border"), null, "no belt");
  });
});

// Catches a region that has nothing solved but shows a fold anyway, and a fold of one region that moves another.
test("a region with no solved map has no fold row", async () => {
  // decision: D-325 "The catalog groups the maps by their region, each region with a header and a counter of its solved maps over all its maps in the game's data, those not yet opened included, and offers a search that finds the open maps by a fragment of the name of the map or of a resource, and three views of one list, „Dokąd”, „Co daje” and „Postęp”, in the last of which a map not yet opened stands as an empty place with no name"
  await withPage(async (page) => {
    await mount(page, { solvedMaps: [], selected: null });
    assert.deepEqual(names(page.root), ["Skraj lasu"]);
    assert.equal(fold(page.root), null);
    // Las holds fifteen maps in the data (maps.ts and the rungs of Las, D-466).
    assert.deepEqual(texts(page.root, ".maps-catalog-region-header"), [
      "Las · 0 z 15",
    ]);
  });
});

// Catches a view that is lost when the player looks at another, and a view that is kept after the screen is gone (D-325, To do 5).
test("the unfolded region survives a change of view and ends with the component", async () => {
  // decision: D-325 "The catalog groups the maps by their region, each region with a header and a counter of its solved maps over all its maps in the game's data, those not yet opened included, and offers a search that finds the open maps by a fragment of the name of the map or of a resource, and three views of one list, „Dokąd”, „Co daje” and „Postęp”, in the last of which a map not yet opened stands as an empty place with no name"
  // decision: D-325 "The view picked, the text typed and the regions unfolded in the catalog end with the screen"
  await withPage(async (page) => {
    const first = await mount(page, { solvedMaps: EDGE, selected: null });
    await press(fold(page.root));
    await press(tab(page.root, "Postęp"));
    assert.equal(fold(page.root), null, "no fold row in Postęp");
    await press(tab(page.root, "Dokąd"));
    assert.deepEqual(names(page.root), ["Las", "Skraj lasu"]);
    await typeInto(field(page.root), "las");
    await press(tab(page.root, "Postęp"));
    await first.unmount();
    assert.equal(page.root.querySelector(".maps-catalog"), null);
    // A catalog built anew is the screen entered anew: the first view, no text, every group folded.
    await mount(page, { solvedMaps: EDGE, selected: null });
    assert.equal(
      tab(page.root, "Dokąd").getAttribute("aria-pressed"),
      "true",
      "„Dokąd” is picked again",
    );
    assert.equal(field(page.root).value, "");
    assert.deepEqual(names(page.root), ["Las"], "the group is folded again");
  });
});

// Catches the empty places that carry a name, that are not counted, or that stay while a text is typed.
test("in „Postęp” each map not yet opened is an empty place with no name, and a typed text takes them away", async () => {
  // decision: D-149 "Before that the catalog shows no name and no row of the map: an empty place with no name stands for it in the view „Postęp”, and it counts in the counter of its region (D-325)."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: EDGE, selected: null });
    await press(tab(page.root, "Postęp"));
    assert.equal(tab(page.root, "Postęp").getAttribute("aria-pressed"), "true");
    assert.equal(tab(page.root, "Dokąd").getAttribute("aria-pressed"), "false");
    assert.deepEqual(texts(page.root, ".maps-catalog-counter"), [
      "1 rozwiązana z 2 poznanych",
    ]);
    // Las holds fifteen maps in the data (maps.ts and the rungs of Las, D-466).
    assert.deepEqual(
      texts(page.root, ".maps-catalog-region-header"),
      ["Las · 1 z 15"],
      "the counter counts the maps not yet opened too",
    );
    assert.deepEqual(names(page.root), ["Skraj lasu", "Las"]);
    const places = all(page.root, ".maps-catalog-empty-place");
    // Las holds fifteen maps in the data (seven maps and the eight rungs of Las, D-466), two of them known.
    assert.equal(
      places.length,
      13,
      "thirteen maps of the region are not opened",
    );
    assert.deepEqual(
      places.map((place) => place.textContent),
      Array(13).fill(""),
      "an empty place has no name and no text",
    );
    assert.deepEqual(
      places.map((place) => place.getAttribute("aria-hidden")),
      Array(13).fill("true"),
    );
    assert.equal(places[0].querySelector("a"), null, "and no link");
    await typeInto(field(page.root), "las");
    assert.equal(all(page.root, ".maps-catalog-empty-place").length, 0);
  });
});

// Catches the order of the groups of „Co daje” (the resource the fewest maps give first) and a group
// that lists a map the text does not name (D-325).
test("„Co daje” groups the open maps by resource, the rarest first, with the icon, the name and the count of each", async () => {
  // decision: D-325 "The catalog groups the maps by their region, each region with a header and a counter of its solved maps over all its maps in the game's data, those not yet opened included, and offers a search that finds the open maps by a fragment of the name of the map or of a resource, and three views of one list, „Dokąd”, „Co daje” and „Postęp”, in the last of which a map not yet opened stands as an empty place with no name"
  await withPage(async (page) => {
    await mount(page, { solvedMaps: EDGE, selected: null });
    await press(tab(page.root, "Co daje"));
    assert.deepEqual(texts(page.root, ".maps-catalog-counter"), [
      "4 zasoby w zasięgu",
    ]);
    assert.deepEqual(texts(page.root, ".maps-catalog-group-name"), [
      "mech",
      "włókno",
      "patyk",
      "jagoda",
    ]);
    assert.deepEqual(texts(page.root, ".maps-catalog-group-count"), [
      "1 mapa",
      "1 mapa",
      "2 mapy",
      "2 mapy",
    ]);
    const [moss] = all(page.root, ".maps-catalog-region");
    assert.deepEqual(
      all(moss, ".icon-mask").map((icon) =>
        icon.style.getPropertyValue("--icon"),
      ),
      ['url("/icons/fern.svg")'],
      "the icon of the resource",
    );
    // A group of two maps lists the solved one first, with the circle at its left.
    const [, , stick] = all(page.root, ".maps-catalog-region");
    assert.deepEqual(texts(stick, ".maps-catalog-name"), ["Skraj lasu", "Las"]);
    assert.deepEqual(texts(stick, ".maps-catalog-state"), ["●", "○"]);
    assert.deepEqual(
      texts(stick, ".maps-catalog-state.solved"),
      ["●"],
      "only the filled circle is marked solved",
    );
    assert.deepEqual(
      texts(all(stick, ".maps-list-item")[0], ".maps-catalog-fact"),
      ["≈ 16 z 16 · po 12", "+1 co 30 min"],
      "the stock of the resource at the map and its renewal are two facts of the row",
    );
    await typeInto(field(page.root), "mech");
    assert.deepEqual(
      texts(page.root, ".maps-catalog-group-name"),
      ["mech"],
      "a text naming a resource keeps its group alone",
    );
    assert.deepEqual(names(page.root), ["Las"]);
  });
});

// Catches a search that is case-sensitive or untrimmed, that finds no map by its resource, that leaves
// the solved maps folded so the hit is hidden, or whose fold row cannot fold the matches (D-325, D-331).
test("a typed text finds the open maps by the name of the map or of a resource, ignoring case and the spaces around it, shows the solved ones, and the fold row folds and unfolds them", async () => {
  // decision: D-325 "The catalog groups the maps by their region, each region with a header and a counter of its solved maps over all its maps in the game's data, those not yet opened included, and offers a search that finds the open maps by a fragment of the name of the map or of a resource, and three views of one list, „Dokąd”, „Co daje” and „Postęp”, in the last of which a map not yet opened stands as an empty place with no name"
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR, selected: null });
    assert.deepEqual(names(page.root), [
      "Las — głębiej II",
      "Las — matecznik",
      "Las — jar",
      "Las — wataha II",
      "Zbocze",
      "Pustkowie",
    ]);
    await typeInto(field(page.root), "  WATA ");
    assert.deepEqual(names(page.root), ["Las — wataha II", "Las — wataha"]);
    assert.equal(
      field(page.root).value,
      "  WATA ",
      "the field keeps what was typed",
    );
    await typeInto(field(page.root), "las");
    assert.deepEqual(
      names(page.root),
      [
        "Las — głębiej II",
        "Las — matecznik",
        "Las — jar",
        "Las — wataha II",
        "Skraj lasu",
        "Las",
        "Las — głębiej",
        "Las — wataha",
      ],
      "the open maps first, in the data's order, then the solved ones, which the text unfolds",
    );
    assert.equal(fold(page.root).getAttribute("aria-expanded"), "true");
    assert.equal(fold(page.root).disabled, false, "the fold row works");
    await press(fold(page.root));
    assert.deepEqual(
      names(page.root),
      ["Las — głębiej II", "Las — matecznik", "Las — jar", "Las — wataha II"],
      "the fold row folds the matches",
    );
    assert.equal(fold(page.root).getAttribute("aria-expanded"), "false");
    await press(fold(page.root));
    assert.deepEqual(names(page.root), [
      "Las — głębiej II",
      "Las — matecznik",
      "Las — jar",
      "Las — wataha II",
      "Skraj lasu",
      "Las",
      "Las — głębiej",
      "Las — wataha",
    ]);
    await typeInto(field(page.root), "mech");
    assert.equal(
      names(page.root).includes("Las"),
      true,
      "a map is found by the name of a resource it holds",
    );
    assert.equal(
      names(page.root).includes("Skraj lasu"),
      false,
      "and a map that holds none of it is not",
    );
    await typeInto(field(page.root), "");
    assert.deepEqual(names(page.root), [
      "Las — głębiej II",
      "Las — matecznik",
      "Las — jar",
      "Las — wataha II",
      "Zbocze",
      "Pustkowie",
    ]);
    assert.equal(fold(page.root).disabled, false);
    assert.equal(fold(page.root).getAttribute("aria-expanded"), "false");
  });
});

// Catches the sentence of nothing found missing, standing with the text untrimmed, or left after the text is cleared.
test("a text that finds nothing gives the sentence naming it, in every view, and clearing it brings the list back", async () => {
  // decision: D-325 "The catalog groups the maps by their region, each region with a header and a counter of its solved maps over all its maps in the game's data, those not yet opened included, and offers a search that finds the open maps by a fragment of the name of the map or of a resource, and three views of one list, „Dokąd”, „Co daje” and „Postęp”, in the last of which a map not yet opened stands as an empty place with no name"
  await withPage(async (page) => {
    await mount(page, { solvedMaps: EDGE, selected: null });
    for (const label of ["Dokąd", "Postęp", "Co daje"]) {
      await press(tab(page.root, label));
      await typeInto(field(page.root), " xyz ");
      assert.deepEqual(
        texts(page.root, ".maps-catalog-none"),
        ["Nic nie pasuje do „xyz”."],
        label,
      );
      assert.equal(all(page.root, ".maps-list-item").length, 0, label);
      assert.equal(all(page.root, ".maps-catalog-region").length, 0, label);
      await typeInto(field(page.root), "");
      assert.equal(all(page.root, ".maps-catalog-none").length, 0, label);
      assert.notEqual(all(page.root, ".maps-list-item").length, 0, label);
    }
  });
});

// Catches a picked row that is not marked, two rows marked, and a mark that stays after the pick goes.
test("the row of the picked map is the one marked, in every view", async () => {
  // decision: D-331 "A row of the list is a link to `#/mapy/{map}` with the name of the map, the state circle of the map at its left, filled at a solved map and empty at an open one, and the short demand of the map, and the picked row stands filled with `highlight`, its text in `text-strong` and a bar in `positive` at its left"
  await withPage(async (page) => {
    const { draw } = await mount(page, {
      solvedMaps: EDGE,
      selected: "forest",
    });
    const marked = () =>
      all(page.root, "[aria-current]").map((row) => [
        row.getAttribute("aria-current"),
        row.getAttribute("href"),
      ]);
    assert.deepEqual(marked(), [["page", "#/mapy/forest"]]);
    await press(tab(page.root, "Postęp"));
    assert.deepEqual(marked(), [["page", "#/mapy/forest"]]);
    await press(tab(page.root, "Co daje"));
    assert.deepEqual(
      marked(),
      [
        ["page", "#/mapy/forest"],
        ["page", "#/mapy/forest"],
        ["page", "#/mapy/forest"],
        ["page", "#/mapy/forest"],
      ],
      "in „Co daje” the map stands once under each resource it holds",
    );
    await press(tab(page.root, "Dokąd"));
    await draw({ solvedMaps: EDGE, selected: null });
    assert.deepEqual(marked(), [], "no pick, no mark");
  });
});

// Catches a picked solved map hidden under a folded row, or drawn twice, a pick that holds the fold open or
// disabled so the player cannot fold it, and a pick stored as the player's choice (D-331).
test("a picked solved map under a folded row stands above it, the fold row works with any pick, and no pick is stored", async () => {
  // decision: D-331 "The picked row is not hidden by a fold: where the solved maps of its region stand folded, it stands above the row that folds them, which the player folds and unfolds at any time, a search typed included."
  await withPage(async (page) => {
    const { draw } = await mount(page, {
      solvedMaps: EDGE,
      selected: "forestEdge",
    });
    assert.deepEqual(
      names(page.root),
      ["Las", "Skraj lasu"],
      "the solved picked map is seen",
    );
    const items = all(page.root, ".maps-list-items > li");
    assert.deepEqual(
      items.map((item) => item.className || "row"),
      ["row", "row", "maps-catalog-fold collapser-row"],
      "the picked row stands above the fold row",
    );
    assert.deepEqual(
      all(page.root, "[aria-current]").map(
        (row) => row.querySelector(".maps-catalog-name").textContent,
      ),
      ["Skraj lasu"],
    );
    assert.equal(fold(page.root).getAttribute("aria-expanded"), "false");
    assert.equal(fold(page.root).disabled, false, "the fold works");
    await press(fold(page.root));
    assert.deepEqual(
      names(page.root),
      ["Las", "Skraj lasu"],
      "unfolded, the picked map stands among the solved ones, once",
    );
    assert.equal(
      all(page.root, ".maps-list-items > li")
        .at(-1)
        .querySelector("[aria-current]") !== null,
      true,
      "under the fold row",
    );
    await press(fold(page.root));
    assert.deepEqual(names(page.root), ["Las", "Skraj lasu"], "folded again");
    await draw({ solvedMaps: EDGE, selected: "forest" });
    assert.deepEqual(
      names(page.root),
      ["Las"],
      "a picked open map does not unfold the solved ones",
    );
    await press(fold(page.root));
    assert.deepEqual(names(page.root), ["Las", "Skraj lasu"], "it unfolds");
    await press(fold(page.root));
    await draw({ solvedMaps: EDGE, selected: null });
    assert.deepEqual(names(page.root), ["Las"], "the pick was not stored");
  });
});

// Catches a row that is no link, or a link to another address than the map's own (D-331, D-332), in every view.
test("every row, of every view, is a link to the address of its map", async () => {
  // decision: D-331 "A row of the list is a link to `#/mapy/{map}` with the name of the map"
  // decision: D-332 "In `#/mapy/{map}`, {map} is the identifier of the map in the game's data as it stands, such as `#/mapy/forestDeep`, and the address is built from the map's data."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR, selected: "forestDeep" });
    const hrefs = () =>
      all(page.root, ".maps-list-item").map((row) => [
        row.tagName,
        row.getAttribute("href"),
      ]);
    assert.deepEqual(
      hrefs(),
      [
        ["A", "#/mapy/forestDeep2"],
        ["A", "#/mapy/forestLair"],
        ["A", "#/mapy/forestRavine"],
        ["A", "#/mapy/forestPack2"],
        ["A", "#/mapy/forestDeep"],
        ["A", "#/mapy/slope"],
        ["A", "#/mapy/wasteland"],
      ],
      "the picked solved map stands above the folded row, and Zbocze and Pustkowie in their regions after Las",
    );
    await press(fold(page.root));
    assert.deepEqual(hrefs(), [
      ["A", "#/mapy/forestDeep2"],
      ["A", "#/mapy/forestLair"],
      ["A", "#/mapy/forestRavine"],
      ["A", "#/mapy/forestPack2"],
      ["A", "#/mapy/forestEdge"],
      ["A", "#/mapy/forest"],
      ["A", "#/mapy/forestDeep"],
      ["A", "#/mapy/forestPack"],
      ["A", "#/mapy/slope"],
      ["A", "#/mapy/wasteland"],
    ]);
    await press(tab(page.root, "Postęp"));
    assert.deepEqual(
      hrefs().map(([, href]) => href),
      [
        "#/mapy/forestEdge",
        "#/mapy/forest",
        "#/mapy/forestDeep",
        "#/mapy/forestPack",
        "#/mapy/forestDeep2",
        "#/mapy/forestLair",
        "#/mapy/forestRavine",
        "#/mapy/forestPack2",
        "#/mapy/slope",
        "#/mapy/wasteland",
      ],
      "in the data's order, by region",
    );
    await press(tab(page.root, "Co daje"));
    assert.ok(
      hrefs().every(
        ([tag, href]) => tag === "A" && /^#\/mapy\/[A-Za-z0-9]+$/.test(href),
      ),
    );
    assert.ok(hrefs().length > 5, "a map stands under each resource it holds");
  });
});

// D-325, D-440: the row of the lair draws the record as a fact of its own in the role text, in „Dokąd”
// and „Postęp”, and the rows of „Co daje” draw none; a new record shows at the next draw. Catches a
// record drawn in the wrong view, outside the facts' element, or in no element of its own.
// The bear's health is 70 in creatures.ts (CREATURES.bear), so the record reads „z 70”: the bear's data, not the old game's 120 (D-438).
test("the record is drawn among the facts of the lair's row in „Dokąd” and „Postęp”, in an element of its own, and not in „Co daje”; a new number shows at the next draw", async () => {
  // decision: D-325 "A map whose data name a creature for the record shows the number of D-440 in its row."
  await withPage(async (page) => {
    let held = 24;
    const props = { solvedMaps: FOUR, selected: null };
    const { draw } = await mount(page, { ...props, recordOf: () => held });
    const records = () => texts(page.root, ".maps-catalog-record");
    const lair = () =>
      all(page.root, ".maps-list-item").find(
        (row) => row.getAttribute("href") === "#/mapy/forestLair",
      );
    assert.deepEqual(records(), ["niedźwiedź: 24 z 70"]);
    assert.deepEqual(
      texts(lair(), ".maps-catalog-fact").at(-1),
      "niedźwiedź: 24 z 70",
      "the last fact of the row, in the facts' element",
    );
    assert.equal(
      lair().querySelector(".maps-catalog-record").parentElement.parentElement
        .className,
      "maps-catalog-facts",
    );
    held = 30;
    await draw({ ...props, recordOf: () => held });
    assert.deepEqual(records(), ["niedźwiedź: 30 z 70"]);
    await press(tab(page.root, "Postęp"));
    assert.deepEqual(records(), ["niedźwiedź: 30 z 70"]);
    await press(tab(page.root, "Co daje"));
    assert.deepEqual(records(), [], "the rows of „Co daje” hold no record");
    held = null;
    await draw({ ...props, recordOf: () => held });
    await press(tab(page.root, "Dokąd"));
    assert.deepEqual(records(), []);
  });
});

// D-466, row 5 of the foundation entries: the three walls stand in their regions, and each region lists its maps in
// the data's order. The walls are the maps whose comments in maps.ts open with „The wall of”: Las — wyręb (the idea
// „idź dalej”), Zbocze — grań (clothing) and Pustkowie — legowisko („Podmuch”). Catches a wall put in another region,
// a region out of the order of the regions, and a map out of the data's order inside its region.
test("the three walls stand in their regions, and each region lists its maps in the data's order: Las — wyręb among Las, Zbocze — grań among Zbocze, Pustkowie — legowisko among Pustkowie", async () => {
  // decision: D-466 "The catalog of the screen Mapy, within the groups each of its views makes and after the place each view gives the solved maps among them"
  // The fifteen maps this case solves, of the twenty-nine of the data; the other fourteen stand unsolved, so
  // the counters of the regions read 10 of 15, 2 of 6 and 3 of 8.
  const solvedMaps = [
    "forestEdge",
    "forest",
    "forestDeep",
    "forestPack",
    "forestDeep2",
    "forestDeep3",
    "forestDeep4",
    "forestClearcut",
    "forestLair",
    "forestRavine",
    "slope",
    "slopeRidge",
    "wasteland",
    "wastelandDen",
    "deadZone",
  ];
  await withPage(async (page) => {
    await mount(page, { solvedMaps, selected: null });
    await press(tab(page.root, "Postęp"));
    assert.deepEqual(texts(page.root, ".maps-catalog-region-header"), [
      "Las · 10 z 15",
      "Zbocze · 2 z 6",
      "Pustkowie · 3 z 8",
    ]);
    assert.deepEqual(
      all(page.root, ".maps-catalog-region").map((region) =>
        texts(region, ".maps-catalog-name"),
      ),
      [
        [
          "Skraj lasu",
          "Las",
          "Las — głębiej",
          "Las — wataha",
          "Las — głębiej II",
          "Las — głębiej III",
          "Las — głębiej IV",
          "Las — wyręb",
          "Las — wyręb II",
          "Las — matecznik",
          "Las — jar",
          "Las — jar II",
          "Las — wataha II",
        ],
        ["Zbocze", "Zbocze — grań", "Zbocze — grań II", "Zbocze II"],
        [
          "Pustkowie",
          "Pustkowie — legowisko",
          "Pustkowie — legowisko II",
          "Pustkowie II",
          "Martwa strefa",
          "Martwa strefa II",
        ],
      ],
      "the walls: Las — wyręb after the rungs of Las, Zbocze — grań after Zbocze, Pustkowie — legowisko after Pustkowie",
    );
  });
});
