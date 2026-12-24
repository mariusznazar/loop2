/**
 * The foot of the drawings page (D-600): a link to the text of the licence of three.js, which the build
 * writes beside the page as `three-LICENSE.txt`. No picture is credited here: no picture of the scene owes
 * a credit (D-271), and the page draws no icon. Nothing runs when the module is imported.
 */
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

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
      <p className="drawings-licence">
        <a href={THREE_LICENCE_FILE} target="_blank" rel="noopener noreferrer">
          Treść licencji biblioteki three.js
        </a>
      </p>
    </section>
  );
}
