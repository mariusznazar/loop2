// The strip „Podróż” of the screen Mapy (D-1470, D-325) on jsdom through tests/view/page-document.mjs
// (D-264). How it looks is not proven here.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import {
  atCamp,
  setOff,
  T,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";

const camp = () => atCamp(tripProgram({}));
const open = () => ({
  ...camp(),
  solvedMaps: ["forestEdge", "forest", "forestDeep"],
});

const propsOf = (state) => ({
  state,
  nowMs: T,
  mapId: null,
  readRecord: () => null,
  readMapRecord: () => null,
});

async function mount({ root }, state) {
  const controls = Object.fromEntries(
    ["pick", "enter", "startLoop", "judge"].map((name) => [name, () => {}]),
  );
  await inAct(() => {
    root.append(createMapsScreen({ controls, props: propsOf(state) }).element);
  });
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const text = (root, selector) => root.querySelector(selector)?.textContent;
/** The links of the strip, each with its text and where it leads. */
const links = (root) =>
  all(root, ".journey-strip a").map((link) => [
    link.textContent,
    link.getAttribute("href"),
  ]);

// Catches a strip that does not stand over the regions, that lacks a word or a land's picture, and one
// that does not lead to the page of a journey.
test("with the journeys open the strip „Podróż” stands over the regions and leads to the page of a journey", async () => {
  // decision: D-1470 "Once the journeys are open (D-1471), the strip „Podróż” with the pictures of the three lands stands above the regions of the screen Mapy and leads to the page of a journey with the card „Wyślij w podróż”, and while there is a journey, to its screen."
  await withPage(async (page) => {
    await mount(page, open());
    const strip = page.root.querySelector(".journey-strip");
    const regions = page.root.querySelector(".region-strips");
    assert.ok(strip, "the strip stands");
    assert.ok(
      strip.compareDocumentPosition(regions) &
        page.window.Node.DOCUMENT_POSITION_FOLLOWING,
      "the strip stands over the regions",
    );
    assert.equal(text(strip, "h3"), "Podróż");
    assert.equal(
      text(strip, ".journey-strip-words"),
      "świat bez końca, za każdym razem nowy",
    );
    assert.equal(
      text(strip, ".journey-strip-lands"),
      "Las · Pustkowie · Martwa strefa",
    );
    assert.deepEqual(
      all(strip, ".journey-land-picture").map(
        (picture) => picture.style.backgroundImage,
      ),
      [
        'url("/sprites/region-las.png")',
        'url("/sprites/region-pustkowie.png")',
        'url("/sprites/region-martwa-strefa.png")',
      ],
    );
    assert.deepEqual(links(page.root), [
      ["Wyrusz w podróż →", "#/mapy/podroz"],
    ]);
  });
});

// Catches a strip that tells of journeys before they open (D-1471).
test("before „Las — głębiej” is solved no strip „Podróż” stands", async () => {
  // decision: D-1471 "A character can go on a journey once the map „Las — głębiej” is solved"
  await withPage(async (page) => {
    await mount(page, { ...camp(), solvedMaps: ["forestEdge", "forest"] });
    assert.ok(page.root.querySelector(".region-strips"), "the regions stand");
    assert.equal(page.root.querySelector(".journey-strip"), null);
  });
});

// Catches a strip that still offers to set off while a journey stands, or forgets an ended one.
test("while a journey goes on or waits for its end the strip leads back to its screen", async () => {
  // decision: D-1470 "Once the journeys are open (D-1471), the strip „Podróż” with the pictures of the three lands stands above the regions of the screen Mapy and leads to the page of a journey with the card „Wyślij w podróż”, and while there is a journey, to its screen."
  const going = setOff(open(), T, 2);
  const ended = withJourney(going, { death: { minute: 1, cause: "cold" } });
  for (const state of [going, ended]) {
    await withPage(async (page) => {
      await mount(page, state);
      assert.deepEqual(links(page.root), [
        ["Wróć do podróży →", "#/postac/2/podroz"],
      ]);
    });
  }
});

/** `state` with the records of the characters named, `[farthest, farthestReturn]` each, by name. */
const withRecords = (state, records) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) =>
      records[character.name] === undefined
        ? character
        : {
            ...character,
            farthest: records[character.name][0],
            farthestReturn: records[character.name][1],
          },
    ),
  },
});

const recordsText = (root) => text(root, ".journey-strip-records");
const nameText = (root) => text(root, ".journey-strip-name");

// Catches a strip that does not give the records of the character picked in the switch, and one that gives
// the records of the character that has been farthest with „Cała drużyna” picked.
test("the strip gives the records of the character picked in the switch, and with „Cała drużyna” the farthest", async () => {
  // decision: D-1013 "The switch also picks whose records of journeys the strip „Podróż” shows (D-1470)."
  // decision: D-1470 "The strip gives both records of the character picked in the switch of D-1013, with „Cała drużyna” picked or no switch those of the character that has been farthest, and the names of the three lands while the character it would give has never left the camp."
  const state = withRecords(open(), { Ala: [5, 2], Ola: [31, 18] });
  await withPage(async (page) => {
    await mount(page, state);
    const strip = page.root.querySelector(".journey-strip");
    assert.equal(
      recordsText(strip),
      "Ola · najdalej 31 kafelków · najdalej z powrotem 18",
      "the whole team picked gives the farthest",
    );
    assert.equal(nameText(strip), "Ola");
    await press(all(page.root, ".maps-who button")[1]);
    assert.equal(
      recordsText(strip),
      "Ala · najdalej 5 kafelków · najdalej z powrotem 2",
      "the switch gives the character picked",
    );
    assert.equal(nameText(strip), "Ala");
  });
});

// Catches a strip that takes a later character of equal records, or one that gives another character where the
// team holds only one.
test("of equal records the first of the team is given, and one character with no switch gives its own", async () => {
  // decision: D-1470 "The strip gives both records of the character picked in the switch of D-1013, with „Cała drużyna” picked or no switch those of the character that has been farthest, and the names of the three lands while the character it would give has never left the camp."
  await withPage(async (page) => {
    await mount(page, withRecords(open(), { Ala: [7, 3], Ola: [7, 1] }));
    assert.equal(nameText(page.root), "Ala");
  });
  await withPage(async (page) => {
    const alone = withRecords(open(), { Ala: [4, 4] });
    await mount(page, {
      ...alone,
      team: { ...alone.team, characters: [alone.team.characters[0]] },
    });
    assert.equal(
      recordsText(page.root),
      "Ala · najdalej 4 kafelki · najdalej z powrotem 4",
    );
  });
});

// Catches a strip that shows records of 0 in place of the names of the lands, for a character that has never
// left the camp.
test("while the shown character's „Najdalej” is 0 the names of the lands stay", async () => {
  // decision: D-1470 "The strip gives both records of the character picked in the switch of D-1013, with „Cała drużyna” picked or no switch those of the character that has been farthest, and the names of the three lands while the character it would give has never left the camp."
  await withPage(async (page) => {
    await mount(page, withRecords(open(), { Ala: [0, 0], Ola: [9, 9] }));
    const strip = page.root.querySelector(".journey-strip");
    assert.equal(
      recordsText(strip),
      "Ola · najdalej 9 kafelków · najdalej z powrotem 9",
      "precondition: the whole team gives Ola",
    );
    await press(all(page.root, ".maps-who button")[1]);
    assert.equal(recordsText(strip), undefined, "Ala at 0 gives no records");
    assert.equal(
      text(strip, ".journey-strip-lands"),
      "Las · Pustkowie · Martwa strefa",
    );
  });
});

// Catches a strip that the search filters, and one that the tab changes beside „Krainy”.
test("the search leaves the strip as it is, and it stands in „Krainy” alone", async () => {
  // decision: D-325 "The tab picked and the text typed live while the screen Mapy stands"
  await withPage(async (page) => {
    await mount(page, withRecords(open(), { Ala: [5, 2], Ola: [31, 18] }));
    const strip = () => page.root.querySelector(".journey-strip")?.innerHTML;
    const before = strip();
    assert.ok(before, "precondition: the strip stands");
    await typeInto(page.root.querySelector("input"), "nie ma takiej mapy");
    assert.equal(strip(), before);
    await press(all(page.root, ".maps-catalog-tabs button")[1]);
    assert.equal(strip(), undefined);
  });
});
