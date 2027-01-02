// The strips of the regions in the tab „Krainy” of the screen Mapy (D-325, D-331, D-149, D-134, D-272)
// on jsdom through tests/view/page-document.mjs (D-264): each region with its heading, counter and
// bar, its strip with the picture, the dashed path and the circles of its maps, the padlock with its
// condition, the link of a circle, the strip of padlocks and the circle the search does not find, and the
// scrolling of a strip (D-331, D-396): where it opens, the arrows, the fades and the counter beyond the right
// edge, which jsdom lays out by tests/view/strip-layout.mjs. The places the screen keeps are in maps-scroll.test.mjs. The
// lines the strips draw are tested apart in strip-lines.test.mjs; this file holds what the component
// adds. The expected values are written out by hand from the data of Las, Zbocze, Pustkowie and
// Martwa strefa and from the geometry of the decisions. The look is read from the rules of the game's stylesheets, since
// jsdom draws nothing; the real drawing is the browser check's (D-88).
import { assert, fire, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { layOutStrips } from "./strip-layout.mjs";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { RegionStrips } from "../../dist/browser/view/region-strips.js";

// The first three maps of Las, which the cases solve; the rest of the data stands unsolved.
const LAS_START = ["forestEdge", "forest", "forestDeep"];

// A player who has met every figure, so no circle says somebody is there, unless a case says otherwise,
// and a player at the start of a new game, who has met none.
const EVERYONE = ["elementalMage", "craftsman", "cook"];
const NOBODY_MET = ["elementalMage"];

// The role of a circle's frame and icon, as the stylesheet gives it, and the dimming of the circle the
// search does not find, as the mix of that role with `panel` at the share of the token file.
const dimmed = (role) =>
  `color-mix(in srgb, var(--${role}) calc(var(--dimmed-circle-share) * 100%), var(--panel))`;

const all = (root, selector) => [...root.querySelectorAll(selector)];

/** The page's stylesheets, as the game's page links them; jsdom reads the rules, and the look is read from them. */
function withStylesheets({ document }) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
}

/** Mounts the strips in the page's body with `props`; `draw` draws them again with other props. */
async function mount({ root }, props) {
  const host = root.ownerDocument.createElement("div");
  root.append(host);
  const reactRoot = createRoot(host);
  const draw = (next) =>
    inAct(() =>
      flushSync(() =>
        reactRoot.render(
          createElement(RegionStrips, { archetypes: EVERYONE, ...next }),
        ),
      ),
    );
  await draw(props);
  return { host, draw };
}

/** The region of the strips whose heading is `name`. */
function regionOf(root, name) {
  const found = all(root, ".region").find(
    (region) => region.querySelector(".region-name").textContent === name,
  );
  assert.ok(found, `no region ${name}`);
  return found;
}

const circlesOf = (region) => all(region, ".region-circle");

/** How specific a selector is, as a number the cascade compares: ids, then classes, then elements. */
function specificity(selector) {
  const count = (pattern) => (selector.match(pattern) ?? []).length;
  const classes = count(/\.[\w-]+|\[[^\]]*\]|(?<!:):(?!:|not\b)[\w-]+/g);
  const elements = count(/(^|[\s>+~(])[a-z][\w-]*/g);
  return count(/#[\w-]+/g) * 10000 + classes * 100 + elements;
}

/** A declared value with the line breaks and the spaces a formatter puts inside brackets taken out. */
const unbroken = (value) =>
  value.replace(/\s+/g, " ").replace(/\( /g, "(").replace(/ \)/g, ")");

/** The blocks of `@media` of the phone layout: a narrow window, and a narrow window of a touch screen. */
const PHONE = ["(width < 1280px)", "(width < 1280px) and (hover: none)"];

/**
 * The value the game's stylesheets give `element` as the first of `properties` a rule holds, by the
 * order of the cascade and the specificity of the selectors, or null. The rules are read from the
 * sheet, since jsdom drops a declaration that holds `var()` in a shorthand from its computed style.
 */
function resolved(document, element, ...properties) {
  return resolvedIn(document, [], element, ...properties);
}

/**
 * As `resolved`, over the plain rules and the rules of the blocks of `@media` whose condition stands in
 * `medias`, which jsdom applies to no element, so that a rule of such a block counts as the browser
 * counts it in a window that meets the condition.
 */
function resolvedIn(document, medias, element, ...properties) {
  const rules = [...document.styleSheets[0].cssRules].flatMap((rule) => {
    if (rule.media === undefined) return [rule];
    return medias.includes(rule.media.mediaText) ? [...rule.cssRules] : [];
  });
  let best = null;
  for (const rule of rules) {
    if (rule.selectorText === undefined) continue;
    const matching = rule.selectorText
      .split(/,(?![^()]*\))/)
      .map((part) => part.trim())
      .filter((part) => element.matches(part));
    if (matching.length === 0) continue;
    const weight = Math.max(...matching.map(specificity));
    const property = properties.find(
      (each) => rule.style.getPropertyValue(each) !== "",
    );
    if (property === undefined || (best !== null && weight < best.weight))
      continue;
    best = { weight, value: rule.style.getPropertyValue(property) };
  }
  return best === null ? null : unbroken(best.value);
}

/** Clicks `element` as a browser does, so that a link navigates the page's fragment. */
function click(window, element) {
  return inAct(() =>
    element.dispatchEvent(
      new window.MouseEvent("click", { bubbles: true, cancelable: true }),
    ),
  );
}

/** The element and every element under it. */
const withDescendants = (element) => [
  element,
  ...element.querySelectorAll("*"),
];

// Breaks: a region that is left out, drawn in another order than the data's, or a name that is no
// heading of a section; a region with no open map left out of the tab.
test("each region of the data stands in the order of the data with its name as the heading of a section", async () => {
  // decision: D-325 "The tab „Krainy” shows each region of the game's data in the order of the data, with its name as a section heading"
  await withPage(async (page) => {
    withStylesheets(page);
    await mount(page, { solvedMaps: LAS_START, layout: "computer", query: "" });
    assert.deepEqual(
      all(page.root, ".region-name").map((heading) => heading.textContent),
      ["Las", "Zbocze", "Pustkowie", "Martwa strefa"],
    );
    for (const heading of all(page.root, ".region-name")) {
      assert.equal(heading.tagName, "H3");
      assert.ok(heading.classList.contains("section-heading"));
    }
    const noMapOpen = await mount(page, {
      solvedMaps: [],
      layout: "computer",
      query: "",
    });
    assert.deepEqual(
      all(noMapOpen.host, ".region-name").map((heading) => heading.textContent),
      ["Las", "Zbocze", "Pustkowie", "Martwa strefa"],
      "a region none of whose maps is open stands too",
    );
  });
});

// Breaks: a counter that counts only the maps the player opened, or says „rozwiązanych” in the phone
// layout, or leaves the words out in the computer layout.
test("the counter of a region is its solved maps over all its maps of the data, with „rozwiązanych” in the computer layout alone", async () => {
  // decision: D-325 "The tab „Krainy” shows each region of the game's data in the order of the data, with its name as a section heading, a counter of its solved maps over all its maps in the game's data, those not yet opened included"
  await withPage(async (page) => {
    withStylesheets(page);
    const computer = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    assert.deepEqual(
      all(computer.host, ".region-count").map((count) => count.textContent),
      [
        "3 z 25 rozwiązanych",
        "0 z 18 rozwiązanych",
        "0 z 7 rozwiązanych",
        "0 z 3 rozwiązanych",
      ],
      "Las holds twenty-two maps the player has not solved, and they count",
    );
    const phone = await mount(page, {
      solvedMaps: LAS_START,
      layout: "phone",
      query: "",
    });
    assert.deepEqual(
      all(phone.host, ".region-count").map((count) => count.textContent),
      ["3 z 25", "0 z 18", "0 z 7", "0 z 3"],
    );
    const count = phone.host.querySelector(".region-count");
    assert.equal(
      resolved(page.document, count, "color"),
      "var(--text-secondary)",
    );
  });
});

// Breaks: a bar that stands only in the computer layout, one that a block of `@media` of the phone layout
// hides, as the mockup hides it, a fill in another role than `positive`, a track in another role than
// `highlight`, or a share that is not the solved part of all the maps.
test("the bar of a region is the solved share in positive on a track in highlight, in both layouts", async () => {
  // decision: D-325 "The tab „Krainy” shows each region of the game's data in the order of the data, with its name as a section heading, a counter of its solved maps over all its maps in the game's data, those not yet opened included, a bar of that share, its fill in `positive` on a track in `highlight`"
  await withPage(async (page) => {
    withStylesheets(page);
    for (const layout of ["computer", "phone"]) {
      const { host } = await mount(page, {
        solvedMaps: LAS_START,
        layout,
        query: "",
      });
      const bars = all(host, ".region-bar");
      assert.equal(bars.length, 4, `a bar in each region, ${layout}`);
      assert.deepEqual(
        all(host, ".region-bar-fill").map((fill) => fill.style.width),
        [`${300 / 25}%`, "0%", "0%", "0%"],
        "three of twenty-five of the bar; a region with nothing solved has an empty one",
      );
      // The phone layout is a narrow window, so the rules of its blocks of `@media` count there too.
      const read = (element, ...properties) =>
        resolvedIn(
          page.document,
          layout === "phone" ? PHONE : [],
          element,
          ...properties,
        );
      assert.equal(
        read(bars[0], "background-color", "background"),
        "var(--highlight)",
      );
      assert.equal(
        read(
          bars[0].querySelector(".region-bar-fill"),
          "background-color",
          "background",
        ),
        "var(--positive)",
      );
      assert.equal(
        read(bars[0], "display"),
        null,
        `the bar is not hidden in the ${layout} layout`,
      );
    }
  });
});

// Breaks: a picture that is not the file the data names, one drawn at another scale than twice its
// pixels or stretched over the strip, one that does not repeat sideways, or one in the phone layout
// at another size than in the computer one.
test("the picture of a strip is the file the data names at twice its pixels, 1344 by 200, repeated sideways and centred in height, in both layouts", async () => {
  await withPage(async (page) => {
    withStylesheets(page);
    for (const layout of ["computer", "phone"]) {
      const { host } = await mount(page, {
        solvedMaps: LAS_START,
        layout,
        query: "",
      });
      const pictures = all(host, ".region-picture");
      assert.deepEqual(
        pictures.map(
          (picture) =>
            /\/sprites\/region-[a-z-]+\.png/.exec(
              picture.style.backgroundImage,
            )?.[0],
        ),
        [
          "/sprites/region-las.png",
          "/sprites/region-zbocze.png",
          "/sprites/region-pustkowie.png",
          "/sprites/region-martwa-strefa.png",
        ],
        `the file the data names for each region, ${layout}`,
      );
      for (const picture of pictures) {
        assert.equal(picture.style.backgroundSize, "1344px 200px");
        assert.equal(
          resolved(page.document, picture, "background-repeat"),
          "repeat-x",
        );
        assert.equal(
          resolved(page.document, picture, "background-position"),
          "left center",
        );
        assert.equal(
          resolved(page.document, picture, "image-rendering"),
          "pixelated",
        );
      }
    }
  });
});

// Breaks: a size of the picture written for a file that has another size, so that the drawing is not
// whole pixels twice.
test("each picture of a region is 672 by 100 pixels, which twice is the 1344 by 200 of the strip", () => {
  for (const name of ["las", "zbocze", "pustkowie", "martwa-strefa"]) {
    const header = readFileSync(
      new URL(`../../assets/sprites/region-${name}.png`, import.meta.url),
    );
    assert.equal(header.readUInt32BE(16), 672, `the width of region-${name}`);
    assert.equal(header.readUInt32BE(20), 100, `the height of region-${name}`);
  }
});

// Breaks: a picture lit as much as the dark layer of an open strip leaves it or darkened more, a
// filter that is not the token, or a path that is not dashed.
test("the picture lies under the dark layer of its token and the path is dashed in the colour and width of its tokens", async () => {
  // decision: D-331 "On the strip of a region in the tab „Krainy” of the screen Mapy the maps of the region stand as circles on a dashed path over the picture of the region (D-272)"
  await withPage(async (page) => {
    withStylesheets(page);
    const { host } = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const las = regionOf(host, "Las");
    assert.equal(
      resolved(page.document, las.querySelector(".region-picture"), "filter"),
      "brightness(var(--realm-picture-brightness))",
    );
    const path = las.querySelector(".region-path");
    assert.equal(path.tagName.toLowerCase(), "polyline");
    assert.equal(
      resolved(page.document, path, "stroke-dasharray"),
      "var(--map-path-dash)",
    );
    assert.equal(
      resolved(page.document, path, "stroke"),
      "var(--map-path-colour)",
    );
    assert.equal(
      resolved(page.document, path, "stroke-width"),
      "var(--map-path-width)",
    );
    assert.equal(resolved(page.document, path, "fill"), "none");
  });
});

// Breaks: circles in another order than the data's, a path that does not pass through their centres,
// a zigzag that stays level or starts low, positions that are not those of the layout.
test("the circles stand in the order of the data on a path through their centres, one higher and the next lower, at the positions of the layout", async () => {
  // decision: D-331 "On the strip of a region in the tab „Krainy” of the screen Mapy the maps of the region stand as circles on a dashed path over the picture of the region (D-272), in the order of the game maps' data (D-466) and placed by the game in a zigzag, one higher and the next lower, with no branch"
  await withPage(async (page) => {
    withStylesheets(page);
    const computer = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const las = regionOf(computer.host, "Las");
    const circles = circlesOf(las);
    assert.equal(circles.length, 25);
    // The tenth circle of Las is Las — rozstaje, which Las — głębiej opens (D-466), after Las — wyręb II.
    assert.equal(
      circles[9].querySelector(".region-label").textContent,
      "Las — rozstaje",
    );
    assert.equal(circles[9].getAttribute("href"), "#/mapy/forestCrossroads");
    assert.deepEqual(
      circles
        .slice(0, 4)
        .map((circle) => [circle.style.left, circle.style.top]),
      [
        ["80px", "72px"],
        ["220px", "124px"],
        ["360px", "72px"],
        ["500px", "124px"],
      ],
    );
    const svg = las.querySelector("svg");
    assert.equal(svg.getAttribute("width"), "3520");
    assert.equal(
      las.querySelector(".region-path").getAttribute("points"),
      "80,72 220,124 360,72 500,124 640,72 780,124 920,72 1060,124 1200,72 1340,124 1480,72 1620,124 1760,72 1900,124 2040,72 2180,124 2320,72 2460,124 2600,72 2740,124 2880,72 3020,124 3160,72 3300,124 3440,72",
    );
    assert.equal(las.querySelector(".region-track").style.minWidth, "3520px");
    const zbocze = regionOf(computer.host, "Zbocze");
    assert.equal(zbocze.querySelector("svg").getAttribute("width"), "2540");
    // Zbocze — kuźnia pod granią, which Zbocze — stary piec opens, and Zbocze — zamieć, which a map of Las
    // opens, stand last, after the sixteen maps before them (D-466).
    assert.deepEqual(
      circlesOf(zbocze)
        .slice(-2)
        .map((circle) => [circle.style.left, circle.style.top]),
      [
        ["2320px", "72px"],
        ["2460px", "124px"],
      ],
    );

    const phone = await mount(page, {
      solvedMaps: LAS_START,
      layout: "phone",
      query: "",
    });
    const phoneLas = regionOf(phone.host, "Las");
    assert.deepEqual(
      circlesOf(phoneLas)
        .slice(0, 3)
        .map((circle) => [circle.style.left, circle.style.top]),
      [
        ["56px", "64.8px"],
        ["152px", "111.6px"],
        ["248px", "64.8px"],
      ],
    );
    assert.equal(phoneLas.querySelector("svg").getAttribute("width"), "2416");
    assert.equal(
      phoneLas
        .querySelector(".region-path")
        .getAttribute("points")
        .slice(0, 41),
      "56,64.8 152,111.6 248,64.8 344,111.6 440,",
    );
  });
});

// Breaks: a solved circle that is not a link to its map, that lacks „✓”, whose frame or mark is not
// `positive`, whose background is not `panel`, or whose name is not under it.
test("a solved circle is a link to its map on panel with „✓” and its frame in positive and the name of the map under it", async () => {
  // decision: D-331 "Each circle stands on `panel`: a solved map's with its frame and its „✓” in `positive`"
  // decision: D-134 "From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved: its circle on the strip of its region by „✓” and its frame in `positive` (D-331)"
  await withPage(async (page) => {
    withStylesheets(page);
    const { host } = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const [edge, forest] = circlesOf(regionOf(host, "Las"));
    assert.equal(edge.tagName, "A");
    assert.equal(edge.getAttribute("href"), "#/mapy/forestEdge");
    assert.equal(forest.getAttribute("href"), "#/mapy/forest");
    assert.ok(edge.classList.contains("solved"));
    const disc = edge.querySelector(".region-disc");
    assert.equal(disc.textContent, "✓");
    assert.equal(disc.getAttribute("aria-label"), "Rozwiązana");
    assert.equal(edge.querySelector(".region-label").textContent, "Skraj lasu");
    assert.equal(forest.querySelector(".region-label").textContent, "Las");
    assert.equal(edge.querySelector(".region-condition"), null);
    const read = (element, ...properties) =>
      resolved(page.document, element, ...properties);
    assert.equal(read(disc, "border-color"), "var(--positive)");
    assert.equal(read(disc, "color"), "var(--positive)");
    assert.equal(read(disc, "background-color", "background"), "var(--panel)");
    assert.equal(read(disc, "border-style"), "solid");
    assert.equal(read(disc, "border-radius"), "50%");
    assert.equal(read(disc, "width"), "var(--map-node-size)");
    assert.equal(read(disc, "border-width"), "var(--map-node-frame-width)");
  });
});

// Breaks: a waiting circle that takes the frame of a solved one, one whose icon is not that of the
// creature its data names, one with no „●” where no creature attacks.
test("a waiting circle is a link on panel with its frame and the icon of its attacker in accent, or „●” where none attacks", async () => {
  // decision: D-331 "Each circle stands on `panel`: a solved map's with its frame and its „✓” in `positive`, and the circle of an open map not yet solved, which waits, with its frame in `accent` and in it the icon of the first attacker the map's data give, outlined in `accent` (D-325), or „●” in `accent` where none does"
  await withPage(async (page) => {
    withStylesheets(page);
    const { host } = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const pack = circlesOf(regionOf(host, "Las"))[3];
    assert.equal(pack.tagName, "A");
    assert.equal(pack.getAttribute("href"), "#/mapy/forestPack");
    assert.ok(pack.classList.contains("waiting"));
    assert.equal(
      pack.querySelector(".region-label").textContent,
      "Las — wataha",
    );
    const disc = pack.querySelector(".region-disc");
    assert.equal(disc.getAttribute("aria-label"), "Czeka");
    const icons = all(disc, ".game-icon");
    assert.deepEqual(
      icons.map((icon) => icon.style.getPropertyValue("--icon")),
      ['url("/icons/wolf.svg")'],
      "the icon of the wolf",
    );
    assert.equal(
      icons[0].getAttribute("class"),
      "game-icon",
      "in its own colours, on no plate",
    );
    assert.equal(disc.textContent, "", "no „●” beside an icon");
    const read = (element, ...properties) =>
      resolved(page.document, element, ...properties);
    assert.equal(read(disc, "border-color"), "var(--accent)");
    assert.equal(read(disc, "color"), "var(--accent)");
    assert.equal(read(disc, "background-color", "background"), "var(--panel)");
    // The outline: the shape cast by the width of the line to each of the four sides in `accent`.
    assert.equal(
      read(icons[0], "filter").replace(/\s+/g, " "),
      "drop-shadow(var(--line) 0 0 var(--accent)) drop-shadow(calc(-1 * var(--line)) 0 0 var(--accent)) drop-shadow(0 var(--line) 0 var(--accent)) drop-shadow(0 calc(-1 * var(--line)) 0 var(--accent))",
    );
    assert.equal(read(icons[0], "--line"), "var(--creature-line-width)");

    const none = await mount(page, {
      solvedMaps: [],
      layout: "computer",
      query: "",
    });
    const edge = circlesOf(regionOf(none.host, "Las"))[0];
    assert.ok(edge.classList.contains("waiting"));
    const edgeDisc = edge.querySelector(".region-disc");
    assert.equal(
      edgeDisc.textContent,
      "●",
      "no creature attacks on Skraj lasu",
    );
    assert.equal(all(edgeDisc, ".game-icon").length, 0);
    assert.equal(read(edgeDisc, "color"), "var(--accent)");
  });
});

// Breaks: a name under the circle in another role than light text, with no shadow, or standing on no
// layer a circle lies over; the label of a circle outside the circle's own link.
test("the name under a circle is light text with a dark shadow, inside the link of the circle", async () => {
  // decision: D-272 "Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour, the opening condition under a padlock in `text-label` (D-149) and every other label in light text."
  await withPage(async (page) => {
    withStylesheets(page);
    const { host } = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const label = circlesOf(regionOf(host, "Las"))[0].querySelector(
      ".region-label",
    );
    assert.equal(
      resolved(page.document, label, "color"),
      "var(--map-node-label-colour)",
      "the light colour the mockup draws the name in",
    );
    assert.equal(
      resolved(page.document, label, "text-shadow"),
      "var(--map-node-label-shadow)",
      "the dark shadow the mockup draws under the name",
    );
    assert.equal(
      resolved(page.document, label, "font-size"),
      "var(--map-node-label-size)",
    );
  });
});

// Breaks: a circle with no drop shadow, a waiting circle with no glow ring round it, a ring on a circle
// that does not wait, a ring that takes the shadow away, and a rule that reads a token the token file
// does not hold (a custom property that is missing makes its whole declaration void, so the circle would
// stand with no shadow at all and no test of the rule would show it).
test("each circle casts the drop shadow of its token, a waiting circle adds the glow ring of its token round it, and the tokens the circles read stand in the token file", async () => {
  await withPage(async (page) => {
    withStylesheets(page);
    const { host } = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const circles = circlesOf(regionOf(host, "Las"));
    const read = (element, ...properties) =>
      resolved(page.document, element, ...properties);
    const disc = (circle) => circle.querySelector(".region-disc");
    assert.equal(
      read(disc(circles[0]), "box-shadow"),
      "var(--map-node-shadow)",
    );
    assert.equal(
      read(disc(circles[3]), "box-shadow"),
      "var(--map-node-ring), var(--map-node-shadow)",
      "the circle that waits has the ring and, under it, the same shadow",
    );
    assert.equal(
      read(disc(circles[5]), "box-shadow"),
      "var(--map-node-shadow)",
      "a padlock casts the shadow of a circle and has no ring",
    );
    const tokens = readFileSync(
      new URL("../../src/browser/tokens.css", import.meta.url),
      "utf8",
    );
    for (const name of [
      "map-node-shadow",
      "map-node-ring",
      "map-node-label-colour",
      "map-node-label-shadow",
      "map-node-glyph-size",
      "map-node-glyph-size-phone",
    ])
      assert.match(tokens, new RegExp(`^\\s+--${name}:`, "m"), name);
  });
});

// Breaks: a padlock that is a link or a button, takes a place in the keyboard's order, shows the name
// of its map, or whose condition is not under it in text-label; a padlock that opens a page.
test("a padlock is a circle on panel framed in divider with the padlock icon in text-label and its condition under it, with no name and no link", async () => {
  // decision: D-272 "Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour, the opening condition under a padlock in `text-label` (D-149)"
  // decision: D-149 "A map whose opening map is still unsolved stands on the strip of its region in the tab „Krainy” as a circle on `panel` framed in `divider`, with a padlock in `text-label` and no name, and under it its opening condition in `text-label`, „? · po: {mapa}”, which names the opening map where that map is open, and „?” alone where it is not opened either; the padlock opens no page, an address that names the map draws none, and a region whose every map stands so shows its strip dimmed"
  await withPage(async (page) => {
    withStylesheets(page);
    const { host } = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const circles = circlesOf(regionOf(host, "Las"));
    const [open, closed] = [circles[4], circles[5]];
    assert.ok(open.classList.contains("waiting"), "Las — głębiej II waits");
    assert.ok(closed.classList.contains("padlock"));
    const second = circles[6];
    assert.ok(second.classList.contains("padlock"));
    for (const padlock of [closed, second]) {
      assert.equal(padlock.tagName, "DIV", "no link");
      assert.equal(padlock.getAttribute("href"), null);
      assert.equal(
        padlock.getAttribute("tabindex"),
        null,
        "not in the keys' order",
      );
      assert.equal(padlock.querySelector("a, button"), null);
      assert.equal(padlock.querySelector(".region-label"), null, "no name");
    }
    assert.equal(
      closed.querySelector(".region-condition").textContent,
      "? · po: Las — głębiej II",
      "the opening map is open, so the condition names it",
    );
    assert.equal(
      second.querySelector(".region-condition").textContent,
      "?",
      "its opening map is not open either",
    );
    const disc = closed.querySelector(".region-disc");
    assert.deepEqual(
      all(disc, ".icon-mask").map((icon) =>
        icon.style.getPropertyValue("--icon"),
      ),
      ['url("/icons/padlock.svg")'],
    );
    assert.equal(disc.querySelector("img"), null, "no icon is a picture");
    const read = (element, ...properties) =>
      resolved(page.document, element, ...properties);
    assert.equal(read(disc, "border-color"), "var(--divider)");
    assert.equal(read(disc, "color"), "var(--text-label)");
    assert.equal(read(disc, "background-color", "background"), "var(--panel)");
    const condition = closed.querySelector(".region-condition");
    assert.equal(read(condition, "color"), "var(--text-label)");
    assert.equal(
      read(condition, "text-shadow"),
      "var(--map-node-label-shadow)",
      "the same dark shadow as the name under a circle",
    );
    assert.ok(
      !closed.textContent.includes("Las — głębiej III"),
      "the name of a map not opened stands nowhere",
    );
  });
});

// Breaks: a click on a circle that opens no page, a click on a padlock that opens one, a dimmed circle
// whose click does nothing.
test("a click on a solved or waiting circle opens the page of its map, and a click on a padlock opens nothing", async () => {
  // decision: D-331 "Each circle stands on `panel`: a solved map's with its frame and its „✓” in `positive`, and the circle of an open map not yet solved, which waits, with its frame in `accent` and in it the icon of the first attacker the map's data give, outlined in `accent` (D-325), or „●” in `accent` where none does; the name of the map stands under either on the picture, and a click or tap on either opens `#/mapy/{map}`"
  await withPage(async (page) => {
    withStylesheets(page);
    const { host } = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const circles = circlesOf(regionOf(host, "Las"));
    page.window.location.hash = "#/mapy";
    await click(page.window, circles[5]);
    assert.equal(
      page.window.location.hash,
      "#/mapy",
      "a padlock opens nothing",
    );
    await click(page.window, circles[3]);
    assert.equal(
      page.window.location.hash,
      "#/mapy/forestPack",
      "a waiting circle",
    );
    await click(page.window, circles[0]);
    assert.equal(
      page.window.location.hash,
      "#/mapy/forestEdge",
      "a solved circle",
    );
  });
});

// Breaks: a strip of padlocks dimmed by the opacity of the strip, a layer that is not the darker one
// of its token, circles or conditions that lose their colour, or a strip with a map that waits dimmed.
test("the strip of a region whose every map is a padlock stands under a darker layer on its picture, its padlocks and conditions in full colour, and takes no opacity", async () => {
  // decision: D-149 "Such a strip is dimmed by a darker layer on the picture of its region alone: the circles of its padlocks and their conditions stand in their full colours, and the strip takes no opacity."
  await withPage(async (page) => {
    withStylesheets(page);
    const { host } = await mount(page, {
      solvedMaps: [],
      layout: "computer",
      query: "",
    });
    const las = regionOf(host, "Las");
    const zbocze = regionOf(host, "Zbocze");
    assert.ok(!las.classList.contains("locked-all"), "a map of Las waits");
    assert.ok(zbocze.classList.contains("locked-all"));
    assert.ok(regionOf(host, "Pustkowie").classList.contains("locked-all"));
    const read = (element, ...properties) =>
      resolved(page.document, element, ...properties);
    assert.equal(
      read(zbocze.querySelector(".region-picture"), "filter"),
      "brightness(var(--realm-picture-brightness-locked))",
    );
    assert.equal(
      read(las.querySelector(".region-picture"), "filter"),
      "brightness(var(--realm-picture-brightness))",
    );
    for (const element of withDescendants(zbocze))
      assert.equal(
        read(element, "opacity"),
        null,
        `no opacity on ${element.getAttribute("class") ?? element.tagName}`,
      );
    for (const circle of circlesOf(zbocze)) {
      assert.ok(circle.classList.contains("padlock"));
      assert.equal(
        read(circle.querySelector(".region-disc"), "color"),
        "var(--text-label)",
        "the padlock in full colour",
      );
      assert.equal(
        read(circle.querySelector(".region-condition"), "color"),
        "var(--text-label)",
        "its condition in full colour",
      );
    }
    assert.equal(zbocze.querySelectorAll(".region-circle.padlock").length, 18);

    const opened = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    assert.ok(
      !regionOf(opened.host, "Zbocze").classList.contains("locked-all"),
      "once a map of Zbocze waits its strip is no strip of padlocks",
    );
  });
});

// Breaks: a circle the search does not find that is gone, unclickable, dimmed by an opacity but for the icon
// of its creature, or in a colour that is not its own mixed with `panel` at the share of the token file; a circle the search
// finds, or a padlock, that stands dimmed.
test("a circle the search does not find stands dimmed in its colour mixed with panel at the share of the token file, the icon of its creature at the same share with its outline, and still opens its map", async () => {
  // decision: D-325 "Standing dimmed, such a circle still opens the page of its map on a click or tap and keeps the colours D-331 gives it, darkened only so far that its frame and its icon keep a contrast ratio of at least 4.5:1 against the background of the circle, an animal's icon by its outline in `accent`, while the label under it may fade further."
  await withPage(async (page) => {
    withStylesheets(page);
    const { host } = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "wataha",
    });
    const circles = circlesOf(regionOf(host, "Las"));
    assert.deepEqual(
      circles.map((circle) => circle.classList.contains("dimmed")),
      [
        true, // Skraj lasu, solved
        true, // Las, solved
        true, // Las — głębiej, solved
        false, // Las — wataha, found by its name
        true, // Las — głębiej II, waiting
        false, // padlocks stand outside the search
        false,
        false,
        false,
        true, // Las — rozstaje, waiting, not found by the text
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
      ],
    );
    const read = (element, ...properties) =>
      resolved(page.document, element, ...properties);
    const solved = circles[0];
    const solvedDisc = solved.querySelector(".region-disc");
    assert.equal(read(solvedDisc, "border-color"), dimmed("positive"));
    assert.equal(read(solvedDisc, "color"), dimmed("positive"));
    assert.equal(
      read(solvedDisc, "background-color", "background"),
      "var(--panel)",
      "the circle keeps its background",
    );
    const waiting = circles[4];
    const waitingDisc = waiting.querySelector(".region-disc");
    assert.equal(read(waitingDisc, "border-color"), dimmed("accent"));
    assert.equal(read(waitingDisc, "color"), dimmed("accent"));
    assert.equal(
      read(solved.querySelector(".region-label"), "color"),
      dimmed("map-node-label-colour"),
      "its label at the same share",
    );
    const found = circles[3].querySelector(".region-disc");
    assert.equal(read(found, "border-color"), "var(--accent)");
    assert.equal(
      read(circles[3].querySelector(".region-label"), "color"),
      "var(--map-node-label-colour)",
    );
    const padlock = circles[5].querySelector(".region-disc");
    assert.equal(read(padlock, "border-color"), "var(--divider)");
    for (const circle of [solved, waiting])
      for (const element of withDescendants(circle))
        assert.equal(
          read(element, "opacity"),
          element.classList.contains("game-icon")
            ? "var(--dimmed-circle-share)"
            : null,
          `the opacity of ${element.getAttribute("class") ?? element.tagName}`,
        );
    assert.equal(solved.tagName, "A", "a dimmed circle is still a link");
    page.window.location.hash = "#/mapy";
    await click(page.window, solved);
    assert.equal(
      page.window.location.hash,
      "#/mapy/forestEdge",
      "it still opens the page of its map",
    );
  });
});

// Breaks: a search that finds by anything but a fragment of the map's name or of one of its resources,
// that is case-sensitive, does not trim the text, tells a Polish letter from the plain one, or dims at
// no text.
test("the search finds an open map by a fragment of its name or of the name of a resource, whatever the case, with Polish letters taken for plain ones", async () => {
  // decision: D-325 "The search finds the open maps by a fragment of the name of the map or of a resource, each Polish letter taken for plain, „ł” for „l”: in „Co daje” and „Postęp” the lists keep only the rows it finds, and in „Krainy” each circle it does not find stands dimmed."
  await withPage(async (page) => {
    withStylesheets(page);
    const states = async (query) => {
      const { host } = await mount(page, {
        solvedMaps: LAS_START,
        layout: "computer",
        query,
      });
      return circlesOf(regionOf(host, "Las"))
        .slice(0, 5)
        .map((circle) => (circle.classList.contains("dimmed") ? "-" : "+"))
        .join("");
    };
    assert.equal(await states(""), "+++++", "no text dims nothing");
    assert.equal(await states("   "), "+++++", "only spaces dim nothing");
    assert.equal(await states("wataha"), "---+-");
    assert.equal(
      await states("  WaTaHa "),
      "---+-",
      "the case and the spaces at the ends count for nothing",
    );
    assert.equal(
      await states("grzyb"),
      "---+-",
      "of the first five maps only Las — wataha holds the resource „grzyb”",
    );
    assert.equal(
      await states("patyk"),
      "+++++",
      "every one of them holds the resource „patyk”",
    );
    assert.equal(await states("głębiej"), "--+-+", "by the name of the map");
    assert.equal(
      await states("glebiej"),
      "--+-+",
      "„ł” and „ę” are found by „l” and „e”",
    );
    assert.equal(await states("glebiejx"), "-----", "no name holds the text");
  });
});

// Breaks: a circle that stands too small to take a finger in the phone layout, a layout that does not
// change the circle's size and the label's width, or a phone circle left in the computer's.
test("the phone layout takes the circle and the label of its tokens and keeps the touch target", async () => {
  await withPage(async (page) => {
    withStylesheets(page);
    const computer = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const phone = await mount(page, {
      solvedMaps: LAS_START,
      layout: "phone",
      query: "",
    });
    const read = (element, ...properties) =>
      resolved(page.document, element, ...properties);
    const phoneRoot = phone.host.querySelector(".region-strips");
    const computerRoot = computer.host.querySelector(".region-strips");
    assert.ok(phoneRoot.classList.contains("phone"));
    assert.ok(!computerRoot.classList.contains("phone"));
    const pick = (host) => circlesOf(regionOf(host, "Las"))[0];
    assert.equal(
      read(pick(phone.host).querySelector(".region-disc"), "width"),
      "var(--map-node-size-phone)",
    );
    assert.equal(
      read(pick(phone.host).querySelector(".region-label"), "font-size"),
      "var(--map-node-label-size-phone)",
    );
    assert.equal(
      read(pick(phone.host).querySelector(".region-disc"), "font-size"),
      "var(--map-node-glyph-size-phone)",
      "the glyph in the circle of the phone layout",
    );
    assert.equal(
      read(pick(computer.host).querySelector(".region-disc"), "font-size"),
      "var(--map-node-glyph-size)",
      "the glyph in the circle of the computer layout",
    );
    assert.equal(
      read(pick(computer.host), "width"),
      "var(--map-node-label-width)",
    );
    assert.equal(
      read(pick(phone.host), "width"),
      "var(--map-node-label-width-phone)",
    );
    assert.equal(
      read(pick(phone.host), "min-height"),
      "var(--touch-target-min)",
    );
    assert.equal(read(pick(computer.host), "min-height"), null);
    assert.equal(
      read(
        regionOf(phone.host, "Las").querySelector(".region-track"),
        "height",
      ),
      "var(--realm-strip-height-phone)",
    );
    assert.equal(
      read(
        regionOf(computer.host, "Las").querySelector(".region-track"),
        "height",
      ),
      "var(--realm-strip-height)",
    );
  });
});

// Breaks: a strip wider than its area that widens the area, so that the page scrolls to the side (the
// walk found it in the browser), or one that does not scroll inside its own thin frame in divider.
test("a strip longer than its area scrolls inside its own frame in divider and takes no width from its content", async () => {
  // decision: D-331 "A strip longer than its area scrolls sideways, by the arrows at the heading of its region in the computer layout and by a drag in the phone layout"
  await withPage(async (page) => {
    withStylesheets(page);
    const { host } = await mount(page, {
      solvedMaps: [],
      layout: "computer",
      query: "",
    });
    const las = regionOf(host, "Las");
    const read = (element, ...properties) =>
      resolved(page.document, element, ...properties);
    const frame = las.querySelector(".region-frame");
    assert.equal(read(frame, "border-color"), "var(--divider)");
    assert.equal(read(frame, "overflow"), "hidden");
    assert.equal(
      read(frame, "contain"),
      "inline-size",
      "the frame is no part of the width its area asks for",
    );
    const scroll = las.querySelector(".region-scroll");
    assert.equal(read(scroll, "overflow-x"), "auto");
    assert.equal(read(scroll, "overflow-y"), "hidden");
    assert.equal(
      las.querySelector(".region-track").style.minWidth,
      "3520px",
      "the track is as wide as the path, so that it is the scroll that holds it",
    );
  });
});

// --- the scrolling of a strip (D-331, D-396) ------------------------------------------------------

// The width of the scroll box the cases give each strip: narrower than the path of Las (3520 px in the
// computer layout, 2416 px in the phone layout), so that it scrolls, and wider than the path of Zbocze
// in neither layout.
const VIEW = 300;

const scrollOf = (region) => region.querySelector(".region-scroll");
const arrowsOf = (region) =>
  all(region.querySelector(".region-head"), "button");
const arrowNamed = (region, name) =>
  arrowsOf(region).find((arrow) => arrow.getAttribute("aria-label") === name);
const fadesOf = (region) =>
  all(region, ".region-fade").map((fade) =>
    fade.classList.contains("left") ? "left" : "right",
  );
const counterOf = (region) =>
  region.querySelector(".region-more")?.textContent ?? null;

/** Puts the strip at `left` and tells the page it scrolled, as a browser does. */
async function scrolledTo(region, left) {
  const box = scrollOf(region);
  box.scrollLeft = left;
  await inAct(() => fire(box, "scroll"));
  return box.scrollLeft;
}

/** Whether the circle whose centre stands `x` px from the start of the path is in the window of a strip scrolled to `left`. */
const inSight = (left, x) => left <= x && x <= left + VIEW;

// Breaks: a strip that opens at its start whatever it holds, one that opens at the last solved map where
// a map waits (or at the first where none is solved), one that puts the circle it opens at at the very
// edge with nothing before it in sight, and a strip of padlocks that opens somewhere but its start.
test("a strip opens at the first map of its region that waits, else at its last solved map, else at its start, with the circle before it in sight", async () => {
  // decision: D-331 "A strip longer than its area scrolls sideways, by the arrows at the heading of its region in the computer layout and by a drag in the phone layout, with a fade at each edge beyond which circles stand and the counter „jeszcze {n} →” of the circles beyond its right edge, and it opens scrolled to the first map of the region that waits"
  // decision: D-331 "It opens so when the player enters the screen Mapy from another screen, and while the screen Mapy stands it stays where the player left it, a return by „← Mapy” included; the strip of a region where no map waits opens at the last solved map of the region, and at its start where none of its maps is solved"
  await withPage(async (page) => {
    layOutStrips(page.window, VIEW);
    // Skraj lasu, Las and Las — głębiej solved: in Las the first map that waits is Las — wataha, the
    // fourth, whose centre stands 500 px from the start with the circle of Las — głębiej, 360 px,
    // before it; in Zbocze and Pustkowie the first map waits.
    const first = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const las = scrollOf(regionOf(first.host, "Las")).scrollLeft;
    assert.ok(
      inSight(las, 500),
      `Las opens at ${las}: its first map that waits is in sight`,
    );
    assert.ok(
      inSight(las, 360),
      `Las opens at ${las}: the circle before it is in sight`,
    );
    assert.equal(scrollOf(regionOf(first.host, "Zbocze")).scrollLeft, 0);
    assert.equal(scrollOf(regionOf(first.host, "Pustkowie")).scrollLeft, 0);

    // Pustkowie solved as far as it opens (its five first maps), the rest of it behind padlocks, since
    // the maps that open it are not solved: no map of it waits, and its last solved map is the fifth, 640 px from
    // the start, with the fourth, 500 px, before it. Zbocze has no solved map and none that waits.
    const none = await mount(page, {
      solvedMaps: [
        "forestEdge",
        "forest",
        "wasteland",
        "wastelandDen",
        "wastelandDen2",
        "wasteland2",
        "wasteland3",
      ],
      layout: "computer",
      query: "",
    });
    const pustkowie = scrollOf(regionOf(none.host, "Pustkowie")).scrollLeft;
    assert.ok(
      inSight(pustkowie, 640),
      `Pustkowie opens at ${pustkowie}: its last solved map is in sight`,
    );
    assert.ok(
      inSight(pustkowie, 500),
      `Pustkowie opens at ${pustkowie}: the circle before it is in sight`,
    );
    assert.equal(
      scrollOf(regionOf(none.host, "Zbocze")).scrollLeft,
      0,
      "a strip of padlocks, none solved, opens at its start",
    );
    const lasThen = scrollOf(regionOf(none.host, "Las")).scrollLeft;
    assert.ok(
      inSight(lasThen, 360),
      `Las opens at ${lasThen}: Las — głębiej waits and is in sight`,
    );
  });
});

// Breaks: a strip drawn anew, as the screen draws it when the clock reads, that jumps back to the map
// it opens at, which takes the strip out of the player's hands while the screen stands.
test("a strip stays where the player left it when it is drawn again", async () => {
  // decision: D-331 "It opens so when the player enters the screen Mapy from another screen, and while the screen Mapy stands it stays where the player left it, a return by „← Mapy” included; the strip of a region where no map waits opens at the last solved map of the region, and at its start where none of its maps is solved"
  await withPage(async (page) => {
    layOutStrips(page.window, VIEW);
    const { host, draw } = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const las = regionOf(host, "Las");
    assert.equal(await scrolledTo(las, 1000), 1000);
    await draw({
      solvedMaps: [...LAS_START, "forestPack"],
      layout: "computer",
      query: "typed",
    });
    assert.equal(
      scrollOf(regionOf(host, "Las")).scrollLeft,
      1000,
      "another map solved and another text typed move nothing",
    );
  });
});

// Breaks: arrows in the phone layout, where the strip scrolls by a drag; arrows that are no shared
// button of the square variant or carry no name; an arrow that stays active at its end; a step that is
// no more than half the strip, or the whole of it, which leaves no circle in sight to go by.
test("the computer layout holds the arrows „W lewo” and „W prawo” at the heading, inactive at the end their strip stands at, each moving it by most of its width, and the phone layout holds none", async () => {
  // decision: D-331 "A strip longer than its area scrolls sideways, by the arrows at the heading of its region in the computer layout and by a drag in the phone layout"
  await withPage(async (page) => {
    layOutStrips(page.window, VIEW);
    const computer = await mount(page, {
      solvedMaps: [],
      layout: "computer",
      query: "",
    });
    const las = regionOf(computer.host, "Las");
    assert.deepEqual(
      arrowsOf(las).map((arrow) => [
        arrow.getAttribute("class"),
        arrow.getAttribute("aria-label"),
        arrow.textContent,
      ]),
      [
        ["button square", "W lewo", "‹"],
        ["button square", "W prawo", "›"],
      ],
    );
    const stateOf = () =>
      ["W lewo", "W prawo"].map((name) => arrowNamed(las, name).disabled);
    assert.deepEqual(
      stateOf(),
      [true, false],
      "at the start only „W prawo” moves it",
    );

    await press(arrowNamed(las, "W prawo"));
    const stepped = scrollOf(las).scrollLeft;
    assert.ok(
      stepped > VIEW / 2 && stepped < VIEW,
      `a step of ${stepped} px is most of the ${VIEW} px of the strip, and not the whole of it`,
    );
    await scrolledTo(las, stepped);
    assert.deepEqual(
      stateOf(),
      [false, false],
      "between its ends both move it",
    );

    await press(arrowNamed(las, "W lewo"));
    assert.equal(
      scrollOf(las).scrollLeft,
      0,
      "a step to the left from one step",
    );
    await scrolledTo(las, 5000);
    assert.equal(
      scrollOf(las).scrollLeft,
      3220,
      "the box keeps the end its content has",
    );
    assert.deepEqual(
      stateOf(),
      [false, true],
      "at the end only „W lewo” moves it",
    );

    const phone = await mount(page, {
      solvedMaps: [],
      layout: "phone",
      query: "",
    });
    assert.deepEqual(
      all(phone.host, ".region-head button"),
      [],
      "no arrow in the phone layout",
    );
  });
});

// Breaks: arrows that stay active on a strip that fits its area, which scrolls nothing.
test("a strip that fits its area has both arrows inactive, no fade and no counter", async () => {
  // decision: D-331 "A strip longer than its area scrolls sideways"
  await withPage(async (page) => {
    layOutStrips(page.window, 2540);
    const { host } = await mount(page, {
      solvedMaps: [],
      layout: "computer",
      query: "",
    });
    const zbocze = regionOf(host, "Zbocze");
    assert.deepEqual(
      arrowsOf(zbocze).map((arrow) => arrow.disabled),
      [true, true],
    );
    assert.deepEqual(fadesOf(zbocze), []);
    assert.equal(counterOf(zbocze), null);
    assert.ok(
      fadesOf(regionOf(host, "Las")).includes("right"),
      "Las, 3520 px of path, does not fit 2540 px",
    );
  });
});

// Breaks: a fade at an edge with no circle beyond it, none where circles remain, a fade that takes the
// click of the circle under it, and one that scrolls away with the content instead of staying at the
// edge of the strip.
test("a strip shows a fade at each edge beyond which circles stand, over the strip's own frame, taking no click", async () => {
  // decision: D-331 "A strip longer than its area scrolls sideways, by the arrows at the heading of its region in the computer layout and by a drag in the phone layout, with a fade at each edge beyond which circles stand and the counter „jeszcze {n} →” of the circles beyond its right edge, and it opens scrolled to the first map of the region that waits"
  await withPage(async (page) => {
    withStylesheets(page);
    layOutStrips(page.window, VIEW);
    const { host } = await mount(page, {
      solvedMaps: [],
      layout: "computer",
      query: "",
    });
    const las = regionOf(host, "Las");
    assert.deepEqual(
      fadesOf(las),
      ["right"],
      "at the start only the right edge",
    );
    await scrolledTo(las, 600);
    assert.deepEqual(fadesOf(las), ["left", "right"], "between its ends both");
    for (const fade of all(las, ".region-fade")) {
      assert.equal(fade.getAttribute("aria-hidden"), "true");
      assert.equal(
        fade.closest(".region-frame"),
        las.querySelector(".region-frame"),
      );
      assert.equal(
        fade.closest(".region-scroll"),
        null,
        "the fade stands at the frame's edge, not in the content",
      );
      assert.equal(resolved(page.document, fade, "pointer-events"), "none");
      assert.equal(
        resolved(page.document, fade, "width"),
        "var(--realm-fade-width)",
      );
    }
    assert.match(
      resolved(
        page.document,
        las.querySelector(".region-fade.left"),
        "background-image",
      ),
      /^linear-gradient\(90deg, var\(--page\), transparent\)$/,
    );
    assert.match(
      resolved(
        page.document,
        las.querySelector(".region-fade.right"),
        "background-image",
      ),
      /^linear-gradient\(270deg, var\(--page\), transparent\)$/,
    );
    await scrolledTo(las, 5000);
    assert.deepEqual(fadesOf(las), ["left"], "at the end only the left edge");
  });
});

// Breaks: a counter that leaves the padlocks out, one that counts a circle standing exactly at the
// edge, one that stays at none, one that does not follow the scroll, one that scrolls away with the
// content, and the colours of its pill.
test("the counter „jeszcze {n} →” counts every circle whose centre stands beyond the right edge, padlocks included, follows the scroll and is gone at none", async () => {
  // decision: D-272 "The counter stands in light text on a dark pill of its own."
  // decision: D-331 "A strip longer than its area scrolls sideways, by the arrows at the heading of its region in the computer layout and by a drag in the phone layout, with a fade at each edge beyond which circles stand and the counter „jeszcze {n} →” of the circles beyond its right edge, and it opens scrolled to the first map of the region that waits"
  await withPage(async (page) => {
    withStylesheets(page);
    layOutStrips(page.window, VIEW);
    const computer = await mount(page, {
      solvedMaps: [],
      layout: "computer",
      query: "",
    });
    const las = regionOf(computer.host, "Las");
    // Twenty-five circles at 80 + 140 i px; the first waits and the other twenty-four are padlocks. In a
    // window of 300 px from the start the centres at 360 px and beyond are out: twenty-three.
    assert.equal(counterOf(las), "jeszcze 23 →");
    await scrolledTo(las, 140);
    assert.equal(
      counterOf(las),
      "jeszcze 22 →",
      "beyond 440 px: from 500 px on",
    );
    await scrolledTo(las, 60);
    assert.equal(
      counterOf(las),
      "jeszcze 22 →",
      "the centre at 360 px stands at the edge of a window 60 to 360 px, not beyond it",
    );
    await scrolledTo(las, 5000);
    assert.equal(counterOf(las), null, "the last circle in sight: no counter");
    assert.equal(las.querySelector(".region-more"), null);

    await scrolledTo(las, 2820);
    const pill = las.querySelector(".region-more");
    assert.equal(
      pill.textContent,
      "jeszcze 3 →",
      "beyond 3120 px: the last three, at 3160 px, 3300 px and 3440 px",
    );
    assert.equal(
      pill.closest(".region-frame"),
      las.querySelector(".region-frame"),
    );
    assert.equal(
      pill.closest(".region-scroll"),
      null,
      "the counter stands at the edge of the frame",
    );
    assert.equal(resolved(page.document, pill, "pointer-events"), "none");
    assert.equal(
      resolved(page.document, pill, "background-color", "background"),
      "var(--realm-count-background)",
    );
    assert.equal(
      resolved(page.document, pill, "color"),
      "var(--realm-count-text)",
    );

    const phone = await mount(page, {
      solvedMaps: [],
      layout: "phone",
      query: "",
    });
    // Circles at 56 + 96 i px, twenty-five of them: from 344 px on beyond 300 px, twenty-two.
    assert.equal(counterOf(regionOf(phone.host, "Las")), "jeszcze 22 →");
  });
});

// Breaks: a strip drawn before the page gave it a width, as the screen is, that never opens where it
// should once it has one, that shows its counter at a width of nothing, or that goes back to its
// opening place at each change of width.
test("a strip drawn before it has a width opens at its map when the width comes, and keeps the player's place after", async () => {
  // decision: D-331 "A strip longer than its area scrolls sideways, by the arrows at the heading of its region in the computer layout and by a drag in the phone layout, with a fade at each edge beyond which circles stand and the counter „jeszcze {n} →” of the circles beyond its right edge, and it opens scrolled to the first map of the region that waits"
  await withPage(async (page) => {
    const resized = [];
    page.window.ResizeObserver = class {
      constructor(callback) {
        resized.push(callback);
      }
      observe() {}
      disconnect() {}
    };
    const { host } = await mount(page, {
      solvedMaps: LAS_START,
      layout: "computer",
      query: "",
    });
    const las = regionOf(host, "Las");
    assert.equal(counterOf(las), null, "no width, no circle beyond it");
    assert.deepEqual(fadesOf(las), []);
    layOutStrips(page.window, VIEW);
    await inAct(() => resized.forEach((callback) => callback([])));
    const opened = scrollOf(las).scrollLeft;
    assert.ok(
      inSight(opened, 500),
      `opens at ${opened}: the first map that waits in sight`,
    );
    assert.ok(
      inSight(opened, 360),
      `opens at ${opened}: the circle before it in sight`,
    );
    assert.deepEqual(fadesOf(las), ["left", "right"]);

    await scrolledTo(las, 1100);
    await inAct(() => resized.forEach((callback) => callback([])));
    assert.equal(
      scrollOf(las).scrollLeft,
      1100,
      "a new reading of the width moves nothing",
    );
  });
});

// Breaks: an arrow that goes inactive under the player's focus at the end of its strip, which hands the
// focus to the page, so that a player of the keyboard starts the screen again from the top.
test("an arrow that turns inactive while it holds the focus gives the focus to the other arrow", async () => {
  // decision: D-331 "A strip longer than its area scrolls sideways, by the arrows at the heading of its region in the computer layout and by a drag in the phone layout"
  await withPage(async (page) => {
    layOutStrips(page.window, VIEW);
    const { host } = await mount(page, {
      solvedMaps: [],
      layout: "computer",
      query: "",
    });
    const las = regionOf(host, "Las");
    const active = () => page.document.activeElement.getAttribute("aria-label");
    arrowNamed(las, "W prawo").focus();
    assert.equal(active(), "W prawo");
    await scrolledTo(las, 5000);
    assert.equal(
      active(),
      "W lewo",
      "the right arrow stands inactive at the end, and the focus goes to the left one",
    );
    await scrolledTo(las, 0);
    assert.equal(
      active(),
      "W prawo",
      "the left arrow stands inactive at the start, and the focus goes to the right one",
    );
    page.document.activeElement.blur();
    await scrolledTo(las, 5000);
    assert.equal(
      page.document.activeElement,
      page.document.body,
      "a focus that stood elsewhere is not taken",
    );
  });
});

// --- the circle of a map with somebody not met, and the sign at an edge (D-331) ----------------

/** The disc of the circle of the map Zbocze, one of the two maps whose data place a figure. */
const slopeOf = (host) => host.querySelector('[data-map="slope"]');
/** The circle of Las — głębiej, solved in the case, whose figure is the cook. */
const deepOf = (host) => host.querySelector('[data-map="forestDeep"]');
const signsOf = (region) => all(region, ".button.edge-sign");

// Breaks: a badge on another circle or on a padlock, a reader of the screen told nothing of it, a badge
// that stays after the meeting or does not come back after a fresh start.
test("the circle of an open map with an unmet figure carries a bust and is read with „ktoś tu jest”, until the player meets the figure", async () => {
  // decision: D-331 "The circle of an open map whose figure the player has not met (D-541)"
  await withPage(async (page) => {
    const open = { solvedMaps: LAS_START, layout: "computer", query: "" };
    const { host, draw } = await mount(page, {
      ...open,
      archetypes: NOBODY_MET,
    });
    // Las — głębiej is solved and its cook is not met yet, so its circle says somebody is there too.
    assert.equal(all(host, ".region-somebody").length, 2);
    const disc = slopeOf(host).querySelector(".region-disc");
    assert.equal(disc.getAttribute("aria-label"), "Czeka, ktoś tu jest");
    assert.equal(
      deepOf(host).querySelector(".region-disc").getAttribute("aria-label"),
      "Rozwiązana, ktoś tu jest",
    );
    assert.match(
      disc
        .querySelector(".region-somebody .icon-mask")
        .style.getPropertyValue("--icon"),
      /character\.svg/,
    );
    await draw({ ...open, archetypes: EVERYONE });
    assert.equal(all(host, ".region-somebody").length, 0);
    assert.equal(
      slopeOf(host).querySelector(".region-disc").getAttribute("aria-label"),
      "Czeka",
    );
    // „Zacznij od nowa” with the discoveries cleared leaves the player knowing nobody met.
    await draw({ ...open, archetypes: NOBODY_MET });
    assert.equal(all(host, ".region-somebody").length, 2);
    // A padlock says nothing of anybody.
    await draw({ ...open, solvedMaps: [], archetypes: NOBODY_MET });
    assert.equal(all(host, ".region-somebody").length, 0);
  });
});

// Breaks: a sign while the circle is in sight or with nobody to meet, one at the wrong edge, a sign the
// reader cannot name, or a click that leaves the strip or the focus where it was.
test("past the circle of a map with somebody a sign stands at that edge, which scrolls to it and gives it the focus", async () => {
  // decision: D-331 "At each edge of a strip beyond which the centre of such a circle stands"
  await withPage(async (page) => {
    layOutStrips(page.window, VIEW);
    const open = { solvedMaps: LAS_START, layout: "computer", query: "" };
    const { host, draw } = await mount(page, {
      ...open,
      archetypes: NOBODY_MET,
    });
    const zbocze = regionOf(host, "Zbocze");
    assert.equal(signsOf(zbocze).length, 0, "the circle is in sight");
    await scrolledTo(zbocze, 200);
    const [sign, ...others] = signsOf(zbocze);
    assert.equal(others.length, 0, "one sign at one edge");
    assert.ok(sign.classList.contains("left"));
    assert.equal(sign.getAttribute("aria-label"), "Przewiń: ktoś tu jest");
    assert.equal(sign.textContent, "←");
    assert.equal(sign.localName, "button");
    await click(page.window, sign);
    assert.equal(scrollOf(zbocze).scrollLeft, 0);
    assert.equal(page.document.activeElement, slopeOf(host));
    await scrolledTo(zbocze, 200);
    await draw({ ...open, archetypes: EVERYONE });
    assert.equal(signsOf(regionOf(host, "Zbocze")).length, 0);
  });
});

// Breaks: a scroll that lands at the start of the strip whatever circle it goes to, a sign on the right
// that points left or does not show, a sign without the bust, and a badge or a sign moved from its corner.
test("a sign scrolls to a circle further along the strip from either side, holds the bust, and stands in the top corner as the badge stands upper right", async () => {
  // decision: D-331 "At each edge of a strip beyond which the centre of such a circle stands"
  // Las — głębiej II, the fifth circle of Las, 640 px from the start, is given a figure for the case.
  const held = MAPS.forestDeep2.figure;
  MAPS.forestDeep2.figure = { archetype: "craftsman", at: "entrance" };
  try {
    await withPage(async (page) => {
      withStylesheets(page.window);
      layOutStrips(page.window, VIEW);
      // The player knows the cook, so the solved circle before this one says nobody is there; only the
      // craftsman of the fifth circle is unmet.
      const { host } = await mount(page, {
        solvedMaps: LAS_START,
        layout: "computer",
        query: "",
        archetypes: ["elementalMage", "cook"],
      });
      const las = regionOf(host, "Las");
      const target = las.querySelector('[data-map="forestDeep2"]');
      for (const [start, side, arrow] of [
        [0, "right", "→"],
        [1000, "left", "←"],
      ]) {
        await scrolledTo(las, start);
        const [sign, ...others] = signsOf(las);
        assert.equal(others.length, 0, `one sign from ${start}`);
        assert.ok(sign.classList.contains(side), side);
        assert.equal(sign.textContent, arrow);
        assert.match(
          sign.querySelector(".icon-mask").style.getPropertyValue("--icon"),
          /character\.svg/,
        );
        assert.equal(resolved(page.document, sign, "top"), "var(--space-s)");
        assert.equal(resolved(page.document, sign, "bottom"), null);
        assert.equal(resolved(page.document, sign, side), "var(--space-s)");
        await click(page.window, sign);
        // 640 px less one and a half of the 140 px between two circles.
        assert.equal(scrollOf(las).scrollLeft, 430);
        assert.equal(page.document.activeElement, target);
      }
      const badge = target.querySelector(".region-somebody");
      const overhang = "calc(-1 * var(--somebody-badge-overhang))";
      assert.equal(resolved(page.document, badge, "top"), overhang);
      assert.equal(resolved(page.document, badge, "right"), overhang);
      assert.equal(resolved(page.document, badge, "bottom"), null);
      assert.equal(resolved(page.document, badge, "left"), null);
    });
  } finally {
    MAPS.forestDeep2.figure = held;
  }
});
