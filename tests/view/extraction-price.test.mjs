// The prices of „Odłup”, „Rozłup” and „Naostrz” with a target, as the view writes them (D-363). Every
// expected value is written out here: „Odłup — ruda” takes 10 uses of the pickaxe, two ranks of
// „Lekka ręka” take 2 each (D-954), so 6; „Rozłup — ruda” breaks one pickaxe; „Naostrz — Kilof” takes
// one stone, never the whetstone. The bare verbs have no price.
import assert from "node:assert/strict";
import { test } from "node:test";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { priceText } from "../../dist/browser/view/item-target-pick.js";

const extracting = (ranks = {}) => ({ extraction: { practice: 0, ranks } });

// Catches a price that reads no uses of the pickaxe, or the uses without the ranks of „Lekka ręka”.
// decision: D-363 "„Odłup — Ruda (10 użyć kilofa)”, fewer uses with „Lekka ręka” in a map run, and „Rozłup — Ruda (1 kilof)” have a price their target gives too."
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

// Catches a price of „Rozłup” that reads the uses instead of the pickaxe it breaks.
// decision: D-363 "„Odłup — Ruda (10 użyć kilofa)”, fewer uses with „Lekka ręka” in a map run, and „Rozłup — Ruda (1 kilof)” have a price their target gives too."
test("„Rozłup — ruda” shows one pickaxe, which it breaks", () => {
  assert.equal(priceText(actionPrice("split", {}, "ore")), "1 kilof");
});

// Catches a price that names the stone pickaxe while the iron one is in the hand.
test("„Odłup” and „Rozłup” name the iron pickaxe held", () => {
  assert.equal(
    priceText(actionPrice("chip", {}, "ore", "ironPickaxe")),
    "10 użyć żelaznego kilofa",
  );
  assert.equal(
    priceText(actionPrice("split", {}, "ore", "ironPickaxe")),
    "1 żelazny kilof",
  );
});

// Catches a price of „Naostrz — Kilof” that names the whetstone or another count of stones.
// decision: D-363 "„Naostrz — Kilof (1 kamień)” names the stone and never the whetstone."
test("„Naostrz — Kilof” shows one stone and never the whetstone", () => {
  assert.equal(priceText(actionPrice("sharpen", {}, "pickaxe")), "1 kamień");
});

test("the bare verbs of extraction and of sharpening have no price", () => {
  assert.equal(priceText(actionPrice("chip", {})), null);
  assert.equal(priceText(actionPrice("split", {})), null);
  assert.equal(priceText(actionPrice("sharpen", {})), null);
});
