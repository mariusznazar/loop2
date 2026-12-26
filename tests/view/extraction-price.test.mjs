// The prices of „Odłup”, „Rozłup” and „Naostrz” with a target, as the view writes them (D-363, D-953,
// D-955). Expected values are written out here: „Odłup — ruda” takes 10 uses of the pickaxe, two ranks
// of „Lekka ręka” take 2 each (D-954), so 6; „Rozłup — ruda” breaks one pickaxe; „Naostrz — Kilof”
// takes one stone, never the whetstone (D-955). The bare verbs have no price.
import assert from "node:assert/strict";
import { test } from "node:test";
import { actionPrice } from "../../dist/browser/sim/program.js";
import { priceText } from "../../dist/browser/view/item-target-pick.js";

const extracting = (ranks = {}) => ({ extraction: { practice: 0, ranks } });

test("„Odłup — ruda” shows the uses the pickaxe takes, less with „Lekka ręka” in a map run", () => {
  assert.equal(priceText(actionPrice("chip", {}, "ore")), "10 użyć kilofa");
  assert.equal(
    priceText(actionPrice("chip", extracting({ lightHand: 2 }), "ore")),
    "6 użyć kilofa",
  );
  assert.equal(
    priceText(actionPrice("chip", extracting({ lightHand: 1 }), "ore")),
    "8 użyć kilofa",
  );
});

test("„Rozłup — ruda” shows one pickaxe, which it breaks", () => {
  assert.equal(priceText(actionPrice("split", {}, "ore")), "1 kilof");
});

test("„Naostrz — Kilof” shows one stone and never the whetstone", () => {
  assert.equal(priceText(actionPrice("sharpen", {}, "pickaxe")), "1 kamień");
});

test("the bare verbs of extraction and of sharpening have no price", () => {
  assert.equal(priceText(actionPrice("chip", {})), null);
  assert.equal(priceText(actionPrice("split", {})), null);
  assert.equal(priceText(actionPrice("sharpen", {})), null);
});
