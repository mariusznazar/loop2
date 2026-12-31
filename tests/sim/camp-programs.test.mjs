// The camp programs and the two assignments of a character. Expectations come from D-166, D-167, D-169,
// D-170, D-182, D-206, D-402, D-991 and D-992 in foundations/decisions.md, written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import {
  conditionGroupLabel,
  programActionDef,
  programTakesAction,
  programTakesCondition,
} from "../../dist/browser/sim/camp-programs.js";
import { CAMP_ACTIONS } from "../../dist/browser/sim/data/camp-programs.js";
import { conditionNumber } from "../../dist/browser/sim/program.js";
import {
  campProgramOf,
  copyProgram,
  createProgram,
  deleteProgram,
  editProgram,
  pickCampProgram,
  pickProgram,
  renameProgram,
  rowProgram,
  suggestedProgramName,
  switchProgram,
  teamProgram,
} from "../../dist/browser/sim/programs.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import {
  completedByAll,
  completeUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const T0 = 1_760_000_000_000;
const ALWAYS = { kind: "always" };
const READY_RULE = {
  id: 1,
  condition: { kind: "satietyBelow", value: 30 },
  action: { kind: "eat", item: "berry" },
};
const NO_PLAN = { take: [], bring: [] };

/** The knowing game of Ala (1) and Bartek (2) with program 1 of a map, camp programs 2 and 3 and program 4 of a map. */
function team() {
  let state = createCharacter(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    "Bartek",
  ).state;
  state = createProgram(state, "camp").state;
  state = createProgram(state, "camp").state;
  return createProgram(state).state;
}

const rowsOf = (state) =>
  state.programs.map(({ id, name, kind }) => [id, name, kind]);

/** The state with the one rule of camp program 2 made of `condition` and `action`. */
const written = (state, condition, action) => {
  const { program } = state.programs.find(({ id }) => id === 2);
  const [group] = program.groups;
  return editProgram(state, 2, {
    ...program,
    groups: [{ ...group, rules: [{ id: 1, condition, action }] }],
  }).state;
};

test("both kinds stand on one list in the order they were made, camp programs named „Obóz”, „Obóz 2” by the first free number", () => {
  // decision: D-991 "Both kinds stand on one list in the order in which they were made"
  // decision: D-169 "The program of a new game is named „Program”, and a new program „Program 2”, „Program 3” and on, by the first free number, and a new camp program „Obóz”, „Obóz 2” and on in the same way"
  const state = team();
  assert.deepEqual(rowsOf(state), [
    [1, "Program", "map"],
    [2, "Obóz", "camp"],
    [3, "Obóz 2", "camp"],
    [4, "Program 2", "map"],
  ]);
  const freed = deleteProgram(state, 2).state;
  assert.equal(suggestedProgramName(freed.programs, "camp"), "Obóz");
  const renamed = renameProgram(state, 2, "OBÓZ 3").state;
  assert.equal(suggestedProgramName(renamed.programs, "camp"), "Obóz");
  const both = renameProgram(state, 2, "obóz").state;
  assert.equal(suggestedProgramName(both.programs, "camp"), "Obóz 3");
});

test("a new camp program holds „Grupa 1” under „Zawsze” with the ready rule and no trip plan", () => {
  // decision: D-167 "A new camp program holds that rule group with the rule „Sytość poniżej 30 → Zjedz — Jagoda”, which the player can change or delete"
  // decision: D-182 "The program of a new game and a newly created map program have both trip lists empty, and a camp program has no trip plan"
  assert.deepEqual(team().programs[1], {
    id: 2,
    name: "Obóz",
    kind: "camp",
    program: {
      groups: [
        { id: 1, name: "Grupa 1", condition: ALWAYS, rules: [READY_RULE] },
      ],
      tripPlan: NO_PLAN,
      nextGroupId: 2,
      nextRuleId: 2,
    },
    contentRevision: 0,
  });
  const { program } = team().programs[1];
  const emptied = editProgram(team(), 2, {
    ...program,
    groups: [{ ...program.groups[0], rules: [] }],
  }).state;
  assert.deepEqual(emptied.programs[1].program.groups[0].rules, []);
});

test("a camp program made before its ready rule is discovered is empty, and stays so after the discovery", () => {
  // decision: D-167 "Where the player has not yet discovered that condition, that action or that item, the group is empty, and the rule does not come into it later by itself"
  const known = {
    conditions: ["always", "satietyBelow"],
    actions: ["explore", "eat"],
    items: ["berry"],
  };
  const without = (list, gone) => ({
    ...known,
    [list]: known[list].filter((id) => id !== gone),
  });
  const rulesWith = (understanding) =>
    createProgram(
      { ...newGame(), understanding: completeUnderstanding(understanding) },
      "camp",
    ).state.programs[1].program;
  assert.equal(rulesWith(known).groups[0].rules.length, 1);
  for (const [list, gone] of [
    ["conditions", "satietyBelow"],
    ["actions", "eat"],
    ["items", "berry"],
  ]) {
    const program = rulesWith(without(list, gone));
    assert.deepEqual(program.groups[0].rules, [], gone);
    assert.equal(program.nextRuleId, 1, gone);
  }
  const early = createProgram(newGame(), "camp").state;
  const later = {
    ...early,
    understanding: completeUnderstanding(known),
  };
  const grown = createProgram(later, "camp").state;
  assert.deepEqual(grown.programs[1].program.groups[0].rules, []);
  assert.deepEqual(grown.programs[2].program.groups[0].rules, [READY_RULE]);
});

test("a copy has the kind of its original", () => {
  // decision: D-991 "The player picks the kind when making the program, with „Nowy program” or „Nowy program obozowy” (D-167), it never changes afterwards, and a program „Kopiuj” makes is of the kind of the program it copies"
  const state = team();
  assert.deepEqual(rowsOf(copyProgram(state, 2).state).at(-1), [
    5,
    "Obóz (2)",
    "camp",
  ]);
  assert.deepEqual(rowsOf(copyProgram(state, 1).state).at(-1), [
    5,
    "Program (2)",
    "map",
  ]);
  assert.equal(
    written(state, ALWAYS, READY_RULE.action).programs[1].kind,
    "camp",
  );
});

test("the cookings and „Opraw” close the camp's action list after „Wytwórz”, and „Działanie potrawy” joins the body group", () => {
  // decision: D-992 "It holds „Opraw — {tusza}” with every carcass too, last on that list, after the cookings; the program check takes it, the load counts it among these lists, and its description in this pick names the chest."
  // decision: D-992 "Besides the actions and conditions above, a camp program holds „Ugotuj — {potrawa}” and „Ugotuj w garnku — {potrawa}” with every dish, on its list of actions after „Wytwórz”, and the condition „Działanie potrawy” in the group „Ciało”; the program check takes them, and the load counts them among these lists."
  // decision: D-992 "The descriptions of the two actions in this pick name the chest and the campfire of the camp."
  // The cooking actions of a camp program come from D-992 (the closed lists) and D-196; the words of
  // the descriptions name the chest and the campfire of the camp.
  assert.deepEqual(Object.keys(CAMP_ACTIONS).slice(-4), [
    "craft",
    "cookDish",
    "cookPot",
    "dress",
  ]);
  assert.match(programActionDef("camp", "dress").description, /skrzyn/);
  for (const kind of ["cookDish", "cookPot"]) {
    const { description } = programActionDef("camp", kind);
    assert.match(description, /skrzyn/, kind);
    assert.match(description, /ognisk/, kind);
    assert.equal(programTakesAction("camp", kind), true, kind);
  }
  assert.equal(programTakesCondition("camp", "dishBelow"), true);
  assert.equal(conditionGroupLabel("camp", "body"), "Ciało");
});

test("a camp program takes each action and condition of the camp and refuses every other", () => {
  // decision: D-992 "A camp program (D-991) holds only the actions „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Rozpal latarenką — ognisko”, „Zasil” and „Wytwórz”, that one with every thing that needs no furnace, and only the conditions „Zawsze”, „Sytość”, „Energia natury”, the stock and „Czas palenia ogniska”, with their directions and joined as in a map program; the program check refuses every other"
  const state = team();
  for (const action of [
    { kind: "eat", item: "mushroom" },
    { kind: "lightCampfire" },
    { kind: "flintCampfire" },
    { kind: "feedCampfire", item: "stick" },
    { kind: "craft", item: "rope" },
    { kind: "dress", item: "bearCarcass" },
  ])
    assert.deepEqual(
      written(state, ALWAYS, action).programs[1].program.groups[0].rules[0]
        .action,
      action,
    );
  for (const action of [
    { kind: "craftCampfire" },
    { kind: "explore" },
    { kind: "gather", resource: "berry" },
    { kind: "lightItem", item: "torch" },
    { kind: "repair", item: "club" },
    { kind: "drop", item: "stick" },
  ])
    assert.throws(
      () => written(state, ALWAYS, action),
      /camp program/,
      action.kind,
    );
  const joined = {
    connective: "any",
    parts: [
      { kind: "satietyBelow", value: 40, opposite: true },
      {
        connective: "all",
        parts: [
          { kind: "natureEnergyBelow", value: 20 },
          { kind: "itemBelow", item: "stick", value: 60, opposite: true },
          { kind: "campfireLeftBelow", value: 1440 },
        ],
      },
    ],
  };
  assert.deepEqual(
    written(state, joined, READY_RULE.action).programs[1].program.groups[0]
      .rules[0].condition,
    joined,
  );
  for (const condition of [
    { kind: "healthBelow", value: 40 },
    { kind: "backpackRoomBelow", value: 1 },
    { kind: "hereBelow", resource: "berry", value: 1 },
    { kind: "awayFromCampfire" },
    {
      connective: "all",
      parts: [ALWAYS, { kind: "temperatureBelow", value: 36 }],
    },
  ])
    assert.throws(
      () => written(state, condition, READY_RULE.action),
      /camp program/,
      JSON.stringify(condition),
    );
});

// Breaks: a thing made at a place of work alone, such as the sword, taken by a camp program, which
// has no such place.
test("a camp program makes every thing that needs no furnace and refuses each that needs one", () => {
  // decision: D-992 "A camp program (D-991) holds only the actions „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Rozpal latarenką — ognisko”, „Zasil” and „Wytwórz”, that one with every thing that needs no furnace, and only the conditions „Zawsze”, „Sytość”, „Energia natury”, the stock and „Czas palenia ogniska”, with their directions and joined as in a map program; the program check refuses every other"
  const state = team();
  const made = itemTargets("craft");
  const atPlace = made.filter((item) => ITEMS[item].recipe.workplace);
  for (const item of ["sword", "breastplate", "ironPickaxe"])
    assert.ok(atPlace.includes(item), `precondition: ${item} needs a furnace`);
  for (const item of made) {
    const action = { kind: "craft", item };
    if (atPlace.includes(item))
      assert.throws(() => written(state, ALWAYS, action), /camp program/, item);
    else
      assert.deepEqual(
        written(state, ALWAYS, action).programs[1].program.groups[0].rules[0]
          .action,
        action,
      );
  }
});

test("the reader keeps the making of a sword in a camp program as a gone part, and in a map program as it is", () => {
  // decision: D-992 "The reader of D-206 keeps such an element in its place as one that does not work in this version (D-547), under its name, though it works in a map program."
  const rule = {
    id: 1,
    condition: ALWAYS,
    action: { kind: "craft", item: "sword" },
  };
  const { state } = rescued((game) => {
    for (const at of [0, 1]) {
      game.programs[at].program.nextRuleId = 2;
      game.programs[at].program.groups[0].rules = [rule];
    }
  });
  const [onMap, atCamp] = state.programs
    .slice(0, 2)
    .map((saved) => saved.program.groups[0].rules[0].action);
  assert.deepEqual(onMap, rule.action);
  assert.ok(atCamp.gone, "a gone part under its name");
});

test("an action or a condition of a map is refused in every rule group of a camp program", () => {
  // decision: D-992 "A camp program (D-991) holds only the actions „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Rozpal latarenką — ognisko”, „Zasil” and „Wytwórz”, that one with every thing that needs no furnace, and only the conditions „Zawsze”, „Sytość”, „Energia natury”, the stock and „Czas palenia ogniska”, with their directions and joined as in a map program; the program check refuses every other"
  const state = team();
  const { program } = state.programs[1];
  const withSecond = (group) =>
    editProgram(state, 2, {
      ...program,
      nextGroupId: 3,
      nextRuleId: 3,
      groups: [
        ...program.groups,
        { id: 2, name: "Grupa 2", condition: ALWAYS, rules: [], ...group },
      ],
    });
  const rule = { ...READY_RULE, id: 2 };
  withSecond({ rules: [rule] });
  for (const group of [
    { rules: [{ ...rule, action: { kind: "explore" } }] },
    { rules: [{ ...rule, condition: { kind: "healthBelow", value: 40 } }] },
    { condition: { kind: "healthBelow", value: 40 } },
  ])
    assert.throws(
      () => withSecond(group),
      /camp program/,
      JSON.stringify(group),
    );
});

test("the actions whose words speak of a map have words of their own at the camp, and the others keep theirs", () => {
  const description = (kind, programKind) =>
    programActionDef(programKind, kind).description;
  assert.deepEqual(
    ["lightCampfire", "flintCampfire", "craft"].map((kind) =>
      description(kind, "camp"),
    ),
    [
      "Zapala ognisko w obozie czarem Płomyk.",
      "Zapala ognisko w obozie krzesiwem.",
      "Wytwarza przedmiot z rzeczy w skrzynce według jego przepisu.",
    ],
  );
  assert.equal(description("eat", "camp"), description("eat", "map"));
  for (const kind of ["lightCampfire", "feedCampfire"])
    assert.notEqual(description(kind, "map"), description(kind, "camp"));
});

test("a camp program refuses a trip plan", () => {
  // decision: D-182 "The program of a new game and a newly created map program have both trip lists empty, and a camp program has no trip plan"
  const state = team();
  const { program } = state.programs[1];
  for (const list of ["take", "bring"])
    assert.throws(
      () =>
        editProgram(state, 2, {
          ...program,
          tripPlan: { ...NO_PLAN, [list]: [{ item: "stick", count: 1 }] },
        }),
      /camp program/,
    );
});

test("at the camp the stock takes up to 60 and the campfire up to 1440, on a map 50 and 120", () => {
  // decision: D-992 "The stock of a camp program is the one of the chest: the condition reads „Zapas w skrzynce”, stands in the group „Skrzynka” and takes numbers from 0 to 60, which is as many places as the chest holds"
  // decision: D-992 "„Czas palenia ogniska” reads the campfire of the camp and takes from 0 to 1440 game minutes"
  assert.equal(conditionNumber("itemBelow", "camp").max, 60);
  assert.equal(conditionNumber("itemBelow", "camp").min, 0);
  assert.equal(conditionNumber("campfireLeftBelow", "camp").min, 0);
  assert.equal(conditionNumber("itemBelow").max, 50);
  assert.equal(conditionNumber("campfireLeftBelow", "camp").max, 1440);
  assert.equal(conditionNumber("campfireLeftBelow").max, 120);
  const state = team();
  const stock = (value) => ({ kind: "itemBelow", item: "stick", value });
  const fire = (value) => ({ kind: "campfireLeftBelow", value });
  for (const [condition, over] of [
    [stock(60), stock(61)],
    [fire(1440), fire(1441)],
  ]) {
    written(state, condition, READY_RULE.action);
    assert.throws(
      () => written(state, over, READY_RULE.action),
      /not a number/,
    );
  }
  const onMap = (condition) => {
    const { program } = state.programs[0];
    return editProgram(state, 1, {
      ...program,
      nextRuleId: 2,
      groups: [
        {
          ...program.groups[0],
          rules: [{ id: 1, condition, action: { kind: "explore" } }],
        },
      ],
    });
  };
  assert.throws(() => onMap(stock(60)), /not a number/);
  assert.throws(() => onMap(fire(121)), /not a number/);
});

test("a character's two programs are assigned apart, and „bez programu” takes the camp program away", () => {
  // decision: D-170 "„Program w obozie” holds „bez programu” first, which stands there until the player picks a camp program and again once that program is deleted"
  const state = team();
  assert.equal(campProgramOf(state, 1), undefined);
  const both = pickCampProgram(pickProgram(state, 1, 4).state, 1, 3).state;
  assert.deepEqual([both.mapPrograms, both.campPrograms], [{ 1: 4 }, { 1: 3 }]);
  assert.equal(rowProgram(both, 1).id, 4);
  assert.equal(campProgramOf(both, 1).id, 3);
  assert.equal(campProgramOf(both, 2), undefined);
  assert.equal(campProgramOf(deleteProgram(both, 3).state, 1), undefined);
  assert.equal(rowProgram(deleteProgram(both, 4).state, 1).id, 1);
  assert.deepEqual(pickCampProgram(both, 1, null).state.campPrograms, {});
  const two = pickCampProgram(both, 2, 2).state;
  assert.deepEqual(two.campPrograms, { 1: 3, 2: 2 });
  assert.deepEqual(pickCampProgram(two, 1, null).state.campPrograms, { 2: 2 });
  assert.throws(() => pickCampProgram(state, 9, 2), /no character 9/);
  assert.throws(() => pickCampProgram(state, 1, 9), /no program 9/);
});

test("an assignment made during a map run leaves the run and its copy as they were", () => {
  // decision: D-170 "A character has two programs assigned to it, a map program and a camp program (D-991), and the player assigns both on the screen Postać, on the select lists „Program na mapę” and „Program w obozie” of its header card (D-446), also while the character is in a map run or an earning loop, which goes on with its own copy"
  const sent = send(team(), { mapId: "forest", characterId: 1 }, T0).state;
  const picked = pickCampProgram(pickProgram(sent, 1, 4).state, 1, 2).state;
  assert.equal(picked.run, sent.run);
  assert.equal(picked.run.copy.programId, 1);
  assert.equal(rowProgram(picked, 1).id, 4);
});

test("an assignment made during an earning loop leaves the loop and its copy as they were", () => {
  // decision: D-170 "A character has two programs assigned to it, a map program and a camp program (D-991), and the player assigns both on the screen Postać, on the select lists „Program na mapę” and „Program w obozie” of its header card (D-446), also while the character is in a map run or an earning loop, which goes on with its own copy"
  const ready = completedByAll({
    ...team(),
    solvedMaps: ["forestEdge", "forest"],
  });
  const looping = startLoop(
    ready,
    { mapId: "forest", characterId: 1, programId: 1 },
    T0,
  ).state;
  assert.ok(looping.loops[1], "precondition: a loop goes on");
  const before = structuredClone(looping.loops);
  const picked = pickCampProgram(pickProgram(looping, 1, 4).state, 1, 2).state;
  assert.deepEqual(picked.loops, before);
  assert.equal(rowProgram(picked, 1).id, 4);
  assert.equal(campProgramOf(picked, 1).id, 2);
});

test("no act of a map takes a camp program, and the camp takes no map program", () => {
  // decision: D-991 "A camp program enters no manual map run and no earning loop, is judged on no seeds (D-439) and is no program to switch the character to during a map run, and a map program is not assigned to a character for the camp"
  const state = team();
  const ids = { mapId: "forest", characterId: 1, programId: 2 };
  assert.throws(() => send(state, ids, T0), /no map program 2/);
  assert.throws(() => judgeOnSeeds(state, ids), /no map program 2/);
  assert.throws(() => pickProgram(state, 1, 2), /no map program/);
  assert.throws(() => pickCampProgram(state, 1, 1), /no camp program/);
  const ran = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
  });
  assert.equal(startLoop(ran, ids, T0).state, ran);
  assert.notEqual(startLoop(ran, { ...ids, programId: 4 }, T0).state, ran);
  const sent = send(state, { ...ids, programId: 1 }, T0).state;
  assert.throws(() => switchProgram(sent, 2), /no map program/);
  assert.equal(switchProgram(sent, 4).state.run.copy.programId, 4);
});

test("the suggested program is the first map program, never a camp one before it", () => {
  // decision: D-170 "A character with no map program assigned to it, or with one gone from the list, has the first still on the player's list of these: the map program with which any character last entered a map; the first map program of the list"
  const state = deleteProgram(team(), 1).state;
  assert.deepEqual(
    state.programs.map(({ id }) => id),
    [2, 3, 4],
  );
  assert.equal(teamProgram(state).id, 4);
  assert.equal(rowProgram(state, 1).id, 4);
});

test("the last map program stays, and every camp program can go", () => {
  // decision: D-167 "The last map program stays on the list, „Usuń” leaving it in place, while the list may hold no camp program at all"
  const oneMap = deleteProgram(team(), 4).state;
  assert.throws(() => deleteProgram(oneMap, 1), /the last map program/);
  const noCamp = deleteProgram(deleteProgram(oneMap, 2).state, 3).state;
  assert.deepEqual(rowsOf(noCamp), [[1, "Program", "map"]]);
});

test("„Programy” of „Zacznij od nowa” takes the camp programs and both assignments and leaves one empty map program, while „Skrzynka” or „Mapy” alone keeps them", () => {
  // decision: D-402 "„Postacie” takes the characters with their practice, branches, gear and loops and the manual map run with its backpack, and brings the resurrection back in full; „Skrzynka” empties the chest and leaves worn gear, the map run and the loops; „Mapy” leaves open the maps a new game opens, makes the characters forget which maps they completed and closes the map run and the loops as D-546 gives; „Odkrycia” brings the Understanding back to that of a new game; „Programy” leaves one empty map program, the map run and the loops going on with their copies."
  const before = pickCampProgram(pickProgram(team(), 1, 4).state, 1, 2).state;
  const onlyPrograms = {
    characters: false,
    chest: false,
    maps: false,
    discoveries: false,
    programs: true,
  };
  const { state } = resetByScope(before, onlyPrograms, T0);
  assert.deepEqual(rowsOf(state), [[5, "Program", "map"]]);
  assert.deepEqual([state.mapPrograms, state.campPrograms], [{}, {}]);
  for (const field of ["chest", "maps"]) {
    const scope = { ...onlyPrograms, programs: false, [field]: true };
    const kept = resetByScope(before, scope, T0).state;
    assert.deepEqual(
      [kept.mapPrograms, kept.campPrograms],
      [{ 1: 4 }, { 1: 2 }],
      field,
    );
  }
});

test("the kind of a program and both assignments stand in the save and come back from it", () => {
  // decision: D-165 "Each record of the game state that names a program — the program the copy of a map run belongs to, the map program and the camp program assigned to a character, the program with which a character last entered a map and the program the firing counts stand beside after „Zakończ” — names it by that number"
  const state = {
    ...pickCampProgram(pickProgram(team(), 1, 4).state, 1, 2).state,
    saveTimeMs: T0,
  };
  const document = JSON.parse(JSON.stringify(savedGame(state)));
  assert.equal(document.version, SAVED_GAME_VERSION);
  const loaded = loadSavedGame(document);
  assert.equal(loaded.ok, true);
  assert.deepEqual(rowsOf(loaded.state), rowsOf(state));
  assert.deepEqual(loaded.state.mapPrograms, { 1: 4 });
  assert.deepEqual(loaded.state.campPrograms, { 1: 2 });
});

/** The document of `team()` changed by `change` and carried, as one the strict load refused. */
function rescued(change) {
  const document = JSON.parse(
    JSON.stringify(savedGame({ ...team(), saveTimeMs: T0 })),
  );
  change(document.game);
  const answer = carriedSave(document, T0);
  assert.equal(answer.kind, "carried");
  return answer;
}

test("a rescued camp program loses its trip plan, and what does not belong to the camp becomes a gone part", () => {
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans, the programs assigned to the characters"
  // invariant: saved-game-reader
  // decision: D-992 "A camp program (D-991) holds only the actions „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Rozpal latarenką — ognisko”, „Zasil” and „Wytwórz”, that one with every thing that needs no furnace, and only the conditions „Zawsze”, „Sytość”, „Energia natury”, the stock and „Czas palenia ogniska”, with their directions and joined as in a map program; the program check refuses every other"
  // decision: D-992 "The reader of D-206 keeps such an element in its place as one that does not work in this version (D-547), under its name, though it works in a map program."
  const { state } = rescued((game) => {
    const { program } = game.programs[1];
    program.tripPlan.take = [{ item: "stick", count: 3 }];
    program.nextRuleId = 4;
    program.groups[0].rules = [
      { id: 1, condition: ALWAYS, action: { kind: "explore" } },
      {
        id: 2,
        condition: { kind: "healthBelow", value: 40 },
        action: READY_RULE.action,
      },
      {
        id: 3,
        condition: { kind: "itemBelow", item: "fish", value: 5 },
        action: READY_RULE.action,
      },
    ];
    game.campPrograms = { 1: 2, 2: 1 };
    game.mapPrograms = { 1: 2, 2: 4 };
    game.lastEnteredProgram = 2;
  });
  assert.equal(state.programs[1].kind, "camp");
  assert.deepEqual(state.programs[1].program.tripPlan, NO_PLAN);
  assert.deepEqual(
    state.programs[1].program.groups[0].rules.map(({ condition, action }) => [
      condition,
      action,
    ]),
    [
      [ALWAYS, { gone: "Eksploruj" }],
      [{ gone: "Zdrowie poniżej 40 pkt" }, READY_RULE.action],
      [{ gone: "Zapas w skrzynce poniżej 5 szt. · fish" }, READY_RULE.action],
    ],
  );
  assert.deepEqual(state.campPrograms, { 1: 2 });
  assert.deepEqual(state.mapPrograms, { 2: 4 });
  assert.equal(state.lastEnteredProgram, null);
});

test("a save with no map program to keep gets one empty map program", () => {
  // decision: D-206 "In a saved game state from before the kinds of programs (D-991) every program is a map program, and the program picked for a character, or else the one it used last, is the map program assigned to it, and where no map program can be kept the game adds one empty one"
  const { state } = rescued((game) => {
    game.programs = [
      game.programs[1],
      { ...game.programs[0], program: "nothing" },
    ];
  });
  assert.deepEqual(
    state.programs.map(({ name, kind }) => [name, kind]),
    [
      ["Obóz", "camp"],
      ["Program", "map"],
    ],
  );
  assert.deepEqual(state.programs[1].program.groups, [
    { id: 1, name: "Grupa 1", condition: ALWAYS, rules: [] },
  ]);
});

test("the strict load refuses a camp program with an action or a condition outside the camp's lists, and takes the same rule in a map program", () => {
  // decision: D-992 "The load of a saved game state refuses, whole, a document with a camp program that holds an action or a condition outside these lists, though the game's data hold it (D-213)."
  // invariant: save-version
  const rules = {
    action: { id: 1, condition: ALWAYS, action: { kind: "explore" } },
    condition: {
      id: 1,
      condition: { kind: "healthBelow", value: 40 },
      action: READY_RULE.action,
    },
  };
  const loadedWith = (id, rule) => {
    const document = JSON.parse(
      JSON.stringify(savedGame({ ...team(), saveTimeMs: T0 })),
    );
    const { program } = document.game.programs.find((row) => row.id === id);
    program.nextRuleId = 2;
    program.groups[0].rules = [rule];
    return loadSavedGame(document);
  };
  assert.equal(loadedWith(2, READY_RULE).ok, true);
  for (const [name, rule] of Object.entries(rules)) {
    assert.deepEqual(loadedWith(2, rule), { ok: false, reason: "shape" }, name);
    assert.equal(loadedWith(4, rule).ok, true, name);
  }
});

// Breaks: a camp program that names a thing of the furnace loaded as it stands.
test("the strict load refuses a camp program that makes the breastplate or the iron pickaxe, and takes the same rule in a map program", () => {
  // decision: D-992 "The load of a saved game state refuses, whole, a document with a camp program that holds an action or a condition outside these lists, though the game's data hold it (D-213)."
  // invariant: save-version
  for (const item of ["breastplate", "ironPickaxe"]) {
    const loadedWith = (id) => {
      const document = JSON.parse(
        JSON.stringify(savedGame({ ...team(), saveTimeMs: T0 })),
      );
      const { program } = document.game.programs.find((row) => row.id === id);
      program.nextRuleId = 2;
      program.groups[0].rules = [
        { id: 1, condition: ALWAYS, action: { kind: "craft", item } },
      ];
      return loadSavedGame(document);
    };
    assert.deepEqual(loadedWith(2), { ok: false, reason: "shape" }, item);
    assert.equal(loadedWith(4).ok, true, item);
  }
});

test("the strict load refuses a document whose kinds and assignments do not agree", () => {
  // invariant: save-version
  const changes = {
    "no map program": (game) => {
      game.programs = game.programs.filter(({ kind }) => kind === "camp");
      game.mapPrograms = {};
      game.lastEnteredProgram = null;
    },
    "an unknown kind": (game) => {
      game.programs[1].kind = "house";
    },
    "a camp program as a map program": (game) => {
      game.mapPrograms = { 1: 2 };
    },
    "a map program as a camp program": (game) => {
      game.campPrograms = { 1: 1 };
    },
  };
  const document = () =>
    JSON.parse(JSON.stringify(savedGame({ ...team(), saveTimeMs: T0 })));
  assert.equal(loadSavedGame(document()).ok, true);
  for (const [name, change] of Object.entries(changes)) {
    const changed = document();
    change(changed.game);
    assert.equal(loadSavedGame(changed).ok, false, name);
  }
});
