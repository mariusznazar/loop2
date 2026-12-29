// The tree „Praca przy piecu” on the screen Postać (D-995, D-199): the tiers and tiles of its five
// branches with what the next rank changes, and the row of the tree, which the craftsman has after
// „Wydobycie” and the mage does not have. The expected values are written out from the decisions and
// the data.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import {
  branchTiers,
  treeRow,
} from "../../dist/browser/view/character-skills.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
import { branchWords } from "./branch-words.mjs";

const craftsman = (ranks = {}, practice = 0) => ({
  ...createCharacter(newKnowingGame(), "Ola", "craftsman").state.team
    .characters[0],
  skills: { furnaceWork: { practice, ranks } },
});

// Catches a branch missing or out of its tier, a tier reached one level early or late, and a value of
// „Hartowanie” that does not count the bought rank. 20 practice is level 4, so three points, one spent,
// and the tier of level 5 is not reached.
test("the tree of a craftsman with one rank of „Hartowanie” holds its five branches in the tiers of levels 1, 3, 4 and 5", () => {
  // decision: D-995 "„Praca przy piecu”, a character skill among the predispositions of the craftsman alone that grows as D-479 gives, has a tree of its own, whose levels D-495 gives and whose tiers D-496 gives."
  const smith = craftsman({ tempering: 1 }, 20);
  assert.deepEqual(treeRow(smith, "furnaceWork", {}), {
    name: "Praca przy piecu",
    level: "poziom 4",
    share: 20 / 32,
    amount: "20 / 32",
    points: "2 pkt",
    waiting: null,
  });
  assert.deepEqual(
    branchTiers(smith, "furnaceWork").map((tier) => [
      tier.heading,
      tier.reached,
      tier.tiles.map((tile) => tile.card.name),
    ]),
    [
      ["od poziomu 1", true, ["Wprawne kucie", "Oszczędny ogień"]],
      ["od poziomu 3", true, ["Żar pod popiołem"]],
      ["od poziomu 4", true, ["Hartowanie"]],
      ["od poziomu 5", false, ["Przekucie"]],
    ],
  );
  assert.equal(
    branchWords(smith, "tempering"),
    "Hartowanie 1/2 — Miecz, żelazny kilof i napierśnik wytrzymują więcej — stopień dodaje ciosy albo użycia przy wytworzeniu · teraz 5 dodatkowych ciosów lub użyć → po kupnie 10 dodatkowych ciosów lub użyć · cena 2",
  );
});

// Catches another amount a rank, another price, a unit in another form, and a number at „Żar pod
// popiołem” or „Przekucie”, which give none.
test("the next rank of each branch of „Praca przy piecu” reads the values before and after, and „Żar pod popiołem” and „Przekucie” their price alone", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  // decision: D-995 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Wprawne kucie” −4 minutes of the making of the sword and of „Przekuj — miecz”, prices 1, 1, 2; „Oszczędny ogień” +5 minutes of burning from each piece of fuel put into a furnace, the 60 minutes of a lighting staying as they are, prices 1, 1; „Żar pod popiołem”, which opens „Rozdmuchaj — piec”, price 2; „Hartowanie” +5 blows that a sword withstands, added at its making (D-473), prices 1, 2; „Przekucie”, which opens „Przekuj — miecz”, price 3."
  const words = (id, ranks) =>
    ranks.map((rank) => branchWords(craftsman({ [id]: rank }), id));
  assert.deepEqual(words("deftForging", [0, 1, 2, 3]), [
    "Wprawne kucie 0/3 — Krótsze wytwarzanie i przekuwanie miecza, żelaznego kilofa i napierśnika · teraz 0 min skrócenia → po kupnie 4 min skrócenia · cena 1",
    "Wprawne kucie 1/3 — Krótsze wytwarzanie i przekuwanie miecza, żelaznego kilofa i napierśnika · teraz 4 min skrócenia → po kupnie 8 min skrócenia · cena 1",
    "Wprawne kucie 2/3 — Krótsze wytwarzanie i przekuwanie miecza, żelaznego kilofa i napierśnika · teraz 8 min skrócenia → po kupnie 12 min skrócenia · cena 2",
    "Wprawne kucie 3/3 — Krótsze wytwarzanie i przekuwanie miecza, żelaznego kilofa i napierśnika · teraz 12 min skrócenia",
  ]);
  assert.deepEqual(words("thriftyFire", [0, 1, 2]), [
    "Oszczędny ogień 0/2 — Dłuższe palenie każdego opału dołożonego do pieca · teraz 0 min dodatkowego palenia → po kupnie 5 min dodatkowego palenia · cena 1",
    "Oszczędny ogień 1/2 — Dłuższe palenie każdego opału dołożonego do pieca · teraz 5 min dodatkowego palenia → po kupnie 10 min dodatkowego palenia · cena 1",
    "Oszczędny ogień 2/2 — Dłuższe palenie każdego opału dołożonego do pieca · teraz 10 min dodatkowego palenia",
  ]);
  assert.deepEqual(words("embersUnderAsh", [0, 1]), [
    "Żar pod popiołem 0/1 — Rozpalanie wygasłego pieca od żaru, bez krzesiwa · cena 2",
    "Żar pod popiołem 1/1 — Rozpalanie wygasłego pieca od żaru, bez krzesiwa",
  ]);
  assert.deepEqual(words("tempering", [0, 2]), [
    "Hartowanie 0/2 — Miecz, żelazny kilof i napierśnik wytrzymują więcej — stopień dodaje ciosy albo użycia przy wytworzeniu · teraz 0 dodatkowych ciosów lub użyć → po kupnie 5 dodatkowych ciosów lub użyć · cena 1",
    "Hartowanie 2/2 — Miecz, żelazny kilof i napierśnik wytrzymują więcej — stopień dodaje ciosy albo użycia przy wytworzeniu · teraz 10 dodatkowych ciosów lub użyć",
  ]);
  assert.deepEqual(words("reforging", [0, 1]), [
    "Przekucie 0/1 — Przekuwanie mocno zużytego miecza, żelaznego kilofa albo napierśnika z plecaka z powrotem w rudę · cena 3",
    "Przekucie 1/1 — Przekuwanie mocno zużytego miecza, żelaznego kilofa albo napierśnika z plecaka z powrotem w rudę",
  ]);
});

/** The names of the trees in the rows of the tab „Umiejętności” of the character of `archetype`. */
async function treeNames(archetype) {
  const state = createCharacter(newKnowingGame(), "Ola", archetype).state;
  const knowing = {
    ...state,
    understanding: {
      ...state.understanding,
      // Listed against the order of the data, which is the order of the rows.
      trees: ["furnaceWork", "extraction", "kicking"],
    },
  };
  let names;
  await withPage(async (page) => {
    await inAct(() => {
      const screen = createCharacterScreen({
        onBuy: () => {},
        onStop: () => {},
        onTakeBack: () => {},
        props: { state: knowing, nowMs: 1_800_000_000_000, characterId: 1 },
      });
      page.root.append(screen.element);
    });
    const tab = [...page.root.querySelectorAll("button")].find((button) =>
      button.textContent.startsWith("Umiejętności"),
    );
    await press(tab);
    names = [...page.root.querySelectorAll(".character-tree-name")].map(
      (name) => name.textContent,
    );
  });
  return names;
}

// Catches the tree shown to the mage, missing from the craftsman, or standing before „Wydobycie”.
test("the screen Postać shows the craftsman, and no mage, the tree „Praca przy piecu” after „Wydobycie”", async () => {
  // decision: D-995 "„Praca przy piecu”, a character skill among the predispositions of the craftsman alone that grows as D-479 gives, has a tree of its own, whose levels D-495 gives and whose tiers D-496 gives."
  assert.deepEqual(await treeNames("craftsman"), [
    "Kopanie",
    "Wydobycie",
    "Praca przy piecu",
  ]);
  // A tree of both archetypes shows that the rows of the mage are drawn.
  assert.deepEqual(await treeNames("elementalMage"), ["Kopanie"]);
});
