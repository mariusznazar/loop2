// The fox as the cases that import this module meet it: 24 health, a bite of 3 and a strong bite of 8.
// Their subject is a rule of a fight, of the gear or of the record, for which the fox is a creature
// with no defence and numbers small enough to reckon by hand, so their fights do not move with the
// tuning of the game's fox. fox.test.mjs and data.test.mjs hold the game's own numbers.
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";

const [bite, strongBite] = CREATURES.fox.moves;
CREATURES.fox.health = 24;
CREATURES.fox.strikeDamage = 8;
bite.damage = 3;
strongBite.damage = 8;
