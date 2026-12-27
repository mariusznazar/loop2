// Probe of slice 8: the program check against crafted actions, with ore laid on the first map in memory.
const at = (file) => new URL(`../../dist/browser/sim/${file}`, import.meta.url);
const { MAPS } = await import(at("data/maps.js"));
const { ACTIONS } = await import(at("data/actions.js"));
const { allowedResources, checkAction } = await import(at("program-check.js"));
const { resourceTargets } = await import(at("action-targets.js"));

const kinds = ["walkTo", "sense", "gather", "patrol", "chip", "split", "summon"];
const attempt = (value) => {
  try {
    return JSON.stringify(checkAction(value, allowedResources(null)));
  } catch (error) {
    return `${error.constructor.name}: ${error.message}`;
  }
};
console.log("ore on a map before:", allowedResources(null).has("ore"));
console.log("chip ore before:", attempt({ kind: "chip", resource: "ore" }));
const map = Object.values(MAPS)[0];
map.resources.push({ ...map.resources[0], id: "ore" });
for (const kind of kinds)
  for (const resource of ["ore", "stick"])
    console.log(kind, resource, "->", attempt({ kind, resource }));
for (const kind of kinds) console.log(kind, resourceTargets(kind).join(","));
for (const value of [
  { kind: "chip" },
  { kind: "chip", resource: "__proto__" },
  { kind: "chip", resource: "constructor" },
  { kind: "chip", resource: ["ore"] },
  { kind: "split", item: "ore" },
  { kind: "chip", resource: "ore", minutes: 1, item: "stick" },
  { kind: "__proto__", resource: "ore" },
  { kind: ["chip"], resource: "ore" },
])
  console.log(JSON.stringify(value), "->", attempt(value));
console.log(Object.keys(ACTIONS).slice(0, 14).join(","));
