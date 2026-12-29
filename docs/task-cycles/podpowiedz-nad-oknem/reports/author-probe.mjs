// Is there a cooking rule that the camp program keeps and cooksAt refuses?
import { campProgramFor, cooksAt } from "../../dist/browser/sim/camp-pick.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { campCharacter, campProgramsOf, rule } from "../../tests/sim/camp-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const dishes = Object.keys(ITEMS).filter((id) => ITEMS[id].dish !== undefined);
let kept = 0, refused = 0, tried = 0;
for (const archetype of Object.keys(ARCHETYPES))
  for (const ranks of [undefined, { cooking: { bigPot: 1 } }])
    for (const kind of ["cookDish", "cookPot"])
      for (const item of dishes) {
        const person = { rules: [rule({ kind, item })] };
        const game = newKnowingGame();
        const character = { ...campCharacter(archetype, ranks), id: 1 };
        const { programs, campPrograms } = campProgramsOf([person]);
        const state = { ...game, programs: [...game.programs, ...programs], campPrograms };
        const program = campProgramFor(state, character);
        tried += 1;
        for (const { rules } of program.groups)
          for (const { action } of rules) {
            kept += 1;
            if (!cooksAt(character, action)) refused += 1;
          }
      }
console.log({ dishes: dishes.length, tried, kept, refused });
