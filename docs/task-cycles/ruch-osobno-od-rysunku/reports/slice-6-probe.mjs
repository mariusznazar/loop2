// Prints a hash of everything the scene shows, for many action changes; argument: repository root.
import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const root = resolve(process.argv[2]);
const fixture = await import(
  pathToFileURL(resolve(root, "tests/view/scene-timeline-fixture.mjs")).href
);
const { sceneOf, doing, waiting, withRun, sent } = fixture;
const states = [];
for (const resource of ["stick", "berry", "moss", "fiber"])
  for (const kind of ["gather", "patrol", "walkTo", "sense"])
    states.push(doing({ kind, resource }));
for (const kind of [
  "explore",
  "wander",
  "craftCampfire",
  "lightCampfire",
  "walkToCampfire",
])
  states.push(doing({ kind }));
for (const kind of ["eat", "craft", "tend", "drop"])
  states.push(doing({ kind, item: "berry" }));
states.push(waiting(), withRun(sent(), { current: null }));
const gather = { kind: "gather", resource: "stick" };
states.push(doing(gather, { death: { minute: 3, cause: "cold" } }));
states.push(doing(gather, { completion: { minute: 3 } }));
const hash = createHash("sha256");
let instants = 0;
for (const reducedMotion of [false, true])
  for (const first of states)
    for (const next of states) {
      const scene = sceneOf(first, { reducedMotion }).read(1000, next);
      for (let ms = 1000; ms <= 2600; ms += 80) {
        hash.update(JSON.stringify(scene.at(ms)));
        instants += 1;
      }
    }
console.log(instants, hash.digest("hex"));
