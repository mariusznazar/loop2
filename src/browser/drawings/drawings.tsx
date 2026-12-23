/**
 * The entry of the drawings page (D-600), which `npm run drawings` builds apart from the game, so
 * nothing of it is compiled into what `npm run build` writes. The page is one React root on a host
 * element it appends to the body.
 */
import { createRoot } from "react-dom/client";

/** The page's marker: it stands in this module and in the page's HTML, in no other file of src. */
export const PAGE_MARKER = "loop2-drawings-page";

document.body.dataset.page = PAGE_MARKER;
const host = document.createElement("main");
document.body.append(host);
createRoot(host).render(<h1>Przegląd rysunków</h1>);
