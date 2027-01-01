/**
 * The entry of the page of a journey in the registry of screens (D-281; `#/mapy/podroz`): built on
 * entering it and taken down on leaving. The page draws its heading alone. Nothing here runs when
 * the module is imported.
 */
import { headingScreen } from "./journey-entry.js";
import type { ScreenEntry } from "./screen-registry.js";

/** Makes the entry of the page of a journey. */
export function createJourneyPageEntry(): ScreenEntry {
  return {
    kinds: ["journeyPage"],
    lives: "while-shown",
    key: () => "journeyPage",
    build: () => headingScreen("journey-page-screen"),
  };
}
