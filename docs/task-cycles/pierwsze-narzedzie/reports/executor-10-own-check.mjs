// Own-work check of slice 10: during a manual map run the screen Postać reads the toporek as the game
// state keeps it at the character (D-462), the line of the gear reads the run's piece, and after
// „Zakończ” the screen reads the worn piece. page-document.mjs starts the memory limit before jsdom.
import { assert, inAct, withPage } from "../../tests/view/page-document.mjs";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  end,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import { gearLine } from "../../dist/browser/view/gear-lines.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const lines = (root) =>
  [...root.querySelectorAll(".character-gear-wear")].map((e) => e.textContent);

async function screenLines(state) {
  let read;
  await withPage(async ({ root }) => {
    await inAct(() => {
      const screen = createCharacterScreen({
        onBuy: () => {},
        onStop: () => {},
        onPutOn: () => {},
        onTakeOff: () => {},
        props: { state, nowMs: 1_800_000_000_000, characterId: 1 },
      });
      root.append(screen.element);
    });
    read = lines(root);
  });
  return read;
}

test("a gathering of a map run wears the line of the gear at once and the screen Postać after „Zakończ”", async () => {
  let state = setProgram(
    newKnowingGame(),
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "gather", resource: "stick" },
    }),
  ).state;
  state = createCharacter(state, "Ala").state;
  const [character] = state.team.characters;
  const piece = {
    kind: "stoneHatchet",
    numbers: { shortening: 4, uses: 30 },
    wear: 6,
  };
  state = {
    ...state,
    solvedMaps: ["forestEdge"],
    team: {
      ...state.team,
      characters: [
        {
          ...character,
          gear: { ...character.gear, pocket1: "stoneHatchet" },
          gearPieces: { ...character.gearPieces, pocket1: piece },
        },
      ],
    },
  };
  state = send(state, { mapId: "forest", characterId: 1 }, 0).state;
  state = {
    ...state,
    run: {
      ...state.run,
      tiles: state.run.tiles.map((tile) =>
        sameHex(tile.at, state.run.character.at)
          ? { ...tile, revealed: true, stock: { stick: 60 } }
          : tile,
      ),
    },
  };
  state = advanceMinutes(state, 8).state;
  assert.equal(state.run.character.gearPieces.pocket1.wear, 1 + 6);
  assert.equal(
    gearLine(state.run.character),
    "Wyposażenie: toporek pod ręką (Toporek — 23/30 użyć)",
  );
  assert.deepEqual(await screenLines(state), [
    "Toporek — 24/30 użyć, 4 min szybciej",
  ]);
  assert.deepEqual(await screenLines(end(state).state), [
    "Toporek — 23/30 użyć, 4 min szybciej",
  ]);
});
