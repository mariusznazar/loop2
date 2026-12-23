/**
 * The entry of the drawings page (D-600), which `npm run drawings` builds apart from the game, so
 * nothing of it is compiled into what `npm run build` writes. It marks the body, reads the list of the
 * variants the command wrote beside the page and puts the page into the body, drawn with what the
 * browser gives. Beyond this directory the page imports only modules the game itself uses.
 */
import { openStage } from "../view/stage.js";
import { drawingSurroundings } from "./drawing-unit.js";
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
const page = createDrawingsPage(
  {
    ...drawingSurroundings(window),
    createCanvas: () => document.createElement("canvas"),
    openStage,
    async loadPicture(address) {
      const picture = document.createElement("img");
      picture.src = address;
      await picture.decode();
      return picture;
    },
  },
  GAME_DRAWINGS,
  await readVariants(),
);
document.body.append(page.element);
