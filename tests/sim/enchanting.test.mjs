// „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem” and „Zaklnij ciepłem” (D-791, D-792): a
// program rule enchants the weapon in the main hand or the clothing worn. Every number below is
// written out by hand: an enchanting lasts 60 game minutes, uses up 1 wolf's fang and takes 40
// nature energy; a mage starts a map run with 100.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  send,
} from "../../dist/browser/sim/game.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import {
  ProgramCheckError,
  checkProgram,
} from "../../dist/browser/sim/program-check.js";
import { stepMinute } from "../../dist/browser/sim/run.js";
import { laidRun } from "./order-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";

const forest = MAPS.forest;
const FANG = "wolfFang";
const FLAME = { kind: "enchantFlame", item: "club" };
const EMBER = { kind: "enchantEmber", item: "club" };
const FROST = { kind: "enchantFrost", item: "club" };
const WARM_TUNIC = { kind: "enchantWarmth", item: "fiberTunic" };
const WARM_LEGGINGS = { kind: "enchantWarmth", item: "fiberLeggings" };
const always = (action) =>
  programFromRules({ condition: { kind: "always" }, action });

const power = (kind, value) => ({ enchantment: { kind, value } });
const club = (extra = {}) => ({
  kind: "club",
  numbers: { damage: 12, blows: 20 },
  wear: 0,
  ...extra,
});
const tunic = (extra = {}, wear = 0) => ({
  kind: "fiberTunic",
  numbers: { insulation: 20, minutes: 480 },
  wear,
  ...extra,
});
const leggings = (extra = {}) => ({
  kind: "fiberLeggings",
  numbers: { insulation: 12, minutes: 600 },
  wear: 0,
  ...extra,
});

/**
 * A map run whose wait ends in the next minute, so that the program picks at minute 1, with
 * `gearPieces` in the slots named, `fangs` wolf's fangs in the backpack and `energy` nature energy.
 */
const at = ({ gearPieces = {}, fangs = 1, energy = 100 } = {}) =>
  laidRun({
    map: forest,
    gearPieces,
    items: { [FANG]: fangs },
    fields: {
      current: {
        activity: { kind: "wait" },
        startMinute: 0,
        endMinute: 1,
        stepTo: null,
      },
      natureEnergy: energy,
    },
  });

/** The map run after `count` game minutes of the program. */
function after(run, program, count, map = forest) {
  let current = run;
  for (let i = 0; i < count; i += 1)
    current = stepMinute(current, map, program).run;
  return current;
}

test("a mage enchants the club in its hand on a map run and leaves with it", () => {
  // decision: D-792 "The fang and the energy leave in its last minute, together with the effect, so an enchanting that an attack interrupts is lost (D-20) and costs time alone."
  const created = createCharacter(newGame(), "Ala").state;
  const [mage] = created.team.characters;
  const program = {
    ...always(FLAME),
    tripPlan: { take: [{ item: FANG, count: 1 }], bring: [] },
  };
  let state = {
    ...created,
    solvedMaps: ["forestEdge"],
    understanding: {
      ...created.understanding,
      actions: [...created.understanding.actions, FLAME.kind],
      items: [...created.understanding.items, "club", FANG],
    },
    programs: [{ ...created.programs[0], program }],
    team: {
      ...created.team,
      chest: { pieces: { [FANG]: 1 } },
      characters: [
        {
          ...mage,
          gear: { ...mage.gear, mainHand: "club" },
          gearPieces: { ...mage.gearPieces, mainHand: club() },
        },
      ],
    },
  };
  state = send(state, { mapId: "forest", characterId: mage.id }, 0).state;
  const through = (minute) => {
    while (state.run.minute < minute)
      state = advanceMinutes(state, minute - state.run.minute).state;
  };
  // The first pick stands at minute 0, so the hour ends at minute 60.
  through(59);
  assert.equal(state.run.character.backpack[FANG], 1);
  assert.equal(state.run.character.gearPieces.mainHand.enchantment, undefined);
  assert.equal(state.run.natureEnergy, 100);
  through(60);
  assert.equal(state.run.character.backpack[FANG], 0);
  assert.equal(state.run.natureEnergy, 60);
  const left = end(state).state.team.characters[0];
  assert.deepEqual(left.gearPieces.mainHand, club(power("flame", 4)));
});

test("an enchanting starts only with the fang and the 40 nature energy", () => {
  const gearPieces = { mainHand: club() };
  assert.equal(actionRefusal(at({ gearPieces, energy: 40 }), FLAME), null);
  assert.equal(
    actionRefusal(at({ gearPieces, fangs: 0 }), FLAME),
    "brakuje 1 × kieł wilka",
  );
  assert.equal(
    actionRefusal(at({ gearPieces, energy: 39 }), FLAME),
    "brak energii natury: 39 z 40",
  );
});

test("an enchanting names the thing first, then the enchantment it carries, then the fang, then the energy", () => {
  // decision: D-380 "The four actions „Zaklnij” (D-792) name first the thing to enchant, where the main hand does not hold the weapon or the character does not wear the clothing, then the enchantment the piece already carries, then the lack of the fang."
  const none = { fangs: 0, energy: 0 };
  assert.equal(actionRefusal(at(none), FLAME), "nic do zaklęcia");
  const spear = { kind: "spear", numbers: { damage: 16, blows: 20 }, wear: 0 };
  assert.equal(
    actionRefusal(at({ ...none, gearPieces: { mainHand: spear } }), FLAME),
    "nic do zaklęcia",
  );
  assert.equal(
    actionRefusal(
      at({ ...none, gearPieces: { torso: tunic() } }),
      WARM_LEGGINGS,
    ),
    "nic do zaklęcia",
  );
  const frosty = { mainHand: club(power("frost", 1)) };
  assert.equal(
    actionRefusal(at({ ...none, gearPieces: frosty }), FLAME),
    "już zaklęte: tłuk",
  );
  assert.equal(
    actionRefusal(at({ ...none, gearPieces: { mainHand: club() } }), FLAME),
    "brakuje 1 × kieł wilka",
  );
});

test("„żar” and „szron” take the place of „płomyk” alone, and no power is put in twice", () => {
  // decision: D-791 "A piece carries one enchantment for good: „płomyk” alone gives way, to „żar” or „szron”, and the power a piece carries is not put into it again, also where the mage has bought a branch since."
  // „Żar w broni” and „Szron w broni” open their actions (D-793).
  const holding = (piece) => {
    const run = at({ gearPieces: { mainHand: piece } });
    const enchanting = {
      practice: 0,
      ranks: { weaponEmber: 1, weaponFrost: 1 },
    };
    return {
      ...run,
      character: { ...run.character, skills: { enchanting } },
    };
  };
  const refused = "już zaklęte: tłuk";
  const flame = holding(club(power("flame", 4)));
  assert.equal(actionRefusal(flame, FLAME), refused);
  assert.equal(actionRefusal(flame, EMBER), null);
  assert.equal(actionRefusal(flame, FROST), null);
  for (const held of [power("ember", 5), power("frost", 1)])
    for (const action of [FLAME, EMBER, FROST])
      assert.equal(actionRefusal(holding(club(held)), action), refused);
  // A number lower than today's is still the same power.
  assert.equal(actionRefusal(holding(club(power("ember", 3))), EMBER), refused);
  // Minute 61 ends the hour of an enchanting picked at minute 1, and not the minute before.
  const before = after(flame, always(EMBER), 60);
  assert.deepEqual(
    before.character.gearPieces.mainHand,
    flame.character.gearPieces.mainHand,
  );
  const run = after(flame, always(EMBER), 61);
  assert.deepEqual(run.character.gearPieces.mainHand, club(power("ember", 5)));
  const plain = after(holding(club()), always(FROST), 60);
  assert.deepEqual(plain.character.gearPieces.mainHand, club());
  const frost = after(holding(club()), always(FROST), 61);
  assert.deepEqual(
    frost.character.gearPieces.mainHand,
    club(power("frost", 1)),
  );
});

test("„Zaklnij ciepłem” enchants the worn leggings and no other piece", () => {
  const run = at({ gearPieces: { torso: tunic(), legs: leggings() } });
  const done = after(run, always(WARM_LEGGINGS), 61);
  assert.deepEqual(
    done.character.gearPieces.legs.enchantment,
    power("warmth", 60).enchantment,
  );
  assert.equal(done.character.gearPieces.torso.enchantment, undefined);
  assert.equal(done.character.backpack[FANG], 0);
  assert.equal(
    actionRefusal(done, WARM_LEGGINGS),
    "już zaklęte: nogawice z włókna",
  );
});

test("an attack in the middle of an enchanting leaves the fang, the energy and the piece", () => {
  // decision: D-792 "The fang and the energy leave in its last minute, together with the effect, so an enchanting that an attack interrupts is lost (D-20) and costs time alone."
  const attacked = {
    ...forest,
    attackers: [{ id: "wolf", chancePerMinute: 1, cooldownMinutes: 30 }],
  };
  const run = after(
    at({ gearPieces: { mainHand: club() } }),
    always(FLAME),
    31,
    attacked,
  );
  assert.equal(run.activeCombat?.creatureId, "wolf");
  assert.equal(run.current, null);
  assert.equal(run.character.backpack[FANG], 1);
  assert.equal(run.natureEnergy, 100);
  assert.equal(run.character.gearPieces.mainHand.enchantment, undefined);
});

test("a tunic that breaks while it is enchanted costs time alone", () => {
  const run = at({ gearPieces: { torso: tunic({}, 450) } });
  const started = after(run, always(WARM_TUNIC), 1);
  assert.equal(started.current.activity.kind, "rule");
  const done = after(started, always(WARM_TUNIC), 60);
  assert.equal(done.character.gear.torso, null);
  assert.equal(done.character.backpack[FANG], 1);
  assert.equal(done.natureEnergy, 100);
});

test("the price of an enchanting is one fang and 40 nature energy, also with no target named", () => {
  for (const action of [FLAME, EMBER, FROST, WARM_TUNIC])
    for (const item of [action.item, undefined])
      assert.deepEqual(actionPrice(action.kind, {}, item), {
        pieces: [{ item: FANG, count: 1 }],
        natureEnergy: 40,
      });
});

test("a program takes the five marked weapons and every piece of clothing as targets, and nothing else", () => {
  const takes = (kind, item) => {
    const program = always({ kind, item });
    assert.deepEqual(checkProgram(program, null), program);
  };
  const refuses = (kind, item) =>
    assert.throws(
      () => checkProgram(always({ kind, item }), null),
      ProgramCheckError,
    );
  for (const kind of ["enchantFlame", "enchantEmber", "enchantFrost"]) {
    for (const item of ["club", "stoneKnife", "spear", "fangKnife", "sword"])
      takes(kind, item);
    for (const item of ["stick", "stoneHatchet", "fiberTunic", "hideShield"])
      refuses(kind, item);
  }
  for (const item of [
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
    "leatherTunic",
    "furTunic",
  ])
    takes("enchantWarmth", item);
  for (const item of ["club", "hideShield", "toString"])
    refuses("enchantWarmth", item);
});
