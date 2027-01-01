// The window „Zacznij od nowa” (D-402, D-507, D-44) drawn in React on jsdom through
// tests/view/page-document.mjs (D-264). The window gives its caller the scope to reset and sends
// nothing; every expected value is written out below, not computed by the code under test. Real
// events, the look and the focus ring are checked in the browser (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { sameOutings } from "../../dist/browser/view/start-anew-lines.js";
import { StartAnewWindow } from "../../dist/browser/view/start-anew-window.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";

/** Draws the window on the page of a case; `calls` collects what it hands its caller. */
async function drawn(
  doc,
  { copyUnsaved = false, journeyGoesOn = false, journeyUnsaved = false } = {},
) {
  const calls = [];
  const host = doc.createElement("div");
  doc.body.appendChild(host);
  const root = createRoot(host);
  await inAct(() =>
    root.render(
      createElement(StartAnewWindow, {
        copyUnsaved,
        journeyGoesOn,
        journeyUnsaved,
        onConfirm: (scope) => calls.push(["confirm", scope]),
        onBack: () => calls.push(["back"]),
      }),
    ),
  );
  return {
    host,
    calls,
    unmount: () => inAct(() => root.unmount()),
  };
}

/** A tick as a browser makes it: the box's own click, which the page answers inside act. */
const tick = (box) => inAct(() => box.click());

const boxes = (host) => [...host.querySelectorAll("input[type=checkbox]")];

/** The checkbox of a label, found by its visible text. */
function boxNamed(host, label) {
  const row = [...host.querySelectorAll("label")].find(
    (element) => element.textContent === label,
  );
  assert.ok(row, `the checkbox „${label}” is on the window`);
  return row.querySelector("input");
}

function buttonNamed(host, text) {
  const button = [...host.querySelectorAll("button")].find(
    (element) => element.textContent === text,
  );
  assert.ok(button, `the button „${text}” is on the window`);
  return button;
}

const fieldStates = (host) =>
  Object.fromEntries(
    ["Wszystko", "Postacie", "Skrzynka", "Mapy", "Odkrycia", "Programy"].map(
      (label) => [label, boxNamed(host, label).checked],
    ),
  );

test("the window names its fields in their order, and with nothing ticked it cannot confirm", async () => {
  // decision: D-402 "An account with the previous-save privilege has on the screen Programy the control „Zacznij od nowa”, which opens a window with the fields „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia” and „Programy” and the shortcut „Wszystko”"
  await withPage(async ({ document: doc }) => {
    const view = await drawn(doc);
    assert.deepEqual(
      boxes(view.host).map((box) => box.closest("label").textContent),
      ["Wszystko", "Postacie", "Skrzynka", "Mapy", "Odkrycia", "Programy"],
    );
    assert.deepEqual(fieldStates(view.host), {
      Wszystko: false,
      Postacie: false,
      Skrzynka: false,
      Mapy: false,
      Odkrycia: false,
      Programy: false,
    });
    assert.equal(buttonNamed(view.host, "Zacznij od nowa").disabled, true);
    await view.unmount();
  });
});

test("„Odkrycia” ticks and locks „Postacie”, says why, and confirms a scope with both fields", async () => {
  // decision: D-402 "An account with the previous-save privilege has on the screen Programy the control „Zacznij od nowa”, which opens a window with the fields „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia” and „Programy” and the shortcut „Wszystko”, which ticks all five and which all five ticked by hand equal; „Odkrycia” ticks and locks „Postacie”, and the window says why."
  await withPage(async ({ document: doc }) => {
    const view = await drawn(doc);
    await tick(boxNamed(view.host, "Odkrycia"));
    assert.equal(boxNamed(view.host, "Postacie").checked, true);
    assert.equal(boxNamed(view.host, "Postacie").disabled, true);
    assert.ok(
      view.host.textContent.includes(
        "Postacie znają umiejętności, które trzeba będzie odkryć od nowa.",
      ),
      "the window says why Postacie is locked",
    );
    await press(buttonNamed(view.host, "Zacznij od nowa"));
    assert.deepEqual(view.calls, [
      [
        "confirm",
        {
          characters: true,
          chest: false,
          maps: false,
          discoveries: true,
          programs: false,
        },
      ],
    ]);
    await view.unmount();
  });
});

test("„Wszystko” ticks every field, all five ticked by hand read as „Wszystko”, and a second press clears them", async () => {
  // decision: D-402 "An account with the previous-save privilege has on the screen Programy the control „Zacznij od nowa”, which opens a window with the fields „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia” and „Programy” and the shortcut „Wszystko”, which ticks all five and which all five ticked by hand equal"
  await withPage(async ({ document: doc }) => {
    const view = await drawn(doc);
    await tick(boxNamed(view.host, "Wszystko"));
    assert.deepEqual(fieldStates(view.host), {
      Wszystko: true,
      Postacie: true,
      Skrzynka: true,
      Mapy: true,
      Odkrycia: true,
      Programy: true,
    });
    await tick(boxNamed(view.host, "Wszystko"));
    assert.equal(boxNamed(view.host, "Programy").checked, false);
    for (const label of [
      "Postacie",
      "Skrzynka",
      "Mapy",
      "Odkrycia",
      "Programy",
    ])
      await tick(boxNamed(view.host, label));
    assert.equal(boxNamed(view.host, "Wszystko").checked, true);
    await view.unmount();
  });
});

test("before the confirmation the window says what vanishes, and the lines for the copy follow its unsaved changes", async () => {
  // decision: D-546 "A reset with „Mapy” or „Postacie” keeps such a copy too, unless „Programy” goes with it, which takes the copy with the programs, and the window of the reset says which of the two happens where there are unsaved changes."
  // decision: D-402 "The window says before the confirmation what vanishes, that the present game goes to the place of the previous save, from which it can be restored (D-544)"
  await withPage(async ({ document: doc }) => {
    const view = await drawn(doc, { copyUnsaved: true });
    const text = () => view.host.textContent;
    assert.ok(
      text().includes(
        "Obecna gra trafi na miejsce poprzedniego zapisu i da się ją z niego przywrócić. Poprzedni zapis w tym miejscu zostanie zastąpiony.",
      ),
      "the present game, its restore and the replaced save are named",
    );
    await tick(boxNamed(view.host, "Mapy"));
    assert.ok(
      text().includes("Co nie zmieści się w skrzynce, przepadnie."),
      "Mapy alone loses what does not fit in the chest",
    );
    assert.ok(
      text().includes(
        "Niezapisane zmiany z wyprawy zostaną zachowane jako osobny program.",
      ),
      "Mapy with unsaved changes keeps them as a program",
    );
    assert.ok(!text().includes("Plecaki przepadną."));
    await tick(boxNamed(view.host, "Skrzynka"));
    assert.ok(
      text().includes("Plecaki przepadną."),
      "Mapy with Skrzynka loses the backpacks",
    );
    assert.ok(!text().includes("Co nie zmieści się w skrzynce, przepadnie."));
    await tick(boxNamed(view.host, "Programy"));
    assert.ok(
      text().includes(
        "Niezapisane zmiany z wyprawy przepadną razem z programami.",
      ),
      "Programy loses the unsaved changes with the programs",
    );
    assert.ok(!text().includes("zostaną zachowane jako osobny program."));
    await view.unmount();
  });
});

// Catches a journey that ends unannounced, and an end announced where the journey stays or has ended already.
test("the window says that a journey going on will end where a field closes it, and what becomes of its unsaved changes", async () => {
  // decision: D-1451 "Where „Mapy” or „Postacie” is ticked and a journey goes on, the window says „Trwająca podróż się zakończy.”, and of the unsaved changes of its copy, one that ended included, it says what it says of those of a map run, with „podróży” in place of „wyprawy”."
  const ends = "Trwająca podróż się zakończy.";
  const stays =
    "Niezapisane zmiany z podróży zostaną zachowane jako osobny program.";
  const goes = "Niezapisane zmiany z podróży przepadną razem z programami.";
  await withPage(async ({ document: doc }) => {
    const going = await drawn(doc, {
      journeyGoesOn: true,
      journeyUnsaved: true,
    });
    const text = () => going.host.textContent;
    for (const label of ["Skrzynka", "Programy"])
      await tick(boxNamed(going.host, label));
    assert.ok(!text().includes("podróży"), "these two leave the journey");
    assert.ok(!text().includes(ends), "these two leave the journey going on");
    for (const label of ["Skrzynka", "Programy"])
      await tick(boxNamed(going.host, label));
    for (const label of ["Mapy", "Postacie", "Odkrycia"]) {
      await tick(boxNamed(going.host, label));
      assert.ok(text().includes(ends), label);
      assert.ok(text().includes(stays), label);
      assert.ok(!text().includes("z wyprawy"), label);
      await tick(boxNamed(going.host, "Programy"));
      assert.ok(text().includes(goes), label);
      await tick(boxNamed(going.host, "Programy"));
      await tick(boxNamed(going.host, label));
      if (label === "Odkrycia") continue;
      assert.ok(!text().includes(ends), `${label} unticked`);
    }
    await going.unmount();

    const ended = await drawn(doc, { journeyUnsaved: true });
    await tick(boxNamed(ended.host, "Mapy"));
    assert.ok(!ended.host.textContent.includes(ends), "it has ended already");
    assert.ok(ended.host.textContent.includes(stays));
    await ended.unmount();
  });
});

// Catches a warning of a loss that does not happen, and one that promises a chest the reset never fills.
test("the lines for the copy and the chest follow whether the run ends and whether the backpack goes with the characters", async () => {
  // decision: D-546 "A reset with „Mapy” or „Postacie” keeps such a copy too, unless „Programy” goes with it, which takes the copy with the programs, and the window of the reset says which of the two happens where there are unsaved changes."
  // decision: D-402 "„Postacie” takes the characters with their practice, branches, gear and loops and the manual map run with its backpack, and brings the resurrection back in full; „Skrzynka” empties the chest and leaves worn gear, the map run and the loops; „Mapy” leaves open the maps a new game opens, makes the characters forget which maps they completed and closes the map run and the loops as D-546 gives; „Odkrycia” brings the Understanding back to that of a new game; „Programy” leaves one empty map program, the map run and the loops going on with their copies."
  await withPage(async ({ document: doc }) => {
    const view = await drawn(doc, { copyUnsaved: true });
    const text = () => view.host.textContent;
    const copyGoes =
      "Niezapisane zmiany z wyprawy przepadną razem z programami.";
    const overflow = "Co nie zmieści się w skrzynce, przepadnie.";
    await tick(boxNamed(view.host, "Programy"));
    assert.ok(
      !text().includes(copyGoes),
      "Programy alone leaves the run its copy",
    );
    await tick(boxNamed(view.host, "Skrzynka"));
    assert.ok(!text().includes(copyGoes), "Skrzynka with Programy ends no run");
    await tick(boxNamed(view.host, "Skrzynka"));
    await tick(boxNamed(view.host, "Postacie"));
    assert.ok(text().includes(copyGoes), "Postacie ends the run");
    await tick(boxNamed(view.host, "Programy"));
    assert.ok(
      text().includes(
        "Niezapisane zmiany z wyprawy zostaną zachowane jako osobny program.",
      ),
      "Postacie without Programy keeps the unsaved changes",
    );
    await tick(boxNamed(view.host, "Mapy"));
    assert.ok(
      !text().includes(overflow),
      "with Postacie the whole backpack goes",
    );
    await view.unmount();
  });
});

test("the line of „Mapy” says that a first completion gives practice again", async () => {
  await withPage(async ({ document: doc }) => {
    const view = await drawn(doc);
    assert.ok(
      view.host.textContent.includes(
        "postacie zapominają, które mapy przeszły, więc pierwsze przejście znów daje wprawę.",
      ),
    );
    await view.unmount();
  });
});

test("without unsaved changes in the copy the window names no copy", async () => {
  await withPage(async ({ document: doc }) => {
    const view = await drawn(doc, { copyUnsaved: false });
    await tick(boxNamed(view.host, "Mapy"));
    await tick(boxNamed(view.host, "Postacie"));
    assert.ok(
      !view.host.textContent.includes("Niezapisane zmiany"),
      "no unsaved changes are named with no unsaved changes",
    );
    await view.unmount();
  });
});

test("the dialog is named by its title, takes the focus, closes by Escape and by „Wróć”, and confirms by a destructive button", async () => {
  // decision: D-507 "The buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od nowa” (D-402), in the window it opens too"
  await withPage(async ({ document: doc }) => {
    const view = await drawn(doc);
    const dialog = view.host.querySelector("[role=dialog]");
    assert.ok(dialog, "the window is a dialog");
    assert.equal(
      dialog.getAttribute("aria-labelledby"),
      view.host.querySelector("h2").id,
    );
    assert.equal(dialog.textContent.includes("Zacznij od nowa"), true);
    assert.equal(
      view.host.ownerDocument.activeElement,
      dialog,
      "the window takes the focus when it opens",
    );
    assert.equal(
      buttonNamed(view.host, "Zacznij od nowa").classList.contains(
        "destructive",
      ),
      true,
    );
    assert.equal(
      buttonNamed(view.host, "Wróć").classList.contains("destructive"),
      false,
    );
    await inAct(() =>
      dialog.dispatchEvent(
        new view.host.ownerDocument.defaultView.KeyboardEvent("keydown", {
          key: "Escape",
          bubbles: true,
          cancelable: true,
        }),
      ),
    );
    await press(buttonNamed(view.host, "Wróć"));
    assert.deepEqual(view.calls, [["back"], ["back"]]);
    await view.unmount();
  });
});

// Catches a title, a sentence of what vanishes or a button that scrolls away with the fields, and a field or the note
// left outside the part that scrolls, where the window would again be taller than the screen.
test("the fields and the note stand in the one part that scrolls, and the title, the red sentences and the buttons outside it", async () => {
  await withPage(async ({ document: doc }) => {
    const style = doc.createElement("style");
    style.textContent = gameStylesheetText();
    doc.head.append(style);
    const view = await drawn(doc);
    await tick(boxNamed(view.host, "Odkrycia"));
    const dialog = view.host.querySelector("[role=dialog]");
    const scrolling = [...dialog.querySelectorAll("*")].filter(
      (element) =>
        doc.defaultView.getComputedStyle(element).overflowY === "auto",
    );
    assert.equal(scrolling.length, 1, "one part scrolls");
    const [body] = scrolling;
    assert.equal(
      body.querySelectorAll("input[type=checkbox]").length,
      6,
      "every field scrolls",
    );
    assert.ok(body.querySelector(".start-anew-note"), "the note scrolls");
    for (const staying of [
      dialog.querySelector("h2"),
      dialog.querySelector(".start-anew-consequence"),
      buttonNamed(dialog, "Zacznij od nowa"),
      buttonNamed(dialog, "Wróć"),
    ])
      assert.equal(body.contains(staying), false, staying.textContent);
    await view.unmount();
  });
});

// Catches a window with no limit of its height, or one limited to more than the screen, in either layout.
test("the window is no higher than the screen less 8 px at each edge, on the phone the screen under the browser's bars", () => {
  const heights = [
    ...gameStylesheetText().matchAll(
      /\.start-anew \{[^}]*?max-height: ([^;]+);/g,
    ),
  ].map((match) => match[1]);
  assert.deepEqual(heights, [
    "calc(100vh - 2 * var(--space-s))",
    "calc(100svh - 2 * var(--space-s))",
  ]);
});

// Catches a window that opens partly out of the screen, or that grows out of it when a tick adds a sentence, so that
// the player has to scroll to its buttons.
test("the window is brought whole into the screen when it opens and after each change of the fields", async () => {
  await withPage(async ({ window, document: doc }) => {
    const scrolled = [];
    window.Element.prototype.scrollIntoView = function scrollIntoView(options) {
      scrolled.push([this.getAttribute("role"), options]);
    };
    const view = await drawn(doc);
    assert.deepEqual(scrolled, [["dialog", { block: "nearest" }]]);
    await tick(boxNamed(view.host, "Mapy"));
    assert.deepEqual(scrolled.slice(1), [["dialog", { block: "nearest" }]]);
    await view.unmount();
  });
});

// Catches an open window that keeps the sentences of an outing which has changed since (D-1451).
test("the outings of the window are the same only when each of its facts is", () => {
  const facts = {
    copyUnsaved: false,
    journeyGoesOn: false,
    journeyUnsaved: false,
  };
  assert.equal(sameOutings(facts, { ...facts }), true);
  for (const fact of Object.keys(facts))
    assert.equal(sameOutings(facts, { ...facts, [fact]: true }), false, fact);
});
