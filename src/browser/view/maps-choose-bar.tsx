/**
 * „Wejdź — wybierz postać” of the screen Mapy (D-327): a bar pinned at the bottom of the screen, standing
 * only while no part of the section „Kto idzie” lies in the window, in every layout and window, and none
 * while its heading or any of its characters is in sight, so the button never stands where its click
 * would move nothing. Its click brings the heading of „Kto idzie” to the top of the window and gives it
 * the focus. The browser's watch of what lies in the window (`IntersectionObserver`) tells it when the
 * section leaves the window and comes back; a page whose window has no such watch draws no bar. The bar
 * stands in a place at the end of the screen that is there whether the bar stands or not, so its coming
 * and going moves nothing of the screen and it covers nothing the player cannot scroll out from under
 * it. Nothing runs when the module is imported.
 */
import { type RefObject, useEffect, useRef, useState } from "react";
import { ReactButton } from "./controls/react-button.js";

/** The button of the bar, which takes the player to „Kto idzie” to pick the character who enters. */
const CHOOSE_TEXT = "Wejdź — wybierz postać";

/**
 * Whether no part of the element of `target` lies in the window, as the window's watch last told it;
 * false before the watch has told anything, and always false where the window has no watch. When the
 * element comes back into the window while the focus stands in `bar`, which then leaves, the focus goes
 * to `heading`, with no scroll, so it does not fall to the page (styleguide rule "Focus does not fall to
 * the page").
 */
function useOutOfWindow(
  target: RefObject<HTMLElement | null>,
  bar: RefObject<HTMLElement | null>,
  heading: RefObject<HTMLElement | null>,
): boolean {
  const [out, setOut] = useState(false);
  useEffect(() => {
    const element = target.current;
    const view = element?.ownerDocument.defaultView;
    if (
      element === null ||
      view == null ||
      view.IntersectionObserver === undefined
    )
      return;
    const watch = new view.IntersectionObserver((entries) => {
      const last = entries[entries.length - 1];
      if (last === undefined) return;
      const held = bar.current;
      if (
        last.isIntersecting &&
        held !== null &&
        held.contains(held.ownerDocument.activeElement)
      )
        heading.current?.focus({ preventScroll: true });
      setOut(!last.isIntersecting);
    });
    watch.observe(element);
    return () => {
      watch.disconnect();
    };
  }, [target, bar, heading]);
  return out;
}

/** Brings the heading to the top of the window and gives it the focus, which it takes from the script alone. */
function takeTo(heading: HTMLElement | null): void {
  if (heading === null) return;
  if (typeof heading.scrollIntoView === "function")
    heading.scrollIntoView({ block: "start" });
  heading.focus({ preventScroll: true });
}

/**
 * The place of the bar at the end of the screen, and the bar in it while the section `section` lies wholly
 * out of the window; the bar's button takes the player to the heading `heading` of that section.
 */
export function ChooseBar({
  section,
  heading,
}: {
  section: RefObject<HTMLElement | null>;
  heading: RefObject<HTMLElement | null>;
}) {
  const bar = useRef<HTMLDivElement>(null);
  const out = useOutOfWindow(section, bar, heading);
  return (
    <div className="maps-choose-dock">
      {out ? (
        <div className="maps-choose-bar" ref={bar}>
          <div className="maps-choose-bar-row">
            <ReactButton
              text={CHOOSE_TEXT}
              onClick={() => takeTo(heading.current)}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
