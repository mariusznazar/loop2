/**
 * The entry of the drawings page (D-600), which `npm run drawings` builds apart from the game, so
 * nothing of it is compiled into what `npm run build` writes. It marks the body, reads the list of the
 * variants the command wrote beside the page and puts the page into the body, drawn with what the
 * browser gives. Beyond this directory the page imports only modules the game itself uses.
 */
import { errorWords } from "../view/last-resort.js";
import { loadPicture } from "../view/scene-pictures.js";
import { openStage } from "../view/stage.js";
import { drawingSurroundings } from "./drawing-unit.js";
import { createNoVariantsPage } from "./drawings-foot.js";
import { createDrawingsPage } from "./drawings-page.js";
import { GAME_DRAWINGS } from "./drawings-list.js";
import type { Variant } from "./drawings-list.js";

/** The page's marker: it stands in this module and in the page's HTML, in no other file of src. */
export const PAGE_MARKER = "loop2-drawings-page";

/** The variants, in the shape `scripts/drawing-variants.mjs` has checked and written. */
async function readVariants(): Promise<Variant[]> {
  const answer = await fetch("variants.json");
  if (!answer.ok) throw new Error(`variants.json: HTTP ${answer.status}`);
  return (await answer.json()) as Variant[];
}

document.body.dataset.page = PAGE_MARKER;
// Where the list cannot be read the page says so in one sentence, with its foot, and draws nothing.
const variants = await readVariants().catch((error: unknown) => {
  const { kind } = errorWords(error);
  console.error(
    `drawings-not-drawn kind=${kind} code=variants-missing place=drawings/drawings.readVariants`,
  );
  return null;
});
document.body.append(
  variants === null
    ? createNoVariantsPage()
    : createDrawingsPage(
        {
          ...drawingSurroundings(window),
          createCanvas: () => document.createElement("canvas"),
          openStage,
          loadPicture,
        },
        GAME_DRAWINGS,
        variants,
      ).element,
);
