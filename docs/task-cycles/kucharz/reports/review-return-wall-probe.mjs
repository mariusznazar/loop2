// Preloaded before a test file: Pustkowie, which the player meets before Zbocze, gets the grid, the
// temperature and the solving condition of Zbocze — grań, the wall that asks for the craftsman's tunic.
const { MAPS } = await import("./wt/dist/browser/sim/data/maps.js");
const { ambientTemperature, streak, solving } = MAPS.slopeRidge;
console.log("# wall:", JSON.stringify({ ambientTemperature, streak, solving }), "Pustkowie had", MAPS.wasteland.ambientTemperature);
const id = MAPS.wasteland.id;
Object.assign(MAPS.wasteland, { ...MAPS.slopeRidge, id });
if (id === undefined) delete MAPS.wasteland.id;
const order = Object.keys(MAPS);
console.log("# wasteland before slope:", order.indexOf("wasteland") < order.indexOf("slope"));
