import { MAPS } from "../../dist/browser/sim/data/maps.js";

for (const id of ["slopeGully", "slopeGully2"]) {
  const m = MAPS[id];
  const pick = (k) => m[k];
  console.log(
    id,
    JSON.stringify(
      {
        name: m.name,
        region: m.region,
        opensAfter: m.opensAfter,
        resources: m.resources,
        attackers: m.attackers,
        solving: m.solving,
        solvingText: pick("solvingText"),
        goalText: pick("goalText"),
        completionText: pick("completionText"),
        keepsOut: m.keepsOut,
        recordCreature: m.recordCreature,
        suppresses: m.suppresses,
        layout: m.layout,
        time: m.time,
        weather: m.weather,
        measuredBy: m.measuredBy,
      },
      null,
      1,
    ),
  );
}
