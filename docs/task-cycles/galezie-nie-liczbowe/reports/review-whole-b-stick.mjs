import { ITEMS } from "../../dist/browser/sim/data/items.js";
import * as w from "../../dist/browser/sim/wear.js";
console.log("limit of the stick", w.blowLimit("stick"), Object.keys(w).join());
let c = { gear: { mainHand: "stick" }, gearPieces: { mainHand: null }, wear: { stick: 7 } };
let r = w.struck(c, "stick", "mainHand"); console.log("1st strike", r.broke, r.character.wear);
c = { ...r.character, gear: { mainHand: "stick" } };
r = w.struck(c, "stick", "mainHand"); console.log("2nd strike", r.broke, r.character.wear);
