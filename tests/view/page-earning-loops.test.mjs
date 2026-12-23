// The earning loops on the page: the character's row in Siedziba and its card „Wyślij na wyprawę” on the
// screen Mapy, where an earning loop is started, watched and stopped, and the team around them (D-243,
// D-244, D-245). These tests run the page's logic on jsdom through tests/view/page-document.mjs (D-264):
// they prove which elements it builds and what it does with the client's answers, never real events,
// focus or rendering, which the browser check covers (D-88).
import { assert, fire, inAct, press, settle } from "./page-document.mjs";
import {
  alaLoopingOlaFree,
  all,
  argsOf,
  assertInOrder,
  buttonLabelled,
  buttonNamed,
  byClass,
  childrenOf,
  eatingPoint,
  ended,
  fakeAddress,
  follow,
  listLabelled,
  onPage,
  pageDocument,
  rowOf,
  sendCardOf,
  shown,
  shownScreen,
  solvedAla,
  tagged,
  tileLineOf,
  tileOf,
  viewOf,
  waitingCalls,
  withCharacter,
} from "./page-setup.mjs";
import { mock, test } from "node:test";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { completedByAll } from "../sim/understanding-fixture.mjs";

/**
 * Starts the earning loop of the character named `name` on Las from the screen Mapy under `root`: the
 * click on its tile picks it in the card, then „Puść w pętlę” judges the program of the list first and
 * waits for a second click where a seed stays unsolved, which the programs of these cases do (D-243),
 * so the helper lets the page judge, checks that the second click stands, and presses it.
 */
async function startLoopOf(root, name) {
  const card = sendCardOf(root);
  await press(tileOf(card, name));
  await press(buttonLabelled(card, `Puść w pętlę: ${name}, mapa Las`));
  await inAct(async () => mock.timers.tick(100));
  const second = buttonLabelled(card, `Puść mimo to: ${name}, mapa Las`);
  assert.equal(second.disabled, false, `${name}: the second click stands`);
  await press(second);
}

// Catches a row that draws the earning loop line and „Zatrzymaj” for every character or for none, and
// a card „Wyślij na wyprawę” that lets the character in the earning loop be picked, or shuts out the
// whole team when only that character must be shut out; „Kup” and the program list must stay active
// (D-200, D-170, D-329).
test("a character in an earning loop shows its line and „Zatrzymaj” in Siedziba; in the card „Wyślij na wyprawę” its tile says so and takes no pick, another character can be sent and put into an earning loop, and „Kup” and the program list stay active", async () => {
  // decision: D-507 "The buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od nowa” (D-402), in the window it opens too, and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons"
  // decision: D-329 "The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick"
  // decision: D-505 "Its line of where the character is holds, before „ · wskrzeszenia {u} z {c}” (D-217), the words of the state of D-447 and D-244 cut down to the map, with no minute and no numbers of the earning loop"
  // decision: D-200 "The player buys a branch rank with „Kup” on the screen Postać, at a character in an earning loop too, and the rank acts from that character's next map run, the next map run of that earning loop included, while the map run going on keeps the skills of its start"
  // decision: D-243 "The player starts an earning loop with „Puść w pętlę”, which stands in the card „Wyślij na wyprawę” of the page of a map, beside „Oceń na 12 ziarnach”, while the character picked there may run one (D-490), and takes the program of that character's list „Program”, which its click first judges anew (D-439)."
  // decision: D-243 "A character in an earning loop takes no pick in that card (D-329), and the player stops the earning loop first."
  // decision: D-244 "A running earning loop shows on the card and the screen of its character as one line in the role `text`, „Pętla: {mapa} · przejście {n} · minuta {m} · domknięte {k}”, with the button „Zatrzymaj”, while the tile of that character in the card „Wyślij na wyprawę” of the page of a map stands dimmed, takes no pick and says in its line of where the character is that it is in an earning loop on that map (D-329)."
  await onPage(async ({ root }) => {
    const address = fakeAddress("#/");
    const { view } = await viewOf(alaLoopingOlaFree(), address);
    const ala = rowOf(root, "Ala");
    const ola = rowOf(root, "Ola");
    const [line] = byClass(ala, "team-member-loop");
    assert.ok(shown(line));
    assert.equal(
      line.textContent,
      "Pętla: Las · przejście 1 · minuta 0 · domknięte 0",
    );
    assert.ok(shown(buttonNamed(ala, "Zatrzymaj")));
    assert.ok(buttonNamed(ala, "Zatrzymaj").classList.contains("destructive"));
    assert.ok(!shown(byClass(ola, "team-member-loop")[0]));
    assert.ok(!shown(buttonNamed(ola, "Zatrzymaj")));
    // Siedziba sends nobody: no list of programs and no button of sending in a row (D-329, D-330).
    // A character in no earning loop has no „Zatrzymaj” at all.
    for (const [row, buttons] of [
      [ala, ["Zatrzymaj"]],
      [ola, []],
    ]) {
      assert.equal(tagged(row, "select").length, 0);
      assert.deepEqual(
        tagged(row, "button").map((button) => button.textContent),
        buttons,
      );
    }

    // The card on the page of each map: Ala's tile says where she is and takes no pick, so the card
    // stands for Ola alone.
    for (const [map, hash] of [
      ["Las", "#/mapy/forest"],
      ["Las — głębiej", "#/mapy/forestDeep"],
    ]) {
      await follow(address, hash);
      const card = sendCardOf(root);
      assert.equal(
        tileLineOf(card, "Ala").textContent,
        "Pętla: Las · wskrzeszenia 3 z 3",
        map,
      );
      assert.equal(
        tileLineOf(card, "Ola").textContent,
        "W obozie · wskrzeszenia 3 z 3",
        map,
      );
      await press(tileOf(card, "Ala"));
      assert.equal(
        tileOf(card, "Ala").getAttribute("aria-disabled"),
        "true",
        map,
      );
      assert.equal(
        tileOf(card, "Ala").getAttribute("aria-pressed"),
        "false",
        map,
      );
      assert.equal(
        tileOf(card, "Ola").getAttribute("aria-pressed"),
        "true",
        map,
      );
      assert.equal(buttonNamed(card, "Wejdź jako Ola →").disabled, false, map);
      // No control of the card names Ala: neither her list „Program” nor a button for her.
      assert.equal(
        all(card).filter((element) =>
          element.getAttribute("aria-label")?.includes(": Ala"),
        ).length,
        0,
        map,
      );
      assert.equal(listLabelled(card, "Program: Ola").disabled, false, map);
    }
    await follow(address, "#/mapy/forest");
    assert.equal(
      buttonLabelled(sendCardOf(root), "Puść w pętlę: Ola, mapa Las").disabled,
      false,
    );
    // The map not yet solved has no earning loop button at all.
    await follow(address, "#/mapy/forestDeep");
    assert.equal(
      all(sendCardOf(root)).filter((element) =>
        element.getAttribute("aria-label")?.startsWith("Puść w pętlę"),
      ).length,
      0,
    );
    await inAct(() => view.dispose());
    // „Kup” is not on Siedziba; the character in the earning loop buys on its screen Postać (D-200).
    const character = await viewOf(
      alaLoopingOlaFree(),
      fakeAddress("#/postac/1"),
    );
    await press(buttonLabelled(root, "Jedzenie"));
    assert.equal(buttonLabelled(root, "Kup: Szybki posiłek").disabled, false);
    await inAct(() => character.view.dispose());
  });
});

// D-287. Catches a card whose inactive „Wejdź jako {imię} →” says nothing after the end of a map run,
// a sentence standing beside the button rather than under it, a sentence left on after „Zakończ”, a
// sentence of sending that stays in Siedziba, and a card that lets the character of that run be picked.
test("after the end of a map run the tile of its character takes no pick and the card's „Wejdź jako {imię} →” is inactive under the sentence why, and „Zakończ” takes the sentence away", async () => {
  // decision: D-287 "While the game state holds a manual map run that waits in a pause, or that has ended and waits for „Restart” or „Zakończ”, Siedziba, the screen Postać and the screen Mapy keep active what the simulation allows, while „Wejdź jako {imię} →” and „Wejdź →” of the bar of the phone stand inactive and that map run's character takes no pick in the card „Wyślij na wyprawę” of the page of a map (D-329)."
  // decision: D-287 "Under the inactive „Wejdź jako {imię} →” of that card stands „Przejście na mapie {mapa} jest niezakończone"
  // decision: D-55 "The game holds one manual map run at a time: while one character is in a manual map run, the game sends no other on a manual map run"
  await onPage(async ({ root }) => {
    const endedWithOla = createCharacter(ended(), "Ola").state;
    const sentence =
      "Przejście na mapie Las jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.";
    const address = fakeAddress("#/mapy/forest");
    const { view } = await viewOf(endedWithOla, address);
    const card = sendCardOf(root);
    assert.equal(tileOf(card, "Ala").getAttribute("aria-disabled"), "true");
    const notes = byClass(card, "send-card-run-note");
    assert.equal(notes.length, 1, "one sentence in the card");
    assert.equal(notes[0].textContent, sentence);
    assert.ok(shown(notes[0]), "the sentence shows");
    const enter = buttonNamed(card, "Wejdź jako Ola →");
    assert.equal(enter.disabled, true);
    assertInOrder(root, [enter, notes[0]]);
    // Siedziba says nothing of sending.
    await follow(address, "#/");
    for (const name of ["Ala", "Ola"])
      assert.equal(
        byClass(rowOf(root, name), "team-member-run-note").length,
        0,
      );
    await inAct(() => view.dispose());

    // „Zakończ” stands on the run's screen; after it the sentence of every character goes.
    const runAddress = fakeAddress("#/postac/1/przejscie");
    const run = await viewOf(endedWithOla, runAddress);
    await inAct(() => fire(buttonNamed(root, "Zakończ"), "click"));
    await follow(runAddress, "#/mapy/forest");
    for (const name of ["Ala", "Ola"]) {
      const sending = sendCardOf(root);
      await press(tileOf(sending, name));
      assert.equal(
        byClass(sending, "send-card-run-note").length,
        0,
        `${name}: no run, no sentence`,
      );
      assert.equal(
        buttonNamed(sending, `Wejdź jako ${name} →`).disabled,
        false,
        name,
      );
    }
    await inAct(() => run.view.dispose());
  });
});

// D-329. Catches a name that is no link, a link to another address, and a link
// that does not open the character's screen Postać.
test("the name in a character's row is a link to its screen Postać, which then opens", async () => {
  await onPage(async ({ root }) => {
    const { view } = await viewOf(withCharacter());
    const [name] = byClass(rowOf(root, "Ala"), "team-member-name");
    assert.equal(name.localName, "a");
    assert.equal(name.getAttribute("href"), "#/postac/1");
    const href = name.getAttribute("href");
    await inAct(() => view.dispose());
    // The page opens the screen the link names, as a load at that address does.
    const opened = await viewOf(withCharacter(), fakeAddress(href));
    assert.equal(shownScreen(root), "character");
    await inAct(() => opened.view.dispose());
  });
});

// D-329. Catches a click on „Puść w pętlę” that leaves the character as it was, that opens a
// map run or leads away from the screen Mapy, that is not saved, or that leaves the focus on the page
// where no character takes a pick any more: the focus goes to the heading of the card, the tile says at
// once that the character is in an earning loop, and the card sends nobody. The program of the list does
// not solve all twelve seeds of Las, so the earning loop starts at the second click, „Puść mimo to”
// (D-243).
test("„Puść w pętlę” puts the character into an earning loop, at its second click where a seed stays unsolved, and the player stays on the screen Mapy, where the card shows it", async () => {
  // decision: D-207 "The game saves the game state on the server by itself right after each change of it the player makes — among them an edit of a program or of the copy, an act on the list of programs, creating a character, sending one, „Puść w pętlę”"
  // decision: D-329 "„Wejdź jako {imię} →” opens the screen of the map run of the picked character, „Puść w pętlę” leaves the player on the page"
  // decision: D-329 "Where no character takes a pick, or the team has none, the card holds no pick, no list of the program and none of the lines of a picked character"
  // decision: D-505 "Its line of where the character is holds, before „ · wskrzeszenia {u} z {c}” (D-217), the words of the state of D-447 and D-244 cut down to the map, with no minute and no numbers of the earning loop"
  // decision: D-243 "The player starts an earning loop with „Puść w pętlę”, which stands in the card „Wyślij na wyprawę” of the page of a map, beside „Oceń na 12 ziarnach”, while the character picked there may run one (D-490), and takes the program of that character's list „Program”, which its click first judges anew (D-439)."
  // decision: D-243 "Otherwise the new result stands in the card in place of the one that stood there, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” stands above the button in `warning`, the button reads „Puść mimo to”, and a second click starts the earning loop."
  // decision: D-243 "A character in an earning loop takes no pick in that card (D-329), and the player stops the earning loop first."
  // decision: D-244 "A running earning loop shows on the card and the screen of its character as one line in the role `text`, „Pętla: {mapa} · przejście {n} · minuta {m} · domknięte {k}”, with the button „Zatrzymaj”, while the tile of that character in the card „Wyślij na wyprawę” of the page of a map stands dimmed, takes no pick and says in its line of where the character is that it is in an earning loop on that map (D-329)."
  await onPage(async ({ root }) => {
    const address = fakeAddress("#/mapy/forest");
    const { view, held } = await viewOf(solvedAla(), address);
    const card = sendCardOf(root);
    assert.equal(
      tileLineOf(card, "Ala").textContent,
      "W obozie · wskrzeszenia 3 z 3",
    );
    // The first click judges and changes no game state, so nothing is saved for it (D-207).
    await press(buttonLabelled(card, "Puść w pętlę: Ala, mapa Las"));
    await inAct(async () => mock.timers.tick(100));
    await settle();
    assert.deepEqual(waitingCalls(held), [], "the judging saves nothing");
    // The button holds the focus at the press, as a click in a browser gives it.
    const second = buttonLabelled(card, "Puść mimo to: Ala, mapa Las");
    second.focus();
    await press(second);
    assert.equal(shownScreen(root), "maps", "the player stays on Mapy");
    assert.deepEqual(address.entries, ["#/mapy/forest"], "with no new entry");
    assert.equal(
      tileLineOf(card, "Ala").textContent,
      "Pętla: Las · wskrzeszenia 3 z 3",
    );
    assert.equal(
      tileOf(card, "Ala").getAttribute("aria-disabled"),
      "true",
      "the tile takes no pick",
    );
    assert.equal(buttonNamed(card, "Wejdź →").disabled, true);
    assert.equal(
      all(card).filter((element) =>
        element.getAttribute("aria-label")?.startsWith("Puść"),
      ).length,
      0,
    );
    assert.equal(
      pageDocument().activeElement,
      byClass(card, "send-card-heading")[0],
      "the focus goes to the heading of the card, where no character takes a pick",
    );
    assert.equal(
      byClass(rowOf(root, "Ala"), "team-member-loop")[0].textContent,
      "Pętla: Las · przejście 1 · minuta 0 · domknięte 0",
      "Siedziba holds the line as well",
    );
    // The one save is the start's: its game state holds the earning loop (D-207).
    assert.deepEqual(waitingCalls(held), ["saveGame"]);
    assert.notEqual(argsOf(held, "saveGame")[0].game.loops[1], undefined);
    await held.answer("saveGame", { kind: "saved", revision: 2 });
    assert.deepEqual(waitingCalls(held), [], "no save follows the start's");
    await inAct(() => view.dispose());
  });
});

// Catches a stop that asks first, one that leaves the line of the earning loop or none of the stop, and one
// that shows practice the earning loop did not gather (D-245).
test("„Zatrzymaj” stops at once and the row shows „Pętla zatrzymana” with the practice paid, or the bare words, until the next start", async () => {
  // decision: D-245 "„Zatrzymaj” is a destructive button that acts at once on the click: the items carried in the map run going on are lost, its loot stays out of the chest, the practice D-189 gives enters the character skills, and the character returns to its ordinary state"
  // decision: D-245 "On the character's card and screen, until the next send or start of that character and after a load of the saved game state too, stands in the role `text-secondary` „Pętla zatrzymana · wprawa: {umiejętność} +{n}, …”, or „Pętla zatrzymana” where the earning loop gathered no practice"
  await onPage(async ({ root }) => {
    const base = alaLoopingOlaFree();
    const gathering = {
      ...base,
      loops: {
        1: { ...base.loops[1], practice: { eating: 4, exploration: 12 } },
      },
    };
    const address = fakeAddress("#/");
    const { view } = await viewOf(gathering, address);
    const ala = rowOf(root, "Ala");
    await press(buttonNamed(ala, "Zatrzymaj"));
    assert.ok(!shown(byClass(ala, "team-member-loop")[0]));
    assert.ok(!shown(buttonNamed(ala, "Zatrzymaj")));
    const [stopped] = byClass(ala, "team-member-stopped");
    assert.ok(shown(stopped));
    assert.equal(
      stopped.textContent,
      "Pętla zatrzymana · wprawa: Eksploracja +12, Jedzenie +4",
    );
    assert.ok(!shown(byClass(rowOf(root, "Ola"), "team-member-stopped")[0]));

    // On the screen Mapy the character may enter again, and the next start clears the line.
    await follow(address, "#/mapy/forest");
    assert.equal(
      buttonNamed(sendCardOf(root), "Wejdź jako Ala →").disabled,
      false,
    );
    await startLoopOf(root, "Ala");
    await follow(address, "#/");
    assert.ok(!shown(stopped));
    assert.ok(shown(byClass(ala, "team-member-loop")[0]));
    await inAct(() => view.dispose());
  });

  await onPage(async ({ root }) => {
    const { view } = await viewOf(alaLoopingOlaFree());
    const ala = rowOf(root, "Ala");
    await press(buttonNamed(ala, "Zatrzymaj"));
    assert.equal(
      byClass(ala, "team-member-stopped")[0].textContent,
      "Pętla zatrzymana",
    );
    await inAct(() => view.dispose());
  });
});

// Catches a line lost on a load: the entry lives in the game state, so a game built from a state
// holding it shows the line, in that character's row alone (D-245).
test("a game built from a state with a stopped earning loop shows the line of the stop in that character's row", async () => {
  // decision: D-245 "On the character's card and screen, until the next send or start of that character and after a load of the saved game state too, stands in the role `text-secondary` „Pętla zatrzymana · wprawa: {umiejętność} +{n}, …”, or „Pętla zatrzymana” where the earning loop gathered no practice"
  await onPage(async ({ root }) => {
    const base = alaLoopingOlaFree();
    const { view } = await viewOf({
      ...base,
      loops: {},
      stoppedLoops: { 1: { eating: 7 } },
    });
    assert.equal(
      byClass(rowOf(root, "Ala"), "team-member-stopped")[0].textContent,
      "Pętla zatrzymana · wprawa: Jedzenie +7",
    );
    assert.ok(!shown(byClass(rowOf(root, "Ola"), "team-member-stopped")[0]));
    await inAct(() => view.dispose());
  });
});

// Catches the chest inside the key of the rows: a deposit, or a take at another
// character's start, rebuilt every row of Siedziba and the card „Wyślij na wyprawę”, so a list open
// in the card went. The start is made on the screen Mapy, where the characters are sent from, and
// Siedziba, hidden meanwhile, draws the chest on. Ela takes the pick once Ola is in an earning loop,
// so the card keeps a list „Program” to stay.
test("a change of the chest redraws the chest alone: the rows of Siedziba and the card „Wyślij na wyprawę” stay, with its tiles and its list", async () => {
  await onPage(async ({ root }) => {
    const solved = { ...eatingPoint(), solvedMaps: ["forestEdge", "forest"] };
    const stocked = {
      ...solved,
      team: { ...solved.team, chest: { pieces: { stick: 10 } } },
    };
    const taking = editProgram(stocked, 1, {
      ...stocked.programs[0].program,
      tripPlan: { take: [{ item: "stick", count: 3 }], bring: [] },
    }).state;
    const three = createCharacter(
      createCharacter(taking, "Ola").state,
      "Ela",
    ).state;
    const team = completedByAll(three);
    const begun = startLoop(team, { mapId: "forest", characterId: 1 }, 5).state;
    const { view } = await viewOf(begun, fakeAddress("#/mapy/forest"));
    const row = rowOf(root, "Ala");
    const stop = buttonNamed(row, "Zatrzymaj");
    const card = sendCardOf(root);
    const tile = tileOf(card, "Ala");
    const list = listLabelled(card, "Program: Ola");
    assert.ok(list, "precondition: the card stands for Ola");
    const chestText = () =>
      childrenOf(byClass(root, "chest-grid")[0]).map((item) =>
        item.firstElementChild.getAttribute("aria-label"),
      );
    // The counter under the name of the tab „Skrzynka”, which follows the chest (D-184).
    const counter = () =>
      byClass(byClass(root, "headquarters")[0], "tab-counter")[1].textContent;
    assert.deepEqual(chestText(), ["patyk: 7"]);
    assert.ok(counter().startsWith("7 / "));

    // Ola's start takes three sticks out of the chest.
    await startLoopOf(root, "Ola");
    assert.deepEqual(chestText(), ["patyk: 4"]);
    assert.ok(counter().startsWith("4 / "));
    assert.equal(rowOf(root, "Ala"), row, "the row is the same element");
    assert.equal(buttonNamed(row, "Zatrzymaj"), stop);
    assert.equal(sendCardOf(root), card, "the card is the same element");
    assert.equal(tileOf(card, "Ala"), tile, "the tile is the same element");
    assert.equal(listLabelled(card, "Program: Ela"), list);
    await inAct(() => view.dispose());
  });
});
