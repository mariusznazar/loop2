// The strip „Podróż” of the screen Mapy (D-1470, D-325) on jsdom through tests/view/page-document.mjs
// (D-264). How it looks is not proven here.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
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

// Catches a strip that the search or the switch of characters filters, and one outside „Krainy”.
test("the search and the switch of characters leave the strip as it is, and it stands in „Krainy” alone", async () => {
  // decision: D-325 "The tab picked and the text typed live while the screen Mapy stands"
  await withPage(async (page) => {
    await mount(
      page,
      send(open(), { mapId: "forest", characterId: 2 }, T).state,
    );
    const strip = () => page.root.querySelector(".journey-strip")?.innerHTML;
    const before = strip();
    assert.ok(before, "precondition: the strip stands");
    await typeInto(page.root.querySelector("input"), "nie ma takiej mapy");
    assert.equal(strip(), before);
    await press(all(page.root, ".maps-who button")[1]);
    assert.equal(strip(), before);
    await press(all(page.root, ".maps-catalog-tabs button")[1]);
    assert.equal(strip(), undefined);
  });
});
