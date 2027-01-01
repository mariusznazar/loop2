# Run from a copy of dist/, tests/, src/, assets/ and package.json that lies under the worktree's .runs/
# (node_modules is found in the worktree above it), never in the worktree itself.
# Probe 1 (finding 1): the card shows no warning on Las — wykrot. Result at f02166c6f: 176 of 176 pass.
sed -i 's/cannotMakeSentence(character.archetypeId, mapId)/(mapId === "forestUprooted" ? null : cannotMakeSentence(character.archetypeId, mapId))/' dist/browser/view/send-card.js
node --test --test-concurrency=2 tests/view/send-lines.test.mjs tests/view/send-card.test.mjs tests/view/order-maker-warning.test.mjs tests/view/extraction-words.test.mjs tests/view/map-page.test.mjs tests/view/maps-screen.test.mjs tests/view/maps-who.test.mjs tests/view/entry-warnings.test.mjs tests/view/fed-map-lines.test.mjs tests/view/fed-group-words.test.mjs tests/view/rule-picks.test.mjs
# and every file of tests/view that names forestUprooted, with five more card files: 172 of 172 pass.
node --test --test-concurrency=2 $(grep -rl "forestUprooted" tests/view) tests/view/tutorial-map-page.test.mjs tests/view/unusable-rules-card.test.mjs tests/view/send-card-waiting.test.mjs tests/view/maps-record.test.mjs tests/view/page-screens-by-address.test.mjs
# Probe 2 (finding 2): the wanderers refuse the stew. Result: 128 of 128 pass.
sed -i 's/eats === "asTheCharacter" ?/eats === "asTheCharacter" ? item === "stew" ? undefined :/' dist/browser/sim/fed.js
node --test --test-concurrency=2 tests/sim/feed.test.mjs tests/sim/fed.test.mjs tests/sim/dishes-data.test.mjs tests/sim/dish-effect.test.mjs tests/sim/uprooted-map.test.mjs tests/view/rule-picks.test.mjs tests/view/chronicle-fed.test.mjs tests/view/action-suggestion.test.mjs tests/view/stew-dish.test.mjs
