/**
 * The keys by which the data of a map name what its scene looks like (D-314, D-620). The words
 * stand apart from the tables of the landscapes, so that the rows of the maps name them by type.
 */

/** The twelve kinds of place (D-314); the maps of one kind share a landscape. */
export const LANDSCAPE_KINDS = [
  "forestEdge",
  "forest",
  "deepForest",
  "packGround",
  "clearcut",
  "lair",
  "ravine",
  "wasteland",
  "den",
  "deadZone",
  "slope",
  "ridge",
] as const;

export type LandscapeKind = (typeof LANDSCAPE_KINDS)[number];

/** Where the things of a landscape stand: one layout for each map, numbered within its kind. */
export const LANDSCAPE_LAYOUTS = [
  "forestEdge1",
  "forest1",
  "forest2",
  "forest3",
  "forest4",
  "forest5",
  "deepForest1",
  "deepForest2",
  "deepForest3",
  "deepForest4",
  "deepForest5",
  "packGround1",
  "packGround2",
  "packGround3",
  "packGround4",
  "packGround5",
  "packGround6",
  "clearcut1",
  "clearcut2",
  "lair1",
  "lair2",
  "lair3",
  "ravine1",
  "ravine2",
  "ravine3",
  "wasteland1",
  "wasteland2",
  "wasteland3",
  "wasteland4",
  "wasteland5",
  "den1",
  "den2",
  "deadZone1",
  "deadZone2",
  "deadZone3",
  "slope1",
  "slope2",
  "slope3",
  "slope4",
  "slope5",
  "slope6",
  "slope7",
  "slope8",
  "slope9",
  "slope10",
  "slope11",
  "slope12",
  "slope13",
  "ridge1",
  "ridge2",
  "ridge3",
  "ridge4",
  "ridge5",
] as const;

export type LandscapeLayout = (typeof LANDSCAPE_LAYOUTS)[number];

/** The seven times of day of the scene's light. */
export const SCENE_TIMES = [
  "dawn",
  "morning",
  "noon",
  "afternoon",
  "sunset",
  "dusk",
  "night",
] as const;

export type SceneTime = (typeof SCENE_TIMES)[number];

/** The eight weathers of the scene. */
export const SCENE_WEATHERS = [
  "clear",
  "overcast",
  "fog",
  "lightSnow",
  "heavySnow",
  "blizzard",
  "dust",
  "heat",
] as const;

export type SceneWeather = (typeof SCENE_WEATHERS)[number];
