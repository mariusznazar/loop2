// What the card „Wyślij na wyprawę” of the page of a map and the bar of the phone say and do while the program
// of the picked character holds „Czekaj na komplet” and the chest is short of its whole set (D-179, D-1021),
// on jsdom through tests/view/page-document.mjs (D-264). What the set is and what is missing of it is the
// simulation's; where the lines lie in a real window is the browser check's (D-88).
import { assert, withPage } from "./page-document.mjs";
import { mountPage, propsOf } from "./map-page-setup.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";

/** The page of Las for Ala, whose program takes a flint and six berries from a chest that holds `pieces`. */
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
  return {
    ...props,
    state: {
      ...props.state,
      programs: [{ ...saved, program }],
      team: { ...props.state.team, chest: { pieces } },
    },
  };
}

/** The main button of the card and „Wejdź →” of the bar, each with the element it is described by. */
function entries(root) {
  return [".send-card-enter button", ".maps-phone-bar button"].map(
    (selector) => {
      const button = root.querySelector(selector);
      const id = button.getAttribute("aria-describedby");
      const described =
        id === null ? null : root.ownerDocument.getElementById(id);
      return { button, described };
    },
  );
}

const shown = async (props, check) =>
  withPage(async (page) => {
    await mountPage(page, props);
    check(page.root);
  });

// Catches a button that stays on, a sentence that is not tied to its button or stands elsewhere than right
// under it, and „Wejdzie: …” standing beside what is missing.
test("with one thing missing both buttons are off and each is described by the sentence of what is missing", async () => {
  // decision: D-1021 "„Wejdzie: …” does not stand then"
  // decision: D-179 "A character whose earning loop waits so works at the camp by its camp program, and the button of a manual entry says what is missing in place of letting the character in."
  // decision: D-1021 "While the program of the picked character holds „Czekaj na komplet” and the chest does not hold its whole set (D-179), „Wejdź jako {imię} →” and „Wejdź →” of the bar of the phone stand inactive"
  await shown(propsWith({ flint: 1, berry: 2 }), (root) => {
    const [card, bar] = entries(root);
    for (const { button, described } of [card, bar]) {
      assert.equal(button.disabled, true);
      assert.equal(described?.textContent, "Brakuje do kompletu: jagoda 4.");
    }
    assert.equal(card.button.nextElementSibling, card.described);
    assert.equal(
      root.querySelector(".maps-phone-bar").contains(bar.described),
      true,
    );
    assert.equal(root.querySelector(".send-card-enters"), null);
  });
});

test("the sentence names each thing the chest is short of, in the order of the list", async () => {
  await shown(propsWith({}), (root) => {
    for (const { described } of entries(root))
      assert.equal(
        described?.textContent,
        "Brakuje do kompletu: krzesiwo 1, jagoda 6.",
      );
  });
});

// Catches a button held off, or a sentence kept, once nothing is waited for.
test("with the whole set there, or without the switch, the buttons work and „Wejdzie: …” stands", async () => {
  const cases = [
    [propsWith({ flint: 1, berry: 6 }), "Wejdzie: krzesiwo 1, jagoda 6"],
    [propsWith({ flint: 1, berry: 2 }, false), "Wejdzie: krzesiwo 1, jagoda 2"],
  ];
  for (const [props, enters] of cases)
    await shown(props, (root) => {
      for (const { button, described } of entries(root)) {
        assert.equal(button.disabled, false);
        assert.equal(described, null);
      }
      assert.equal(root.querySelector(".send-card-enters").textContent, enters);
      assert.doesNotMatch(root.textContent, /Brakuje do kompletu/);
    });
});

test("the sentence of what is missing stands in text-secondary in the card and in the bar", () => {
  // decision: D-1021 "While the program of the picked character holds „Czekaj na komplet” and the chest does not hold its whole set (D-179), „Wejdź jako {imię} →” and „Wejdź →” of the bar of the phone stand inactive, and „Brakuje do kompletu: krzesiwo 1, jagoda 6.” stands in `text-secondary`"
  const styles = gameStylesheetText();
  for (const name of ["send-card-missing", "maps-phone-bar-missing"])
    assert.match(
      styles,
      new RegExp(
        `\\.${name}\\b[^{}]*\\{[^}]*color:\\s*var\\(--text-secondary\\)`,
      ),
      name,
    );
});
