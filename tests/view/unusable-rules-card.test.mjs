// What the page of a map says before the entry about the rules of the program the picked character will not
// carry out there (D-1020, D-329): the words of the sentence, of each kind of line and of the note, where the card
// „Wyślij na wyprawę” draws them and the note of the bar of the phone, on jsdom through
// tests/view/page-document.mjs (D-264). Which rules those are is tests/sim/unusable-rules.test.mjs's; where the
// lines lie in a real window is the browser check's (D-88).
import { assert, press, withPage } from "./page-document.mjs";
import { mountPage, propsOf } from "./map-page-setup.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createCharacter } from "../../dist/browser/sim/game.js";
import {
  unusableLead,
  unusableLineText,
  unusableNote,
} from "../../dist/browser/view/unusable-rule-words.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const CAMPFIRE = { kind: "lightCampfire" };
const FLINT_FIRE = { kind: "flintCampfire" };
const LANTERN_FIRE = { kind: "lanternCampfire" };

/** A program of one rule group under „Zawsze” with a rule for each of `actions`. */
const programOf = (...actions) => ({
  tripPlan: { take: [], bring: [] },
  groups: [
    {
      id: 1,
      name: "Grupa 1",
      condition: ALWAYS,
      rules: actions.map((action, index) => ({
        id: index + 1,
        condition: ALWAYS,
        action,
      })),
    },
  ],
  nextGroupId: 2,
  nextRuleId: actions.length + 1,
});

/** The page of Las for the craftsman Ala, who is picked, and the mage Bob, both with the program of `actions`. */
function propsFor(...actions) {
  let state = withEdgeSolved(newKnowingGame());
  state = createCharacter(state, "Ala", "craftsman").state;
  state = createCharacter(state, "Bob", "elementalMage").state;
  const [saved] = state.programs;
  return {
    ...propsOf("forest"),
    state: {
      ...state,
      programs: [{ ...saved, program: programOf(...actions) }],
    },
  };
}

const EXPLORE = { kind: "explore" };
const OF_THE_MAGE = [CAMPFIRE, { kind: "spark" }, { kind: "wrap" }, EXPLORE];
const LINES = [
  "Zapal — ognisko → Skrzesaj — ognisko, potrzebne krzesiwo, albo Rozpal latarenką — ognisko, potrzebna latarenka",
  "Iskra — robi to mag",
  "Otul — robi to mag",
];

const textsOf = (root, selector) =>
  [...root.querySelectorAll(selector)].map((each) => each.textContent);

const pickTile = (root, name) =>
  press(
    [...root.querySelectorAll(".send-card .pick-tile")].find(
      (tile) => tile.querySelector(".pick-cell-name").textContent === name,
    ),
  );

test("the sentence and the note count the rules, with „reguły” after one rule alone", () => {
  const note = (count, total) => unusableNote({ count, total, lines: [] });
  assert.equal(note(3, 17), "nie wykona 3 z 17 reguł");
  assert.equal(note(1, 1), "nie wykona 1 z 1 reguły");
  assert.equal(note(1, 2), "nie wykona 1 z 2 reguł");
  assert.equal(note(2, 21), "nie wykona 2 z 21 reguł");
  assert.equal(
    unusableLead("Ala", { count: 1, total: 1, lines: [] }),
    "Ala nie wykona 1 z 1 reguły tego programu:",
  );
});

test("a line begins with the action and its target, the condition, a former name or the name of the rule group", () => {
  const line = (of, rest) => unusableLineText({ of, substitutes: [], ...rest });
  const reason = "gałąź niewykupiona";
  assert.equal(
    line("action", { action: { kind: "patrol", resource: "stick" }, reason }),
    "Obchód — Patyk — gałąź niewykupiona",
  );
  assert.equal(
    line("condition", {
      condition: { kind: "attackPossibleWithin", value: 40 },
      reason,
    }),
    "Czas do możliwej napaści poniżej 40 min — gałąź niewykupiona",
  );
  assert.equal(
    line("group", { name: "Walka", reason }),
    "Grupa „Walka” — gałąź niewykupiona",
  );
  const gone = "nie działa w tej wersji: Rzuć kamieniem";
  assert.equal(
    line("action", { action: { gone: "Rzuć kamieniem" }, reason: gone }),
    `Rzuć kamieniem — ${gone}`,
  );
  assert.equal(
    line("condition", { condition: { gone: "Rzuć kamieniem" }, reason: gone }),
    `Rzuć kamieniem — ${gone}`,
  );
});

test("a line with a lighting that stands in gives it with what it needs, and no reason", () => {
  // decision: D-1020 "A lighting of a campfire or of an item that another archetype does stands with the lightings the character does in its place, discovered or not, each with the item it needs, and a line that gives such a lighting gives no reason."
  const line = (action, ...substitutes) =>
    unusableLineText({
      of: "action",
      action,
      reason: "robi to mag",
      substitutes,
    });
  const flint = { action: FLINT_FIRE, needs: "flint" };
  const lantern = { action: LANTERN_FIRE, needs: "lantern" };
  assert.equal(line(CAMPFIRE, flint, lantern), LINES[0]);
  assert.equal(
    line(FLINT_FIRE, { action: CAMPFIRE, needs: null }),
    "Skrzesaj — ognisko → Zapal — ognisko",
  );
  assert.equal(
    line(
      { kind: "lightItem", item: "stick" },
      { action: { kind: "flintItem", item: "stick" }, needs: "flint" },
    ),
    "Zapal — Patyk → Skrzesaj — Patyk, potrzebne krzesiwo",
  );
});

// Catches a card that says nothing before the entry, one whose lines stand before „Wejdzie: …” or another warning
// or after the button, and one that keeps the lines of the character picked before.
test("the card lists the rules after „Wejdzie: …” and the warnings and before the button, for the picked character, and the bar counts them under the program", async () => {
  // decision: D-1020 "The card „Wyślij na wyprawę” (D-329) gives, before the entry, every rule of the picked program that the picked character is certain not to carry out on the map"
  // decision: D-329 "The card „Wyślij na wyprawę”, framed in `accent`, stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, and holds from the top a tile for each character in the order of D-54, with its picture, its name, the line of where it is and of its resurrection (D-217) and at its right the round mark of the pick, then the list of the program the picked character enters with (D-170), beside it the judging remembered for that program (D-440), „Wejdzie: …” in `text-secondary` always, „Wejdzie: nic” included, the warnings of D-188 and D-327, the rules of the program the character will not carry out (D-1020), the main button"
  // decision: D-329 "In the phone layout the card stands last on the page, in its flow, and a bar pinned at the bottom of the screen stands on the page at all times, with the name and the program of the picked character, under the program in `warning` how many of its rules the character will not carry out there (D-1020)"
  await withLaidMap("forest", { keepsOut: ["stone"] }, () =>
    withPage(async (page) => {
      const props = propsFor(...OF_THE_MAGE);
      const [saved] = props.state.programs;
      saved.program.tripPlan = {
        take: [{ item: "stone", count: 1 }],
        bring: [],
      };
      await mountPage(page, props);
      const { root } = page;
      assert.deepEqual(textsOf(root, ".send-card-unusable p"), [
        "Ala nie wykona 3 z 4 reguł tego programu:",
      ]);
      assert.deepEqual(textsOf(root, ".send-card-unusable li"), LINES);
      const kinds = [...root.querySelector(".send-card").children].map(
        (child) => child.className.split(" ")[0],
      );
      const at = kinds.indexOf("send-card-unusable");
      assert.deepEqual(kinds.slice(at - 2, at + 2), [
        "send-card-enters",
        "trip-warning",
        "send-card-unusable",
        "send-card-enter",
      ]);
      const info = root.querySelector(".maps-phone-bar-info");
      assert.deepEqual(
        [...info.children].map((child) => child.textContent),
        ["Ala", saved.name, "nie wykona 3 z 4 reguł"],
      );
      const button = root.querySelector(".send-card-enter button");
      assert.equal(button.disabled, false, "the entry stays open");
      await pickTile(root, "Bob");
      assert.equal(root.querySelector(".send-card-unusable"), null);
      assert.equal(root.querySelector(".maps-phone-bar-unusable"), null);
    }),
  );
});

// Catches lines or a note left on the page of a character that is not picked.
test("with no character to pick neither the card nor the bar says anything of the rules", async () => {
  // decision: D-329 "Where no character takes a pick, or the team has none, the card holds no pick, no list of the program and none of the lines of a picked character — „Wejdzie: …”, the rules it will not carry out"
  const props = propsFor(...OF_THE_MAGE);
  const loop = {
    runNumber: 3,
    completed: 2,
    run: { mapId: "forest", minute: 212 },
  };
  const shown = async (state) => {
    let found = null;
    await withPage(async (page) => {
      await mountPage(page, { ...props, state });
      found = page.root.querySelectorAll(
        ".send-card-unusable, .maps-phone-bar-unusable",
      ).length;
    });
    return found;
  };
  assert.equal(await shown(props.state), 2, "precondition: both stand");
  assert.equal(await shown({ ...props.state, loops: { 1: loop, 2: loop } }), 0);
});

test("the lines of the card and the note of the bar stand in warning", () => {
  for (const selector of ["send-card-unusable", "maps-phone-bar-unusable"])
    assert.match(
      gameStylesheetText(),
      new RegExp(`\\.${selector}\\s*\\{[^}]*color:\\s*var\\(--warning\\)`),
      selector,
    );
});
