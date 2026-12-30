/**
 * Where a row of the list of rules stands in the window: under the bar of tabs that sticks to its top, and
 * brought to its middle where it does not stand in it whole (D-1220, D-811). Nothing runs when the module is
 * imported.
 */

/** The upper and the lower edge of what is to stand in the window, in px from its top. */
type Edges = { top: number; bottom: number };

/**
 * The bottom of the lowest bar of tabs that sticks to the top of the window and so hides what lies under it
 * (`.tab-bar`, sticky at the top in the phone layout); 0 where no bar sticks there.
 */
export function stuckBarBottom(): number {
  let bottom = 0;
  for (const bar of document.querySelectorAll<HTMLElement>(".tab-bar")) {
    const box = bar.getBoundingClientRect();
    if (box.top <= 1 && box.bottom > bottom) bottom = box.bottom;
  }
  return bottom;
}

/**
 * How far to scroll the page so that `edges` stand in the middle of the room under the bar of tabs. What is
 * taller than that room starts at its top, so that its first line is not cut.
 */
export function toMiddle({ top, bottom }: Edges): number {
  const bar = stuckBarBottom();
  return Math.min(
    (top + bottom) / 2 - (bar + window.innerHeight) / 2,
    top - bar,
  );
}

/** Whether `edges` stand whole between the bar of tabs and the lower edge of the window. */
export function whollySeen({ top, bottom }: Edges): boolean {
  return top >= stuckBarBottom() && bottom <= window.innerHeight;
}
