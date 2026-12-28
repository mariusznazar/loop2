// The drawings page on jsdom (D-600, D-264): what the page lists, how a variant and a gap stand in a row,
// how the map and the streak reach the rows, the credits at the foot, and the one sentence that takes
// every drawing away for each cause. The page runs with a stage that records what it is
// given and with a canvas whose pen records each copy; the drawings themselves are seen in a browser.
import {
  assert,
  fire,
  inAct,
  press,
  settle,
  withPage,
} from "./page-document.mjs";
import { test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import { DRAWINGS_MODULES } from "./drawings-modules.mjs";
import { sceneSurroundings } from "./scene-surroundings-fixture.mjs";

const { createDrawingsPage } = await import(
  new URL("drawings/drawings-page.js", DRAWINGS_MODULES)
);
const { createNoVariantsPage } = await import(
  new URL("drawings/drawings-foot.js", DRAWINGS_MODULES)
);
const { GAME_DRAWINGS } = await import(
  new URL("drawings/drawings-list.js", DRAWINGS_MODULES)
);
const CANNOT = "Rysunków nie da się teraz pokazać.";
const NO_LIST = "Nie udało się wczytać listy rysunków.";
const LICENCE_LINK = "Treść licencji biblioteki three.js";
const MAGE = "elementalMage";
const MAGE_SHEETS = GAME_DRAWINGS.characters[MAGE];
// The map the data give first, which the page opens on, then one of the forest and one of the ravine,
// the kinds of place the cases tell apart.
const OPENING_MAP = "forestEdge";
const FIRST_MAP = "forest";
const SECOND_MAP = "forestRavine";
/** The landscape of a map as the data name it by its kind and its layout. */
const landscapeOf = (id) => {
  const { kind, layout } = GAME_DRAWINGS.maps[id];
  return {
    kind: GAME_DRAWINGS.kinds[kind],
    layout: GAME_DRAWINGS.layouts[layout],
  };
};

/** The hour of a map as the data name it. */
const hourOf = (id) => {
  const { time, weather } = GAME_DRAWINGS.maps[id];
  return { time, weather };
};

/** A variant of `identifier` with a file for each part of its sheets, but for the parts `without` names. */
function variantOf(kind, identifier, label, sheets, without = []) {
  return {
    kind,
    identifier,
    label,
    files: Object.keys(sheets)
      .filter((part) => !without.includes(part))
      .map((part) => ({
        part,
        address: `sprite-variants/${kind}/${identifier}/${label}/${part}.png`,
        width: 64,
        height: 64,
        frames: 1,
      })),
  };
}

/**
 * A stand-in browser: contexts of WebGL that the case can take away, stages that record what they are
 * given and tell the page what the case makes them tell, and a pen on each page canvas that records the
 * copies made onto it, with the landscape and the streak of the stage that drew them last.
 */
function fakeBrowser({ noContext = false, noStage = false } = {}) {
  const stages = [];
  const copies = [];
  let latest = { landscape: null, hour: null, warmth: null };
  const context = { isContextLost: () => false, getExtension: () => null };
  return {
    stages,
    copies,
    createCanvas: () => ({
      width: 0,
      height: 0,
      addEventListener() {},
      getContext: (kind) => (kind === "webgl2" && !noContext ? context : null),
    }),
    openStage(parts) {
      if (noStage) return null;
      const stage = {
        landscape: parts.landscape,
        released: false,
        draw(shown, size) {
          parts.canvas.width = size.width;
          parts.canvas.height = size.height;
          latest = {
            landscape: parts.landscape,
            hour: parts.look.hour,
            warmth: shown.strengths.warmth,
            things: shown.things,
          };
        },
        release() {
          stage.released = true;
        },
        lose: () => parts.onLost(),
        regain: () => parts.onRegained(),
        fail: () => parts.onFailed(new Error("the stage failed")),
      };
      stages.push(stage);
      return stage;
    },
    /** Gives each canvas of the page a pen that records the copy, as the page draws its cells. */
    penOn(window) {
      window.HTMLCanvasElement.prototype.getContext = function getContext(
        kind,
      ) {
        if (kind !== "2d") return null;
        const canvas = this;
        return {
          imageSmoothingEnabled: true,
          drawImage() {
            copies.push({ canvas, ...latest });
          },
        };
      };
    },
  };
}

/** The last copy made onto each canvas of the page. */
function lastCopies(browser) {
  const last = new Map();
  for (const copy of browser.copies) last.set(copy.canvas, copy);
  return last;
}

/**
 * Runs `body` and returns the lines the page wrote to the console, each of which must be the page's own
 * `drawings-not-drawn` line: the harness fails a case on any other report.
 */
async function reports(body) {
  const { error } = console;
  const lines = [];
  console.error = (...values) =>
    lines.push(values.filter((value) => typeof value === "string").join(" "));
  try {
    await body();
  } finally {
    console.error = error;
  }
  for (const line of lines)
    assert.match(line, /^drawings-not-drawn kind=\S+ code=\S+ place=/, line);
  return lines;
}

/** Mounts the page into the body of the case and lets its pictures load and its drawings come. */
async function mount(
  root,
  browser,
  { data = GAME_DRAWINGS, variants = [], loadPicture } = {},
) {
  const deps = {
    ...sceneSurroundings({
      readLook: (hour) => ({
        hour: hour && { time: hour.time, weather: hour.weather },
        moving: null,
      }),
    }),
    // Every canvas that the page gives the unit is in sight at once.
    watchSight: (told) => ({
      add: (canvas) => told(new Map([[canvas, true]])),
      remove() {},
      end() {},
    }),
    createCanvas: browser.createCanvas,
    openStage: browser.openStage,
    loadPicture: loadPicture ?? (async (address) => ({ src: address })),
  };
  let page;
  await inAct(() => {
    page = createDrawingsPage(deps, data, variants);
    root.append(page.element);
  });
  for (let round = 0; round < 5; round += 1) await settle();
  return page;
}

const sections = (document) => [...document.querySelectorAll(".drawing-group")];

const groupNamed = (document, heading) => {
  const group = sections(document).find(
    (each) => each.querySelector(".group-heading")?.textContent === heading,
  );
  assert.ok(group, `no group named ${heading}`);
  return group;
};

const rowNamed = (group, label) => {
  const row = [...group.querySelectorAll(".drawing-row")].find(
    (each) => each.querySelector("h4")?.textContent === label,
  );
  assert.ok(row, `no row named ${label}`);
  return row;
};

const cellsOf = (row) => [...row.querySelectorAll("figure.drawing-cell")];
const labelOf = (cell) => cell.querySelector("figcaption").textContent;

/** The foot of the page: the link to the licence of three.js, which every state of the page keeps. */
const footOf = (document) =>
  [...document.querySelectorAll("a")].find(
    (link) => link.textContent === LICENCE_LINK,
  );

/** Holds the page's state while nothing drawn is shown: one sentence, every section hidden, the foot kept. */
function assertCannotShow(document) {
  const sentences = [...document.querySelectorAll(".drawings-cannot")];
  assert.equal(sentences.length, 1, "one sentence in place of the drawings");
  assert.equal(sentences[0].textContent, CANNOT);
  const drawn = [...document.querySelectorAll(".drawings-section")];
  assert.ok(drawn.length > 0, "the sections are kept while hidden");
  for (const section of drawn)
    assert.ok(section.hidden, "a section of drawings is hidden");
  assert.ok(footOf(document), "the foot stays");
}

test("the page lists the groups and rows of the data, the invented character and thing too", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser();
    browser.penOn(window);
    const [anyProp] = Object.values(GAME_DRAWINGS.props);
    const data = {
      ...GAME_DRAWINGS,
      characters: { ...GAME_DRAWINGS.characters, baker: MAGE_SHEETS },
      figures: { ...GAME_DRAWINGS.figures, baker: GAME_DRAWINGS.figures[MAGE] },
      layers: { ...GAME_DRAWINGS.layers, baker: GAME_DRAWINGS.layers[MAGE] },
      names: {
        ...GAME_DRAWINGS.names,
        characters: {
          ...GAME_DRAWINGS.names.characters,
          baker: { name: "Piekarz zmyślony" },
        },
        resources: {
          ...GAME_DRAWINGS.names.resources,
          anvil: { name: "Kowadło zmyślone" },
        },
      },
      props: { ...GAME_DRAWINGS.props, anvil: anyProp },
    };
    await mount(root, browser, { data });

    assert.deepEqual(
      [...document.querySelectorAll(".drawings-section .section-heading")].map(
        (each) => each.textContent,
      ),
      ["Postacie", "Zwierzęta", "Rzeczy", "Tła"],
    );
    groupNamed(document, "Piekarz zmyślony");
    groupNamed(document, "Kowadło zmyślone");
    const figures = document.querySelectorAll("figure.drawing-cell");
    assert.ok(figures.length > 0, "the page draws cells");
    for (const figure of figures)
      assert.equal(
        [...figure.querySelectorAll("canvas[data-scale]")]
          .map((canvas) => canvas.dataset.scale)
          .join(","),
        "1,2",
        "each cell shows both sizes at once",
      );
  }));

test("two variants of a character stand in one row after the present drawing", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser();
    browser.penOn(window);
    const variants = [
      variantOf("characters", MAGE, "Wariant A", MAGE_SHEETS),
      variantOf("characters", MAGE, "Wariant B", MAGE_SHEETS),
    ];
    await mount(root, browser, { variants });

    const mage = groupNamed(
      document,
      GAME_DRAWINGS.names.characters[MAGE].name,
    );
    const idle = rowNamed(mage, "postój");
    assert.deepEqual(cellsOf(idle).map(labelOf), [
      "obecny",
      "Wariant A",
      "Wariant B",
    ]);
    for (const cell of cellsOf(idle))
      assert.equal(
        cell.querySelectorAll("canvas").length,
        2,
        "each cell draws",
      );
  }));

test("a variant that lacks a part shows a gap with its words and no picture", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser();
    browser.penOn(window);
    const variants = [
      variantOf("characters", MAGE, "Wariant A", MAGE_SHEETS),
      variantOf("characters", MAGE, "Wariant B", MAGE_SHEETS, ["run"]),
    ];
    await mount(root, browser, { variants });

    const mage = groupNamed(
      document,
      GAME_DRAWINGS.names.characters[MAGE].name,
    );
    const [gap] = cellsOf(rowNamed(mage, "bieg")).filter(
      (cell) => labelOf(cell) === "Wariant B",
    );
    assert.ok(gap, "the gap is in the row of the missing part");
    const words = [...gap.querySelectorAll(".drawing-gap")];
    assert.equal(words.length, 2, "one gap for each size");
    for (const word of words)
      assert.equal(word.textContent, "Brakuje: run.png");
    assert.equal(
      gap.querySelectorAll("canvas").length,
      0,
      "no picture in the gap",
    );
  }));

test("the map gives its landscape and light to every row but the backgrounds, and the streak reaches all of them", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser();
    browser.penOn(window);
    await mount(root, browser);

    const canvases = [...document.querySelectorAll("canvas[data-scale]")];
    const isBackground = (canvas) =>
      canvas.closest('section[data-kind="landscapes"]') !== null;
    const before = lastCopies(browser);
    assert.equal(
      before.size,
      canvases.length,
      "every canvas is drawn at the start",
    );
    for (const copy of before.values()) {
      assert.equal(copy.warmth, 0, "the streak starts at 0");
    }
    const { landscape } = before.get(
      canvases.find((canvas) => !isBackground(canvas)),
    );
    assert.equal(
      [...before]
        .filter(([canvas]) => !isBackground(canvas))
        .every(([, copy]) => copy.landscape === landscape),
      true,
      "one landscape stands under all of them",
    );
    assert.deepEqual(
      landscape,
      landscapeOf(OPENING_MAP),
      "the first map stands at the start",
    );
    assert.ok(
      [...before].every(
        ([canvas, copy]) =>
          isBackground(canvas) ||
          isDeepStrictEqual(copy.hour, hourOf(OPENING_MAP)),
      ),
      "its light stands at the start",
    );

    const select = document.querySelector("select.select-list");
    await inAct(() => {
      select.value = SECOND_MAP;
      fire(select, "change");
    });
    const afterMap = lastCopies(browser);
    for (const canvas of canvases) {
      if (isBackground(canvas)) {
        assert.equal(
          afterMap.get(canvas).landscape,
          before.get(canvas).landscape,
          "a background keeps its own map",
        );
        assert.deepEqual(
          afterMap.get(canvas).hour,
          before.get(canvas).hour,
          "a background keeps its own light",
        );
      } else {
        assert.deepEqual(
          afterMap.get(canvas).landscape,
          landscapeOf(SECOND_MAP),
          "a figure or thing takes the chosen map",
        );
        assert.deepEqual(
          afterMap.get(canvas).hour,
          hourOf(SECOND_MAP),
          "and its light",
        );
      }
    }

    const required = [...document.querySelectorAll("button")].find(
      (button) => button.textContent === "wymagana",
    );
    assert.ok(required, "the streak switch offers the required warmth");
    await press(required);
    const afterStreak = lastCopies(browser);
    for (const canvas of canvases) {
      assert.equal(
        afterStreak.get(canvas).warmth,
        1,
        "the streak reaches every row",
      );
      assert.equal(
        afterStreak.get(canvas).landscape,
        afterMap.get(canvas).landscape,
        "the streak keeps each map",
      );
    }
  }));

// Catches a choice that offers a map whose place is not drawn yet, or that offers one map for a kind.
test("the maps to choose from are those of the data whose kind and layout are drawn, in its order", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser();
    browser.penOn(window);
    const { maps } = GAME_DRAWINGS;
    const data = {
      ...GAME_DRAWINGS,
      maps: {
        second: { ...maps[SECOND_MAP], name: "Jar zmyślony" },
        noKind: { ...maps[FIRST_MAP], name: "Bez miejsca", kind: "fen" },
        noLayout: { ...maps[FIRST_MAP], name: "Bez układu", layout: "fen1" },
        first: { ...maps[FIRST_MAP], name: "Las zmyślony" },
        again: { ...maps[FIRST_MAP], name: "Las drugi" },
      },
    };
    await mount(root, browser, { data });
    assert.deepEqual(
      // The map is the first of the page's lists.
      [...document.querySelector("select.select-list").options].map(
        (option) => option.textContent,
      ),
      ["Jar zmyślony", "Las zmyślony", "Las drugi"],
    );
  }));

test("the foot links the licence of three.js", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser();
    browser.penOn(window);
    await mount(root, browser);

    const licence = document.querySelector(
      '.drawings-licence a[href="three-LICENSE.txt"]',
    );
    assert.ok(licence, "the link to the licence of three.js is in the foot");
  }));

test("with no context the page gives one sentence in place of the drawings", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser({ noContext: true });
    browser.penOn(window);
    const lines = await reports(() => mount(root, browser));
    assert.ok(
      lines.some((line) => line.includes("code=scene-error")),
      "the page writes its line",
    );
    assertCannotShow(document);
  }));

test("a stage that cannot open gives one sentence in place of the drawings", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser({ noStage: true });
    browser.penOn(window);
    const lines = await reports(() => mount(root, browser));
    assert.ok(
      lines.some((line) => line.includes("code=scene-error")),
      "the page writes its line",
    );
    assertCannotShow(document);
  }));

test("a stage that fails gives one sentence in place of the drawings", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser();
    browser.penOn(window);
    await mount(root, browser);
    assert.ok(browser.stages.length > 0, "a stage stands");
    const lines = await reports(() => inAct(() => browser.stages[0].fail()));
    assert.ok(
      lines.some((line) => line.includes("code=scene-error")),
      "the page writes its line",
    );
    assertCannotShow(document);
  }));

test("a lost context gives one sentence, and the drawings come back once it is regained", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser();
    browser.penOn(window);
    await mount(root, browser);
    const lines = await reports(() =>
      inAct(() => browser.stages.forEach((stage) => stage.lose())),
    );
    assert.ok(
      lines.some((line) => line.includes("code=context-lost")),
      "the page writes its line",
    );
    assertCannotShow(document);

    const copied = browser.copies.length;
    await inAct(() => browser.stages.forEach((stage) => stage.regain()));
    assert.equal(
      document.querySelectorAll(".drawings-cannot").length,
      0,
      "the sentence goes",
    );
    for (const section of document.querySelectorAll(".drawings-section"))
      assert.equal(section.hidden, false, "the sections come back");
    assert.ok(browser.copies.length > copied, "the drawings are drawn again");
  }));

test("a picture that does not load gives one sentence in place of the drawings", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser();
    browser.penOn(window);
    const lines = await reports(() =>
      mount(root, browser, {
        loadPicture: async () => {
          throw new Error("the picture does not load");
        },
      }),
    );
    assert.ok(
      lines.some((line) => line.includes("code=pictures-missing")),
      "the page writes its line",
    );
    assertCannotShow(document);
  }));

test("a list of variants that cannot be read gives one sentence and the foot", () =>
  withPage(async ({ document, root }) => {
    await inAct(() => root.append(createNoVariantsPage()));
    const sentences = [...document.querySelectorAll(".drawings-cannot")];
    assert.equal(sentences.length, 1, "one sentence");
    assert.equal(sentences[0].textContent, NO_LIST);
    assert.equal(
      document.querySelectorAll(".drawings-section").length,
      0,
      "no drawings",
    );
    assert.ok(footOf(document), "the foot stays");
  }));

test("the choices of the outfit and of the weapon list those of the data and dress and arm the figures of the characters", () =>
  withPage(async ({ window, document, root }) => {
    const browser = fakeBrowser();
    browser.penOn(window);
    await mount(root, browser);
    const listOf = (name) =>
      [...document.querySelectorAll("select.select-list")].find((each) =>
        each.closest(".drawings-choice").textContent.includes(name),
      );
    const choose = (from, label) =>
      inAct(() => {
        from.value = [...from.options].find(
          (option) => option.textContent === label,
        ).value;
        fire(from, "change");
      });
    const list = listOf("Ubranie");
    const weapons = listOf("Broń");
    assert.deepEqual(
      [...weapons.options].map((option) => option.textContent),
      [
        "bez broni",
        "patyk",
        "tłuk",
        "kamienny nóż",
        "włócznia",
        "nóż z kła",
        "miecz",
        "kilof",
        "żelazny kilof",
      ],
    );
    assert.deepEqual(
      [...list.options].map((option) => option.textContent),
      [
        "ubranie startowe",
        "czapka z włókna",
        "kaftan z włókna",
        "nogawice z włókna",
        "kaftan ze skóry",
        "kaftan z futra",
        "tarcza ze skóry",
        "napierśnik",
        "nosidło ze skóry",
        "komplet: kaftan z włókna",
        "komplet: kaftan ze skóry",
        "komplet: kaftan z futra",
        "komplet: napierśnik",
      ],
    );

    const mage = groupNamed(
      document,
      GAME_DRAWINGS.names.characters[MAGE].name,
    );
    /** The files of the layers the first canvas of the first cell of a row shows. */
    const shown = (label) => {
      const [canvas] = cellsOf(rowNamed(mage, label))[0].querySelectorAll(
        "canvas",
      );
      const [thing] = lastCopies(browser).get(canvas).things;
      // A figure of layers names each file of the data, a sheet its address.
      const files = thing.layers
        ? thing.layers.map(({ picture }) => picture.file)
        : [thing.picture.href.replace("/sprites/", "")];
      return new Set(files);
    };
    const drawn = lastCopies(browser).size;
    assert.ok(shown("postój").has("mage-start-torso.png"));
    assert.ok(!shown("postój").has("mage-fiber-tunic.png"));

    await choose(list, "kaftan z włókna");
    for (const label of ["postój", "bieg", "śmierć"]) {
      assert.ok(shown(label).has("mage-fiber-tunic.png"), label);
      assert.ok(!shown(label).has("mage-start-torso.png"), label);
    }
    assert.ok(shown("Wędruj").has("mage-fiber-tunic-parts.png"));

    // A weapon joins the outfit chosen, in every movement that leaves the hand free.
    assert.ok(!shown("postój").has("held-weapons.png"));
    await choose(weapons, "włócznia");
    for (const label of ["postój", "bieg", "śmierć", "Wędruj"])
      assert.ok(shown(label).has("held-weapons.png"), label);
    assert.ok(shown("postój").has("mage-fiber-tunic.png"));
    assert.ok(!shown("Wyrzuć").has("held-weapons.png"));

    // The sword is drawn from a picture of its own.
    await choose(weapons, "miecz");
    for (const label of ["postój", "bieg", "śmierć", "Wędruj"]) {
      assert.ok(shown(label).has("held-sword.png"), label);
      assert.ok(!shown(label).has("held-weapons.png"), label);
    }
    assert.equal(lastCopies(browser).size, drawn);
  }));
