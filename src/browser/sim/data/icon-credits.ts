/** The change made to the icon files copied from the source repository: the black background removed, the shape drawn light. */
export const CHANGES = "zmienione (bez tła, jasny kolor)";

/**
 * The credits of the icon files whose file name or page names a thing of the game's content, keyed
 * like the view's `ICON_CREDITS`, which takes them from here: content-identifiers keeps the names
 * of resources out of the view.
 */
export const CONTENT_ICON_CREDITS = {
  "chef-toque": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/chef-toque.html",
    changes: CHANGES,
  },
  "lantern-flame": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/lantern-flame.html",
    changes: CHANGES,
  },
  broadsword: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/broadsword.html",
    changes: CHANGES,
  },
  breastplate: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/breastplate.html",
    changes: CHANGES,
  },
  "war-pick": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/war-pick.html",
    changes: CHANGES,
  },
  furnace: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/furnace.html",
    changes: CHANGES,
  },
  ore: {
    author: "Faithtoken",
    sourceUrl: "https://game-icons.net/1x1/faithtoken/ore.html",
    changes: CHANGES,
  },
  // Cut from the icon of mining, whose rock was taken out; its page and title stay those of the source.
  pickaxe: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/mining.html",
    changes: "zmienione (bez tła, jasny kolor, bez skały)",
  },
  "camp-cooking-pot": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/camp-cooking-pot.html",
    changes: CHANGES,
  },
  cauldron: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/cauldron.html",
    changes: CHANGES,
  },
  "teapot-leaves": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/teapot-leaves.html",
    changes: CHANGES,
  },
} as const;
