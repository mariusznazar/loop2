/**
 * The button „⋯” with its menu, a shared control in React (D-501, D-265). The button is plain and named
 * for a reader of the screen; it says by `aria-expanded` whether the menu stands open. The menu holds
 * the actions and the lines of text the screen gives it, in their order. It opens on a click and from
 * the keyboard and closes on Escape, on a click outside it, on a second click on „⋯” and on the pick of
 * an action; a press on a hint of the tutorial is no click outside it (D-1130); focus goes as the menu
 * „Konto” gives it (D-285). An action that stands off may say why in a line right after it, which
 * describes it, and focus it held passes to „⋯”. `tests/view/shared-controls.test.mjs` holds each case
 * of it. Nothing here runs when the module is imported.
 */
import {
  Fragment,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ReactButton } from "./react-button.js";
import { onHint } from "./tutorial-reach.js";

/** An action the player picks; its result stands outside the menu, so the menu closes at the pick. */
export type MoreMenuAction = {
  kind: "action";
  key: string;
  text: string;
  /** Drawn as a destructive button, for an action that drops work, such as „Zakończ”. */
  destructive?: boolean;
  /** Given true, the action stands off in the menu and a click on it picks nothing, as a move at an end of its list does. */
  disabled?: boolean;
  /**
   * Why the action stands off: a line in `text-secondary` right after it, which describes its button for
   * a reader of the screen.
   */
  reason?: string;
  /**
   * Given true, the result of the pick may take the focus itself, as the question of D-173 does after
   * „Zakończ”, so the button „⋯” takes it back only where the result took none.
   */
  takesFocus?: boolean;
  onPick: () => void;
};

/** A line of text the menu holds, with no button; a warning stands in `warning`. */
export type MoreMenuLine = {
  kind: "line";
  key: string;
  text: string;
  warning?: boolean;
};

export type MoreMenuItem = MoreMenuAction | MoreMenuLine;

export type ReactMoreMenuProps = {
  /** What the menu holds, in its order. */
  items: readonly MoreMenuItem[];
  /**
   * Given true, the screen holds the menu closed, as the end-of-run window does when it opens (D-370);
   * a click on „⋯” while it stands does not open the menu.
   */
  shut?: boolean;
  /**
   * The name a reader of the screen hears for the button; left out, „Więcej”. A screen that draws one
   * „⋯” for each of several rows names each for its row.
   */
  label?: string;
};

/** The name a reader of the screen hears; the text „⋯” alone says nothing to it. */
const MORE_LABEL = "Więcej";

export function ReactMoreMenu({
  items,
  shut = false,
  label = MORE_LABEL,
}: ReactMoreMenuProps) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // The screen's `shut` closes the menu at the render that brings it, so the menu does not stand open
  // again by itself once the screen lets go of it.
  if (shut && open) setOpen(false);

  // The document's own events while the menu stands open: Escape, and a click outside it.
  useEffect(() => {
    if (!open) return;
    function close(): void {
      setOpen(false);
      button.current?.focus();
    }
    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") close();
    }
    function onClick(event: MouseEvent): void {
      const inside = container.current;
      if (inside !== null && event.composedPath().includes(inside)) return;
      if (onHint(event)) return;
      setOpen(false);
      // A click has already moved the focus to the place it landed on, and it stays there. Where that
      // place takes none, the focus is on the body, on a control of the menu, which is going, or on
      // a container the page focuses only by its tabindex of -1, such as the screen's own, which a
      // press on plain text inside it focuses; so it goes to „⋯”.
      const focused = document.activeElement;
      if (
        focused === null ||
        focused === document.body ||
        focused.getAttribute("tabindex") === "-1" ||
        (inside !== null && inside.contains(focused))
      ) {
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  // An action may go off while the menu stands open and it holds the focus, which then passes to „⋯”.
  useLayoutEffect(() => {
    const focused = container.current?.ownerDocument.activeElement;
    if (focused?.matches(":disabled") && container.current?.contains(focused))
      button.current?.focus();
  });

  function toggle(): void {
    if (open) {
      setOpen(false);
      button.current?.focus();
    } else {
      setOpen(true);
    }
  }

  function pick(action: MoreMenuAction): void {
    setOpen(false);
    if (action.takesFocus !== true) button.current?.focus();
    action.onPick();
    // An action whose result may take the focus does not always: „Zakończ” while its question stands,
    // or after halt, asks nothing. The focus then stands on the action's button, which goes with the
    // menu, or on the body, where that button has gone already; it goes to „⋯”, not to the page.
    const focused = document.activeElement;
    if (
      focused === null ||
      focused === document.body ||
      container.current?.contains(focused) === true
    ) {
      button.current?.focus();
    }
  }

  return (
    <div className="more-menu" ref={container}>
      <ReactButton
        text="⋯"
        label={label}
        expanded={open}
        buttonRef={button}
        onClick={toggle}
      />
      {open ? <ReactMoreMenuBlock items={items} onPick={pick} /> : null}
    </div>
  );
}

/**
 * What an open menu draws: its lines and its actions in their order. The menu draws it through the
 * pick that closes it; the page of every state (`kitchen-sink`) draws it with no pick, so its sample of
 * the open menu stands from the same markup.
 */
export function ReactMoreMenuBlock({
  items,
  onPick,
}: {
  items: readonly MoreMenuItem[];
  onPick?: (action: MoreMenuAction) => void;
}) {
  const id = useId();
  return (
    <div className="more-menu-block">
      {items.map((item) =>
        item.kind === "line" ? (
          <p
            key={item.key}
            className={
              item.warning === true
                ? "more-menu-line warning"
                : "more-menu-line"
            }
          >
            {item.text}
          </p>
        ) : (
          <Fragment key={item.key}>
            <ReactButton
              text={item.text}
              kind={item.destructive === true ? "destructive" : undefined}
              disabled={item.disabled}
              describedBy={
                item.reason === undefined ? undefined : `${id}-${item.key}`
              }
              onClick={onPick === undefined ? undefined : () => onPick(item)}
            />
            {item.reason === undefined ? null : (
              <p
                className="more-menu-line more-menu-reason"
                id={`${id}-${item.key}`}
              >
                {item.reason}
              </p>
            )}
          </Fragment>
        ),
      )}
    </div>
  );
}
