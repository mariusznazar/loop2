// The catalog of the screen Mapy (D-325, D-331, D-134, D-149) on jsdom through
// tests/view/page-document.mjs (D-264): the title, the search and the three tabs „Krainy”, „Co daje” and
// „Postęp” with their counters, the strips in „Krainy”, the two lists, the search, the empty places, the
// sentence of nothing found and the links of the rows. The lines the lists draw are tested apart in
// catalog-lines.test.mjs and the strips in region-strips.test.mjs; this file holds what the catalog adds:
// what it draws from them, and what a click or a typed text changes. The tab and the text live in the
// screen (maps-screen.test.mjs), so the cases here hold them in a small parent, as the screen does. The
// expected values are written out by hand from the data of the regions and their maps. Real focus and rendering
// are the browser check's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { MapCatalog } from "../../dist/browser/view/map-catalog.js";

const EDGE = ["forestEdge"];
const FOUR = ["forestEdge", "forest", "forestDeep", "forestPack"];

// A page area as wide as a computer layout and as one of a phone (D-396).
const COMPUTER = 1400;
const PHONE = 800;

const all = (root, selector) => [...root.querySelectorAll(selector)];
const texts = (root, selector) =>
  all(root, selector).map((node) => node.textContent);
const names = (root) => texts(root, ".maps-catalog-name");
const tabButtons = (root) => all(root, ".maps-catalog-tabs button");
/** The tab named `label`, or an assertion that fails where the bar of tabs does not hold it. */
function tab(root, label) {
  const found = tabButtons(root).find(
    (button) => button.firstChild.textContent === label,
  );
  assert.ok(found, `the bar of tabs holds no tab „${label}”`);
  return found;
}
const field = (root) => root.querySelector(".input-field input");

/** Sets the width the layout is read from, as a browser reports the page area (D-396). */
function setWidth(window, width) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
}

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

/** The screen's part: it holds the tab and the text the catalog is given, which live as long as the screen. */
function Parent({ catalog }) {
  const [picked, onTab] = useState("krainy");
  const [query, onQuery] = useState("");
  return createElement(MapCatalog, {
    ...catalog,
    tab: picked,
    query,
    onTab,
    onQuery,
  });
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
          createElement(Parent, {
            catalog: {
              recordOf: () => null,
              archetypes: ["elementalMage"],
              ...next,
            },
          }),
        ),
      ),
    );
  await draw(props);
  return {
    draw,
    unmount: () => inAct(() => reactRoot.unmount()),
  };
}

// Catches a catalog that opens on another tab, a title that is no heading, a search without its
// magnifying glass or not beside the title, and tabs that stand as buttons of a group in place of the bar
// of tabs (D-325, D-276).
test("the catalog opens on „Krainy” with the title „Mapy”, the search with its magnifying glass beside it and the bar of the three tabs under them", async () => {
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”"
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR });
    const catalog = page.root.querySelector(".maps-catalog");
    assert.deepEqual(
      [...catalog.children].map((child) => child.className.split(" ")[0]),
      ["maps-catalog-top", "tab-bar", "maps-catalog-body"],
      "the title and the search, the bar of tabs, then what the tab holds",
    );
    const top = catalog.querySelector(".maps-catalog-top");
    assert.deepEqual(
      [...top.children].map((child) => child.className.split(" ")[0]),
      ["maps-catalog-title", "maps-catalog-search"],
      "the search stands beside the title",
    );
    const title = top.querySelector(".maps-catalog-title");
    assert.equal(title.tagName, "H2");
    assert.equal(title.textContent, "Mapy");
    const search = top.querySelector(".maps-catalog-search");
    assert.deepEqual(
      [...search.children].map((child) => child.className),
      ["icon-mask search-field-icon", "input-field"],
      "the magnifying glass stands before the field",
    );
    assert.equal(
      search
        .querySelector(".search-field-icon")
        .style.getPropertyValue("--icon"),
      'url("/icons/magnifying-glass.svg")',
    );
    assert.equal(
      search.querySelector(".search-field-icon").getAttribute("aria-hidden"),
      "true",
      "the glass is no text for a reader of the screen; the field keeps its name",
    );
    assert.equal(field(page.root).value, "", "the search opens empty");
    assert.equal(
      field(page.root).getAttribute("aria-label"),
      "Szukaj mapy albo zasobu",
    );
    assert.equal(
      field(page.root).getAttribute("placeholder"),
      "szukaj mapy albo zasobu",
    );
    assert.deepEqual(
      tabButtons(page.root).map((button) => button.firstChild.textContent),
      ["Krainy", "Co daje", "Postęp"],
    );
    assert.deepEqual(
      tabButtons(page.root).map((button) =>
        button.getAttribute("aria-pressed"),
      ),
      ["true", "false", "false"],
      "„Krainy” is the one picked",
    );
    assert.ok(
      tabButtons(page.root).every((button) => button.classList.contains("tab")),
      "the tabs are the buttons of the bar of tabs",
    );
    assert.equal(
      page.root.querySelector(".maps-catalog-views"),
      null,
      "no view stands as a button of a group any more",
    );
    assert.equal(
      tabButtons(page.root).some(
        (button) => button.firstChild.textContent === "Dokąd",
      ),
      false,
      "„Dokąd” is gone",
    );
  });
});

// Catches a counter under a tab that is missing, in the wrong words, in the wrong role (the one that
// invites the player to act is accent, the others text-label), one that counts the maps not open, or one
// that stands at none (D-325, D-499; the words are the mockup's, line 225).
test("under the tabs stand „{n} czeka” in accent while a map waits and nothing at none, „lista po zasobach” and „{m} z {n}” over all the maps of the data", async () => {
  // decision: D-499 "As text it stands on `page`, `panel` and `highlight`, as the text and the frame of an action within a section, as the counter under the name of a tab or the chip beside a heading while it invites the player to act, such as „3 pkt do wydania”"
  await withPage(async (page) => {
    const declared = styled(page);
    const { draw } = await mount(page, { solvedMaps: FOUR });
    assert.deepEqual(
      tabButtons(page.root).map((button) => button.textContent),
      ["Krainy 8 czeka", "Co daje lista po zasobach", "Postęp 4 z 53"],
      "eight open maps wait, and the four solved of the fifty-three of the data",
    );
    const counters = all(page.root, ".tab-counter");
    assert.deepEqual(
      counters.map((counter) => counter.classList.contains("invites")),
      [true, false, false],
      "only the counter that invites the player to act is in accent",
    );
    assert.equal(declared(counters[0], "color"), "var(--accent)");
    assert.equal(declared(counters[1], "color"), "var(--text-label)");
    await draw({ solvedMaps: Object.keys(MAPS) });
    assert.deepEqual(
      tabButtons(page.root).map((button) => button.textContent),
      ["Krainy", "Co daje lista po zasobach", "Postęp 53 z 53"],
      "no map waits: nothing under „Krainy”",
    );
    assert.equal(all(page.root, ".tab-counter.invites").length, 0);
  });
});

// Catches a tab „Krainy” that holds no strips, strips of one region only, a layout that is not read from
// the page area (the counter of the region has its words in the computer layout alone) or that does not
// follow a resize of the window (D-325, D-396).
test("„Krainy” holds the strips of every region in the order of the data, in the layout the page area gives and the one a resize brings", async () => {
  // decision: D-325 "The tab „Krainy” shows each region of the game's data in the order of the data, with its name as a section heading, a counter of its solved maps over all its maps in the game's data, those not yet opened included, a bar of that share, its fill in `positive` on a track in `highlight`, and under them the strip of the region"
  await withPage(async (page) => {
    setWidth(page.window, COMPUTER);
    await mount(page, { solvedMaps: FOUR });
    assert.deepEqual(texts(page.root, ".region-name"), [
      "Las",
      "Zbocze",
      "Pustkowie",
      "Martwa strefa",
    ]);
    assert.deepEqual(
      texts(page.root, ".region-count"),
      [
        "4 z 25 rozwiązanych",
        "0 z 18 rozwiązanych",
        "0 z 7 rozwiązanych",
        "0 z 3 rozwiązanych",
      ],
      "the words of the computer layout; the counts are those of the data, the maps not opened included",
    );
    assert.equal(
      page.root.querySelector(".region-strips").classList.contains("phone"),
      false,
    );
    setWidth(page.window, PHONE);
    await inAct(() =>
      page.window.dispatchEvent(new page.window.Event("resize")),
    );
    assert.deepEqual(
      texts(page.root, ".region-count"),
      ["4 z 25", "0 z 18", "0 z 7", "0 z 3"],
      "the window got narrower: the phone layout",
    );
    assert.equal(
      page.root.querySelector(".region-strips").classList.contains("phone"),
      true,
    );
    assert.equal(
      page.root.querySelector(".maps-catalog-counter"),
      null,
      "the lists' counter does not stand over the strips",
    );
  });
});

// Catches a search that dims nothing in „Krainy”, that dims the circle it finds, that takes the sentence of
// nothing found into the strips, or that leaves the dimming after the text is cleared (D-325, D-331).
test("a typed text dims in „Krainy” each circle of an open map it does not find, with no sentence, and clearing it brings the circles back", async () => {
  // decision: D-325 "The search finds the open maps by a fragment of the name of the map or of a resource, each Polish letter taken for plain, „ł” for „l”: in „Co daje” and „Postęp” the lists keep only the rows it finds, and in „Krainy” each circle it does not find stands dimmed."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR });
    const dimmed = () =>
      all(page.root, ".region-circle.dimmed").map(
        (circle) => circle.querySelector(".region-label").textContent,
      );
    assert.deepEqual(dimmed(), [], "no text, no dimming");
    await typeInto(field(page.root), "  WATA ");
    assert.equal(
      field(page.root).value,
      "  WATA ",
      "the field keeps what was typed",
    );
    assert.equal(
      all(page.root, ".region-circle.dimmed").length,
      10,
      "the twelve circles of open maps, the solved ones and the ones that wait, but the two of „wataha” and „wataha II”",
    );
    assert.equal(
      dimmed().includes("Las — wataha") || dimmed().includes("Las — wataha II"),
      false,
    );
    assert.equal(
      all(page.root, ".region-circle.padlock.dimmed").length,
      0,
      "a padlock has no name, so there is nothing to find in it",
    );
    assert.equal(
      all(page.root, ".maps-catalog-none").length,
      0,
      "no sentence of nothing found in the strips",
    );
    await typeInto(field(page.root), "mech");
    assert.equal(
      dimmed().includes("Las"),
      false,
      "a map is found by the name of a resource it holds",
    );
    assert.equal(
      dimmed().includes("Skraj lasu"),
      true,
      "and a map that holds none of it is not",
    );
    await typeInto(field(page.root), "");
    assert.deepEqual(dimmed(), []);
  });
});

// Catches a tab that does nothing, a tab that keeps the strips under the lists, and a tab that is lost
// when the player looks at another (D-325).
test("a tab picked shows its own content alone, the strips in „Krainy” and a list in each of the others, and the text typed stays across them", async () => {
  // decision: D-276 "The sections of a screen that the player uses one at a time stand in tabs, one section shown at once, in the computer layout and in the phone layout alike — Drużyna and Skrzynka of Siedziba, Wyposażenie and Umiejętności of Postać, Krainy, Co daje and Postęp of Mapy, Czynności, Przedmioty, Stworzenia and Umiejętności of Wiedza, Kronika and Teren under the world of a map run and, in the phone layout, Program, Kronika, Plecak and Teren of a map run —, while sections read together, such as the goal, the terrain and what is here on the page of a map, stand as cards beside or under one another."
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened"
  await withPage(async (page) => {
    await mount(page, { solvedMaps: EDGE });
    assert.ok(page.root.querySelector(".region-strips"));
    assert.equal(page.root.querySelector(".maps-catalog-region"), null);
    await typeInto(field(page.root), "las");
    await press(tab(page.root, "Postęp"));
    assert.equal(tab(page.root, "Postęp").getAttribute("aria-pressed"), "true");
    assert.equal(
      tab(page.root, "Krainy").getAttribute("aria-pressed"),
      "false",
    );
    assert.equal(page.root.querySelector(".region-strips"), null);
    assert.deepEqual(names(page.root), ["Skraj lasu", "Las"]);
    assert.equal(field(page.root).value, "las", "the text stays");
    await press(tab(page.root, "Co daje"));
    assert.equal(page.root.querySelector(".region-strips"), null);
    assert.ok(all(page.root, ".maps-catalog-region").length > 0);
    assert.equal(field(page.root).value, "las");
    await press(tab(page.root, "Krainy"));
    assert.ok(page.root.querySelector(".region-strips"));
    assert.equal(page.root.querySelector(".maps-catalog-region"), null);
    assert.equal(
      all(page.root, ".region-circle.dimmed").length,
      0,
      "both open maps hold „las” in their names, so the text dims none",
    );
  });
});

// Catches the empty places that carry a name, that are not counted, that stay while a text is typed, and a
// region with no open map that has no heading or none of its empty places, which stands from the start
// (D-325, D-149).
test("in „Postęp” each map not yet opened is an empty place with no name, a region with no open map stands with its heading and its places alone, and a typed text takes the places away", async () => {
  // decision: D-149 "In „Co daje” and „Postęp” such a map has no name and no row, „Postęp” showing an empty place with no name for it, and it counts in the counter of its region (D-325)"
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: EDGE });
    await press(tab(page.root, "Postęp"));
    assert.deepEqual(texts(page.root, ".maps-catalog-counter"), [
      "1 rozwiązana z 2 poznanych",
    ]);
    // Las holds twenty-five maps in the data (maps.ts and the rungs of Las, D-466), Zbocze eighteen (with its two
    // maps of ore and Zbocze — hala, which slope opens, the three maps with a furnace and Zbocze — chata), Pustkowie
    // seven (with Pustkowie — rozbity wóz) and Martwa strefa three; no map of the last three is
    // open before Las — głębiej is solved.
    assert.deepEqual(
      texts(page.root, ".maps-catalog-region-header"),
      [
        "Las · 1 z 25",
        "Zbocze · 0 z 18",
        "Pustkowie · 0 z 7",
        "Martwa strefa · 0 z 3",
      ],
      "the counter counts the maps not yet opened too, and a region with no open map stands",
    );
    assert.deepEqual(names(page.root), ["Skraj lasu", "Las"]);
    const regions = all(page.root, ".maps-catalog-region");
    assert.deepEqual(
      regions.map((region) => all(region, ".maps-list-item").length),
      [2, 0, 0, 0],
      "Zbocze, Pustkowie and Martwa strefa hold no row",
    );
    assert.deepEqual(
      regions.map((region) => all(region, ".maps-catalog-empty-place").length),
      [23, 18, 7, 3],
      "an empty place for each map of the region not yet opened, Las two of its twenty-five known",
    );
    const places = all(page.root, ".maps-catalog-empty-place");
    assert.deepEqual(
      places.map((place) => place.textContent),
      Array(51).fill(""),
      "an empty place has no name and no text",
    );
    assert.deepEqual(
      places.map((place) => place.getAttribute("aria-hidden")),
      Array(51).fill("true"),
    );
    assert.equal(places[0].querySelector("a"), null, "and no link");
    await typeInto(field(page.root), "las");
    assert.equal(all(page.root, ".maps-catalog-empty-place").length, 0);
    assert.deepEqual(
      texts(page.root, ".maps-catalog-region-header"),
      ["Las · 1 z 25"],
      "a region the text finds no map in does not stand",
    );
  });
});

// Catches the order of the groups of „Co daje” (the resource the fewest maps give first) and a group
// that lists a map the text does not name (D-325).
test("„Co daje” groups the open maps by resource, the rarest first, with the icon, the name and the count of each", async () => {
  // decision: D-134 "From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved"
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened"
  await withPage(async (page) => {
    await mount(page, { solvedMaps: EDGE });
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
      all(moss, ".game-icon").map((icon) =>
        icon.style.getPropertyValue("--icon"),
      ),
      ['url("/icons/moss.svg")'],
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
      texts(
        all(stick, ".maps-list-item")[0],
        ".maps-catalog-numbers .maps-catalog-fact",
      ),
      ["≈ 16 z 16 · po 12", "+1 co 30 min"],
      "the stock of the resource at the map and its renewal are two facts of the line of numbers of the row",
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

// Catches a row of „Co daje” that holds the numbers of its resource and no facts of its map, one whose lines
// stand in the other order, a facts line that differs from the one of the row of that map in „Postęp”, the
// record of the lair or the icons of the attackers left out, and the numbers line drawn in „Postęp”
// (D-325, row 17 of the settlements of the task).
test("a row of „Co daje” holds under the name the line of the facts of its map, the same as in „Postęp”, and under it the line of the numbers of its resource; „Postęp” holds the facts line alone", async () => {
  // decision: D-325 "A row of „Co daje” holds under the name of the map both the line of the facts of the map with its short demand, the same as the row of that map in „Postęp”, and the numbers of the resource of its group, how much of it the map holds and how fast it comes back."
  // decision: D-325 "A map whose data name a creature for the record shows the number of D-440 in its row."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR, recordOf: () => 24 });
    const linkOf = (root, mapId) =>
      all(root, ".maps-list-item").filter(
        (row) => row.getAttribute("href") === `#/mapy/${mapId}`,
      );
    await press(tab(page.root, "Postęp"));
    const [edgeInPostep] = linkOf(page.root, "forestEdge");
    const [lairInPostep] = linkOf(page.root, "forestLair");
    assert.equal(
      edgeInPostep.querySelector(".maps-catalog-numbers"),
      null,
      "„Postęp” has no line of numbers",
    );
    const factsInPostep = (row) =>
      row.querySelector(".maps-catalog-facts").textContent;
    assert.equal(factsInPostep(edgeInPostep), "8 h · bez ognia 83 min");
    await press(tab(page.root, "Co daje"));
    const edgeRows = linkOf(page.root, "forestEdge");
    assert.ok(edgeRows.length > 1, "Skraj lasu stands in each group it holds");
    for (const row of edgeRows) {
      const main = row.querySelector(".maps-catalog-main");
      assert.deepEqual(
        [...main.children].map((child) => child.className.split(" ")[0]),
        ["maps-catalog-name", "maps-catalog-facts", "maps-catalog-facts"],
        "the name, then the line of facts, then the line of numbers",
      );
      assert.equal(
        main.children[1].textContent,
        factsInPostep(edgeInPostep),
        "the line of facts is the one of „Postęp”",
      );
      assert.ok(
        main.children[2].classList.contains("maps-catalog-numbers"),
        "the third line is the numbers",
      );
      assert.match(
        main.children[2].textContent,
        /^≈ \d+ z \d+ · po \d+ · (\+1 co \d+ min|nie wraca)$/,
      );
    }
    const lairRows = linkOf(page.root, "forestLair");
    assert.ok(lairRows.length > 0, "the lair holds a resource");
    for (const row of lairRows) {
      const facts = row.querySelector(".maps-catalog-facts");
      assert.equal(facts.textContent, factsInPostep(lairInPostep));
      assert.deepEqual(
        texts(facts, ".maps-catalog-record"),
        ["niedźwiedź: 24 ze 66"],
        "the record is the last fact of the facts line",
      );
      assert.deepEqual(
        texts(facts, ".maps-card-warning"),
        ["⊘ wnosisz 0"],
        "a fact that is a warning keeps its role in „Co daje”",
      );
      assert.equal(
        row.querySelector(".maps-catalog-numbers .maps-catalog-record"),
        null,
        "and the record stands in no line of numbers",
      );
      assert.deepEqual(
        all(row, ".maps-catalog-icons .game-icon").map((icon) =>
          icon.style.getPropertyValue("--icon"),
        ),
        ['url("/icons/bear.svg")'],
        "the icon of the creature that attacks on the map stands at the end of the first line",
      );
    }
  });
});

// Catches a search that is case-sensitive or untrimmed, or that finds no map by its resource, in the
// lists (D-325).
test("in the lists a typed text keeps the rows of the open maps it finds by the name of the map or of a resource, ignoring case and the spaces around it", async () => {
  // decision: D-325 "The search finds the open maps by a fragment of the name of the map or of a resource, each Polish letter taken for plain, „ł” for „l”: in „Co daje” and „Postęp” the lists keep only the rows it finds, and in „Krainy” each circle it does not find stands dimmed."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR });
    await press(tab(page.root, "Postęp"));
    assert.deepEqual(names(page.root), [
      "Skraj lasu",
      "Las",
      "Las — głębiej",
      "Las — wataha",
      "Las — głębiej II",
      "Las — rozstaje",
      "Las — matecznik",
      "Las — jar",
      "Las — wataha II",
      "Las — wykrot",
      "Zbocze",
      "Pustkowie",
    ]);
    await typeInto(field(page.root), "  WATA ");
    assert.deepEqual(names(page.root), ["Las — wataha", "Las — wataha II"]);
    assert.equal(
      field(page.root).value,
      "  WATA ",
      "the field keeps what was typed",
    );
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
    assert.equal(names(page.root).length, 12);
  });
});

// Catches the sentence of nothing found missing, standing with the text untrimmed, or left after the text
// is cleared (D-325).
test("a text that finds nothing gives the sentence naming it in each list, and clearing it brings the list back", async () => {
  // decision: D-325 "The search finds the open maps by a fragment of the name of the map or of a resource, each Polish letter taken for plain, „ł” for „l”: in „Co daje” and „Postęp” the lists keep only the rows it finds, and in „Krainy” each circle it does not find stands dimmed."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: EDGE });
    for (const label of ["Postęp", "Co daje"]) {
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

// Catches a region header left in the grey of labels, with no belt or not in the size of a section's
// heading, in either list, a count beside the heading, that of „Co daje” or that ending a region header
// of „Postęp”, in the colour of the heading, and a region drawn as a card inside the catalog.
test("each region header of both lists stands as a section heading with no card of its own, the count beside it in text-secondary", async () => {
  // decision: D-499 "As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading"
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  await withPage(async (page) => {
    const declared = styled(page);
    await mount(page, { solvedMaps: FOUR });
    for (const label of ["Postęp", "Co daje"]) {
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
  });
});

// Catches a row that is no link, or a link to another address than the map's own (D-331, D-332), in
// either list, and a circle of a strip that is no link.
test("every row of the lists and every circle of an open map is a link to the address of its map", async () => {
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  // decision: D-332 "In `#/mapy/{map}`, {map} is the identifier of the map in the game's data as it stands, such as `#/mapy/forestDeep`, and the address is built from the map's data."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR });
    const hrefs = (selector) =>
      all(page.root, selector).map((row) => [
        row.tagName,
        row.getAttribute("href"),
      ]);
    assert.deepEqual(
      hrefs(".region-circle:not(.padlock)").map(([, href]) => href),
      [
        "#/mapy/forestEdge",
        "#/mapy/forest",
        "#/mapy/forestDeep",
        "#/mapy/forestPack",
        "#/mapy/forestDeep2",
        "#/mapy/forestCrossroads",
        "#/mapy/forestLair",
        "#/mapy/forestRavine",
        "#/mapy/forestPack2",
        "#/mapy/forestUprooted",
        "#/mapy/slope",
        "#/mapy/wasteland",
      ],
      "the circles of the open maps, in the data's order, by region",
    );
    assert.ok(
      hrefs(".region-circle:not(.padlock)").every(([tag]) => tag === "A"),
    );
    await press(tab(page.root, "Postęp"));
    assert.deepEqual(
      hrefs(".maps-list-item").map(([tag, href]) => [tag, href]),
      [
        ["A", "#/mapy/forestEdge"],
        ["A", "#/mapy/forest"],
        ["A", "#/mapy/forestDeep"],
        ["A", "#/mapy/forestPack"],
        ["A", "#/mapy/forestDeep2"],
        ["A", "#/mapy/forestCrossroads"],
        ["A", "#/mapy/forestLair"],
        ["A", "#/mapy/forestRavine"],
        ["A", "#/mapy/forestPack2"],
        ["A", "#/mapy/forestUprooted"],
        ["A", "#/mapy/slope"],
        ["A", "#/mapy/wasteland"],
      ],
      "in the data's order, by region",
    );
    assert.equal(
      all(page.root, "[aria-current]").length,
      0,
      "no row is picked: the catalog and the page of a map never stand together",
    );
    await press(tab(page.root, "Co daje"));
    assert.ok(
      hrefs(".maps-list-item").every(
        ([tag, href]) => tag === "A" && /^#\/mapy\/[A-Za-z0-9]+$/.test(href),
      ),
    );
    assert.ok(
      hrefs(".maps-list-item").length > 5,
      "a map stands under each resource it holds",
    );
  });
});

// D-325, D-440: the row of the lair draws the record as a fact of its own in the role text, in „Postęp”;
// a new record shows at the next draw. Catches a record drawn outside the facts' element, or in no element
// of its own, or one that does not follow the record. The bear's health is 66 in creatures.ts
// (CREATURES.bear), so the record reads „ze 66”: the bear's data, not the old game's 120 (D-438). The
// record in the rows of „Co daje” is the case above.
test("the record is drawn among the facts of the lair's row in „Postęp”, in an element of its own; a new number shows at the next draw, and none draws nothing", async () => {
  // decision: D-325 "A map whose data name a creature for the record shows the number of D-440 in its row."
  await withPage(async (page) => {
    let held = 24;
    const props = { solvedMaps: FOUR };
    const { draw } = await mount(page, { ...props, recordOf: () => held });
    await press(tab(page.root, "Postęp"));
    const records = () => texts(page.root, ".maps-catalog-record");
    const lair = () =>
      all(page.root, ".maps-list-item").find(
        (row) => row.getAttribute("href") === "#/mapy/forestLair",
      );
    assert.deepEqual(records(), ["niedźwiedź: 24 ze 66"]);
    assert.deepEqual(
      texts(lair(), ".maps-catalog-fact").at(-1),
      "niedźwiedź: 24 ze 66",
      "the last fact of the row, in the facts' element",
    );
    assert.equal(
      lair().querySelector(".maps-catalog-record").parentElement.parentElement
        .className,
      "maps-catalog-facts",
    );
    held = 30;
    await draw({ ...props, recordOf: () => held });
    assert.deepEqual(records(), ["niedźwiedź: 30 ze 66"]);
    held = null;
    await draw({ ...props, recordOf: () => held });
    assert.deepEqual(records(), []);
  });
});

// D-466, row 5 of the foundation entries: the three walls stand in their regions, and each region lists its maps in
// the data's order. The walls are the maps whose comments in maps.ts open with „The wall of”: Las — wyręb (the idea
// „idź dalej”), Zbocze — grań (clothing) and Pustkowie — legowisko („Podmuch”). Catches a wall put in another region,
// a region out of the order of the regions, and a map out of the data's order inside its region.
test("the three walls stand in their regions, and each region lists its maps in the data's order: Las — wyręb among Las, Zbocze — grań among Zbocze, Pustkowie — legowisko among Pustkowie", async () => {
  // decision: D-466 "The catalog of the screen Mapy, within the groups each of its views makes and after the place each view gives the solved maps among them"
  // The fifteen maps this case solves, of the fifty-three of the data; the other thirty-eight stand unsolved, so
  // the counters of the regions read 10 of 25, 2 of 18, 2 of 7 and 1 of 3.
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
    await mount(page, { solvedMaps });
    await press(tab(page.root, "Postęp"));
    assert.deepEqual(texts(page.root, ".maps-catalog-region-header"), [
      "Las · 10 z 25",
      "Zbocze · 2 z 18",
      "Pustkowie · 2 z 7",
      "Martwa strefa · 1 z 3",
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
          "Las — rozstaje",
          "Las — polana",
          "Las — wilczy trop",
          "Las — matecznik",
          "Las — jar",
          "Las — jar II",
          "Las — wataha II",
          "Las — wykrot",
        ],
        [
          "Zbocze",
          "Zbocze — grań",
          "Zbocze — grań II",
          "Zbocze II",
          "Zbocze — rumowisko",
          "Zbocze — przełęcz",
          "Zbocze — żleb",
          "Zbocze — hala",
        ],
        [
          "Pustkowie",
          "Pustkowie — legowisko",
          "Pustkowie — legowisko II",
          "Pustkowie II",
        ],
        ["Martwa strefa", "Martwa strefa II"],
      ],
      "the walls: Las — wyręb after the rungs of Las, Zbocze — grań after Zbocze, Pustkowie — legowisko after Pustkowie",
    );
  });
});

// D-325: Zbocze — żleb, opened by Zbocze, asks eight ore extracted on the map, after its four hours of streak,
// and its row in „Postęp” reads that count among its facts, as „8 × Ruda do wydobycia”, before the terrain.
// Catches the ore fact left out of the line, the count of the other map, and the ore fact put after the terrain.
test("the row of Zbocze — żleb reads „8 × Ruda do wydobycia” among its facts in „Postęp”, after the streak and before the terrain", async () => {
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: [...FOUR, "slope"] });
    await press(tab(page.root, "Postęp"));
    const [gully] = all(page.root, ".maps-list-item").filter(
      (row) => row.getAttribute("href") === "#/mapy/slopeGully",
    );
    assert.ok(gully, "Zbocze — żleb is open once its opener is solved");
    assert.equal(
      gully.querySelector(".maps-catalog-facts").textContent,
      "4 h · 8 × Ruda do wydobycia · bez ognia 39 min · krok 8 min",
    );
    assert.equal(
      all(page.root, ".maps-list-item").some(
        (row) => row.getAttribute("href") === "#/mapy/slopeGully2",
      ),
      false,
      "the rung waits for its opener",
    );
  });
});

// D-133, D-466: Las — rozstaje, which Las — głębiej opens, stands in „Postęp” after the open rung Las — głębiej II
// and before Las — matecznik, with its facts line of the demand: 4 h, the fed as 240 min beside the streak, and the
// minutes without fire at −5 °C, 57 (D-333). Catches the requirement of those fed left out of the line, or the
// line written in the streak's hours for it.
test("„Postęp” shows Las — rozstaje after the open rung Las — głębiej II with its demand, the fed named beside the streak", async () => {
  // decision: D-133 "The row of such a map in the lists of the screen Mapy names the requirement beside the streak, as „240 min najedzeni wędrowcy” or „360 min najedzone rysie”."
  // decision: D-466 "Las — rozstaje, which Las — głębiej opens, stands right after Zbocze III, the last of the line of rungs that grows from Zbocze, the map Las — głębiej opened before it, and before Las — polana."
  await withPage(async (page) => {
    await mount(page, { solvedMaps: FOUR });
    await press(tab(page.root, "Postęp"));
    const [crossroads] = all(page.root, ".maps-list-item").filter(
      (row) => row.getAttribute("href") === "#/mapy/forestCrossroads",
    );
    assert.ok(
      crossroads,
      "Las — rozstaje is open once Las — głębiej is solved",
    );
    assert.equal(
      crossroads.querySelector(".maps-catalog-name").textContent,
      "Las — rozstaje",
    );
    assert.equal(
      crossroads.querySelector(".maps-catalog-facts").textContent,
      "4 h · 240 min najedzeni wędrowcy · bez ognia 57 min",
    );
    const order = names(page.root);
    assert.deepEqual(
      order.slice(
        order.indexOf("Las — głębiej II"),
        order.indexOf("Las — matecznik") + 1,
      ),
      ["Las — głębiej II", "Las — rozstaje", "Las — matecznik"],
      "in the data's order, between the rung of Las — głębiej and the lair",
    );
  });
});
