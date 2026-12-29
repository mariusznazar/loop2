/** Credits of the icon files in assets/icons that come from game-icons.net, the product's own drawings having none (D-27). */
export type IconCredit = {
  /** Author, as the source repository's licence file names the contributor of the icon's folder. */
  author: string;
  /** Page of the icon on game-icons.net. */
  sourceUrl: string;
  /** How the file differs from the source; CC BY 3.0 requires the credit to say it was changed. */
  changes: string;
};

/** The change made to the icon files copied from the source repository: the black background removed, the shape drawn light. */
const CHANGES = "zmienione (bez tła, jasny kolor)";

/** Commit of https://github.com/game-icons/icons the icon files were copied from. */
export const ICON_SOURCE_COMMIT = "82d948812bfe3f269ef8f731dcdb07b08160edc4";

export const ICON_LICENCE = {
  name: "CC BY 3.0",
  url: "https://creativecommons.org/licenses/by/3.0/",
} as const;

/** Credits keyed by icon file name without the extension. */
export const ICON_CREDITS: Readonly<Record<string, IconCredit>> = {
  "magnifying-glass": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/magnifying-glass.html",
    changes: CHANGES,
  },
  padlock: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/padlock.html",
    changes: CHANGES,
  },
  character: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/character.html",
    changes: CHANGES,
  },
};

/**
 * An icon of the interface that stands for no thing of the game's data: what it stands for, as the line
 * of credits names it, its file and its title, as its page on game-icons.net gives it.
 */
export type InterfaceIcon = { name: string; icon: string; iconTitle: string };

/** The magnifying glass of a search field, of the catalog of maps (D-325) and of a pick of a thing (D-299). */
export const SEARCH_ICON: InterfaceIcon = {
  name: "szukanie mapy, zasobu albo rzeczy",
  icon: "magnifying-glass",
  iconTitle: "Magnifying glass icon",
};

/** The padlock on a map not open yet, on the strip of its region (D-149). */
export const PADLOCK_ICON: InterfaceIcon = {
  name: "kłódka mapy",
  icon: "padlock",
  iconTitle: "Padlock icon",
};

/** The bust over the circle of a map with somebody not met yet, and in the sign that scrolls to it (D-331). */
export const SOMEBODY_ICON: InterfaceIcon = {
  name: "znak, że ktoś jest na mapie",
  icon: "character",
  iconTitle: "Character icon",
};

/** The icons of the interface, credited in this order. */
export const INTERFACE_ICONS: readonly InterfaceIcon[] = [
  SEARCH_ICON,
  PADLOCK_ICON,
  SOMEBODY_ICON,
];
