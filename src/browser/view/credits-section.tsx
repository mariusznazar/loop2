/**
 * The credits of the icons (D-27, D-47) as the row of a collapser (D-500) and the list it folds: the
 * shared collapser, the caption „Autorzy grafiki” beside it, and the list of credits, which stays in
 * the document and is hidden while the section stands folded, so every credit is there as before. The
 * whole row folds and unfolds on a click, the collapser's own click reaching the row's one handler;
 * the keyboard stops at the collapser. The section stands folded where it is drawn, on the login card
 * and at the bottom of Siedziba, and keeps its state while the screen around it changes, since it
 * stands in the same place of the tree. Its content is from `creditLines()`: per icon „{name}:
 * „{title}”, {author}, game-icons.net, CC BY 3.0, {changes}”, and after the icons the same line per
 * pack of the scene's pictures, the source page and the licence linked in a new tab.
 */
import { useId, useState } from "react";
import { creditLines } from "./credit-lines.js";
import { ReactButton } from "./controls/react-button.js";

const CAPTION = "Autorzy grafiki";

function NewTabLink({ text, href }: { text: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {text}
    </a>
  );
}

/** The section of credits: the row of its collapser, folded at first, and the list of the credits. */
export function CreditsSection() {
  const [open, setOpen] = useState(false);
  const listId = useId();
  return (
    <div className="credits-section">
      {/* The collapser is the row's one control; a click anywhere on the row reaches the same
          toggle, the collapser's own click included, which bubbles to it. */}
      <div
        className="credits-row collapser-row"
        onClick={() => {
          setOpen(!open);
        }}
      >
        <ReactButton
          kind="collapser"
          label={CAPTION}
          expanded={open}
          controls={listId}
        />
        <span className="credits-caption">{CAPTION}</span>
      </div>
      <ul className="credits" id={listId} hidden={!open}>
        {creditLines().map((credit) => (
          <li key={credit.name}>
            {`${credit.name}: „${credit.title}”, ${credit.author}, `}
            <NewTabLink text={credit.sourceSite} href={credit.sourceUrl} />
            {", "}
            <NewTabLink text={credit.licenceName} href={credit.licenceUrl} />
            {`, ${credit.changes}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
