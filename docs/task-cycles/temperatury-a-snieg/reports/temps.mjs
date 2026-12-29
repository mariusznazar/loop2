import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { minutesWithoutFire } from "../../dist/browser/sim/map-card.js";
for (const [id, m] of Object.entries(MAPS)) console.log(`${id}|${m.name}|${m.ambientTemperature}|${minutesWithoutFire(m)}`);
