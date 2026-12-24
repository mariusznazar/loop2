/**
 * The credits of the icons (D-27, D-47) in the two forms the game shows them: the row of a collapser (D-500)
 * with the list it folds, on the login card, and the window „Autorzy grafiki” over Siedziba, with the same
 * list unfolded. The list of credits is `CreditsList`, one for both, from `creditLines()`: per icon „{name}:
 * „{title}”, {author}, game-icons.net, CC BY 3.0, {changes}”, and after the icons the same line per pack of
 * the scene's pictures, the source page and the licence linked in a new tab.
 *
 * The section on the login card stands folded under its collapser; the list stays in the document and is
 * hidden while the section stands folded, so every credit is there as before. The whole row folds and
 * unfolds on a click, the collapser's own click reaching the row's one handler; the keyboard stops at the
 * collapser. The section keeps its state while the card around it changes, since it stands in the same place
 * of the tree.
 *
 * The window stands over the screen (`over-screen.tsx`): in the middle of the screen in the computer layout
 * and as a sheet from the bottom in the phone layout, with the heading „Autorzy grafiki” and „✕”, which stand
 * while the list under them scrolls, taking
 * the focus when it opens. The screen that opens it owns its state and gives it the control that opened
 * it, the focus going back to that control (`headquarters.tsx`).
 */
import { useId, useState, type RefObject } from "react";
import { creditLines } from "./credit-lines.js";
import { ReactButton } from "./controls/react-button.js";
import { OverScreen } from "./over-screen.js";

const CAPTION = "Autorzy grafiki";

function NewTabLink({ text, href }: { text: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {text}
    </a>
  );
}

/** The list of the credits of the icons and of the packs of the scene's pictures. */
function CreditsList({ id, hidden }: { id?: string; hidden?: boolean }) {
  return (
    <ul className="credits" id={id} hidden={hidden}>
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
      <CreditsList id={listId} hidden={!open} />
    </div>
  );
}

/**
 * The window „Autorzy grafiki” over Siedziba (D-27): the heading and the list unfolded, in the block over
 * the screen, which closes with „✕”, with a click outside it and with Escape, and gives the focus to
 * `opener`. The width, the radius and the padding of the window in the middle stand in `credits.css`.
 */
export function CreditsWindow({
  opener,
  onClose,
}: {
  opener: RefObject<HTMLElement | null>;
  onClose: () => void;
}) {
  return (
    <OverScreen
      opener={opener}
      label={CAPTION}
      onClose={onClose}
      place="middle"
      sheetOnPhone
      closeButton
      takesFocus
      className="credits-window"
    >
      <h2 className="credits-window-heading">{CAPTION}</h2>
      <CreditsList />
    </OverScreen>
  );
}
