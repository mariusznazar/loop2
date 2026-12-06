// Writes an overlay file of one map from a base row and changes: node make-overlay.mjs <file> <mapId> <json of changes>
import { writeFileSync } from "node:fs";
const [file, mapId, json] = process.argv.slice(2);
writeFileSync(file, JSON.stringify({ MAPS: { [mapId]: JSON.parse(json) } }, null, 1));
