// The dark layer over the lower part of the picture of a strip of a region on the screen Mapy (D-272, D-42):
// the labels of the circles and the opening conditions of the padlocks stand on it, since the check of
// contrast knows colours and not the picture under a label, so the eye judges how legible they are and the
// layer is what the stylesheet gives the eye to judge. jsdom draws nothing, so the cases read the layer from
// the rules of the game's stylesheets and from the order of the elements of the strip; the real drawing is the
// browser check's (D-88). The expected values are written out by hand.
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { RegionStrips } from "../../dist/browser/view/region-strips.js";

/** Mounts the strips of every region with no map solved, so that Las waits and Zbocze stands in padlocks. */
async function mountStrips({ document, root }) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  const host = document.createElement("div");
  root.append(host);
  await inAct(() =>
    flushSync(() =>
      createRoot(host).render(
        createElement(RegionStrips, {
          solvedMaps: [],
          archetypes: ["elementalMage"],
          layout: "computer",
          query: "",
        }),
      ),
    ),
  );
  return host;
}

/** The text of a design token's declaration in the token file, or null where there is none. */
function tokenValue(name) {
  const tokens = readFileSync(
    new URL("../../src/browser/tokens.css", import.meta.url),
    "utf8",
  );
  const found = new RegExp(`^\\s+--${name}:\\s*([^;]+);`, "m").exec(tokens);
  return found === null ? null : found[1].replace(/\s+/g, " ").trim();
}

/** The declarations of the rule of the page's stylesheets whose selector is exactly `selector`. */
function ruleOf(document, selector) {
  const rule = [...document.styleSheets[0].cssRules].find(
    (each) => each.selectorText === selector,
  );
  assert.ok(rule, `no rule ${selector}`);
  return (property) => rule.style.getPropertyValue(property);
}

// Breaks: a layer that is not drawn at all, one that is drawn from a value written into the rule and not read
// from its token, or one that lies on the bottom of the picture only by a place the rule does not give.
test("the picture of a strip has a layer over its lower part that reads its colour and its height from the token file", async () => {
  // decision: D-272 "Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour, the opening condition under a padlock in `text-label` (D-149) and every other label in light text."
  await withPage(async (page) => {
    await mountStrips(page);
    const layer = ruleOf(page.document, ".region-picture::after");
    assert.equal(layer("position"), "absolute");
    assert.equal(layer("bottom"), "0px");
    assert.equal(layer("height"), "var(--realm-strip-shade-height)");
    assert.equal(
      layer("background-image").replace(/\s+/g, " "),
      "linear-gradient(transparent, var(--realm-strip-shade) 50%)",
    );
    assert.notEqual(tokenValue("realm-strip-shade"), null, "the colour");
    assert.notEqual(tokenValue("realm-strip-shade-height"), null, "the height");
  });
});

// Breaks: a layer lower than the highest circle, so that the label under it, on the lighter part of the
// picture, stands on no layer; the circles of a strip stand with their centres at 72 px and at 124 px of the
// 200 px of its height in the computer layout, and a label stands under the centre of its circle.
test("the layer begins at or above the centre of the highest circle, so that the label under any circle stands on it", async () => {
  // decision: D-272 "Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour, the opening condition under a padlock in `text-label` (D-149) and every other label in light text."
  await withPage(async (page) => {
    const host = await mountStrips(page);
    const tops = [...host.querySelectorAll(".region-circle")].map((circle) =>
      Number.parseFloat(circle.style.top),
    );
    assert.deepEqual(
      [...new Set(tops)].sort((first, second) => first - second),
      [72, 124],
    );
    assert.equal(tokenValue("realm-strip-height"), "200px");
    const height = tokenValue("realm-strip-shade-height");
    assert.match(height, /^\d+(\.\d+)?%$/, "a share of the strip's height");
    const layerHeight = (Number.parseFloat(height) / 100) * 200;
    assert.ok(
      layerHeight >= 200 - 72,
      `a layer ${height} high, ${layerHeight} px, begins below the centre of the highest circle`,
    );
  });
});

// Breaks: a layer drawn over the circles, their names or their conditions, which would darken what the eye
// has to read: the layer is a part of the picture, which stands before every circle in the strip, and no
// label stands inside it.
test("the layer is a part of the picture, which stands under every circle, name and condition of its strip", async () => {
  // decision: D-272 "Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens, the state tag in its own colour, the opening condition under a padlock in `text-label` (D-149) and every other label in light text."
  await withPage(async (page) => {
    const host = await mountStrips(page);
    const tracks = [...host.querySelectorAll(".region-track")];
    assert.equal(tracks.length, 3, "a strip for each of the three regions");
    for (const track of tracks) {
      const picture = track.querySelector(".region-picture");
      assert.ok(picture, "the picture");
      assert.equal(
        picture.children.length,
        0,
        "nothing stands inside the picture, so the layer is the only thing it carries",
      );
      assert.equal(track.firstElementChild, picture, "the picture comes first");
      for (const label of track.querySelectorAll(
        ".region-label, .region-condition",
      ))
        assert.ok(!picture.contains(label), "a label lies outside the picture");
    }
  });
});
