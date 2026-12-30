import { givenTo, rawListOf } from "../../balance/craftwork.mjs";
import { rawNamedList } from "../../balance/character.mjs";
const one = [{ item: "lantern", count: 1 }];
for (const m of ["forestDeep", "forestCrossroads"]) {
  console.log(m, "given", givenTo(m, "cook"));
  console.log(m, "asked of the stock for one lantern", rawNamedList(one, [], m, {}, "cook"));
}
