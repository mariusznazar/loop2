// The page of a map under `#/mapy/{map}` (D-325, D-327, D-328, D-133, D-134, D-272) on jsdom through
// tests/view/page-document.mjs (D-264): the picture of the region with the name of the map, the tag of its
// state and the name of the region, the parts „Cel”, „Teren”, „Co tu jest” and „Odbiera” each a card with
// its heading, their order and their places in the two columns, and the card „Wyślij na wyprawę” in the right
// column. The words come from `map-lines.ts`
// (its cases stand in map-lines.test.mjs); here stand what the page draws of them and in which roles.
// Where the page lies out in a real window, at the two sizes, is the browser check's (D-88): jsdom lays
// nothing out and leaves the blocks of `@media` out.
import { assert, inAct, withPage } from "./page-document.mjs";
import {
  all,
  bars,
  iconFiles,
  maybePart,
  mountPage,
  part,
  propsOf,
  text,
  texts,
} from "./map-page-setup.mjs";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";

/** The element the page is to hold at `selector`. */
function must(root, selector) {
  const found = root.querySelector(selector);
  assert.ok(found, `the page holds ${selector}`);
  return found;
}
/** The rows of a table of the page as [label, value], the value with its note. */
const tableRows = (root) =>
  all(root, ".map-page-row").map((row) => [
    text(row, ".map-page-label"),
    text(row, ".map-page-value"),
  ]);
/** The entries of „Co tu jest” as [name, the details one after another]. */
const entries = (root) =>
  all(root, ".map-page-entry").map((entry) => [
    text(entry, ".map-page-entry-name"),
    texts(entry, ".map-page-detail").join(" | "),
  ]);
/**
 * The value the plain rules of the game's stylesheets declare for an element as the first of
 * `properties` a rule holds, or null: jsdom drops a declaration that holds `var()` in a shorthand from
 * its computed style. Blocks of `@media` are left out, as jsdom leaves them out.
 */
function declaredBy({ document }) {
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

// --- the top of the page -------------------------------------------------------------------

// D-327, D-272: the page opens with the picture of the map's region, the file the data name for it, at
// twice its pixels, with the name of the map, the tag of its state and the name of the region on it.
// Catches a picture of another region's file or one stretched to the width of the page, and a name, a tag
// or a region left out or drawn off the picture.
test("the page of a map opens with the picture of its region at twice its pixels, and on it the name of the map, the tag of its state and the name of its region", async () => {
  // decision: D-327 "The page of a map opens with the picture of the map's region (D-272), on which stand the name of the map at the size of the title of a screen, beside it the tag of its state, „✓ rozwiązana” in `positive` once solved and „● czeka” in `accent` before, and under it the name of the region."
  // decision: D-272 "Text stands on a solid background, never on a picture, save short labels: the label under the circle of a map on the strip of its region, the counter „jeszcze {n} →” of that strip, and, at the lower edge of the picture at the top of the page of a map, the map's name, its state tag in `positive` or `accent` (D-327), „Ktoś tu jest” where the page holds it (D-986) and the name of its region."
  const pictures = [
    ["forestEdge", "Skraj lasu", "Las", "region-las.png"],
    ["slope", "Zbocze", "Zbocze", "region-zbocze.png"],
    ["wasteland", "Pustkowie", "Pustkowie", "region-pustkowie.png"],
    ["deadZone", "Martwa strefa", "Martwa strefa", "region-martwa-strefa.png"],
    [
      "deadZone3",
      "Martwa strefa III",
      "Martwa strefa",
      "region-martwa-strefa.png",
    ],
  ];
  await withPage(async (page) => {
    const screen = await mountPage(page, propsOf("forestEdge"));
    for (const [mapId, name, region, file] of pictures) {
      await inAct(() => screen.update(propsOf(mapId)));
      const hero = must(page.root, ".map-page-hero");
      assert.equal(text(hero, ".map-page-name"), name);
      assert.equal(text(hero, ".map-page-region"), region);
      const picture = hero.querySelector(".map-page-picture");
      assert.equal(
        picture.style.backgroundImage,
        `url("/sprites/${file}")`,
        `${mapId}: the picture of the file the data name for its region`,
      );
      assert.equal(
        picture.style.backgroundSize,
        "1344px 200px",
        `${mapId}: twice the pixels of the 672 × 100 picture, never stretched to the page`,
      );
      assert.ok(
        picture.compareDocumentPosition(hero.querySelector(".map-page-name")) &
          page.window.Node.DOCUMENT_POSITION_FOLLOWING,
        "the labels follow the picture, which they lie on",
      );
    }
  });
});

// D-327, D-134: the tag says whether the map is solved, in the role of its state: „● czeka” in `accent`
// before and „✓ rozwiązana” in `positive` once the map is solved by any of the characters.
// Catches the two roles swapped, which the entry names as a violation, and a tag that does not follow the
// state of the map.
test("the tag beside the name reads „● czeka” in accent on a map not yet solved and „✓ rozwiązana” in positive on a solved one", async () => {
  // decision: D-327 "The page of a map opens with the picture of the map's region (D-272), on which stand the name of the map at the size of the title of a screen, beside it the tag of its state, „✓ rozwiązana” in `positive` once solved and „● czeka” in `accent` before, and under it the name of the region."
  // decision: D-134 "From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved"
  await withPage(async (page) => {
    const screen = await mountPage(page, propsOf("forest"));
    const colour = () =>
      page.window.getComputedStyle(page.root.querySelector(".map-page-tag"))
        .color;
    assert.equal(text(page.root, ".map-page-tag"), "● czeka");
    assert.equal(colour(), "var(--accent)");
    await inAct(() =>
      screen.update(propsOf("forest", ["forestEdge", "forest"])),
    );
    assert.equal(text(page.root, ".map-page-tag"), "✓ rozwiązana");
    assert.equal(colour(), "var(--positive)");
  });
});

// D-272: the labels stand on a part of the picture that a dark layer darkens, with a dark shadow, the tag in
// its own colour and the name and the region in light text, the colours the token file gives them as the
// light text of the picture at the top of a page. Catches a label without the shadow, a layer that does not
// lie under the labels, and a name or a region in any other colour than its light text.
test("the name, the tag and the region stand with a dark shadow on the dark layer at the lower edge of the picture, the tag in its own colour and the others in light text", async () => {
  // decision: D-272 "Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour, the opening condition under a padlock in `text-label` (D-149) and every other label in light text."
  await withPage(async (page) => {
    await mountPage(page, propsOf("forestDeep"));
    const declared = declaredBy(page);
    const labels = must(page.root, ".map-page-labels");
    assert.match(
      declared(labels, "background-image"),
      /linear-gradient\(/,
      "the dark layer lies under the labels, as a gradient to dark",
    );
    for (const selector of [
      ".map-page-name",
      ".map-page-tag",
      ".map-page-region",
    ])
      assert.match(
        declared(must(page.root, selector), "text-shadow"),
        /var\(--/,
        `${selector} stands with a dark shadow`,
      );
    const colourOf = (selector) => declared(must(page.root, selector), "color");
    assert.equal(colourOf(".map-page-tag"), "var(--accent)");
    assert.equal(
      colourOf(".map-page-name"),
      "var(--map-hero-name-colour)",
      "the light text of the name",
    );
    assert.equal(
      colourOf(".map-page-region"),
      "var(--map-hero-region-colour)",
      "the light text of the region",
    );
  });
});

// --- „Cel” ---------------------------------------------------------------------------------

// D-327, D-133: „Cel” holds the short sentence of the data, a bar at zero for each requirement of the
// solving condition and, under the bars, the sentence of the condition. Catches a bar for a requirement
// the condition lacks, bars in another order or with other names than the header of a map run, a bar
// that is not empty, and the sentence of the condition above the bars.
test("„Cel” of Skraj lasu holds the short sentence, the one bar of the streak at zero and under it the sentence of the solving condition", async () => {
  // decision: D-327 "„Cel” holds the short sentence of what the map demands, written by hand in its data, under it a bar for each requirement of the solving condition, its track in `highlight`, with its name and „0 / {required}”, in the order and with the names of the bar in the header of a map run (D-133), the streak in hours, or in minutes where it is not a whole number of hours, the pieces of an item with the item's icon and „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”"
  // decision: D-133 "The page of each open map shows the sentence of its solving condition from the map's data in its section „Cel”, under the bars of its requirements (D-327), as „480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu”."
  await withPage(async (page) => {
    await mountPage(page, propsOf("forestEdge"));
    const goal = part(page.root, "Cel");
    assert.equal(
      text(goal, ".map-page-goal"),
      "Osiem godzin bez jednej zmiany programu.",
    );
    assert.deepEqual(bars(goal), [["Passa", "0 / 8 h"]]);
    assert.equal(
      declaredBy(page)(must(goal, ".map-page-bar-track"), "background-color"),
      "var(--highlight)",
      "the track of a bar stands in highlight",
    );
    assert.equal(
      text(goal, ".map-page-condition"),
      "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
    );
    assert.deepEqual(
      [...goal.children].map((child) => child.className.split(" ")[0]),
      [
        "map-page-part-name",
        "map-page-goal",
        "map-page-bars",
        "map-page-condition",
      ],
      "the sentence, the bars, and the condition under them",
    );
    assert.equal(
      goal.querySelector(".map-page-hold"),
      null,
      "no pieces are asked, so no row of them stands",
    );
  });
});

// D-327, D-133: two requirements stand in the order of the header of a map run, the streak first, and the
// minutes of a streak that is no whole number of hours stand in minutes.
test("„Cel” of Las — głębiej holds the bars of the streak and of the beaten attacks in that order, and Pustkowie writes its streak in minutes", async () => {
  // decision: D-327 "„Cel” holds the short sentence of what the map demands, written by hand in its data, under it a bar for each requirement of the solving condition, its track in `highlight`, with its name and „0 / {required}”, in the order and with the names of the bar in the header of a map run (D-133), the streak in hours, or in minutes where it is not a whole number of hours, the pieces of an item with the item's icon and „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”"
  await withPage(async (page) => {
    const screen = await mountPage(page, propsOf("forestDeep"));
    assert.equal(
      text(page.root, ".map-page-goal"),
      "Dziewięć godzin bez zmiany programu i dwa pokonane lisy.",
    );
    assert.deepEqual(bars(page.root), [
      ["Passa", "0 / 9 h"],
      ["Pokonane napaści", "0 / 2"],
    ]);
    await inAct(() => screen.update(propsOf("wasteland")));
    assert.deepEqual(bars(page.root), [["Passa", "0 / 196 min"]]);
  });
});

// D-327: where the condition asks pieces of an item in the backpack, the page holds their bar and, under
// the bars, a row with the item's icon and the sentence of the same minute; on a map that asks none, no row.
// The mockup draws neither a bar nor a row of pieces, so this is the entry's own text: its bars are one for
// each requirement and its row of pieces holds the icon and the sentence.
test("„Cel” of Zbocze holds the bar of the stones and the row „10 × kamień w plecaku” with the stone's icon and the sentence of the same minute, and Las — głębiej holds no row", async () => {
  // decision: D-327 "„Cel” holds the short sentence of what the map demands, written by hand in its data, under it a bar for each requirement of the solving condition, its track in `highlight`, with its name and „0 / {required}”, in the order and with the names of the bar in the header of a map run (D-133), the streak in hours, or in minutes where it is not a whole number of hours, the pieces of an item with the item's icon and „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”"
  await withPage(async (page) => {
    const screen = await mountPage(page, propsOf("slope"));
    const goal = part(page.root, "Cel");
    assert.deepEqual(bars(goal), [
      ["Passa", "0 / 8 h"],
      ["Kamień w plecaku", "0 / 10"],
    ]);
    const hold = goal.querySelector(".map-page-hold");
    assert.equal(text(hold, ".map-page-hold-text"), "10 × kamień w plecaku");
    assert.equal(
      text(hold, ".map-page-hold-sentence"),
      "w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz",
      "the sentence stands under the words of the row",
    );
    assert.deepEqual(iconFiles(hold), ['url("/icons/stone.svg")']);
    assert.equal(hold.querySelector("img"), null, "the icon is no picture");
    assert.deepEqual(
      [...goal.children].map((child) => child.className.split(" ")[0]),
      [
        "map-page-part-name",
        "map-page-goal",
        "map-page-bars",
        "map-page-hold",
        "map-page-condition",
      ],
      "the row stands under the bars and above the sentence of the condition",
    );
    await inAct(() => screen.update(propsOf("forestDeep")));
    assert.equal(page.root.querySelector(".map-page-hold"), null);
    assert.ok(
      !page.root.textContent.includes("w tej samej minucie"),
      "nor the sentence of the minute",
    );
  });
});

// --- „Teren” and „Co tu jest” --------------------------------------------------------------

// D-327: „Teren” holds the grid, the entry, the step and the minutes without fire, the notes beside a value
// in their own role. Zbocze's step is dearer than the usual one.
test("„Teren” holds the grid, the entry, the step with its note and the minutes without fire with the temperature, and Zbocze's step reads dearer than usual", async () => {
  // decision: D-327 "„Teren” holds the grid, the entry, the step, with „— drożej niż zwykle” or „— taniej niż zwykle” beside a step other than the usual one, and the minutes without fire with the temperature of the surroundings (D-333)."
  await withPage(async (page) => {
    const screen = await mountPage(page, propsOf("forestEdge"));
    assert.deepEqual(tableRows(part(page.root, "Teren")), [
      ["siatka", "4 × 4"],
      ["wejście", "stałe"],
      ["krok", "5 min"],
      ["bez ognia", "83 min — otoczenie 0 °C"],
    ]);
    await inAct(() => screen.update(propsOf("forestDeep")));
    assert.deepEqual(tableRows(part(page.root, "Teren")), [
      ["siatka", "5 × 5"],
      ["wejście", "losowe"],
      ["krok", "5 min"],
      ["bez ognia", "53 min — otoczenie \u22126 °C"],
    ]);
    await inAct(() => screen.update(propsOf("slope")));
    const step = all(part(page.root, "Teren"), ".map-page-row").find(
      (row) => text(row, ".map-page-label") === "krok",
    );
    assert.equal(text(step, ".map-page-value"), "8 min — drożej niż zwykle");
    assert.equal(text(step, ".map-page-note"), " — drożej niż zwykle");
    assert.equal(
      page.window.getComputedStyle(step.querySelector(".map-page-note")).color,
      "var(--text-secondary)",
      "the note stands in text-secondary beside the value in text",
    );
    assert.equal(
      page.window.getComputedStyle(step.querySelector(".map-page-label")).color,
      "var(--text-secondary)",
    );
    assert.equal(
      page.window.getComputedStyle(step.querySelector(".map-page-value")).color,
      "var(--text)",
    );
  });
});

// D-327: „Co tu jest” holds each resource with its icon, name, tiles, stock and renewal, and after them
// each attacker with its icon, its name in danger and its numbers. Zbocze's stone does not renew, which
// stands in warning; the fox of Las — głębiej is named to a player whose Understanding holds no fox, and
// the Understanding stays as it was (D-328).
test("„Co tu jest” holds the resources with their icons and then the fox with its name in danger and its numbers, a stone that does not renew in warning, and the Understanding stays as it was", async () => {
  // decision: D-327 "„Co tu jest” holds each resource with its icon, name, approximate number of tiles that hold it, stock and renewal, or „nie odnawia się” in `warning`, and after them each creature that attacks there with its icon, its name in `danger`, its health and blow, the chance of an attack in a minute, the quiet time and one total number, the mean gap between attacks counted with it, and, at the creature a map's data name for the record, the number of D-440."
  // decision: D-328 "The page of a map shows all that the map's data holds, whatever the player has discovered, save a figure the player has not met (D-541), of which the page says only that somebody is there (D-986), and the Understanding does not change by it: the program editor still offers no action or condition that the player has not discovered."
  await withPage(async (page) => {
    const props = propsOf("forestDeep");
    const understanding = JSON.stringify(props.state.understanding);
    const screen = await mountPage(page, props);
    const here = part(page.root, "Co tu jest");
    const listed = entries(here);
    assert.deepEqual(listed[0], [
      "patyk",
      "≈ 15 z 25 kafelków · po 12 · +1 co 30 min",
    ]);
    assert.deepEqual(listed[listed.length - 1], [
      "lis",
      "30 zdrowia · cios 10 | 2,8 % szansy na minutę, 54 min spokoju od wejścia i po każdej walce — średnio co ≈ 90 min",
    ]);
    const icons = iconFiles(here);
    assert.equal(icons[0], 'url("/icons/stick.svg")');
    assert.equal(
      icons[icons.length - 1],
      'url("/icons/fox.svg")',
      "the attacker stands after the resources with the icon its data name",
    );
    assert.equal(here.querySelector("img"), null, "no icon is a picture");
    const colourOf = (selector) =>
      page.window.getComputedStyle(here.querySelector(selector)).color;
    assert.equal(
      colourOf(".map-page-attacker .map-page-entry-name"),
      "var(--danger)",
    );
    assert.equal(
      colourOf(".map-page-resource .map-page-entry-name"),
      "var(--text)",
    );
    assert.equal(colourOf(".map-page-detail"), "var(--text-secondary)");
    assert.equal(
      JSON.stringify(props.state.understanding),
      understanding,
      "drawing the page writes nothing into the Understanding",
    );
    await inAct(() => screen.update(propsOf("slope")));
    const stone = entries(part(page.root, "Co tu jest")).find(
      ([name]) => name === "kamień",
    );
    assert.match(stone[1], /^≈ \d+ z 25 kafelków · po 15 · nie odnawia się$/);
    const renewal = all(page.root, ".map-page-resource")
      .find((entry) => text(entry, ".map-page-entry-name") === "kamień")
      .querySelector(".map-page-warning");
    assert.equal(renewal.textContent, "nie odnawia się");
    assert.equal(
      page.window.getComputedStyle(renewal).color,
      "var(--warning)",
      "the words that say a resource does not renew stand in warning",
    );
    const sticks = all(page.root, ".map-page-resource").find(
      (entry) => text(entry, ".map-page-entry-name") === "patyk",
    );
    assert.equal(
      sticks.querySelector(".map-page-warning"),
      null,
      "a resource that renews has no such element",
    );
  });
});

// D-327: a map that has no attacker has no creature in „Co tu jest”, so the part holds the resources alone.
test("a map with no attacker has no creature in „Co tu jest”", async () => {
  // decision: D-327 "Each number of the page comes from the map's data through the functions of D-333, and a part the map lacks stands nowhere."
  await withPage(async (page) => {
    await mountPage(page, propsOf("forest"));
    assert.equal(page.root.querySelector(".map-page-attacker"), null);
    assert.deepEqual(
      entries(part(page.root, "Co tu jest")).map(([name]) => name),
      ["patyk", "jagoda", "mech", "włókno"],
    );
  });
});

// --- „Odbiera” -----------------------------------------------------------------------------

// D-327: „Odbiera” stands only on a map with a cap, a list of items that do not go in or a skill it
// suppresses, holds the caps, the sentence of the list and the suppressed skills each in warning, and stands under the pair of „Teren” and „Co tu jest”, across the
// column. Catches „Odbiera” on a map that takes nothing, a cap that is no line (a cap of 0 counts), a
// suppressed skill left out, the lines in a role other than warning, and the part inside the pair.
test("„Odbiera” stands on Pustkowie with its cap, on Las — matecznik with a cap of nothing, and on Martwa strefa with each suppressed skill, each line in warning, and on no map that takes nothing", async () => {
  // decision: D-327 "On a map with a cap, a list of items that do not go in (D-187) or a skill it suppresses, the section „Odbiera” stands after „Teren” and „Co tu jest”, with the entry cap and the exit cap, each in `warning`."
  // decision: D-327 "„Odbiera” holds after the caps „gasi: {umiejętność}” in `warning` for each skill the map suppresses, named from the data."
  await withPage(async (page) => {
    const screen = await mountPage(page, propsOf("forestEdge"));
    assert.equal(
      maybePart(page.root, "Odbiera"),
      undefined,
      "no cap and no suppressed skill, no part",
    );
    const lines = () => texts(part(page.root, "Odbiera"), "li");
    const roles = () =>
      all(part(page.root, "Odbiera"), "li").map(
        (line) => page.window.getComputedStyle(line).color,
      );
    await inAct(() => screen.update(propsOf("wasteland")));
    assert.deepEqual(lines(), ["wnosisz najwyżej 10"]);
    assert.deepEqual(roles(), ["var(--warning)"]);
    await inAct(() => screen.update(propsOf("forestLair")));
    assert.deepEqual(lines(), ["wnosisz najwyżej 0"]);
    await inAct(() => screen.update(propsOf("deadZone")));
    assert.deepEqual(lines(), [
      "Na tę mapę nie wniesiesz: opatrunek, mech, okład z ziół, zioło.",
      "gasi: Rzucanie czaru Płomyk",
      "gasi: Rzucanie czaru Otulina",
      "gasi: Rzucanie czaru Iskra",
      "gasi: Rzucanie czaru Podmuch",
      "gasi: Rzucanie czaru Wyczucie",
      "gasi: Rzucanie czaru Odnowa",
      "gasi: Rzucanie czaru Żar",
      "gasi: Rzucanie czaru Szron",
      "gasi: Zaklinanie przedmiotów",
      "zaklęte rzeczy działają tu jak zwykłe",
    ]);
    assert.deepEqual(roles(), Array(11).fill("var(--warning)"));
  });
});

// D-327: the entry cap and the exit cap each stand in their own line before the suppressed skills. The
// case gives one map both caps for its length and restores the data.
test("a map with both caps and a suppressed skill reads the entry cap, the exit cap and then the skill", async () => {
  // decision: D-327 "On a map with a cap, a list of items that do not go in (D-187) or a skill it suppresses, the section „Odbiera” stands after „Teren” and „Co tu jest”, with the entry cap and the exit cap, each in `warning`."
  const copy = structuredClone(MAPS.deadZone);
  try {
    MAPS.deadZone.carryIn = 5;
    MAPS.deadZone.carryOut = 3;
    await withPage(async (page) => {
      await mountPage(page, propsOf("deadZone"));
      assert.deepEqual(texts(part(page.root, "Odbiera"), "li").slice(0, 4), [
        "wnosisz najwyżej 5",
        "wynosisz najwyżej 3",
        "Na tę mapę nie wniesiesz: opatrunek, mech, okład z ziół, zioło.",
        "gasi: Rzucanie czaru Płomyk",
      ]);
    });
  } finally {
    for (const key of Object.keys(MAPS.deadZone)) delete MAPS.deadZone[key];
    Object.assign(MAPS.deadZone, copy);
  }
});

// --- the places of the parts ---------------------------------------------------------------

// D-327: the page lies in two columns, the left one holding „Cel”, then „Teren” and „Co tu jest” side by
// side and „Odbiera” under that pair, the right one holding the section that sends a character; the phone
// layout stands the same parts one under the other in the order of the document. Catches „Odbiera” inside
// the pair, a part out of the order, and the section of the characters before the parts.
test("the page holds „Cel” over the pair „Teren” and „Co tu jest” and „Odbiera” under the pair, in the left column, and „Wyślij na wyprawę” in the right column after them", async () => {
  // decision: D-327 "Under the picture the computer layout holds the section „Cel” in a left column with „Teren” and „Co tu jest” side by side under it, and the card „Wyślij na wyprawę” in a right column (D-329), and the phone layout holds them one under the other in that order (D-396)."
  // decision: D-327 "In the computer layout „Odbiera” stands under the pair of „Teren” and „Co tu jest”, across the whole width of the left column."
  await withPage(async (page) => {
    const screen = await mountPage(page, propsOf("deadZone"));
    const columns = must(page.root, ".map-page-columns");
    const [main, side] = [...columns.children];
    assert.equal(main.className.split(" ")[0], "map-page-main");
    assert.equal(side.className.split(" ")[0], "map-page-side");
    assert.deepEqual(
      [...main.children].map((child) =>
        child.matches(".map-page-pair")
          ? texts(child, ".map-page-part-name")
          : child.querySelector(".map-page-part-name").textContent,
      ),
      ["Cel", ["Teren", "Co tu jest"], "Odbiera"],
    );
    assert.equal(
      text(side, ".send-card-heading"),
      "Wyślij na wyprawę",
      "the section that sends a character stands in the right column",
    );
    assert.deepEqual(
      all(page.root, ".map-page-part-name, .send-card-heading").map(
        (heading) => heading.textContent,
      ),
      ["Cel", "Teren", "Co tu jest", "Odbiera", "Wyślij na wyprawę"],
      "the document order, which is the order of the phone layout",
    );
    await inAct(() => screen.update(propsOf("forestEdge")));
    assert.deepEqual(
      [...page.root.querySelector(".map-page-main").children].map((child) =>
        child.matches(".map-page-pair")
          ? texts(child, ".map-page-part-name")
          : child.querySelector(".map-page-part-name").textContent,
      ),
      ["Cel", ["Teren", "Co tu jest"]],
      "no „Odbiera” where the map takes nothing",
    );
  });
});

// D-499, D-40, D-327: each part is a card of its own with the heading of a section, none inside another, the
// name of the map a title with no belt; the parts are framed in divider and the card „Wyślij na wyprawę” in
// accent (D-329). Catches a part with no card, a card inside a card, a part framed in another role, a part
// heading in the grey of labels or without the belt, and the name of the map drawn as the heading of a section.
test("each part of the page is a card with the heading of a section, no card stands inside another, and the name of the map is a title with no belt", async () => {
  // decision: D-276 "The sections of a screen that the player uses one at a time stand in tabs, one section shown at once, in the computer layout and in the phone layout alike — Drużyna and Skrzynka of Siedziba, Wyposażenie and Umiejętności of Postać, Krainy, Co daje and Postęp of Mapy, Czynności, Przedmioty, Stworzenia and Umiejętności of Wiedza, Kronika and Teren under the world of a map run and, in the phone layout, Program, Kronika, Plecak and Teren of a map run —, while sections read together, such as the goal, the terrain and what is here on the page of a map, stand as cards beside or under one another."
  // decision: D-499 "As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading"
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  await withPage(async (page) => {
    await mountPage(page, propsOf("deadZone"));
    const declared = declaredBy(page);
    const cards = all(page.root, ".card");
    assert.deepEqual(
      cards.map((card) => card.querySelector("h3").textContent),
      ["Cel", "Teren", "Co tu jest", "Odbiera", "Wyślij na wyprawę"],
      "each part and the section of the characters is a card",
    );
    for (const card of cards) {
      assert.equal(
        card.parentElement.closest(".card"),
        null,
        "no card stands inside another",
      );
      assert.equal(declared(card, "border-radius"), "var(--radius-card)");
    }
    const [parts, send] = [cards.slice(0, -1), cards.at(-1)];
    for (const card of parts)
      assert.equal(
        declared(card, "border"),
        "var(--frame-width) solid var(--divider)",
        "a part is framed in divider",
      );
    assert.ok(send.matches(".send-card"), "precondition: the last card sends");
    assert.match(
      declared(send, "border"),
      /^var\(--frame-width\) solid /,
      "the card „Wyślij na wyprawę” takes the frame of a card",
    );
    assert.equal(
      declared(send, "border-color"),
      "var(--accent)",
      "and its frame in accent (D-329)",
    );
    for (const heading of all(
      page.root,
      ".map-page-part-name, .send-card-heading",
    )) {
      assert.equal(heading.classList.contains("section-heading"), true);
      assert.equal(declared(heading, "color"), "var(--text-strong)");
      assert.equal(declared(heading, "font-size"), "var(--font-size-section)");
      assert.equal(
        declared(heading, "border-left", "border"),
        "var(--section-belt-width) solid var(--accent)",
      );
    }
    const name = must(page.root, ".map-page-name");
    assert.equal(name.tagName, "H2");
    assert.equal(name.classList.contains("section-heading"), false);
    assert.equal(declared(name, "font-size"), "var(--font-size-title)");
    assert.equal(declared(name, "border-left", "border"), null, "no belt");
  });
});

// Breaks: a page that keeps the figure from the player altogether, that names whom it holds, or that says
// somebody is there after the meeting or on a map with no figure.
test("the page of a map with a figure the player has not met says on the picture „Ktoś tu jest” and not who", async () => {
  // decision: D-986 "While the player has not met the figure a map carries (D-541), the picture at the top of the page of that map (D-327) holds after the tag of its state „Ktoś tu jest”"
  // decision: D-986 "It gives neither the name of the figure nor its archetype."
  await withPage(async (page) => {
    const props = propsOf("slope");
    const screen = await mountPage(page, props);
    const title = must(page.root, ".map-page-hero .map-page-title");
    assert.deepEqual(
      [...title.children].map((child) => child.className.split(" ")[0]),
      ["map-page-name", "map-page-tag", "map-page-somebody"],
    );
    assert.equal(text(title, ".map-page-somebody"), "Ktoś tu jest");
    assert.doesNotMatch(page.root.textContent, /rzemieślnik/i);
    const met = {
      ...props.state,
      understanding: {
        ...props.state.understanding,
        archetypes: ["elementalMage", "craftsman"],
      },
    };
    await inAct(() => screen.update({ ...props, state: met }));
    assert.equal(page.root.querySelector(".map-page-somebody"), null);
    await inAct(() => screen.update(propsOf("forest")));
    assert.equal(page.root.querySelector(".map-page-somebody"), null);
  });
});
