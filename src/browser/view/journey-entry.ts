/**
 * The entry of the screen of a journey in the registry of screens (D-281, D-1474;
 * `#/postac/{n}/podroz`): built on entering it and taken down on leaving. The screen draws its
 * heading alone. Nothing here runs when the module is imported.
 */
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import type { ScreenEntry, ScreenInstance } from "./screen-registry.js";

/**
 * A screen of a journey that holds the heading „Podróż” alone, drawn by a React root of its own in
 * a section of the class `className`, which the page of a journey shows too.
 */
export function headingScreen(className: string): ScreenInstance {
  const element = document.createElement("section");
  element.className = `screen ${className}`;
  element.tabIndex = -1;
  const root = createRoot(element);
  flushSync(() => root.render(createElement("h2", null, "Podróż")));
  return {
    element,
    drawResult() {},
    drawReading() {},
    dispose() {
      root.unmount();
      element.remove();
    },
  };
}

/** Makes the entry of the screen of a journey. */
export function createJourneyEntry(): ScreenEntry {
  return {
    kinds: ["journey"],
    lives: "while-shown",
    key: () => "journey",
    build: () => headingScreen("journey-screen"),
  };
}
