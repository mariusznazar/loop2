// Walk of the merge: one enchanting on the built game, and the row „Teraz” after a fight.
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
import { MAPS } from "../../dist/browser/sim/data/maps.js";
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
const always = { condition: { kind: "always" } };

function armed(mapId, rules) {
  const program = setProgram(knownTeam(), programFromRules(...rules)).state;
  let state = send(program, { mapId, characterId: 1 }, 0).state;
  const { run } = state;
  const knife = drawPiece("stoneKnife", null, 1).piece;
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  backpack.wolfFang = 1;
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
  return setPaused(state, false).state;
}

const enchant = { ...always, action: { kind: "enchantFlame", item: "stoneKnife" } };

function enchanting() {
  let state = armed("forestEdge", [enchant]);
  for (let i = 0; i < 6; i += 1) state = advanceMinutes(state, 1).state;
  console.log("enchanting", JSON.stringify(state.run.current?.activity));
  return setPaused(state, true).state;
}

function afterFight() {
  for (const mapId of Object.keys(MAPS)) {
    let state;
    try {
      state = armed(mapId, [
        { ...always, action: { kind: "strike", item: "stoneKnife" } },
        enchant,
      ]);
    } catch {
      continue;
    }
    const knife = state.run.character.gearPieces.mainHand;
    for (let i = 0; i < 400; i += 1) {
      // Keep the enchanting repeatable and the mage alive, so that an attack falls into one.
      const { run: held } = state;
      state = { ...state, run: { ...held, natureEnergy: 100,
        body: { ...held.body, health: 100, satiety: 100, temperature: 37 },
        character: { ...held.character,
          backpack: { ...held.character.backpack, wolfFang: 1 },
          gearPieces: { ...held.character.gearPieces, mainHand: knife } } } };
      state = advanceMinutes(state, 1).state;
      const { run } = state;
      if (run.death || run.completion) break;
      const fight = run.lastCombat;
      const action = run.current?.activity.action;
      if (fight?.result && fight.resolveMinute === run.minute && action?.kind === "enchantFlame") {
        console.log("resolved", mapId, run.minute, fight.creatureId, fight.result, action.kind);
        return setPaused(state, true).state;
      }
    }
  }
  throw new Error("no resolved fight");
}

let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
});

for (const [name, build] of Object.entries({ enchanting, afterFight })) {
  for (const layout of ["computer", "phone"]) {
    test(`${name} ${layout}`, async () => {
      await player.putState(build());
      await game.onPage({ layout, player }, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "no-preference" });
        await openGame(page, game.origin(), { kind: "run", characterId: 1 });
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
          };
        });
        console.log(name, layout, JSON.stringify(read));
        if (layout === "phone") {
          const result = await measure(page);
          console.log(
            "measure",
            JSON.stringify([result.scrollsToTheSide, result.textOverItsFrame]),
          );
        }
        await page.screenshot({ path: `.runs/merge/${name}-${layout}.png` });
        if (name === "enchanting") {
          await page.getByRole("button", { name: "Wznów" }).click();
          const scene = page.locator(".scene").filter({ visible: true });
          for (let i = 0; i < 4; i += 1) {
            await page.waitForTimeout(430);
            await scene.screenshot({ path: `.runs/merge/frame-${layout}-${i}.png` });
          }
          console.log("scene canvas", await page.locator(".scene canvas").count());
        }
      });
    });
  }
}
