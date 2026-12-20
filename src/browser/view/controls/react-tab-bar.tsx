/**
 * The bar of tabs (D-276, D-265), a shared control: the tab buttons, shared buttons of the kind
 * `tab`, are the direct children of a container of the class `tabs`, which scrolls sideways inside
 * its frame where they do not fit. The frame stays at the top of the window while the content under
 * it scrolls, and draws, at each edge beyond which tabs remain, a fade with a chevron, which takes
 * no click and no key. The chosen tab scrolls into view by itself when the choice changes and when
 * the bar gets another width; between those the bar stays where the player put it. The classes it
 * draws are what `styles.css` reads, so the look and the motion stay there; the control imports no
 * module of a screen (D-395).
 */
import { useLayoutEffect, useRef, useState } from "react";
import { Chevron, ReactButton } from "./react-button.js";
import type { TabCounter } from "./react-button.js";

/**
 * A tab as a screen gives it: the key it is picked by, its name, the counter under the name and
 * `fresh`, which marks that something new waits in the tab, so that the tab draws its dot (D-416, D-534).
 */
export type Tab<Key extends string> = {
  key: Key;
  text: string;
  counter?: TabCounter;
  fresh?: boolean;
};

/** The counter a tab draws: its own, with the dot of `fresh` where the tab gives one. */
function counterOf<Key extends string>(tab: Tab<Key>): TabCounter | undefined {
  if (tab.fresh === undefined) return tab.counter;
  return { ...tab.counter, fresh: tab.fresh };
}

export type ReactTabBarProps<Key extends string> = {
  tabs: readonly Tab<Key>[];
  /** The key of the tab that is chosen. */
  chosen: Key;
  /** Called with the key of a tab the player picks, the chosen one included. */
  onPick: (key: Key) => void;
  /** Locks every tab, while the screen around the bar waits for the server. */
  disabled?: boolean;
  /** The lower tabs of a dense place. */
  dense?: boolean;
  /** The bar stands on a panel, and not on the page. */
  onPanel?: boolean;
  /** A class the place gives the frame, such as for the space around it. */
  className?: string;
};

/** The edges beyond which tabs remain, as the names of the edges. */
type Beyond = "" | "left" | "right" | "left right";

/** A pixel of play, since a browser gives a scroll in fractions of a pixel. */
const PLAY = 1;

function edgesBeyond(scroller: HTMLElement): Beyond {
  const left = scroller.scrollLeft > PLAY;
  const right =
    scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - PLAY;
  if (left) return right ? "left right" : "left";
  return right ? "right" : "";
}

/**
 * Scrolls the bar to its chosen tab where that tab does not stand in view clear of the fades, whose
 * width the stylesheet gives as the scroll padding. The page itself is not scrolled. A bar with no
 * width, built out of the page or hidden, is left as it is.
 */
function revealChosen(scroller: HTMLElement): void {
  const tab = scroller.querySelector<HTMLElement>('[aria-pressed="true"]');
  const view = scroller.ownerDocument.defaultView;
  if (tab === null || view === null || scroller.clientWidth === 0) return;
  const clear =
    parseFloat(view.getComputedStyle(scroller).scrollPaddingLeft) || 0;
  const start = Math.max(0, tab.offsetLeft - clear);
  const end = tab.offsetLeft + tab.offsetWidth + clear - scroller.clientWidth;
  if (scroller.scrollLeft > start || scroller.scrollLeft < end)
    scroller.scrollLeft = start;
}

/** The drawing at an edge beyond which tabs remain, over the tabs and hidden from the reader. */
function Fade({ side }: { side: "left" | "right" }) {
  return (
    <span className={`tab-bar-fade ${side}`} aria-hidden="true">
      <Chevron className="tab-bar-chevron" left={side === "left"} />
    </span>
  );
}

export function ReactTabBar<Key extends string>({
  tabs,
  chosen,
  onPick,
  disabled,
  dense,
  onPanel,
  className,
}: ReactTabBarProps<Key>) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState<Beyond>("");
  const keys = tabs.map((tab) => tab.key).join(" ");

  // The bar is laid out by the browser, outside React: it is read and scrolled after the commit,
  // and again when it or a tab of it changes its size. `keys` names the tabs observed.
  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller === null) return;
    let width = scroller.clientWidth;
    revealChosen(scroller);
    setEdges(edgesBeyond(scroller));
    const Observer = scroller.ownerDocument.defaultView?.ResizeObserver;
    if (Observer === undefined) return;
    const observer = new Observer(() => {
      if (scroller.clientWidth !== width) {
        width = scroller.clientWidth;
        revealChosen(scroller);
      }
      setEdges(edgesBeyond(scroller));
    });
    observer.observe(scroller);
    for (const tab of scroller.children) observer.observe(tab);
    return () => {
      observer.disconnect();
    };
  }, [chosen, keys]);

  return (
    <div
      className={[
        "tab-bar",
        onPanel ? "on-panel" : undefined,
        dense ? "dense" : undefined,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className="tabs"
        ref={scrollerRef}
        onScroll={(event) => {
          setEdges(edgesBeyond(event.currentTarget));
        }}
      >
        {tabs.map((tab) => (
          <ReactButton
            key={tab.key}
            kind="tab"
            text={tab.text}
            counter={counterOf(tab)}
            selected={tab.key === chosen}
            disabled={disabled}
            onClick={() => {
              onPick(tab.key);
            }}
          />
        ))}
      </div>
      {edges.includes("left") ? <Fade side="left" /> : null}
      {edges.includes("right") ? <Fade side="right" /> : null}
    </div>
  );
}
