// What a character at the camp starts next, or why its work stops (D-1004): the camp program cut to
// what the character can do, the pick of its next action, and the numbers that pick compares with.
// It writes no marks and no texts, since the catch-up of an absence picks for every character, and it
// changes nothing given.
import { startingBody } from "./body.js";
import {
  campMayAsk,
  campMayHold,
  programTakesAction,
  type CampCondition,
} from "./camp-programs.js";
import { madeBy } from "./action-products.js";
import { newBackpack } from "./character.js";
import {
  cookingPieces,
  servesOnEmbers,
  type CookingAction,
} from "./cooking.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { ARCHETYPES } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import { CAMPFIRE } from "./data/campfire.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { dressingPieces } from "./dressing.js";
import { isGonePart } from "./gone-parts.js";
import {
  campfireSticks,
  natureEnergyCost,
  pricedInEnergy,
} from "./action-price.js";
import { joinedConditionHolds, type RunView } from "./program.js";
import { expandedProgram } from "./program-functions.js";
import { campProgramOf } from "./programs.js";
import {
  actionMinutes,
  actionTarget,
  branchActionAvailable,
  dataMinutes,
  skillsGrowing,
} from "./skills.js";
import { backpackToolKind } from "./tools.js";
import { placesTaken } from "./places.js";
import { chestRoom } from "./trip.js";
import {
  programInRepertoire,
  repertoireOf,
  repertoireThrough,
  ruleInRepertoire,
} from "./understanding.js";
import type {
  Action,
  Camp,
  CampCharacter,
  CampStop,
  Character,
  GameState,
  Hex,
  JoinedCondition,
  MapGround,
  Program,
  Team,
} from "./types.js";

/** What the camp as a whole gives a pick: the chest and the common campfire. */
export type CampStore = Pick<Team, "chest" | "chestPieces"> &
  Pick<
    Camp,
    "campfireMinutes" | "emberMinutesLeft" | "embersUsed" | "leaveAtLeast"
  >;

/** An action to start with its game minutes, a stop of the work, or neither. */
export type CampPick = { action: Action; minutes: number } | CampStop | null;

/** The numbers a pick compares satiety, nature energy and the burning time of the campfire with. */
export type CampPickReads = {
  satiety: number[];
  natureEnergy: number[];
  campfireMinutes: number[];
  dishMinutes: number[];
};

/**
 * The camp program assigned to the character, with the rules of the functions it uses as they are saved
 * now, cut to its repertoire as a map program is, save that „Zasil” stays whatever its archetype
 * (D-560); null with none assigned.
 */
export function campProgramFor(
  state: GameState,
  character: Character,
): Program | null {
  const saved = campProgramOf(state, character.id);
  if (saved === undefined) return null;
  const own = repertoireThrough(
    state.understanding,
    [character.archetypeId],
    character.skills,
  );
  const feeding = repertoireOf(
    state.understanding,
    [...own.predispositions, ...skillsGrowing("feedCampfire")],
    character.skills,
    [],
    own.skillsWithoutEnergy,
  );
  const cut = programInRepertoire(
    expandedProgram(saved.program, state.functions),
    feeding,
  );
  return {
    ...cut,
    groups: cut.groups.map((group) => ({
      ...group,
      rules: group.rules.filter(
        (rule) =>
          ("kind" in rule.action && rule.action.kind === "feedCampfire") ||
          ruleInRepertoire(own, rule),
      ),
    })),
  };
}

const HERE: Hex = { q: 0, r: 0 };
const NOTHING_HELD = newBackpack();

/**
 * The camp as the conditions of a program and the end of an action read it: the chest for a backpack
 * and one campfire.
 */
export function campView(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
): RunView {
  return {
    tiles: [
      { col: 0, row: 0, at: HERE, revealed: true, stepMinutes: 1, stock: {} },
    ],
    character: {
      id: character.id,
      at: HERE,
      skills: character.skills,
      traits: character.traits,
      backpack: { ...NOTHING_HELD, ...store.chest.pieces },
      backpackPieces: store.chestPieces,
      gear: character.gear,
      gearPieces: character.gearPieces,
      wear: character.wear,
    },
    campfires: [
      {
        at: HERE,
        minutesLeft: store.campfireMinutes,
        emberMinutesLeft: store.emberMinutesLeft,
        embersUsed: store.embersUsed,
      },
    ],
    furnace: null,
    fed: null,
    body: { ...startingBody(), satiety: camp.satiety },
    natureEnergy: camp.natureEnergy,
    hasNatureEnergy: ARCHETYPES[character.archetypeId].hasNatureEnergy,
    wrap: null,
    dish: camp.dish,
    minute: 0,
    attackCooldownStart: 0,
    lastCombat: null,
    // The camp is on no map, so the view holds no map id; no condition of a camp program reads one.
  } satisfies Pick<MapGround, "tiles"> &
    Pick<RunView, keyof RunView> as RunView;
}

/** A shortage of an item: too few pieces held, or enough but for what the player leaves (D-1008). */
type Lack = { kind: "leave" | "missing"; item: ItemId };

/** Null where the camp may take `count` pieces and still leave what the player asked to leave. */
export function lackOf(
  store: Pick<CampStore, "chest" | "leaveAtLeast">,
  item: ItemId,
  count: number,
): Lack | null {
  const held = store.chest.pieces[item] ?? 0;
  if (count === 0 || held - (store.leaveAtLeast[item] ?? 0) >= count)
    return null;
  return { kind: held >= count ? "leave" : "missing", item };
}

/**
 * Why a rule that holds cannot start: the stop it would give, or "passed" where it is no stop of the
 * work, as a lighting of a fire that burns or an action no camp program may hold. Below 30 satiety the stop given is hunger whatever it
 * holds, so a making that hunger stops is then only refused.
 */
export type Refusal = CampStop | "passed" | null;

type CampLighting = Extract<
  Action,
  { kind: Parameters<typeof campfireSticks>[0] }
>;

export function lightingRefusal(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
  action: CampLighting,
): Refusal {
  if (store.campfireMinutes > 0) return "passed";
  const sticks = campfireSticks(action.kind, character.skills);
  // The flint it strikes or the lantern it asks for; the mage's lighting takes neither.
  const needed =
    backpackToolKind(action.kind) ??
    (ACTIONS[action.kind] as ActionDef).needsInBackpack;
  const lack =
    lackOf(store, CAMPFIRE.light.item, sticks) ??
    (needed === undefined ? null : lackOf(store, needed, 1));
  if (lack !== null) return { kind: "fire", noEnergy: false };
  return camp.natureEnergy < natureEnergyCost(action, character.skills)
    ? { kind: "fire", noEnergy: true }
    : null;
}

/**
 * Whether the archetype of the character grows a skill of the action: only such a character cooks
 * (D-1026) or dresses (D-479), which the data tell.
 */
function growsSkillOf(character: Character, kind: Action["kind"]): boolean {
  const own: readonly string[] =
    ARCHETYPES[character.archetypeId].predispositions;
  return skillsGrowing(kind).some((skill) => own.includes(skill));
}

/**
 * Whether the character may cook `action` at the camp: a cook, and for „Ugotuj w garnku” the cook with
 * the big pot bought. Any other character passes the rule over (D-126, D-196).
 */
export function cooksAt(character: Character, action: CookingAction): boolean {
  if (!growsSkillOf(character, action.kind)) return false;
  return (
    action.kind === "cookDish" ||
    branchActionAvailable(character.skills, action.kind)
  );
}

/**
 * Why the chest does not give a cooking its pieces above what the player leaves, or take its portions
 * once they left, as for a making (D-1008); "passed" for a character that cannot cook it. Neither
 * hunger nor the fire is asked, since neither spoils a cooking under way (D-1004).
 */
export function cookingMaterialsRefusal(
  store: CampStore,
  character: Character,
  action: CookingAction,
): Refusal {
  if (!cooksAt(character, action)) return "passed";
  const { item, count } = madeBy(action)!;
  const uses = cookingPieces(action.kind, action.item);
  return chestRefusal(store, uses, { [item]: count });
}

/**
 * Why a camp cooking cannot start: the campfire of the camp has to burn, or its embers serve once
 * (D-1024), asked before the pieces; hunger is no reason (D-1004).
 */
function cookingRefusalAt(
  store: CampStore,
  character: Character,
  action: CookingAction,
): Refusal {
  if (!cooksAt(character, action)) return "passed";
  if (store.campfireMinutes <= 0 && !servesOnEmbers(store, character.skills))
    return { kind: "fire", noEnergy: false };
  return cookingMaterialsRefusal(store, character, action);
}

type CampDressing = Extract<Action, { kind: "dress" }>;

/**
 * Why the chest does not give a dressing its carcass above what the player leaves, or take its meat once
 * the carcass left (D-1008); "passed" for a character that cannot dress. Neither hunger nor the fire is
 * asked, at its start or its end (D-1004, D-1313).
 */
export function dressingRefusalAt(
  store: CampStore,
  character: Character,
  action: CampDressing,
): Refusal {
  if (!growsSkillOf(character, action.kind)) return "passed";
  const { item, count } = madeBy(action)!;
  return chestRefusal(store, dressingPieces(action.item), { [item]: count });
}

type CampMaking = Extract<Action, { kind: "craft" }>;

function makingRefusal(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
  hungry: boolean,
  action: CampMaking,
): Refusal {
  if (hungry && !ITEMS[action.item].recipe!.despiteHunger)
    return { kind: "hunger", cause: "other" };
  if (store.campfireMinutes <= 0) return { kind: "fire", noEnergy: false };
  return materialsRefusal(store, character, camp, action);
}

/**
 * Why the making lacks the nature energy of its recipe, or the chest does not give it its ingredients
 * or take its result: null where nothing does. Hunger and the campfire are not asked, since neither
 * spoils a making under way (D-1004).
 */
export function materialsRefusal(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
  action: CampMaking,
): Refusal {
  if (camp.natureEnergy < natureEnergyCost(action, character.skills))
    return { kind: "energy" };
  const { item, count } = madeBy(action)!;
  return chestRefusal(store, ITEMS[action.item].recipe!.uses, {
    [item]: count,
  });
}

/**
 * Why the chest does not give the `pieces` of a making or a cooking above what the player leaves,
 * or take the places of the `made` pieces once they left (D-1008). An entry the player leaves is
 * named before the room, and the room before the first entry that is missing.
 */
export function chestRefusal(
  store: Pick<CampStore, "chest" | "leaveAtLeast">,
  pieces: readonly { item: ItemId; count: number }[],
  made: Partial<Record<ItemId, number>>,
): Refusal {
  const lacks = pieces.map(({ item, count }) => lackOf(store, item, count));
  const left = lacks.find((lack) => lack?.kind === "leave");
  if (left) return left;
  // The room once all the pieces leave, those the chest lacks among them, as for a complete making.
  const after = { ...store.chest.pieces };
  for (const { item, count } of pieces)
    after[item] = (after[item] ?? 0) - count;
  if (placesTaken(made) > chestRoom({ pieces: after })) return { kind: "full" };
  return lacks.find((lack) => lack !== null) ?? null;
}

function refusalOf(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
  hungry: boolean,
  action: Action,
): Refusal {
  // The program check keeps such an action out of a camp program (D-992); one here yields to the next rule.
  if (!campMayHold(action)) return "passed";
  switch (action.kind) {
    case "eat":
      return lackOf(store, action.item, 1);
    case "lightCampfire":
    case "flintCampfire":
    case "lanternCampfire":
      return lightingRefusal(store, character, camp, action);
    case "feedCampfire":
      return store.campfireMinutes <= 0
        ? { kind: "fire", noEnergy: false }
        : lackOf(store, action.item, 1);
    case "craft":
      return makingRefusal(store, character, camp, hungry, action);
    case "cookDish":
    case "cookPot":
      return cookingRefusalAt(store, character, action);
    case "dress":
      return dressingRefusalAt(store, character, action);
  }
}

/** The action with its game minutes by the character's skills and the tools of the chest and gear. */
function starting(
  store: CampStore,
  character: Character,
  action: Action,
): { action: Action; minutes: number } {
  return {
    action,
    minutes: actionMinutes(
      dataMinutes(action)!,
      action.kind,
      character.skills,
      actionTarget(action),
      {
        gear: character.gear,
        gearPieces: character.gearPieces,
        backpackPieces: store.chestPieces,
      },
    ),
  };
}

/** The order in which the reasons of a stop are named, the first standing for all. */
const RANKS: readonly CampStop["kind"][] = [
  "hunger",
  "fire",
  "energy",
  "leave",
  "full",
  "missing",
];

/** Why a hungry character eats nothing by its program. */
function hungerOf(store: CampStore, program: Program): CampStop {
  const meals = program.groups.flatMap((group) =>
    group.rules.flatMap(({ action }) =>
      "kind" in action && action.kind === "eat" ? [action.item] : [],
    ),
  );
  if (meals.length === 0) return { kind: "hunger", cause: "noRule" };
  const served = meals.some((item) => lackOf(store, item, 1) === null);
  return { kind: "hunger", cause: served ? "other" : "noFood" };
}

/**
 * A character with no camp program eats by itself when hungry (D-1004): the food the setting lets go of
 * which the chest holds the most, a dish only where there is no other food, at a tie the first in the
 * order of the item data.
 */
function eatingByItself(
  store: CampStore,
  character: Character,
  hungry: boolean,
): CampPick {
  if (!hungry) return null;
  let most: ItemId | undefined;
  // A dish is what a character takes to a map, so any other food goes first (D-1004).
  const isDish = (item: ItemId) => ITEMS[item].dish !== undefined;
  const before = (item: ItemId, other: ItemId) =>
    isDish(item) === isDish(other)
      ? store.chest.pieces[item]! > store.chest.pieces[other]!
      : !isDish(item);
  for (const item of Object.keys(ITEMS) as ItemId[])
    if (
      ITEMS[item].food !== undefined &&
      lackOf(store, item, 1) === null &&
      (most === undefined || before(item, most))
    )
      most = item;
  return most === undefined
    ? { kind: "hunger", cause: "noFood" }
    : starting(store, character, { kind: "eat", item: most });
}

/**
 * The first rule of `program`, the one `campProgramFor` gives, whose conditions hold and that can
 * start. Where none starts, the stop is the first reason by `RANKS` of the rules that held, and
 * neither where no rule held or only a burning fire refused.
 */
export function campPick(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
  program: Program | null,
): CampPick {
  const hungry = camp.satiety < BALANCE.body.starvingBelow;
  if (program === null) return eatingByItself(store, character, hungry);
  const view = campView(store, character, camp);
  let stop: CampStop | null = null;
  let noEnergy = false;
  for (const group of program.groups) {
    if (!joinedConditionHolds(view, group.condition)) continue;
    for (const { condition, action } of group.rules) {
      if (!("kind" in action) || !joinedConditionHolds(view, condition))
        continue;
      const refusal = refusalOf(store, character, camp, hungry, action);
      if (refusal === null) return starting(store, character, action);
      if (refusal === "passed") continue;
      if (refusal.kind === "fire") noEnergy ||= refusal.noEnergy;
      if (
        stop === null ||
        RANKS.indexOf(refusal.kind) < RANKS.indexOf(stop.kind)
      )
        stop = refusal;
    }
  }
  if (stop === null) return null;
  if (hungry) return hungerOf(store, program);
  return stop.kind === "fire" ? { kind: "fire", noEnergy } : stop;
}

/** The number a pick compares the value of a condition with; null for one that asks no such number. */
const READ_BY_CONDITION: Record<
  CampCondition["kind"],
  keyof CampPickReads | null
> = {
  always: null,
  satietyBelow: "satiety",
  natureEnergyBelow: "natureEnergy",
  // A stock changes only with the chest, whose change alone brings a new pick.
  itemBelow: null,
  campfireLeftBelow: "campfireMinutes",
  dishBelow: "dishMinutes",
};

/**
 * Every number `campPick` compares satiety, nature energy and the burning time with, so that a
 * standing character needs a new pick only after one of them is crossed.
 */
export function campPickReads(
  program: Program | null,
  character: Character,
): CampPickReads {
  const reads: CampPickReads = {
    satiety: [BALANCE.body.starvingBelow],
    natureEnergy: [],
    // The campfire burns or not: below 1 minute it is extinguished.
    campfireMinutes: [1],
    dishMinutes: [],
  };
  const read = (condition: JoinedCondition) => {
    if (isGonePart(condition)) return;
    if (!("kind" in condition)) {
      condition.parts.forEach(read);
      return;
    }
    const compared = campMayAsk(condition)
      ? READ_BY_CONDITION[condition.kind]
      : null;
    if (compared !== null && "value" in condition)
      reads[compared].push(condition.value);
  };
  for (const group of program?.groups ?? []) {
    read(group.condition);
    for (const { condition, action } of group.rules) {
      read(condition);
      if (
        "kind" in action &&
        programTakesAction("camp", action.kind) &&
        pricedInEnergy(action.kind)
      )
        reads.natureEnergy.push(natureEnergyCost(action, character.skills));
    }
  }
  return reads;
}
