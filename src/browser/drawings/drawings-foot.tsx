/**
 * The foot of the drawings page (D-600): the credits of the packs of the scene's pictures, in the form
 * the game gives them (`creditLines` in `credit-lines.ts`, the pack lines), and a link to the text of
 * the licence of three.js, which the build writes beside the page as `three-LICENSE.txt`. The icons
 * are not credited here: the page draws no icon. Nothing runs when the module is imported.
 */
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { PACK_CREDITS } from "../view/credits.js";

/** The name of the file of the three.js licence that `scripts/static-files.mjs` writes beside the page. */
const THREE_LICENCE_FILE = "three-LICENSE.txt";

/**
 * The page in place of the drawings when the list of variants cannot be read: one sentence, then the
 * foot, so the page is not blank. Nothing else of the page is drawn.
 */
export function createNoVariantsPage(): HTMLElement {
  const element = document.createElement("main");
  element.className = "app-main drawings-page";
  const root = createRoot(element);
  flushSync(() => {
    root.render(
      <>
        <p className="drawings-cannot" role="status">
          Nie udało się wczytać listy rysunków.
        </p>
        <DrawingsFoot />
      </>,
    );
  });
  return element;
}

export function DrawingsFoot() {
  return (
    <section className="card drawings-foot">
      <h2 className="section-heading">Autorzy grafiki</h2>
      <ul className="drawings-credits">
        {PACK_CREDITS.map((pack) => (
          <li key={pack.name}>
            {`${pack.name}: „${pack.title}”, ${pack.author}, `}
            <a href={pack.sourceUrl} target="_blank" rel="noopener noreferrer">
              {pack.sourceSite}
            </a>
            {", "}
            <a href={pack.licenceUrl} target="_blank" rel="noopener noreferrer">
              {pack.licenceName}
            </a>
            {`, ${pack.changes}`}
          </li>
        ))}
      </ul>
      <p className="drawings-licence">
        <a href={THREE_LICENCE_FILE} target="_blank" rel="noopener noreferrer">
          Treść licencji biblioteki three.js
        </a>
      </p>
    </section>
  );
}
