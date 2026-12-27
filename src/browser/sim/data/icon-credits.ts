/** The change made to the icon files copied from the source repository: the black background removed, the shape drawn light. */
export const CHANGES = "zmienione (bez tła, jasny kolor)";

/**
 * The credits of the icon files whose file name or page names a thing of the game's content, keyed
 * like the view's `ICON_CREDITS`, which takes them from here: content-identifiers keeps the names
 * of resources out of the view.
 */
export const CONTENT_ICON_CREDITS = {
  ore: {
    author: "Faithtoken",
    sourceUrl: "https://game-icons.net/1x1/faithtoken/ore.html",
    changes: CHANGES,
  },
} as const;
