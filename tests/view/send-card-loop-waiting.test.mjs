// What the card „Wyślij na wyprawę” says of „Puść w pętlę” and of a judging made with the whole komplet while
// the program of the picked character holds „Czekaj na komplet” (D-243, D-1022), on jsdom through
// tests/view/page-document.mjs (D-264). What is missing of the set is the simulation's; where the lines lie in
// a real window is the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { propsOf, text } from "./map-page-setup.mjs";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import { test } from "node:test";

const STARTS_WAITING =
  "Komplet nie jest gotowy: postać zacznie od czekania w obozie.";
const JUDGED_WHOLE = "Oceniono z pełnym kompletem, bo postać na niego czeka.";

/**
 * The page of Las for Ala, who completed the map, so „Puść w pętlę” stands; her program takes a flint and six
 * berries from a chest that holds `pieces`, and waits for the whole set where `waits` is set.
 */
function propsWith(pieces, waits = true) {
  const props = propsOf("forest");
  const [saved] = props.state.programs;
  const take = [
    { item: "flint", count: 1 },
    { item: "berry", count: 6 },
  ];
  const program = {
    ...saved.program,
    tripPlan: { take, bring: [], ...(waits ? { waitForAll: true } : {}) },
  };
  const characters = props.state.team.characters.map((character) => ({
    ...character,
    completedMaps: ["forest"],
  }));
  return {
    ...props,
    state: {
      ...props.state,
      programs: [{ ...saved, program }],
      team: { ...props.state.team, characters, chest: { pieces } },
    },
  };
}

/** Builds the screen in the page's body with a judging that leaves the first seed unsolved. */
async function mount({ root }, props, wholeTake) {
  let screen = null;
  let judged = false;
  const controls = {
    pick() {},
    enter() {},
    startLoop() {},
    stop() {},
    judge: () => {
      judged = true;
      return {
        results: [
          { kind: "undecided" },
          ...Array.from({ length: 11 }, () => ({ kind: "solved" })),
        ],
        equipment: [],
        wholeTake,
      };
    },
  };
  await inAct(() => {
    screen = createMapsScreen({ controls, props });
    root.append(screen.element);
  });
  return { screen, judged: () => judged };
}

/** Presses „Oceń na 12 ziarnach” and waits, for the page's frame and task, until the result stands. */
async function judge(root, judged) {
  await press(root.querySelector(".send-card-judge button"));
  await inAct(async () => {
    for (let round = 0; round < 400 && !judged(); round += 1)
      await new Promise((resolve) => setTimeout(resolve, 5));
  });
  assert.notEqual(root.querySelector(".judging-result"), null, "a result came");
}

// Catches a sentence that stands whatever the chest holds or without the switch, one that is missing while a
// thing lacks, one that stands away from the button, and a button held off.
test("with a thing missing the sentence stands beside „Puść w pętlę”, which works, and not with the komplet ready or without the switch", async () => {
  // decision: D-243 "With „Czekaj na komplet” and a whole set (D-179) the chest does not hold, „Puść w pętlę” acts all the same: the earning loop starts with waiting at the camp, the character keeping the satiety, the nature energy and the action it has, and „Komplet nie jest gotowy: postać zacznie od czekania w obozie.” stands beside the button."
  const cases = [
    [propsWith({ flint: 1, berry: 2 }), STARTS_WAITING],
    [propsWith({ flint: 1, berry: 6 }), undefined],
    [propsWith({ flint: 1, berry: 2 }, false), undefined],
  ];
  for (const [props, expected] of cases)
    await withPage(async (page) => {
      await mount(page, props, false);
      const row = page.root.querySelector(".send-card-loop-row");
      assert.equal(row.querySelector("button").disabled, false);
      assert.equal(text(row, ".send-card-loop-waits"), expected);
    });
});

// Catches a note kept with the result in place of one counted at each drawing, a note that stands for a judging
// made without the whole set, and „Dziś brakuje” where nothing lacks.
test("under a result made with the whole komplet stands what it was made with and what the chest lacks now", async () => {
  // decision: D-1022 "Under the result of a judging of such a program stands „Oceniono z pełnym kompletem, bo postać na niego czeka.” and, while the chest lacks something of the whole set, „Dziś brakuje: krzesiwo 1.”, read from the chest whenever the card is drawn (D-439)."
  await withPage(async (page) => {
    const { screen, judged } = await mount(page, propsWith({ berry: 6 }), true);
    await judge(page.root, judged);
    const note = () => text(page.root, ".judging-whole");
    assert.equal(note(), `${JUDGED_WHOLE} Dziś brakuje: krzesiwo 1.`);
    await inAct(() => screen.update(propsWith({ berry: 2 })));
    assert.equal(note(), `${JUDGED_WHOLE} Dziś brakuje: krzesiwo 1, jagoda 4.`);
    await inAct(() => screen.update(propsWith({ flint: 1, berry: 6 })));
    assert.equal(note(), JUDGED_WHOLE);
  });
});

test("a result made with what the chest held says nothing of a komplet", async () => {
  await withPage(async (page) => {
    const props = propsWith({ berry: 2 }, false);
    const { judged } = await mount(page, props, false);
    await judge(page.root, judged);
    assert.equal(page.root.querySelector(".judging-whole"), null);
  });
});
