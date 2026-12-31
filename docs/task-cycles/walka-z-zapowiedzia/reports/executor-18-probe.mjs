import { combatText } from "../../dist/browser/view/combat-line.js";
import { archetypeWords } from "../../dist/browser/view/archetype-words.js";
import { DOCUMENT } from "../../tests/sim/saved-game-fixture.mjs";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
const d=structuredClone(DOCUMENT); 
console.log(combatText(d.game.run.lastCombat, archetypeWords("craftsman")));
d.game.run.lastCombat.result.exchanges[0].announced=9;
const l=loadSavedGame(d); console.log(l.ok);
try { combatText(l.state.run.lastCombat, archetypeWords("craftsman")); console.log("ok"); } catch(e){ console.log("THROWS", e.message); }
