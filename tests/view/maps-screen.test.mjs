// The screen Mapy (D-325, D-331, D-134, D-149, D-499) on jsdom through tests/view/page-document.mjs (D-264): the
// catalog of maps under `#/mapy` (its own cases stand in map-catalog.test.mjs), the page of a map under
// `#/mapy/{map}` in its place (its parts stand in map-page.test.mjs and the card „Wyślij na wyprawę” in
// send-card.test.mjs, with the bar of the phone and the card held in the window), the tab picked and the text typed
// that live while the screen stands, and the cards of the page. The cases of the bar „Wejdź — wybierz postać”,
// which D-329 replaces with the bar of the phone, are removed (see the head of send-card.test.mjs).
// Real focus order and rendering are the browser check's (D-88), so a focus case here holds only
// what jsdom shows.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import {
  withEdgeSolved,
  completedByAll,
} from "../sim/understanding-fixture.mjs";

// --- the page ------------------------------------------------------------------------------

const NOW = 1_800_000_000_000;
const HOUR = 60 * 60_000;

/** A new game whose team holds the named characters, numbered from 1 in the order given. */
function newTeamOf(...names) {
  let state = newGame();
  for (const name of names) state = createCharacter(state, name).state;
  return state;
}

/** The same game with the first map, Skraj lasu, solved, which opens Las. */
function teamOf(...names) {
  return withEdgeSolved(newTeamOf(...names));
}

/** The state with Las solved, the one map that opens Las — głębiej, each character having completed it. */
const solved = (state) =>
  completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });

/** What the page gives the screen: the state, the moment, the map and nowhere to read a judging remembered. */
const propsOf = (state, mapId = null, nowMs = NOW) => ({
  state,
  nowMs,
  mapId,
  readRecord: () => null,
  readMapRecord: () => null,
});

/** Builds the screen in the page's body. */
async function mount({ root }, props) {
  let screen = null;
  const controls = Object.fromEntries(
    ["pick", "enter", "startLoop", "judge"].map((name) => [name, () => {}]),
  );
  await inAct(() => {
    screen = createMapsScreen({ controls, props });
    root.append(screen.element);
  });
  return { screen };
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const text = (root, selector) => root.querySelector(selector)?.textContent;
const texts = (root, selector) =>
  all(root, selector).map((node) => node.textContent);

// --- the catalog and the page of a map -------------------------------------------------------

// D-325, D-331: under #/mapy the screen holds the catalog alone, with the circles of the open maps on the
// strips of the regions and the padlocks of the others, and no card and no sentence to pick from a list.
test("with no map named the screen holds the catalog alone: its title, its tabs and the circles of the open maps on the strips, and no card", async () => {
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”"
  // decision: D-331 "Each circle stands on `panel`: a solved map's with its frame and its „✓” in `positive`"
  // decision: D-397 "A new game opens the map Skraj lasu, and solving it opens Las"
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(newTeamOf("Ala")));
    assert.equal(text(page.root, ".maps-catalog-title"), "Mapy");
    assert.deepEqual(
      texts(page.root, ".maps-catalog-tabs button").map((label) =>
        label.replace(/ .*/, ""),
      ),
      ["Krainy", "Co", "Postęp"],
    );
    assert.deepEqual(texts(page.root, ".region-label"), ["Skraj lasu"]);
    // The page area of a jsdom window is 1024 px, the phone layout, so the counters have no words after them.
    // Las holds twenty-five maps of the game's data, the rungs counted in the region of their opener (D-464, D-466).
    assert.deepEqual(texts(page.root, ".region-count"), [
      "0 z 25",
      "0 z 17",
      "0 z 6",
      "0 z 3",
    ]);
    assert.equal(page.root.querySelector(".map-page"), null);
    assert.equal(page.root.querySelector(".send-card"), null);
    assert.equal(page.root.querySelector(".maps-card-empty"), null);
    assert.equal(
      page.root.textContent.includes("Wybierz mapę z listy"),
      false,
      "no sentence to pick a map from a list: the circles are the pick",
    );
    assert.equal(
      page.root.querySelector(".maps-back"),
      null,
      "no way back from the catalog",
    );
    await inAct(() => screen.update(propsOf(teamOf("Ala"))));
    assert.deepEqual(texts(page.root, ".region-label"), ["Skraj lasu", "Las"]);
    await inAct(() => screen.update(propsOf(solved(teamOf("Ala")))));
    assert.deepEqual(texts(page.root, ".region-label"), [
      "Skraj lasu",
      "Las",
      "Las — głębiej",
      "Pustkowie",
    ]);
  });
});

// D-134, D-331, D-325: a circle is a link to the map's address from the data and says whether the map is
// solved; under the address of a map the page stands in place of the catalog, with „← Mapy” above it.
test("a circle is a link to the map's address and says whether its map is solved, and under that address the page stands in place of the catalog with „← Mapy” above it", async () => {
  // decision: D-331 "Each circle stands on `panel`: a solved map's with its frame and its „✓” in `positive`"
  // decision: D-134 "From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved: its circle on the strip of its region by „✓” and its frame in `positive` (D-331)"
  // decision: D-325 "Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329)."
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(solved(teamOf("Ala"))));
    const circles = all(page.root, ".region-circle:not(.padlock)");
    assert.deepEqual(
      circles.map((circle) => circle.getAttribute("href")),
      [
        "#/mapy/forestEdge",
        "#/mapy/forest",
        "#/mapy/forestDeep",
        "#/mapy/wasteland",
      ],
    );
    assert.deepEqual(
      circles.map((circle) =>
        circle.querySelector(".region-disc").getAttribute("aria-label"),
      ),
      // Las — głębiej is open and its cook is not met, so its circle says somebody is there (D-331).
      ["Rozwiązana", "Rozwiązana", "Czeka, ktoś tu jest", "Czeka"],
      "a solved map has its circle read as solved and an open map as waiting",
    );
    await inAct(() =>
      screen.update(propsOf(solved(teamOf("Ala")), "forestDeep")),
    );
    assert.equal(
      page.root.querySelector(".maps-catalog"),
      null,
      "the catalog and the page never stand side by side",
    );
    assert.equal(page.root.querySelector(".region-strips"), null);
    const back = page.root.querySelector(".maps-back");
    assert.equal(back.tagName, "A");
    assert.equal(back.textContent, "← Mapy");
    assert.equal(back.getAttribute("href"), "#/mapy");
    assert.ok(page.root.querySelector(".map-page"), "the page of the map");
    assert.ok(
      back.compareDocumentPosition(page.root.querySelector(".map-page")) &
        page.window.Node.DOCUMENT_POSITION_FOLLOWING,
      "the link stands above the page",
    );
    assert.equal(
      page.root.textContent.includes("Wybierz mapę z listy"),
      false,
      "with a map named the sentence to pick is gone",
    );
  });
});

// A map off the list is no map the screen draws a card for, since sending to it is refused (D-149): its
// address draws no page, and the catalog stands where it would have.
test("a map named whose opener is unsolved draws no page", async () => {
  // decision: D-397 "A new game opens the map Skraj lasu, and solving it opens Las"
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  // decision: D-149 "A map whose opening map is still unsolved stands on the strip of its region in the tab „Krainy” as a circle on `panel` framed in `divider`, with a padlock in `text-label` and no name, and under it its opening condition in `text-label`, „? · po: {mapa}”, which names the opening map where that map is open, and „?” alone where it is not opened either; the padlock opens no page, an address that names the map draws none"
  await withPage(async (page) => {
    const { screen } = await mount(page, propsOf(teamOf("Ala"), "forestDeep"));
    assert.equal(page.root.querySelector(".map-page"), null);
    assert.equal(page.root.querySelector(".maps-back"), null);
    assert.ok(page.root.querySelector(".maps-catalog"), "the catalog stands");
    assert.equal(page.root.textContent.includes("Wybierz mapę z listy"), false);
    await inAct(() => screen.update(propsOf(newTeamOf("Ala"), "forest")));
    assert.equal(page.root.querySelector(".map-page"), null);
    assert.ok(page.root.querySelector(".maps-catalog"));
  });
});

// D-325: the tab and the text live while the screen stands, under both of its addresses, and a screen
// entered anew opens on „Krainy” with no text. Catches a tab or a text kept by the catalog alone, which
// goes when the page of a map takes its place, and state that outlives the screen.
test("the tab picked and the text typed live while the screen stands, under both addresses, and a screen built anew opens on „Krainy” with no text", async () => {
  // decision: D-325 "The tab picked and the text typed live while the screen Mapy stands, under either of its addresses, and the screen opens on „Krainy” with no text typed."
  await withPage(async (page) => {
    const state = solved(teamOf("Ala"));
    const { screen } = await mount(page, propsOf(state));
    const tabs = () =>
      all(page.root, ".maps-catalog-tabs button").map((button) =>
        button.getAttribute("aria-pressed"),
      );
    assert.deepEqual(
      tabs(),
      ["true", "false", "false"],
      "it opens on „Krainy”",
    );
    await press(
      all(page.root, ".maps-catalog-tabs button").find((button) =>
        button.textContent.startsWith("Postęp"),
      ),
    );
    await typeInto(page.root.querySelector(".input-field input"), "las");
    await inAct(() => screen.update(propsOf(state, "forestDeep")));
    assert.equal(page.root.querySelector(".maps-catalog"), null);
    await inAct(() => screen.update(propsOf(state, "forest", NOW + HOUR)));
    await inAct(() => screen.update(propsOf(state)));
    assert.deepEqual(
      tabs(),
      ["false", "false", "true"],
      "„Postęp” stands again",
    );
    assert.equal(
      page.root.querySelector(".input-field input").value,
      "las",
      "so does the text typed",
    );
    await inAct(() => screen.dispose());
    await mount(page, propsOf(state));
    assert.deepEqual(
      tabs(),
      ["true", "false", "false"],
      "a new screen: „Krainy”",
    );
    assert.equal(page.root.querySelector(".input-field input").value, "");
  });
});

// --- headings and cards ----------------------------------------------------------------------

/**
 * Puts the game's stylesheets in the page and gives a reader of the last value their plain rules
 * declare for an element as the first of `properties` a rule holds, or null: jsdom drops a
 * declaration that holds `var()` in a shorthand from its computed style. Blocks of `@media` are
 * left out, as jsdom leaves them out.
 */
function styledBy({ document }) {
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

// Catches a catalog drawn in a card or in two columns, and a card of the page of a map that stands outside
// the screen's stack of cards or lacks the background, the frame, the corners or the padding of a card, a part framed in
// another role than divider and the card „Wyślij na wyprawę” framed in another than accent (D-40, D-329). The
// headings and the places of the parts of the page are the cases of map-page.test.mjs.
test("the catalog is no card and stands in one column, and the cards of the page of a map stand in the screen's stack of cards", async () => {
  // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart"
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`"
  await withPage(async (page) => {
    const declared = styledBy(page);
    const catalog = await mount(page, propsOf(solved(teamOf("Ala"))));
    assert.deepEqual(
      all(page.root, ".card").map((card) => card.className),
      [],
      "the catalog stands on the page, in no card",
    );
    assert.equal(
      declared(
        page.root.querySelector(".maps-screen"),
        "grid-template-columns",
      ),
      "minmax(0, 1fr)",
      "one column: no area beside another",
    );
    await inAct(() => catalog.screen.dispose());
    await mount(page, propsOf(solved(teamOf("Ala")), "forestDeep"));
    const screen = page.root.querySelector(".maps-screen");
    assert.match(declared(screen, "gap"), /var\(--space-l\)/);
    const cards = all(page.root, ".card");
    assert.deepEqual(
      cards.map((card) => card.querySelector("h3").textContent),
      ["Cel", "Teren", "Co tu jest", "Wyślij na wyprawę"],
    );
    for (const card of cards) {
      assert.equal(
        declared(card, "background-color", "background"),
        "var(--panel)",
        "a block set apart",
      );
      assert.match(declared(card, "border"), /^var\(--frame-width\) solid /);
      assert.equal(
        declared(card, "border-color", "border").split(" ").at(-1),
        card.matches(".send-card") ? "var(--accent)" : "var(--divider)",
        "a part framed in divider, the card „Wyślij na wyprawę” in accent (D-329)",
      );
      assert.equal(declared(card, "border-radius"), "var(--radius-card)");
      assert.match(declared(card, "padding"), /var\(--card-padding\)/);
    }
  });
});
