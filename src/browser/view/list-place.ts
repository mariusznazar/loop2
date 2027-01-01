/**
 * Where a row of the list of rules stands in the window: under what sticks to its top, and
 * brought to its middle where it does not stand in it whole (D-1220, D-811). Nothing runs when the module is
 * imported.
 */

/** The upper and the lower edge of what is to stand in the window, in px from its top. */
type Edges = { top: number; bottom: number };

/**
 * The bottom of what sticks to the top of the window and so hides what lies under it: the row of a journey that
 * waits (`.journey-sign`, D-1472), and the lowest bar of tabs (`.tab-bar`, sticky in the phone layout) at the
 * top edge or at the foot of that row; 0 where nothing sticks there.
 */
export function stuckBarBottom(): number {
  const sign = document.querySelector(".journey-sign")?.getBoundingClientRect();
  const edge = sign !== undefined && sign.top <= 1 ? sign.bottom : 0;
  let bottom = edge;
  for (const bar of document.querySelectorAll<HTMLElement>(".tab-bar")) {
    const box = bar.getBoundingClientRect();
    if (box.top <= edge + 1 && box.bottom > bottom) bottom = box.bottom;
  }
  return bottom;
}

/**
 * How far to scroll the page so that `edges` stand in the middle of the room under what sticks there. What is
 * taller than that room starts at its top, so that its first line is not cut.
 */
export function toMiddle({ top, bottom }: Edges): number {
  const bar = stuckBarBottom();
  return Math.min(
    (top + bottom) / 2 - (bar + window.innerHeight) / 2,
    top - bar,
  );
}

/** Whether `edges` stand whole between what sticks to the top of the window and its lower edge. */
export function whollySeen({ top, bottom }: Edges): boolean {
  return top >= stuckBarBottom() && bottom <= window.innerHeight;
}
