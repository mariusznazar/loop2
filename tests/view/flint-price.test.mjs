// The price of the two lightings with a flint as the view writes it (D-560).
import assert from "node:assert/strict";
import { test } from "node:test";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { priceText } from "../../dist/browser/view/item-target-pick.js";

const stick = "stick";

test("the price holds the pieces and then one use of the flint", () => {
  assert.equal(
    priceText(actionPrice("flintCampfire", {})),
    "2 patyki, 1 użycie krzesiwa",
  );
  assert.equal(
    priceText(actionPrice("flintItem", {}, stick)),
    "1 patyk, 1 użycie krzesiwa",
  );
  assert.equal(priceText(actionPrice("flintItem", {})), null);
});
