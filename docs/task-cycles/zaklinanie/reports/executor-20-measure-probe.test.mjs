// Walk of slice 20: the row „Teraz” with a long action name on the built game. SHOT names the screenshots.
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import {
  advanceMinutes,
  createCharacter,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { drawPiece } from "../../dist/browser/sim/pieces.js";
import { knownTeam } from "../../tests/browser/known-game.mjs";
import {
  openGame,
  settled,
  withLocalGame,
} from "../../tests/browser/local-game.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

const measure = vm.runInThisContext(
  `(${readFileSync(new URL("../../.claude/skills/loop2-play/phone-measure.js", import.meta.url), "utf8")})`,
);
const SHOT = process.env.SHOT ?? "after";

function running(action) {
  const craftsman = action.kind === "craft";
  const team = craftsman
    ? createCharacter(knownTeam(), "Rzem", "craftsman").state
    : knownTeam();
  const program = setProgram(
    team,
    programFromRules({ condition: { kind: "always" }, action }),
  ).state;
  let state = send(program, { mapId: "forestEdge", characterId: craftsman ? 2 : 1 }, 0).state;
  const { run } = state;
  const knife = drawPiece("stoneKnife", null, 1).piece;
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  Object.assign(backpack, { wolfFang: 1, fiber: 8 });
  state = {
    ...state,
    run: {
      ...run,
      natureEnergy: 100,
      character: {
        ...run.character,
        backpack,
        gear: { ...run.character.gear, mainHand: "stoneKnife" },
        gearPieces: { ...run.character.gearPieces, mainHand: knife },
      },
    },
  };
  state = setPaused(state, false).state;
  for (let i = 0; i < 4; i += 1) {
    state = advanceMinutes(state, 1).state;
    if (state.run.current?.activity.kind === "action") break;
  }
  console.log("activity", JSON.stringify(state.run.current?.activity));
  return setPaused(state, true).state;
}

const CASES = {
  flame: { kind: "enchantFlame", item: "stoneKnife" },
  tunic: { kind: "craft", item: "fiberTunic" },
  short: { kind: "explore" },
};

let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
});

for (const [name, action] of Object.entries(CASES)) {
  for (const layout of ["phone", "computer"]) {
    test(`${name} ${layout}`, async () => {
      await player.putState(running(action));
      const characterId = action.kind === "craft" ? 2 : 1;
      await game.onPage({ layout, player }, async ({ page }) => {
        await openGame(page, game.origin(), { kind: "run", characterId });
        await settled(page);
        const row = page.locator(".now-row").filter({ visible: true });
        const read = await row.evaluate((el) => {
          const text = el.querySelector(".now-text");
          const box = (node) => {
            const r = node.getBoundingClientRect();
            return [r.left, r.top, r.right, r.bottom].map(Math.round);
          };
          return {
            row: box(el),
            text: box(text),
            textContent: el.textContent,
            scrollHeight: text.scrollHeight,
            clientHeight: text.clientHeight,
            lineHeight: getComputedStyle(text).lineHeight,
          };
        });
        console.log(name, layout, JSON.stringify(read));
        console.log(await row.ariaSnapshot());
        const result = await measure(page);
        console.log(layout, "clamp on", JSON.stringify(result.textOverItsFrame));
        // The stylesheet from before the slice: no clamp, so the long text is really cut.
        await row.locator(".now-text").evaluate((text) => {
          text.style.display = "block";
          text.style.webkitLineClamp = "none";
        });
        await settled(page);
        console.log(
          layout,
          "clamp off",
          JSON.stringify((await measure(page)).textOverItsFrame),
        );
      });
    });
  }
}
