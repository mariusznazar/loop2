/**
 * The menu bar (D-280): at the top of every screen of a signed-in player, and alone with the game's
 * name on a waiting screen (D-262). Over the game it holds the items Siedziba, Mapy, Programy and
 * Wiedza, as links to their screens and with no icons, the item of the place the player is at marked
 * (D-277), where the page gives them „Wróć do przejścia · {mapa} · minuta {m}” and after it „Wróć do
 * podróży · {kraina} · minuta {m}” (D-1472), and the menu „Konto” with the
 * account's address, „Pokaż podpowiedzi od nowa”, „Wyloguj” and, for an unconfirmed address, the sentence
 * about it with „Wyślij ponownie” (D-157, D-97, D-280).
 *
 * A journey that waits for the player (`ReturnEntry.waits`) has its link not among the items but in a
 * row of its own in `sign`, an element the page places under the bar: the row stays at the top of the
 * window as the page scrolls, which a link inside the bar cannot (styles.css, `.journey-sign`).
 *
 * Like the login card, the bar is a screen in React behind one boundary, `createMenuBar` (D-36): an
 * element of its own for the page to place, a first render that is synchronous, `update(props)` and
 * `dispose()`. The page calls them from an event handler or the continuation of an answer, never
 * from render or an effect. The page runs the logout itself, since it saves the game first; the bar
 * only shows the waiting and the sentence the page gives, and draws „Wyloguj” disabled, its text kept,
 * while the page says it is unavailable, as it does while the page waits for the reset of the game
 * (D-402). The bar sends „Wyślij ponownie” itself.
 * Nothing runs when the module is imported.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { createPortal, flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import type {
  Account,
  AccountClient,
  ConfirmationMessage,
} from "../account-api.js";
import { ABOUT } from "../sim/data/about.js";
import { ReactButton } from "./controls/react-button.js";
import { onHint } from "./controls/tutorial-reach.js";
import { messageSentence, UNCONFIRMED_SENTENCE } from "./email-status.js";
import type { Sentence } from "./email-status.js";
import { markedMenuItem, screenAddress } from "./screen-address.js";
import type { MenuItem, ReturnEntry, Screen } from "./screen-address.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";

/** What the page gives the bar; every call of `update` gives it whole. */
export type MenuBarProps = {
  /** The signed-in player's account; null on a waiting screen, where the bar holds the name alone. */
  account: Account | null;
  /** The screen the player is on, for the bar to mark its item; null marks none. */
  screen: Screen | null;
  /** „Wróć do przejścia”, where the game state holds a map run and the screen is not its own. */
  returnEntry: ReturnEntry | null;
  /** „Wróć do podróży”, where the game state holds a journey and the screen is not its own. */
  journeyEntry?: ReturnEntry;
  /**
   * The outcome of the confirmation message sent with a registration, which the menu starts with in
   * place of the unconfirmed sentence; read when the player's menu first stands.
   */
  registrationMessage: ConfirmationMessage | null;
  /**
   * The page's logout: whether it waits for the server, the sentence of an uncertain end, and
   * whether „Wyloguj” cannot be pressed now because the page waits for another request of the
   * account, the reset of the game (D-402); the text of the waiting is the logout's alone.
   */
  logout: {
    waiting: boolean;
    sentence: string | null;
    unavailable: boolean;
  };
};

export type MenuBarOptions = {
  client: Pick<AccountClient, "sendConfirmationMessage">;
  /** Called when the player asks for „Wyloguj”; the page then gives the bar `logout.waiting`. */
  onLogout: () => void;
  /** Called when the player asks for „Pokaż podpowiedzi od nowa”; the page brings the hints back. */
  onRestoreHints: () => void;
  /**
   * Called with whether the menu „Konto” stands open, each time that changes and with false when the
   * menu leaves the page, so that a window or a path of steps of the tutorial that waits for the menu
   * to close (D-528) hears of it.
   */
  onAccountMenu?: (open: boolean) => void;
  props: MenuBarProps;
};

/** The class of the journey's link, in the bar or in its own row, by which the focus finds it again. */
const JOURNEY_LINK = "journey-link";

/** The role of the text of the link of a journey that waits: a class of the stylesheet. */
const WAIT_ROLES = {
  discovery: "discovery",
  return: "positive",
  death: "danger",
} as const;

export type MenuBar = {
  /** The bar with its screen, for the page to place. */
  element: HTMLElement;
  /**
   * The row of a journey that waits, for the page to place under the bar in a box as long as the page;
   * empty while none waits.
   */
  sign: HTMLElement;
  /** Draws the bar anew from what the page gives; the menu keeps its state, but not for a new player. */
  update(props: MenuBarProps): void;
  /** Unmounts the bar and takes it out of the page; an answer still awaited is then ignored. */
  dispose(): void;
};

/** The items of the bar over the game, with the screens they lead to. */
const ITEMS: readonly {
  item: MenuItem;
  text: string;
  address: string;
}[] = [
  {
    item: "headquarters",
    text: "Siedziba",
    address: screenAddress({ kind: "headquarters" }),
  },
  {
    item: "maps",
    text: "Mapy",
    address: screenAddress({ kind: "maps" }),
  },
  {
    item: "programs",
    text: "Programy",
    address: screenAddress({ kind: "programs" }),
  },
  {
    item: "knowledge",
    text: "Wiedza",
    address: screenAddress({ kind: "knowledge" }),
  },
];

type RestoreHintsProps = {
  onRestoreHints: () => void;
};

/**
 * The item „Pokaż podpowiedzi od nowa” (D-280) and, after a click on it, the sentence under it
 * (D-285). It stands only in the open menu, so the sentence is gone when the menu opens again. The
 * item is never disabled.
 */
function RestoreHints({ onRestoreHints }: RestoreHintsProps) {
  const [said, setSaid] = useState(false);
  return (
    <>
      <ReactButton
        text="Pokaż podpowiedzi od nowa"
        onClick={() => {
          setSaid(true);
          onRestoreHints();
        }}
      />
      {said ? (
        <p className="account-menu-sentence" aria-live="polite">
          Podpowiedzi wrócą, gdy przyjdzie ich chwila.
        </p>
      ) : null}
    </>
  );
}

type AccountMenuProps = {
  client: MenuBarOptions["client"];
  account: Account;
  registrationMessage: ConfirmationMessage | null;
  logout: MenuBarProps["logout"];
  onLogout: () => void;
  onRestoreHints: () => void;
  onAccountMenu?: (open: boolean) => void;
};

/**
 * The menu „Konto”. It stands only for a signed-in player, so a new player gets a menu of their
 * own, closed, with no sentence of the one before. The open menu is a zone a step of the tutorial
 * keeps clear: a step of a later moment stands while it is open (D-528), and „Wyloguj” stays in reach.
 */
function AccountMenu({
  client,
  account,
  registrationMessage,
  logout,
  onLogout,
  onRestoreHints,
  onAccountMenu,
}: AccountMenuProps) {
  const [open, setOpen] = useState(false);
  // The latest callback, so that the effects below run on the menu's own changes alone.
  const told = useRef(onAccountMenu);
  told.current = onAccountMenu;
  const [sentence, setSentence] = useState<Sentence>(() =>
    registrationMessage === null
      ? UNCONFIRMED_SENTENCE
      : messageSentence(registrationMessage, account.email),
  );
  const [sending, setSending] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const accountButton = useRef<HTMLButtonElement>(null);
  const resendButton = useRef<HTMLButtonElement>(null);
  const logoutButton = useRef<HTMLButtonElement>(null);
  // Each sending takes the next number and only the last one's answer acts; leaving takes one too.
  const latest = useRef(0);
  const sendingNow = useRef(false);
  // The control to give focus once the commit under way is in the page: a button that waited was
  // disabled, and a disabled button lost the focus.
  const focusAfterCommit = useRef<RefObject<HTMLButtonElement | null> | null>(
    null,
  );
  const wasLoggingOut = useRef(logout.waiting);

  // The document's own events while the menu stands open: Escape, and a click outside it, which a press on
  // a hint of the tutorial is not (D-1130).
  useEffect(() => {
    if (!open) return;
    function close(): void {
      setOpen(false);
      accountButton.current?.focus();
    }
    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") close();
    }
    function onClick(event: MouseEvent): void {
      const inside = container.current;
      if (inside !== null && event.composedPath().includes(inside)) return;
      if (onHint(event)) return;
      setOpen(false);
      // The click has already moved the focus to the place it landed on, and it stays there. Where that
      // place takes none, the focus is on the body or on a control of the menu, which is going, so it
      // goes to „Konto”.
      const focused = document.activeElement;
      if (
        focused === null ||
        focused === document.body ||
        (inside !== null && inside.contains(focused))
      ) {
        accountButton.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  // After every commit: focus where a finished wait left it, only while the menu stands open.
  useLayoutEffect(() => {
    const target = focusAfterCommit.current;
    focusAfterCommit.current = null;
    if (open) target?.current?.focus();
    if (wasLoggingOut.current && !logout.waiting && open) {
      logoutButton.current?.focus();
    }
    wasLoggingOut.current = logout.waiting;
  });

  // The page hears whether the menu stands open, and that it is closed once it leaves the page.
  useEffect(() => {
    told.current?.(open);
  }, [open]);
  useEffect(
    () => () => {
      told.current?.(false);
    },
    [],
  );

  // An answer awaited when the menu leaves the page acts on nothing.
  useEffect(
    () => () => {
      latest.current += 1;
    },
    [],
  );

  function toggle(): void {
    if (open) {
      setOpen(false);
      accountButton.current?.focus();
    } else {
      setOpen(true);
    }
  }

  function resend(): void {
    if (sendingNow.current) return;
    sendingNow.current = true;
    const mine = ++latest.current;
    setSending(true);
    void client.sendConfirmationMessage().then((result) => {
      if (mine !== latest.current) return;
      sendingNow.current = false;
      setSending(false);
      if (result.ok) {
        setSentence(messageSentence(result.value, account.email));
        focusAfterCommit.current = resendButton;
      } else if (
        result.failure.kind === "refused" &&
        result.failure.code === "email-already-confirmed"
      ) {
        setConfirmed(true);
        // The button that waited is gone with its sentence: focus goes to the menu's own button.
        focusAfterCommit.current = accountButton;
      } else {
        setSentence({ text: result.failure.message, role: "warning" });
        focusAfterCommit.current = resendButton;
      }
    });
  }

  const unconfirmed = !account.emailConfirmed && !confirmed;
  return (
    <div className="account-menu" ref={container}>
      <ReactButton
        text="Konto"
        expanded={open}
        buttonRef={accountButton}
        onClick={toggle}
      />
      {open ? (
        <div className="account-menu-block" {...{ [TUTORIAL_MARKS.clear]: "" }}>
          <p className="account-menu-address">{account.email}</p>
          {account.role === "owner" ? (
            <a
              className="account-menu-panel-link"
              href={screenAddress({ kind: "accounts" })}
              onClick={() => {
                setOpen(false);
              }}
            >
              Panel właściciela
            </a>
          ) : null}
          {unconfirmed ? (
            <div className="account-menu-unconfirmed">
              <p
                className={
                  sentence.role === "warning"
                    ? "account-menu-sentence warning"
                    : "account-menu-sentence"
                }
                aria-live="polite"
              >
                {sentence.text}
              </p>
              <ReactButton
                text="Wyślij ponownie"
                waitingText={sending ? "Wysyłanie…" : null}
                buttonRef={resendButton}
                onClick={resend}
              />
            </div>
          ) : null}
          <div className="account-menu-logout">
            <RestoreHints onRestoreHints={onRestoreHints} />
            <ReactButton
              text="Wyloguj"
              waitingText={logout.waiting ? "Wylogowywanie…" : null}
              disabled={logout.unavailable}
              buttonRef={logoutButton}
              onClick={() => {
                if (!logout.waiting && !logout.unavailable) onLogout();
              }}
            />
            {logout.sentence === null ? null : (
              <p className="account-menu-sentence warning" aria-live="polite">
                {logout.sentence}
              </p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

type MenuBarViewProps = {
  client: MenuBarOptions["client"];
  onLogout: () => void;
  onRestoreHints: () => void;
  onAccountMenu?: (open: boolean) => void;
  props: MenuBarProps;
  /** Where the row of a journey that waits is drawn. */
  sign: HTMLElement;
};

/**
 * Whether the bar's name, its items and „Konto” fit in one line of the bar as it stands. The items are
 * measured by their links, whose widths do not change when the bar wraps, so the answer holds in both
 * states of the bar. A way back is the exception: on a phone its link is as wide as its row, which
 * changes when the bar wraps, and a bar with one is stacked whatever is measured.
 */
function fitsOnOneLine(bar: HTMLElement): boolean {
  const name = bar.querySelector<HTMLElement>(".menu-bar-name");
  const items = bar.querySelector<HTMLElement>(".menu-bar-items");
  const account = bar.querySelector<HTMLElement>(".account-menu");
  const view = bar.ownerDocument.defaultView;
  if (name === null || items === null || account === null || view === null) {
    return true;
  }
  const barGap = parseFloat(view.getComputedStyle(bar).columnGap) || 0;
  const itemGap = parseFloat(view.getComputedStyle(items).columnGap) || 0;
  const links = [...items.children];
  const itemsWidth =
    links.reduce((sum, link) => sum + link.getBoundingClientRect().width, 0) +
    itemGap * Math.max(links.length - 1, 0);
  const needed =
    name.getBoundingClientRect().width +
    itemsWidth +
    account.getBoundingClientRect().width +
    barGap * 2;
  return needed <= bar.clientWidth;
}

/** The bar: the name, over the game the items and the menu „Konto”. */
function MenuBarView({
  client,
  onLogout,
  onRestoreHints,
  onAccountMenu,
  props,
  sign,
}: MenuBarViewProps) {
  const { account, screen, returnEntry, journeyEntry } = props;
  const bar = useRef<HTMLDivElement>(null);
  const [stacked, setStacked] = useState(false);
  // Measures the bar after each draw, since the items and the name change with the props, and again
  // whenever the bar changes its size. The state changes only when the answer does.
  useLayoutEffect(() => {
    const element = bar.current;
    if (element === null) return;
    const measure = (): void => {
      setStacked(!fitsOnOneLine(element));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [props]);
  if (account === null) {
    return (
      <div className="menu-bar" ref={bar}>
        <span className="menu-bar-name">{ABOUT.name}</span>
      </div>
    );
  }
  const marked = screen === null ? null : markedMenuItem(screen);
  // The map run's first. Each has a row of its own in the phone layout, so the bar stacks there.
  // A journey that waits stands in its row under the bar instead.
  const waiting = journeyEntry?.waits ? journeyEntry : null;
  const waysBack = [returnEntry, waiting ? null : journeyEntry].filter(
    (entry) => !!entry,
  );
  const bare = (
    <nav
      className={
        stacked || waysBack.length > 0
          ? "menu-bar menu-bar-stacked"
          : "menu-bar"
      }
      ref={bar}
      aria-label="Nawigacja"
    >
      <span className="menu-bar-name">{ABOUT.name}</span>
      <div className="menu-bar-items">
        {ITEMS.map(({ item, text, address }) => (
          <a
            key={item}
            className="menu-bar-item"
            href={address}
            aria-current={item === marked ? "page" : undefined}
          >
            {text}
          </a>
        ))}
        {waysBack.map((entry) => (
          <a
            key={entry.address}
            className={
              entry === journeyEntry
                ? `menu-bar-item menu-bar-way-back ${JOURNEY_LINK}`
                : "menu-bar-item menu-bar-way-back"
            }
            href={entry.address}
          >
            {entry.text}
          </a>
        ))}
      </div>
      <AccountMenu
        client={client}
        account={account}
        registrationMessage={props.registrationMessage}
        logout={props.logout}
        onLogout={onLogout}
        onRestoreHints={onRestoreHints}
        onAccountMenu={onAccountMenu}
      />
    </nav>
  );
  return (
    <>
      {bare}
      {waiting && createPortal(<JourneySign entry={waiting} />, sign)}
    </>
  );
}

/** The row of a journey that waits: its link in the colour of what waits. */
function JourneySign({ entry }: { entry: ReturnEntry }) {
  return (
    <div className="journey-sign">
      <a
        className={`menu-bar-item ${JOURNEY_LINK} ${WAIT_ROLES[entry.waits!]}`}
        href={entry.address}
      >
        {entry.text}
      </a>
    </div>
  );
}

/**
 * Builds the bar in an element of its own, for the page to place. The render is synchronous, so
 * the bar stands in the element when this returns. Each bar is a new root: nothing the menu holds
 * outlives `dispose()`.
 */
export function createMenuBar(options: MenuBarOptions): MenuBar {
  const element = document.createElement("div");
  element.className = "menu-bar-host";
  const sign = document.createElement("div");
  sign.className = "journey-sign-host";
  const root = createRoot(element);
  let disposed = false;
  /** The journey's link where it holds the keyboard's focus. */
  function focusedJourneyLink(): Element | null {
    const focused = document.activeElement;
    return focused?.classList.contains(JOURNEY_LINK) ? focused : null;
  }
  function draw(props: MenuBarProps): void {
    const focused = focusedJourneyLink();
    flushSync(() => {
      root.render(
        <MenuBarView
          client={options.client}
          onLogout={options.onLogout}
          onRestoreHints={options.onRestoreHints}
          onAccountMenu={options.onAccountMenu}
          props={props}
          sign={sign}
        />,
      );
    });
    // The link leaves the bar for its row, or comes back, as another element: the focus goes with it.
    if (focused && !focused.isConnected) {
      const link = [element, sign]
        .map((box) => box.querySelector<HTMLElement>(`.${JOURNEY_LINK}`))
        .find((found) => found !== null);
      link?.focus({ preventScroll: true });
    }
  }
  draw(options.props);
  return {
    element,
    sign,
    update(props: MenuBarProps): void {
      if (!disposed) draw(props);
    },
    dispose(): void {
      disposed = true;
      root.unmount();
      element.remove();
      sign.remove();
    },
  };
}
