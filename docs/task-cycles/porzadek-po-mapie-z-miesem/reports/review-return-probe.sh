# Run in a copy that holds dist/, src/, assets/, package.json and tests/ of a6243cade (built), under the worktree's .runs/.
# The card's sentence names the archetypes in place of asking couldEverFeed: the base's "violates" example of D-1331.
set -u
f=dist/browser/view/send-lines.js
cp "$f" send-lines.saved.js
sed -i 's/return couldEverFeed(archetype, mapId)/return !(mapId === "forestUprooted" \&\& ["elementalMage", "craftsman"].includes(archetype))/' "$f"
diff send-lines.saved.js "$f"
node --test --test-concurrency=2 tests/sim/fed.test.mjs tests/view/send-lines.test.mjs tests/view/order-maker-warning.test.mjs
echo "named files: exit $?"
# The same swap as the new case of fed.test.mjs, asked of the card's sentence.
cat > tests/view/probe-card.test.mjs <<'T'
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { cannotMakeSentence } from "../../dist/browser/view/send-lines.js";
test("the card's warning moves with the predisposition", () => {
  ARCHETYPES.elementalMage.predispositions.push("dressing");
  assert.equal(cannotMakeSentence("elementalMage", "forestUprooted"), null);
});
T
node --test tests/view/probe-card.test.mjs; echo "swap on the card, broken: exit $?"
cp send-lines.saved.js "$f"
node --test tests/view/probe-card.test.mjs; echo "swap on the card, restored: exit $?"
