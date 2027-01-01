// The screens the tests in the browser go through: one of each kind the game knows, opened by its
// address on the state of known-game.mjs, and the measure of the layout of what one shows.
import { readFileSync } from "node:fs";
import vm from "node:vm";
import {
  CHARACTER_ID,
  FIRST_MAP,
  FUNCTION_ID,
  JOURNEY_CHARACTER_ID,
  PROGRAM_ID,
} from "./known-game.mjs";

/** The screen opened for each kind of `SCREEN_KINDS`; screen-layout.test.mjs fails where one lacks. */
export const SCREENS = {
  headquarters: { kind: "headquarters" },
  character: { kind: "character", characterId: CHARACTER_ID },
  programs: { kind: "programs" },
  program: { kind: "program", programId: PROGRAM_ID },
  function: { kind: "function", functionId: FUNCTION_ID },
  run: { kind: "run", characterId: CHARACTER_ID },
  maps: { kind: "maps" },
  map: { kind: "map", mapId: FIRST_MAP },
  journeyPage: { kind: "journeyPage" },
  journey: { kind: "journey", characterId: JOURNEY_CHARACTER_ID },
  knowledge: { kind: "knowledge" },
  accounts: { kind: "accounts" },
};

const MEASURE = new URL(
  "../../.claude/skills/loop2-play/phone-measure.js",
  import.meta.url,
);
/** The file holds one function and no module, as `playwright-cli run-code` takes it. */
export const measure = vm.runInThisContext(
  `(${readFileSync(MEASURE, "utf8")})`,
  { filename: "phone-measure.js" },
);

/** The tabs of the screen the player sees. */
export const openTabs = (page) =>
  page.locator(".tab-bar .tabs > button").filter({ visible: true });

/** Waits until `tab` is the chosen one of its bar (D-276). */
export async function chosen(page, tab) {
  await page.waitForFunction(
    (each) => each.getAttribute("aria-pressed") === "true",
    await tab.elementHandle(),
  );
}
