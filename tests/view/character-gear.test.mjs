// The tiles of the nine slots of the gear in the tab „Wyposażenie” of the screen Postać (D-454,
// D-456, D-461, D-462, D-287) on jsdom through tests/view/page-document.mjs (D-264): which tiles the screen
// builds and where, what each shows of the gear the game keeps at the character in the camp, in an
// earning loop and beside a manual map run, which sentence stands at the top of the tab, which tile is
// chosen, and what the pick of the tile „Plecy” offers. Where a tile stands on the page and how it
// looks is the browser check's (D-88): the order of the tiles in the document is what the cases read,
// and a colour case reads which token a rule of the real stylesheet lands on.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { takeOffPiece } from "../../dist/browser/sim/gear.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import {
  withEdgeSolved,
  completedByAll,
} from "../sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;
const ID = 1;
const OTHER = 2;

const NOTHING = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};
const STICK_AT_HAND = { ...NOTHING, mainHand: "stick" };
const CLUB_AT_HAND = { ...NOTHING, mainHand: "club" };
/** The gear pieces of a character whose main hand holds a club of 12 damage and 20 blows, `wear` of them lost. */
const clubInHand = (wear) => ({
  ...NOTHING,
  mainHand: { kind: "club", numbers: { damage: 12, blows: 20 }, wear },
});
/** The team's chest of `counts`, by item, the counted kinds only. */
const withChest = (state, counts) => ({
  ...state,
  team: { ...state.team, chest: { pieces: counts } },
});
/** The skills of a character with `ranks` of „Wytwarzanie broni” bought. */
const weaponCrafting = (ranks) => ({ weaponCrafting: { practice: 35, ranks } });
const SENTENCE_LOOP =
  "Postać jest w pętli. Zmiana działa od następnego przejścia.";
const SENTENCE_RUN =
  "Przejście na mapie Las jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.";

/** The new game's state with its one character, the character's fields given over it. */
function stateWith(character = {}) {
  const base = completedByAll(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
  );
  return {
    ...base,
    team: {
      ...base.team,
      characters: [{ ...base.team.characters[0], ...character }],
    },
  };
}

/** Two characters, the second made after the first, each with its gear given. */
function twoWith(firstGear, secondGear) {
  const one = stateWith({ gear: firstGear });
  const two = createCharacter(one, "Ola").state;
  return {
    ...two,
    team: {
      ...two.team,
      characters: two.team.characters.map((character) =>
        character.id === OTHER ? { ...character, gear: secondGear } : character,
      ),
    },
  };
}

/** The state of the manual map run of Las, which the character `characterId` of `state` has just sent to. */
const inRun = (state, characterId = ID) =>
  send(state, { mapId: "forest", characterId }, 1).state;

/** The map run, after a death in game minute 243, as it waits for „Restart” or „Zakończ”. */
const diedIn = (state) => ({
  ...state,
  run: { ...state.run, minute: 244, death: { minute: 243, cause: "cold" } },
});

/** The map run, after its completion in game minute 480. */
const completedIn = (state) => ({
  ...state,
  run: { ...state.run, minute: 480, completion: { minute: 480 } },
});

const propsOf = (state, characterId = ID, nowMs = NOW) => ({
  state,
  nowMs,
  characterId,
});

/** Builds the screen in the page's body. */
async function mount({ root }, props) {
  let screen = null;
  await inAct(() => {
    screen = createCharacterScreen({
      onBuy: () => {},
      onStop: () => {},
      props,
    });
    root.append(screen.element);
  });
  return screen;
}

const all = (root, selector) => [...root.querySelectorAll(selector)];

/** The tiles of the slots in the order the section holds them: the left column, the right one, the pockets. */
const tilesOf = (root) => ({
  left: all(root, ".character-gear-left .button.tile"),
  right: all(root, ".character-gear-right .button.tile"),
  pockets: all(root, ".character-gear-pockets .button.tile"),
});
const everyTile = (root) => all(root, ".character-screen-gear .button.tile");

/** What a tile shows: the file of its icon, or the pale name of its slot, and its name for a reader. */
function faceOf(tile) {
  const icon = tile.querySelector(".icon-mask");
  return {
    shown:
      icon === null ? tile.textContent : icon.style.getPropertyValue("--icon"),
    name: tile.getAttribute("aria-label"),
    text: tile.textContent,
  };
}
const shown = (root) => everyTile(root).map((tile) => faceOf(tile).shown);

const iconOf = (file) => `url("/icons/${file}.svg")`;
const EMPTY_NAMES = [
  "Głowa",
  "Tułów",
  "Nogi",
  "Ręka główna",
  "Druga ręka",
  "Plecy",
  "Kieszeń",
  "Kieszeń",
  "Kieszeń",
];

/**
 * A property of an element as the game's stylesheets, laid on its page, give it: jsdom resolves the
 * cascade and leaves a custom property unresolved, so the value is the token a rule lands on.
 */
function computed(element, property) {
  const { document, getComputedStyle } = element.ownerDocument.defaultView;
  if (!document.querySelector("style[data-test-styles]")) {
    const style = document.createElement("style");
    style.setAttribute("data-test-styles", "");
    style.textContent = gameStylesheetText();
    document.head.append(style);
  }
  return getComputedStyle(element).getPropertyValue(property);
}

// Catches a slot left off the screen, a slot that nothing fits (the second hand, the head, the torso, the
// legs, the back) standing only once an item for it exists, tiles standing in another order or on another side
// of the figure than the decisions give, and a pocket shown as one tile.
test("nine tiles stand around the figure from the creation of the character: head, torso and legs on its left, the main and the second hand on its right with „Plecy” under the second hand, and three pockets under it, each with the pale name of its slot while it holds nothing", async () => {
  // decision: D-445 "In the tab „Wyposażenie” of the screen Postać (D-446), in the middle of the tiles of the slots of the gear (D-461), stands the figure of the character"
  // decision: D-454 "The screen Postać shows every slot of the gear, a slot that no item of the game fits yet included: it stands there and is empty."
  // decision: D-456 "The gear has nine slots, each holding one piece: „Ręka główna”, „Druga ręka”, „Głowa”, „Tułów”, „Nogi”, three pockets of the belt and „Plecy”, each slot being of one place, the three pockets of the place „Kieszeń”."
  await withPage(async (page) => {
    await mount(page, propsOf(stateWith()));
    const body = page.root.querySelector(".character-gear-body");
    assert.deepEqual(
      [...body.children].map((child) => child.className.split(" ")[0]),
      [
        "character-gear-left",
        "character-figure",
        "character-gear-right",
        "character-gear-pockets",
      ],
      "the left column, the figure, the right column, and the pockets under them",
    );
    const { left, right, pockets } = tilesOf(page.root);
    assert.deepEqual(
      left.map((tile) => tile.textContent),
      ["Głowa", "Tułów", "Nogi"],
    );
    assert.deepEqual(
      right.map((tile) => tile.textContent),
      ["Ręka główna", "Druga ręka", "Plecy"],
    );
    assert.deepEqual(
      pockets.map((tile) => tile.textContent),
      ["Kieszeń", "Kieszeń", "Kieszeń"],
    );
    assert.equal(everyTile(page.root).length, 9);
    for (const tile of everyTile(page.root)) {
      assert.equal(
        tile.querySelector(".icon-mask"),
        null,
        "no icon on a tile of an empty slot",
      );
      assert.equal(
        tile.getAttribute("aria-label"),
        null,
        "the pale name is the tile's own name",
      );
      assert.equal(tile.disabled, false);
      assert.equal(
        tile.querySelector(".tile-slot-name").textContent,
        tile.textContent,
      );
    }
    assert.equal(page.root.querySelector(".character-screen-skills"), null);
  });
});

// Catches the tile of „Plecy” standing on the left or under the pockets, a tile of it that shows no pale name
// while it is empty, an icon that is not the item's, and a reader's name that is not „Plecy: nosidło ze skóry”.
test("the tile „Plecy” stands on the right under „Druga ręka”: empty with its pale name, and worn with the icon of „nosidło ze skóry” named for a reader „Plecy: nosidło ze skóry”", async () => {
  // decision: D-456 "The data of the item that raises the backpack's height (D-64), the hide carrier, name the place „Plecy”, which no other item of the data fits."
  await withPage(async (page) => {
    const screen = await mount(page, propsOf(stateWith()));
    const back = () => tilesOf(page.root).right[2];
    assert.deepEqual(
      tilesOf(page.root).right.map((tile) => tile.textContent),
      ["Ręka główna", "Druga ręka", "Plecy"],
      "„Plecy” is the third tile on the right, under „Druga ręka”",
    );
    assert.equal(back().textContent, "Plecy", "empty, it shows its pale name");
    assert.equal(back().getAttribute("aria-label"), null);
    assert.equal(back().querySelector(".icon-mask"), null);

    const worn = stateWith({ gear: { ...NOTHING, back: "hideCarrier" } });
    await inAct(() => screen.update(propsOf(worn)));
    assert.equal(back().textContent, "", "no name and no count on the tile");
    assert.equal(back().getAttribute("aria-label"), "Plecy: nosidło ze skóry");
    assert.equal(
      back().querySelector(".icon-mask").style.getPropertyValue("--icon"),
      iconOf("knapsack"),
    );
    assert.equal(
      back().querySelector(".icon-mask").getAttribute("aria-hidden"),
      "true",
    );
  });
});

// Catches a line of wear that a counted item on „Plecy” brings beside the tiles, and a club in the main hand
// that loses its one line to a second one.
test("a counted item on „Plecy” gives no line of wear beside the tiles, and beside a club in the main hand the club keeps the one line", async () => {
  // decision: D-467 "On the screen of a map run it stands in the badge of the piece of the main hand in the gear (D-311); on the screen Postać it stands in a line beside the tiles of the gear in the computer layout and under them in the phone layout and in the header of the pick of the main hand, and the tile of the main hand keeps its icon alone and carries it in the name a screen reader reads for the tile"
  await withPage(async (page) => {
    const screen = await mount(
      page,
      propsOf(stateWith({ gear: { ...NOTHING, back: "hideCarrier" } })),
    );
    const section = page.root.querySelector(".character-screen-gear");
    assert.equal(
      tilesOf(page.root).right[2]?.getAttribute("aria-label"),
      "Plecy: nosidło ze skóry",
      "precondition: the tile of „Plecy” names the item it holds",
    );
    assert.equal(section.querySelector(".character-gear-wear"), null);
    assert.deepEqual(
      [...section.children].map((child) => child.tagName),
      ["DIV", "DIV"],
      "no line of the sentence at the top: the figure with the tiles and the second column only",
    );

    const both = stateWith({
      gear: { ...NOTHING, mainHand: "club", back: "hideCarrier" },
      gearPieces: clubInHand(6),
      wear: { stick: 0 },
    });
    await inAct(() => screen.update(propsOf(both)));
    const lines = all(section, ".character-gear-wear");
    assert.deepEqual(
      lines.map(
        (line) => line.querySelector(".character-gear-wear-words").textContent,
      ),
      ["Tłuk — 14/20 ciosów, 12 obrażeń"],
      "the club's line alone",
    );
  });
});

// Catches a pick of „Plecy” that offers the items of the chest which do not fit it, a count that the cell
// does not show, „Zdejmij” standing on an empty slot, and a pick of a worn item that drops „Zdejmij”.
test("the pick of „Plecy” offers the items of the chest that fit it, each with its count, and „Zdejmij” only where the slot holds one", async () => {
  // decision: D-461 "The player changes the gear by touching the tile of a slot, which opens, beside the tiles of the slots in the computer layout and under them in the phone layout, a pick in the cells of the pick of an action in the program editor: the items of the chest that fit the slot, each with its icon, its name and the number of its pieces in the chest, and „Zdejmij” where the slot holds something."
  await withPage(async (page) => {
    const chest = { hideCarrier: 2, stick: 4 };
    const cellsOf = () =>
      all(page.root, ".character-gear-pick .pick-cell").map((cell) => ({
        name: cell.querySelector(".pick-cell-name").textContent,
        icon:
          cell.querySelector(".icon-mask")?.style.getPropertyValue("--icon") ??
          null,
      }));

    const empty = await mount(page, propsOf(withChest(stateWith(), chest)));
    assert.equal(
      tilesOf(page.root).right[2]?.textContent,
      "Plecy",
      "precondition: the tile „Plecy” stands under „Druga ręka”",
    );
    await press(tilesOf(page.root).right[2]);
    assert.equal(
      page.root.querySelector(".character-gear-pick-heading").textContent,
      "Plecy: nic",
    );
    assert.deepEqual(
      cellsOf(),
      [{ name: "2 × nosidło ze skóry", icon: iconOf("knapsack") }],
      "the chest's one item that fits, and the stick the chest holds stays out",
    );
    await inAct(() => empty.dispose());
    await mount(
      page,
      propsOf(
        withChest(
          stateWith({ gear: { ...NOTHING, back: "hideCarrier" } }),
          chest,
        ),
      ),
    );
    assert.equal(
      tilesOf(page.root).right[2]?.getAttribute("aria-label"),
      "Plecy: nosidło ze skóry",
      "precondition: the tile of „Plecy” names the item it holds",
    );
    await press(tilesOf(page.root).right[2]);
    assert.equal(
      page.root.querySelector(".character-gear-pick-heading").textContent,
      "Plecy: nosidło ze skóry",
    );
    assert.deepEqual(cellsOf(), [
      { name: "2 × nosidło ze skóry", icon: iconOf("knapsack") },
      { name: "Zdejmij", icon: null },
    ]);
  });
});

// Catches an icon taken from anywhere but the item in the slot, a name or a count written on the tile, a
// tile that shows what another slot holds, a tile whose reader hears no name, and one whose reader hears
// the item alone, so that three bandages in three pockets are read as one and the same.
test("a tile of a slot that holds a piece shows the icon of its item alone, named for a reader „{miejsce}: {rzecz}”, the pockets by their numbers, and the other tiles keep their pale names", async () => {
  await withPage(async (page) => {
    const gear = {
      ...NOTHING,
      mainHand: "stick",
      pocket1: "bandage",
      pocket3: "bandage",
    };
    await mount(page, propsOf(stateWith({ gear })));
    assert.deepEqual(shown(page.root), [
      "Głowa",
      "Tułów",
      "Nogi",
      iconOf("wood-stick"),
      "Druga ręka",
      "Plecy",
      iconOf("first-aid-kit"),
      "Kieszeń",
      iconOf("first-aid-kit"),
    ]);
    const { right, pockets } = tilesOf(page.root);
    const stick = right[0];
    assert.equal(
      stick.getAttribute("aria-label"),
      "Ręka główna: Patyk — 8/8 ciosów",
      "the weapon in the main hand carries the blows it has left in the name the tile has for a reader",
    );
    assert.equal(stick.textContent, "", "no name and no count on the tile");
    assert.equal(
      stick.querySelector(".icon-mask").getAttribute("aria-hidden"),
      "true",
    );
    assert.equal(pockets[0].getAttribute("aria-label"), "Kieszeń 1: opatrunek");
    assert.equal(pockets[2].getAttribute("aria-label"), "Kieszeń 3: opatrunek");
    assert.equal(pockets[1].getAttribute("aria-label"), null);
    assert.equal(right[1].textContent, "Druga ręka");
  });
});

// Catches the blows left of the weapon in the main hand missing from its line beside the tiles, from the
// header of the pick or from the name the tile has for a reader, that line standing in another place than
// beside the tiles, written on the tile itself, whose icon must stay alone, and a count that is not the
// limit less the blows the character has lost with that kind of weapon.
test("the club in the main hand gives „Tłuk — 14/20 ciosów, 12 obrażeń” in a line beside the tiles, in the header of its pick and in the name of its tile, which shows the icon of the club alone", async () => {
  // decision: D-467 "On the screen of a map run it stands in the badge of the piece of the main hand in the gear (D-311); on the screen Postać it stands in a line beside the tiles of the gear in the computer layout and under them in the phone layout and in the header of the pick of the main hand, and the tile of the main hand keeps its icon alone and carries it in the name a screen reader reads for the tile"
  await withPage(async (page) => {
    const state = stateWith({
      gear: CLUB_AT_HAND,
      gearPieces: clubInHand(6),
      wear: { stick: 3 },
    });
    await mount(page, propsOf(state));
    const section = page.root.querySelector(".character-screen-gear");
    const line = section.querySelector(".character-gear-wear");
    assert.equal(
      line.querySelector(".character-gear-wear-words").textContent,
      "Tłuk — 14/20 ciosów, 12 obrażeń",
    );
    assert.equal(
      line.parentElement.className,
      "character-gear-side",
      "the line stands in the second column, beside the tiles",
    );
    assert.deepEqual(
      [...section.children].map((child) => child.tagName),
      ["DIV", "DIV"],
      "the figure with the tiles, then the second column; the heading is gone (D-287)",
    );
    const hand = tilesOf(page.root).right[0];
    assert.equal(
      hand.getAttribute("aria-label"),
      "Ręka główna: Tłuk — 14/20 ciosów, 12 obrażeń",
    );
    assert.equal(hand.textContent, "", "no name and no count on the tile");
    assert.equal(
      hand.querySelector(".icon-mask").style.getPropertyValue("--icon"),
      iconOf("wood-club"),
    );

    await press(hand);
    assert.equal(
      page.root.querySelector(".character-gear-pick-heading").textContent,
      "Ręka główna: Tłuk — 14/20 ciosów, 12 obrażeń",
    );
    assert.equal(
      section.querySelector(".character-gear-wear-words").textContent,
      "Tłuk — 14/20 ciosów, 12 obrażeń",
      "the line stands while the pick is open",
    );
    assert.deepEqual(
      [...section.querySelector(".character-gear-side").children].map(
        (child) => child.className.split(" ")[0],
      ),
      ["character-gear-explain", "character-gear-wear", "character-gear-pick"],
      "the pick stands under the line, in the second column",
    );
  });
});

// Catches a limit of a club read from the character's skills instead of from its own piece, which the bought
// rank of „Mocne wiązanie” must not move (D-471, D-473), and a count that a new reading of the state does
// not move. The stick, counted by the character, still follows the character's ranks.
test("the blows left of a club are its piece's own limit and wear at each reading of the state, while the stick's limit follows the character's skills", async () => {
  // decision: D-467 "The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give"
  await withPage(async (page) => {
    const state = stateWith({
      gear: CLUB_AT_HAND,
      gearPieces: clubInHand(6),
      wear: { stick: 0 },
      skills: weaponCrafting({ strongBinding: 1 }),
    });
    const screen = await mount(page, propsOf(state));
    const line = () =>
      page.root.querySelector(".character-gear-wear-words").textContent;
    assert.equal(
      line(),
      "Tłuk — 14/20 ciosów, 12 obrażeń",
      "the bought rank does not raise the club's own limit",
    );
    const worn = stateWith({
      gear: CLUB_AT_HAND,
      gearPieces: clubInHand(7),
      wear: { stick: 0 },
      skills: weaponCrafting({ strongBinding: 1 }),
    });
    await inAct(() => screen.update(propsOf(worn)));
    assert.equal(line(), "Tłuk — 13/20 ciosów, 12 obrażeń");
    const stick = stateWith({
      gear: STICK_AT_HAND,
      wear: { stick: 3 },
      skills: weaponCrafting({ strongBinding: 1 }),
    });
    await inAct(() => screen.update(propsOf(stick)));
    assert.equal(
      line(),
      "Patyk — 5/8 ciosów",
      "the stick carries no mark of binding, and its limit is the data's",
    );
  });
});

// Catches the count standing for a hand that holds no weapon: an empty hand of a character whose weapons
// have lost blows and whose other slots hold no piece, with a bandage in a pocket, and a count on the tile
// of a pocket. A piece in another slot has a line of its own, which this case does not lay.
test("a character with no weapon in its main hand and no piece in another slot has no line of wear, whatever its weapons have lost", async () => {
  // decision: D-467 "The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give"
  await withPage(async (page) => {
    const state = stateWith({
      gear: { ...NOTHING, pocket1: "bandage" },
      wear: { stick: 7 },
    });
    const screen = await mount(page, propsOf(state));
    const section = page.root.querySelector(".character-screen-gear");
    assert.equal(section.querySelector(".character-gear-wear"), null);
    assert.deepEqual(
      [...section.children].map((child) => child.tagName),
      ["DIV", "DIV"],
    );
    assert.equal(
      tilesOf(page.root).pockets[0].getAttribute("aria-label"),
      "Kieszeń 1: opatrunek",
    );
    // The weapon taken into the hand brings the line, and taken off it takes it away.
    const armed = stateWith({
      gear: { ...NOTHING, mainHand: "club" },
      gearPieces: clubInHand(19),
      wear: { stick: 7 },
    });
    await inAct(() => screen.update(propsOf(armed)));
    assert.equal(
      section.querySelector(".character-gear-wear-words").textContent,
      "Tłuk — 1/20 ciosów, 12 obrażeń",
    );
    await inAct(() => screen.update(propsOf(state)));
    assert.equal(section.querySelector(".character-gear-wear"), null);
  });
});

// Catches a line of wear in a role other than the text of the screen: a value to read, not an explanation
// (text-secondary), a warning or a name (text-strong). The case reads the line of a club in the main hand.
test("a line of wear beside the tiles stands in text", async () => {
  await withPage(async (page) => {
    await mount(
      page,
      propsOf(
        stateWith({
          gear: CLUB_AT_HAND,
          gearPieces: clubInHand(6),
          wear: { stick: 0 },
        }),
      ),
    );
    const line = page.root.querySelector(".character-gear-wear");
    assert.equal(computed(line, "color"), "var(--text)");
  });
});

// Catches the blows left read from the map run going on of an earning loop instead of from the count the
// character holds for the next map run, whose gear the tiles show (D-462).
test("at a character in an earning loop the blows left are those of the gear set for its next map run, not those of the map run going on", async () => {
  // decision: D-462 "At a character in an earning loop the tiles of the gear show the gear set for its next map run, with the sentence „Postać jest w pętli. Zmiana działa od następnego przejścia.” standing above them."
  await withPage(async (page) => {
    const camp = stateWith({
      gear: CLUB_AT_HAND,
      gearPieces: clubInHand(6),
      wear: { stick: 0 },
    });
    const looping = startLoop(
      camp,
      { mapId: "forestEdge", characterId: ID },
      1,
    ).state;
    const wornInRun = {
      ...looping,
      loops: {
        ...looping.loops,
        [ID]: {
          ...looping.loops[ID],
          run: {
            ...looping.loops[ID].run,
            character: {
              ...looping.loops[ID].run.character,
              gearPieces: clubInHand(11),
              wear: { stick: 0 },
            },
          },
        },
      },
    };
    assert.equal(
      wornInRun.loops[ID].run.character.gearPieces.mainHand.wear,
      11,
      "precondition: the map run going on has worn the club further",
    );
    await mount(page, propsOf(wornInRun));
    assert.equal(
      page.root.querySelector(".character-gear-wear-words").textContent,
      "Tłuk — 14/20 ciosów, 12 obrażeń",
    );
  });
});

// Catches the sentence of the earning loop on a character that is in none, the sentence standing
// elsewhere than at the top of the tab, and, the break of D-462, tiles that show the gear of the map run going on
// instead of the gear set for the next one.
test("a character in an earning loop has the tiles of the gear set for its next map run, with its sentence at the top of the tab above them, while the map run going on holds other gear", async () => {
  // decision: D-462 "At a character in an earning loop the tiles of the gear show the gear set for its next map run, with the sentence „Postać jest w pętli. Zmiana działa od następnego przejścia.” standing above them."
  await withPage(async (page) => {
    const camp = stateWith({ gear: STICK_AT_HAND });
    const screen = await mount(page, propsOf(camp));
    const sentence = () => page.root.querySelector(".character-gear-note");
    assert.equal(sentence(), null, "a character at the camp has no sentence");

    const looping = startLoop(
      camp,
      { mapId: "forestEdge", characterId: ID },
      1,
    ).state;
    assert.equal(
      looping.loops[ID].run.character.gear.mainHand,
      "stick",
      "precondition: the map run going on starts with the stick",
    );
    // The player takes the stick off for the next map run; the map run going on keeps it.
    const taken = takeOffPiece(looping, ID, "mainHand").state;
    assert.equal(taken.team.characters[0].gear.mainHand, null);
    assert.equal(
      taken.loops[ID].run.character.gear.mainHand,
      "stick",
      "precondition: the map run going on still holds the stick",
    );
    await inAct(() => screen.update(propsOf(taken)));
    assert.equal(sentence().textContent, SENTENCE_LOOP);
    const section = page.root.querySelector(".character-screen-gear");
    assert.deepEqual(
      [...section.children].map((child) => child.tagName),
      ["P", "DIV", "DIV"],
      "the sentence at the top of the tab, then the figure with the tiles, then the second column",
    );
    assert.equal(
      shown(page.root)[3],
      "Ręka główna",
      "the main hand's tile is empty, as the gear set for the next map run is",
    );
    assert.equal(
      all(page.root, ".icon-mask").filter((mask) => section.contains(mask))
        .length,
      0,
      "no tile shows the stick of the map run going on, and no second row of icons stands",
    );
    assert.equal(
      everyTile(page.root).every((tile) => !tile.disabled),
      true,
    );

    // A stop of the earning loop takes the sentence away.
    await inAct(() => screen.update(propsOf(camp)));
    assert.equal(sentence(), null);
  });
});

// Catches the tiles of a character beside its manual map run that can be chosen, the sentence missing in
// any of the three states of the map run, a map named from anywhere but the data, tiles that show the
// gear of the map run instead of the gear the character entered with, and a lock that falls on another
// character as well.
test("the tiles of the character of a manual map run, going, paused or ended, cannot be chosen and show the gear it entered with, with the sentence naming the map at the top of the tab", async () => {
  // decision: D-287 "At the character of that map run the tiles of its gear cannot be selected, and under the heading „Wyposażenie” stands „Przejście na mapie {mapa} jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.”, while the tiles of the gear of every other character stay selectable."
  await withPage(async (page) => {
    const camp = stateWith({ gear: STICK_AT_HAND });
    const going = inRun(camp);
    // The map run's own gear differs from the one the character entered with.
    const goingOn = {
      ...going,
      run: {
        ...going.run,
        character: { ...going.run.character, gear: NOTHING },
      },
    };
    assert.equal(goingOn.run.character.gear.mainHand, null);
    assert.equal(goingOn.team.characters[0].gear.mainHand, "stick");
    const screen = await mount(page, propsOf(camp));
    const sentence = () => page.root.querySelector(".character-gear-note");
    assert.equal(sentence(), null, "no sentence before the map run");
    assert.equal(
      everyTile(page.root).every((tile) => !tile.disabled),
      true,
    );

    let ended = going;
    for (let round = 0; round < 10 && ended.run.death === null; round += 1) {
      if (ended.paused) ended = setPaused(ended, false).state;
      ended = advanceMinutes(ended, 300).state;
    }
    assert.ok(ended.run.death !== null, "the real map run has ended by death");
    const states = [
      ["going", goingOn],
      ["paused", { ...goingOn, paused: true }],
      ["ended by death", diedIn(goingOn)],
      ["ended by completion", completedIn(goingOn)],
      ["ended, played to its end", ended],
    ];
    for (const [name, state] of states) {
      await inAct(() => screen.update(propsOf(state)));
      assert.equal(sentence()?.textContent, SENTENCE_RUN, name);
      assert.equal(
        everyTile(page.root).every((tile) => tile.disabled),
        true,
        `${name}: no tile can be chosen`,
      );
      assert.equal(
        shown(page.root)[3],
        iconOf("wood-stick"),
        `${name}: the tile of the main hand shows the stick the character entered with`,
      );
      const section = page.root.querySelector(".character-screen-gear");
      assert.deepEqual(
        [...section.children].map((child) => child.tagName),
        ["P", "DIV", "DIV"],
        `${name}: the sentence stands at the top of the tab, then the column of the figure with its tiles, then the column of the lines of wear, beside the tiles in the computer layout and under them in the phone layout, which holds the stick's blows left`,
      );
      assert.equal(
        section.querySelector(".character-gear-wear-words").textContent,
        "Patyk — 8/8 ciosów",
        `${name}: the blows left of the weapon the tile shows`,
      );
    }
    // „Zakończ” has the map run go: the sentence and the lock with it.
    await inAct(() => screen.update(propsOf(camp)));
    assert.equal(sentence(), null);
    assert.equal(
      everyTile(page.root).every((tile) => !tile.disabled),
      true,
    );
  });
});

// Catches a lock that falls on every character because one has a map run, and a sentence that the
// other character's screen shows too.
test("beside the manual map run of another character the tiles are open to choose and carry no sentence, while the map run's own character has them locked", async () => {
  // decision: D-287 "At the character of that map run the tiles of its gear cannot be selected, and under the heading „Wyposażenie” stands „Przejście na mapie {mapa} jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.”, while the tiles of the gear of every other character stay selectable."
  await withPage(async (page) => {
    const state = inRun(twoWith(STICK_AT_HAND, NOTHING), OTHER);
    assert.equal(state.run.character.id, OTHER);
    const screen = await mount(page, propsOf(state, ID));
    const sentence = () => page.root.querySelector(".character-gear-note");
    assert.equal(sentence(), null);
    assert.equal(everyTile(page.root).length, 9);
    assert.equal(
      everyTile(page.root).every((tile) => !tile.disabled),
      true,
    );
    assert.equal(shown(page.root)[3], iconOf("wood-stick"));
    await press(tilesOf(page.root).right[0]);
    assert.equal(
      tilesOf(page.root).right[0].getAttribute("aria-pressed"),
      "true",
      "another character's tile can be chosen",
    );

    await inAct(() => screen.update(propsOf(state, OTHER)));
    assert.equal(sentence().textContent, SENTENCE_RUN);
    assert.equal(
      everyTile(page.root).every((tile) => tile.disabled),
      true,
    );
    assert.deepEqual(shown(page.root), EMPTY_NAMES);
  });
});

// Catches a tile that is never chosen, two chosen at once, a second touch that keeps the choice, a screen
// that starts with a tile chosen, a choice that a reading of the clock takes away, and a chosen tile that
// stays chosen under the lock of a map run that starts.
test("a touch chooses a tile, a touch of another moves the choice, a second touch of the chosen one takes it away; a new screen starts with none chosen and a map run that starts takes the choice away", async () => {
  await withPage(async (page) => {
    const state = stateWith({ gear: STICK_AT_HAND });
    const screen = await mount(page, propsOf(state));
    const pressed = () =>
      everyTile(page.root).map((tile) => tile.getAttribute("aria-pressed"));
    const NONE = Array(9).fill("false");
    const only = (index) =>
      NONE.map((value, at) => (at === index ? "true" : value));
    assert.deepEqual(pressed(), NONE, "every tile says it is not chosen");

    const tiles = () => everyTile(page.root);
    await press(tiles()[3]);
    assert.deepEqual(pressed(), only(3));
    await press(tiles()[7]);
    assert.deepEqual(pressed(), only(7), "the choice moves, never two at once");
    await inAct(() => screen.update(propsOf(state, ID, NOW + 60_000)));
    assert.deepEqual(pressed(), only(7), "a reading of the clock keeps it");
    assert.ok(tiles()[7].classList.contains("selected"));
    await press(tiles()[7]);
    assert.deepEqual(pressed(), NONE, "a second touch takes the choice away");

    await press(tiles()[0]);
    assert.deepEqual(pressed(), only(0));
    await inAct(() => screen.update(propsOf(inRun(state))));
    assert.deepEqual(pressed(), NONE, "a locked tile is not chosen");
    await inAct(() => screen.update(propsOf(state)));
    assert.deepEqual(
      pressed(),
      NONE,
      "and the lock's end does not bring it back",
    );

    await press(tiles()[8]);
    assert.deepEqual(pressed(), only(8));
    await inAct(() => screen.dispose());
    const another = await mount(page, propsOf(state));
    assert.ok(another);
    assert.deepEqual(
      pressed(),
      NONE,
      "a screen built anew starts with none chosen",
    );
  });
});

// Catches a sentence of the tiles in a role other than text-secondary (D-40: an explanation), such as
// the text of a warning.
test("the sentences of the tiles stand in text-secondary", async () => {
  await withPage(async (page) => {
    const camp = stateWith();
    const screen = await mount(page, propsOf(inRun(camp)));
    const note = () => page.root.querySelector(".character-gear-note");
    assert.equal(computed(note(), "color"), "var(--text-secondary)");
    await inAct(() =>
      screen.update(
        propsOf(
          startLoop(camp, { mapId: "forestEdge", characterId: ID }, 1).state,
        ),
      ),
    );
    assert.equal(note().textContent, SENTENCE_LOOP);
    assert.equal(computed(note(), "color"), "var(--text-secondary)");
  });
});

// Catches the tab stood in one column in the computer layout, the sentence of the tiles and the lines of wear
// and the pick mixed with the figure and the tiles, and a sentence of how to choose a tile stood where no tile
// can be chosen. The two columns are the tab's own (To do 10 of the task: the figure with the tiles in a column
// 360 px wide and 32 px beside it the rest); the cases read the shape of the second column.
test("the tab stands in two columns: the figure with its tiles first, and the second column from the top with the sentence how to choose, the lines of wear and the pick", async () => {
  await withPage(async (page) => {
    const state = stateWith({ gear: CLUB_AT_HAND, gearPieces: clubInHand(6) });
    await mount(page, propsOf(state));
    const section = page.root.querySelector(".character-screen-gear");
    const body = page.root.querySelector(".character-gear-body");
    const side = page.root.querySelector(".character-gear-side");
    assert.ok(side, "the second column stands in the tab");
    assert.deepEqual(
      [...section.children].map((child) => child.className.split(" ")[0]),
      ["character-gear-body", "character-gear-side"],
      "the figure with the tiles, then the second column",
    );
    assert.ok(
      body.contains(tilesOf(page.root).left[0]),
      "the tiles stand in the figure's column",
    );
    assert.deepEqual(
      [...side.children].map((child) => child.className.split(" ")[0]),
      ["character-gear-explain", "character-gear-wear"],
      "from the top: the sentence how to choose, then the line of the club; no pick while no tile is chosen",
    );
    const explain = side.querySelector(".character-gear-explain");
    assert.equal(
      explain.textContent,
      "Kliknij miejsce, żeby coś założyć ze skrzynki albo zdjąć.",
    );
    assert.equal(computed(explain, "color"), "var(--text-secondary)");
    assert.equal(
      computed(section, "column-gap"),
      "var(--space-2xl)",
      "the columns are 32 px apart in the computer layout",
    );
    assert.equal(
      computed(body, "max-width"),
      "340px",
      "the figure with the tiles stands at most 340 px wide",
    );
    // A grid with auto margins in a cell of another grid shrinks to its content, 272 px, where the
    // mockup's block (`postac.html` line 67) is as wide as its column up to 340 px.
    assert.equal(
      computed(body, "width"),
      "100%",
      "the figure with the tiles fills its column, up to 340 px, and is centred",
    );
  });
});

/**
 * A property of an element as the last of the game's rules that matches it and declares it writes it.
 * `computed` cannot read a shorthand that holds a token, which jsdom resolves to 0.
 */
function declared(element, property) {
  computed(element, property);
  const { document } = element.ownerDocument.defaultView;
  const { sheet } = document.querySelector("style[data-test-styles]");
  return [...sheet.cssRules]
    .filter(
      (rule) =>
        rule.selectorText !== undefined &&
        element.matches(rule.selectorText) &&
        rule.style.getPropertyValue(property) !== "",
    )
    .at(-1)
    ?.style.getPropertyValue(property);
}

// Catches the sentence set 8 px over the lines of wear where the mockup sets 14 px, and a line of wear that
// keeps 8 px between its icon, the name of its slot and its words where the mockup keeps 10 px
// (`postac.html` lines 75–76).
test("the sentence how to choose stands 14 px over the lines of wear, which keep 10 px between their icon, slot and words", async () => {
  await withPage(async (page) => {
    const state = stateWith({ gear: CLUB_AT_HAND, gearPieces: clubInHand(6) });
    await mount(page, propsOf(state));
    const explain = page.root.querySelector(".character-gear-explain");
    assert.equal(
      declared(explain, "margin"),
      "0 0 var(--gear-wear-list-offset)",
    );
    const line = page.root.querySelector(".character-gear-wear");
    assert.equal(declared(line, "gap"), "var(--gear-wear-gap)");
  });
});

// Catches a sentence of how to choose a tile that stands where no tile can be chosen: the tiles of a manual map
// run going on are locked, so the sentence names nothing the player can do.
test("the sentence how to choose stands only where a tile can be chosen, and the tab of a locked character has none", async () => {
  await withPage(async (page) => {
    const state = stateWith({ gear: STICK_AT_HAND });
    const screen = await mount(page, propsOf(state));
    assert.ok(
      page.root.querySelector(".character-gear-explain"),
      "the sentence stands while the tiles are open",
    );
    await inAct(() => screen.update(propsOf(inRun(state))));
    assert.equal(
      page.root.querySelector(".character-gear-explain"),
      null,
      "no sentence of how to choose where no tile can be chosen",
    );
  });
});

// Catches a pick that stands with no block of its own, or with a frame, where the pick is set apart on the
// background `highlight` with its radius (To do 10: a block with radius 6 px); its padding of 12 px is read in the browser walk.
test("the pick of a tile stands in a block on highlight with no frame, radius 6 px", async () => {
  // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click"
  await withPage(async (page) => {
    await mount(page, propsOf(stateWith({ gear: STICK_AT_HAND })));
    await press(tilesOf(page.root).right[0]);
    const pick = page.root.querySelector(".character-gear-pick");
    assert.ok(pick, "the pick of the chosen tile stands");
    assert.equal(computed(pick, "background-color"), "var(--highlight)");
    assert.equal(computed(pick, "border-top-style"), "none");
    assert.equal(computed(pick, "border-radius"), "var(--radius-control)");
  });
});

// Catches a line of wear that gives the slot's name and the item's words without the icon, a name in the wrong
// role, and a line that is not divided from the next by a line in `divider`.
test("a line of wear shows the icon of its item, the slot's name in text-secondary and the item's words in text, divided by a line in divider", async () => {
  await withPage(async (page) => {
    await mount(
      page,
      propsOf(stateWith({ gear: CLUB_AT_HAND, gearPieces: clubInHand(6) })),
    );
    const line = page.root.querySelector(".character-gear-wear");
    assert.ok(line, "the line of the club stands");
    const icon = line.querySelector(".icon-mask");
    assert.ok(icon, "the line holds the icon of the club");
    assert.equal(icon.getAttribute("aria-hidden"), "true");
    assert.equal(icon.style.getPropertyValue("--icon"), iconOf("wood-club"));
    assert.equal(computed(icon, "width"), "var(--gear-wear-icon-size)");
    const slot = line.querySelector(".character-gear-wear-slot");
    assert.equal(slot.textContent, "Ręka główna");
    assert.equal(computed(slot, "color"), "var(--text-secondary)");
    const words = line.querySelector(".character-gear-wear-words");
    assert.equal(words.textContent, "Tłuk — 14/20 ciosów, 12 obrażeń");
    assert.equal(computed(words, "color"), "var(--text)");
    assert.equal(computed(line, "border-bottom-color"), "var(--divider)");
    assert.equal(
      computed(line, "padding-top"),
      "var(--gear-wear-padding-block)",
    );
  });
});

// Catches a tile of a slot left at the size of the shared tile, 4 lines high, instead of the variant `slot` of
// the shared button that D-461 gives the gear: 64 px square, so the figure with its tiles keeps the grid of 64 px.
test("every tile of a slot of the gear is the variant `slot` of the shared button, 64 px square", async () => {
  await withPage(async (page) => {
    await mount(page, propsOf(stateWith({ gear: STICK_AT_HAND })));
    for (const tile of everyTile(page.root)) {
      assert.ok(
        tile.classList.contains("slot"),
        `the tile ${tile.getAttribute("aria-label") ?? tile.textContent} is the variant slot`,
      );
      assert.equal(computed(tile, "width"), "var(--slot-tile-size)");
    }
  });
});
