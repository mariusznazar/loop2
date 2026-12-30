// Whether any archetype on any map gets „robi to …” at a thing of „Idź”.
const base = new URL("../../dist/browser/", import.meta.url);
const { ARCHETYPES } = await import(new URL("sim/data/archetypes.js", base));
const { MAPS } = await import(new URL("sim/data/maps.js", base));
const { actionOutsideReason } = await import(new URL("sim/understanding.js", base));
const { RESOURCES } = await import(new URL("sim/data/resources.js", base));
const { createCharacter, send } = await import(new URL("sim/game.js", base));
const { newKnowingGame, withEdgeSolved } = await import(new URL("../../tests/sim/understanding-fixture.mjs", import.meta.url));
const state = send(createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state, { mapId: "forest", characterId: 1 }, 1760000000000).state;
const as = (archetypeId, mapId = 'forest') => ({ ...state, team: { ...state.team, characters: state.team.characters.map((c) => ({ ...c, archetypeId })) }, run: { ...state.run, mapId } });
let n = 0; const seen = new Set();
for (const archetype of Object.keys(ARCHETYPES)) for (const mapId of Object.keys(MAPS)) for (const resource of Object.keys(RESOURCES)) {
  const at = as(archetype, mapId);
  n++; seen.add(actionOutsideReason(at, { kind: "walkTo", resource }));
}
console.log(Object.keys(ARCHETYPES), n, [...seen]);
// positive control: an action one archetype alone teaches
for (const a of Object.keys(ARCHETYPES)) console.log(a, actionOutsideReason(as(a), { kind: 'sense', resource: 'berry' }), actionOutsideReason(as(a), { kind: 'chip', resource: 'ore' }));
