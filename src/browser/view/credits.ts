/** Credits of the icon files in assets/icons, which come from game-icons.net: from its source repository, and `wood-pile.svg`, `hatchet.svg`, `trash-can.svg`, `knapsack.svg`, `crowbar.svg`, `foot-trip.svg`, `anvil-impact.svg`, `thrown-knife.svg` and `magnet.svg` from their pages. */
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

/**
 * The change made to `wood-pile.svg`, `hatchet.svg`, `trash-can.svg` and `knapsack.svg`, which were taken
 * from their pages as the download with no background: only their colour was changed.
 */
const COLOUR_CHANGED = "zmienione (zmieniony kolor)";

/** Commit of https://github.com/game-icons/icons the icon files were copied from, `wood-pile.svg`, `hatchet.svg`, `trash-can.svg`, `knapsack.svg`, `crowbar.svg`, `foot-trip.svg`, `anvil-impact.svg`, `thrown-knife.svg` and `magnet.svg` excepted: they were taken from their pages on game-icons.net. */
export const ICON_SOURCE_COMMIT = "82d948812bfe3f269ef8f731dcdb07b08160edc4";

export const ICON_LICENCE = {
  name: "CC BY 3.0",
  url: "https://creativecommons.org/licenses/by/3.0/",
} as const;

/**
 * The credit of a pack of pictures of the scene in assets/sprites whose licence asks for one (D-271,
 * `sprite-credits`), in the shape of an icon's: what it is for, the pack's title, its author, its
 * page and the site of it, the licence with its page, and how the files differ from the source. The
 * title, the author and the licence are those the pack's page on OpenGameArt gives.
 */
export type PackCredit = {
  /** What in the game the pack's pictures are for. */
  name: string;
  title: string;
  author: string;
  /** The site of the pack's page, as the credit's text names it. */
  sourceSite: string;
  sourceUrl: string;
  licenceName: string;
  licenceUrl: string;
  changes: string;
};

/**
 * The packs of the scene's pictures that ask for a credit, today the one of the cloud of dust of a miss
 * and of a scuffle.
 */
export const PACK_CREDITS: readonly PackCredit[] = [
  {
    name: "Kurz i obłok walki",
    title: "Smoke & Fire Animated Particle [16x16]",
    author: "KnoblePersona",
    sourceSite: "opengameart.org",
    sourceUrl:
      "https://opengameart.org/content/smoke-fire-animated-particle-16x16",
    licenceName: "CC BY 3.0",
    licenceUrl: "http://creativecommons.org/licenses/by/3.0/",
    changes: "zmienione (przekolorowane)",
  },
];

/** Credits keyed by icon file name without the extension. */
export const ICON_CREDITS: Readonly<Record<string, IconCredit>> = {
  "wood-stick": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/wood-stick.html",
    changes: CHANGES,
  },
  "berry-bush": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/berry-bush.html",
    changes: CHANGES,
  },
  fern: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/fern.html",
    changes: CHANGES,
  },
  flax: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/flax.html",
    changes: CHANGES,
  },
  campfire: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/campfire.html",
    changes: CHANGES,
  },
  binoculars: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/binoculars.html",
    changes: CHANGES,
  },
  hiking: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/hiking.html",
    changes: CHANGES,
  },
  "direction-sign": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/direction-sign.html",
    changes: CHANGES,
  },
  grab: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/grab.html",
    changes: CHANGES,
  },
  "claw-hammer": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/claw-hammer.html",
    changes: CHANGES,
  },
  "match-tip": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/match-tip.html",
    changes: CHANGES,
  },
  logging: {
    author: "Skoll",
    sourceUrl: "https://game-icons.net/1x1/skoll/logging.html",
    changes: CHANGES,
  },
  meal: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/meal.html",
    changes: CHANGES,
  },
  "deadly-strike": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/deadly-strike.html",
    changes: CHANGES,
  },
  "boot-kick": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/boot-kick.html",
    changes: CHANGES,
  },
  dodge: {
    author: "Felbrigg",
    sourceUrl: "https://game-icons.net/1x1/felbrigg/dodge.html",
    changes: CHANGES,
  },
  "wood-pile": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/wood-pile.html",
    changes: COLOUR_CHANGED,
  },
  "wolf-head": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/wolf-head.html",
    changes: CHANGES,
  },
  "bear-head": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/bear-head.html",
    changes: CHANGES,
  },
  "bandage-roll": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/bandage-roll.html",
    changes: CHANGES,
  },
  "first-aid-kit": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/first-aid-kit.html",
    changes: CHANGES,
  },
  cultist: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/cultist.html",
    changes: CHANGES,
  },
  anvil: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/anvil.html",
    changes: CHANGES,
  },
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
  gloves: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/gloves.html",
    changes: CHANGES,
  },
  rock: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/rock.html",
    changes: CHANGES,
  },
  "rope-coil": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/rope-coil.html",
    changes: CHANGES,
  },
  "wood-club": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/wood-club.html",
    changes: CHANGES,
  },
  "fox-head": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/fox-head.html",
    changes: CHANGES,
  },
  "auto-repair": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/auto-repair.html",
    changes: CHANGES,
  },
  "heat-haze": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/heat-haze.html",
    changes: CHANGES,
  },
  "spark-spirit": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/spark-spirit.html",
    changes: CHANGES,
  },
  "wind-slap": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/wind-slap.html",
    changes: CHANGES,
  },
  whirlwind: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/whirlwind.html",
    changes: CHANGES,
  },
  "burning-embers": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/burning-embers.html",
    changes: CHANGES,
  },
  "frozen-orb": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/frozen-orb.html",
    changes: CHANGES,
  },
  "radar-sweep": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/radar-sweep.html",
    changes: CHANGES,
  },
  "glowing-hands": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/glowing-hands.html",
    changes: CHANGES,
  },
  "berries-bowl": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/berries-bowl.html",
    changes: CHANGES,
  },
  mushrooms: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/mushrooms.html",
    changes: CHANGES,
  },
  log: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/log.html",
    changes: CHANGES,
  },
  "primitive-torch": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/primitive-torch.html",
    changes: CHANGES,
  },
  "herbs-bundle": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/herbs-bundle.html",
    changes: CHANGES,
  },
  "arm-bandage": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/arm-bandage.html",
    changes: CHANGES,
  },
  "animal-hide": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/animal-hide.html",
    changes: CHANGES,
  },
  "saber-tooth": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/saber-tooth.html",
    changes: CHANGES,
  },
  paw: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/paw.html",
    changes: CHANGES,
  },
  "plain-dagger": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/plain-dagger.html",
    changes: CHANGES,
  },
  "stone-spear": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/stone-spear.html",
    changes: CHANGES,
  },
  "bone-knife": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/bone-knife.html",
    changes: CHANGES,
  },
  "winter-hat": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/winter-hat.html",
    changes: CHANGES,
  },
  poncho: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/poncho.html",
    changes: CHANGES,
  },
  trousers: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/trousers.html",
    changes: CHANGES,
  },
  "leather-vest": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/leather-vest.html",
    changes: CHANGES,
  },
  "fur-shirt": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/fur-shirt.html",
    changes: CHANGES,
  },
  "tribal-shield": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/tribal-shield.html",
    changes: CHANGES,
  },
  hatchet: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/hatchet.html",
    changes: COLOUR_CHANGED,
  },
  "trash-can": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/trash-can.html",
    changes: COLOUR_CHANGED,
  },
  knapsack: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/knapsack.html",
    changes: COLOUR_CHANGED,
  },
  "flint-spark": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/flint-spark.html",
    changes: CHANGES,
  },
  sparkles: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/sparkles.html",
    changes: CHANGES,
  },
  "stone-wheel": {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/stone-wheel.html",
    changes: CHANGES,
  },
  "sewing-needle": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/sewing-needle.html",
    changes: CHANGES,
  },
  crowbar: {
    author: "Delapouite",
    sourceUrl: "https://game-icons.net/1x1/delapouite/crowbar.html",
    changes: CHANGES,
  },
  "foot-trip": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/foot-trip.html",
    changes: CHANGES,
  },
  "anvil-impact": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/anvil-impact.html",
    changes: CHANGES,
  },
  "thrown-knife": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/thrown-knife.html",
    changes: CHANGES,
  },
  magnet: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/magnet.html",
    changes: CHANGES,
  },
  "candle-flame": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/candle-flame.html",
    changes: CHANGES,
  },
  "flaming-arrow": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/flaming-arrow.html",
    changes: CHANGES,
  },
  "ice-spear": {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/ice-spear.html",
    changes: CHANGES,
  },
  sun: {
    author: "Lorc",
    sourceUrl: "https://game-icons.net/1x1/lorc/sun.html",
    changes: CHANGES,
  },
};

/**
 * An icon of the interface that stands for no thing of the game's data: what it stands for, as the line
 * of credits names it, its file and its title, as its page on game-icons.net gives it.
 */
export type InterfaceIcon = { name: string; icon: string; iconTitle: string };

/** The magnifying glass in the search field of the catalog of maps (D-325). */
export const SEARCH_ICON: InterfaceIcon = {
  name: "szukanie mapy albo zasobu",
  icon: "magnifying-glass",
  iconTitle: "Magnifying glass icon",
};

/** The padlock on a map not open yet, on the strip of its region (D-149). */
export const PADLOCK_ICON: InterfaceIcon = {
  name: "kłódka mapy",
  icon: "padlock",
  iconTitle: "Padlock icon",
};

/** The icons of the interface, credited after the icons of the game's data, in this order. */
export const INTERFACE_ICONS: readonly InterfaceIcon[] = [
  SEARCH_ICON,
  PADLOCK_ICON,
];
