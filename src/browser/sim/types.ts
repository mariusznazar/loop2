import type { ArchetypeId } from "./data/archetypes.js";
import type { BALANCE } from "./data/balance.js";
import type { CAMPFIRE } from "./data/campfire.js";
import type { FURNACE } from "./data/furnace.js";
import type { ConnectiveId } from "./data/conditions.js";
import type { BlowKind, CreatureId, MoveKind } from "./data/creatures.js";
import type { GearPlace, GearSlot } from "./data/gear.js";
import type { HintId } from "./data/hints.js";
import type { CountedWeaponId, ItemId } from "./data/items.js";
import type { LandId } from "./data/lands.js";
import type { MapId } from "./data/maps.js";
import type { ResourceId } from "./data/resources.js";
import type { Traits } from "./data/traits.js";
import type { BranchId, SkillId } from "./data/skills.js";
import type { JourneyWorld } from "./journey-world.js";
import type { Piece } from "./pieces.js";

export type CharacterSkills = Partial<
  Record<
    SkillId,
    { practice: number; ranks: Partial<Record<BranchId, number>> }
  >
>;
export type Practice = Partial<Record<SkillId, number>>;

/** A multiplier of the game minutes per real second that the player picks, from the data. */
export type Pace = (typeof BALANCE.paces)[number];

/** The paces of a journey, which has its own switch (D-130). */
export type JourneyPace = (typeof BALANCE.journeyPaces)[number];

/** Axial hex coordinates. */
export type Hex = { q: number; r: number };

/**
 * `opposite` stands for the direction of a condition opposite to the one its kind names: from the
 * number up, „zajęte” or „jest” (D-376). A condition without it holds in the direction of its kind.
 */
type Reversible = { opposite?: true };

/** Tells the variables of a function apart; given once in it, never again after a deletion (D-1200). */
export type VariableId = number;

/**
 * `Part` with the marks of the variables that may stand in it, in a rule of a function alone. The thing
 * or the number beside a mark is only what the rule falls back to when the mark is taken off; a place of
 * the gear takes none (D-1200).
 */
type Markable<Part> = Part extends unknown
  ? Part &
      (Part extends { item: unknown } | { resource: unknown }
        ? { thingVariable?: VariableId }
        : unknown) &
      (Part extends { value: number }
        ? { numberVariable?: VariableId }
        : unknown)
  : never;

/**
 * A condition of the closed list, of a program rule, a rule group or a creature's rule; `value` is
 * the number it compares with, on its kind's step.
 */
export type Condition = Markable<
  | { kind: "always" }
  | ({ kind: "hereBelow"; resource: ResourceId; value: number } & Reversible)
  | ({ kind: "temperatureBelow"; value: number } & Reversible)
  | ({ kind: "satietyBelow"; value: number } & Reversible)
  /** „Sytość podopiecznych”: compares the lowest satiety of those fed on the map (D-1095). */
  | ({ kind: "fedSatietyBelow"; value: number } & Reversible)
  | ({ kind: "natureEnergyBelow"; value: number } & Reversible)
  /** „Wytrzymałość”: compares the character's stamina in a turn of a fight (D-151). */
  | ({ kind: "staminaBelow"; value: number } & Reversible)
  /** „Zapas”: compares the number of pieces of the item in the backpack (D-376). */
  | ({ kind: "itemBelow"; item: ItemId; value: number } & Reversible)
  /** „Wolne miejsca w plecaku”: compares the free places of the backpack (D-376). */
  | ({ kind: "backpackRoomBelow"; value: number } & Reversible)
  | ({ kind: "campfireLeftBelow"; value: number } & Reversible)
  | ({ kind: "healthBelow"; value: number } & Reversible)
  | ({ kind: "opponentHealthBelow"; value: number } & Reversible)
  /** „Przeciwnik szykuje”: the kind of the move announced in the turn; one direction (D-1242). */
  | { kind: "opponentPrepares"; move: MoveKind }
  | ({ kind: "awayFromCampfire" } & Reversible)
  /** „Czas palenia pieca”: compares the minutes left of the furnace of the map, on any tile. */
  | ({ kind: "furnaceLeftBelow"; value: number } & Reversible)
  /** „Piec tutaj”: „nie ma” holds away from the tile of the furnace. */
  | ({ kind: "awayFromFurnace" } & Reversible)
  /** „Miejsce wyposażenia”: „puste” holds where the place of the gear it names holds nothing (D-459). */
  | ({ kind: "emptyPlace"; place: GearPlace } & Reversible)
  /** „Działanie potrawy”: compares the minutes left to the working dish, 0 where none works (D-376, D-1023). */
  | ({ kind: "dishBelow"; value: number } & Reversible)
  /** „Czas do możliwej napaści”: „poniżej” holds while fewer minutes are left to the first possible attack (D-376). */
  | ({ kind: "attackPossibleWithin"; value: number } & Reversible)
  /** „Odległość od obozu”: compares the steps from the tile of a journey to the camp (D-376, D-1166). */
  | ({ kind: "campDistanceBelow"; value: number } & Reversible)
  /** „Najdalej w tej podróży”: compares the farthest the journey has been from the camp. */
  | ({ kind: "farthestBelow"; value: number } & Reversible)
  /** „Jestem w”: the land of the tile of a journey, or of the game map; one direction. */
  | { kind: "inLand"; land: LandId }
>;

/**
 * A list of conditions with one connective (D-491): „wszystkie” or „którykolwiek”. A list among its
 * parts is a bracket.
 */
export type ConditionList = {
  connective: ConnectiveId;
  parts: JoinedCondition[];
};

/**
 * A condition of the closed list, or a list of such conditions and further lists; a gone part can
 * stand where either did (D-547).
 */
export type JoinedCondition = Condition | ConditionList | GonePart;

/** Whose turn of a round of a fight it is (D-140). */
export type FightTurn = "character" | "creature";

/** What a turn of a fight is judged by, beside the map run. */
export type ConditionContext = {
  health: number;
  opponentHealth?: number;
  /** The kind of the blow the opponent announced; absent where it announces none. */
  announced?: BlowKind;
  /** Whether the opponent announced that it can defend; it holds to the end of the round (D-1242). */
  defends?: boolean;
  /** Whose turn it is, which tells the rules that work in it (D-1263); the character's where absent. */
  turn?: FightTurn;
  /** The stamina of the character; absent for one that fights with nature energy (D-1260). */
  stamina?: number;
};

/** One thing of „Idź”, or what stands under the mark of a variable there. */
export type WalkThing = { resource: ResourceId; thingVariable?: VariableId };

export type Action = Markable<
  | { kind: "explore" }
  /** „Wędruj”; with `away`, „Dalej od obozu”, which on a game map goes as one without it (D-375). */
  | { kind: "wander"; away?: true }
  /** `besides` holds the second and the third thing, and stands only where there is one (`walk-things.ts`). */
  | { kind: "walkTo"; resource: ResourceId; besides?: readonly WalkThing[] }
  | { kind: "walkToCampfire" }
  | { kind: "walkToFurnace" }
  | { kind: "walkToWanderers" }
  /** „Idź — obóz”: on a journey, a step toward the camp it set off from. */
  | { kind: "walkToCamp" }
  /** „Nakarm — {jedzenie}”: gives a portion of the item to the hungriest of those fed (D-1091). */
  | { kind: "feed"; item: ItemId }
  | { kind: "gather"; resource: ResourceId }
  | { kind: "patrol"; resource: ResourceId }
  /** „Odłup — {materiał}”: takes a material from the tile by extraction (D-953). */
  | { kind: "chip"; resource: ResourceId }
  /** „Rozłup — {materiał}”: takes several pieces at once, and the pickaxe breaks (D-953). */
  | { kind: "split"; resource: ResourceId }
  /** „Wyrzuć — {rzecz}”: takes a piece of the item out of the backpack, and the piece is lost (D-484). */
  | { kind: "drop"; item: ItemId }
  | { kind: "craftCampfire" }
  | { kind: "lightCampfire" }
  /** „Rozbierz — ognisko”: takes the campfire of the tile, which does not burn, apart (D-68). */
  | { kind: "dismantleCampfire" }
  /** „Zapal — {rzecz}”: the spell Płomyk lighting a piece of the item to burn on its own (D-63). */
  | { kind: "lightItem"; item: ItemId }
  /** „Skrzesaj — ognisko”: lights the campfire with a use of the flint of the backpack, at the camp of
   * the chest (D-560). */
  | { kind: "flintCampfire" }
  /** „Skrzesaj — {rzecz}”: lights a piece of the item with a use of the flint of the backpack (D-560). */
  | { kind: "flintItem"; item: ItemId }
  /** „Rozpal latarenką — ognisko”: lights the campfire with one use of a lantern, taken at its end
   * (D-560, D-1004). */
  | { kind: "lanternCampfire" }
  /** „Zasil — {rzecz}”: feeds a piece of the item to the burning campfire of the character's tile. */
  | { kind: "feedCampfire"; item: ItemId }
  | { kind: "lightFurnace" }
  /** „Dołóż do pieca — {opał}”: feeds a piece of the item to the burning furnace of the tile. */
  | { kind: "feedFurnace"; item: ItemId }
  /** „Rozdmuchaj — piec”: lights the furnace again from its embers (D-995). */
  | { kind: "rekindleFurnace" }
  /** „Przekuj — {rzecz}”: at the furnace turns a worn piece of the item into what its row gives back. */
  | { kind: "reforge"; item: ItemId }
  /** „Zjedz — {rzecz}”: eats a piece of the item. */
  | { kind: "eat"; item: ItemId }
  /** „Ugotuj — {potrawa}”: cooks one portion of the dish on a burning campfire of the tile (D-1024). */
  | { kind: "cookDish"; item: ItemId }
  /** „Ugotuj w garnku — {potrawa}”: cooks three portions of the dish in the big pot, which the branch „Duży garnek” opens (D-1026). */
  | { kind: "cookPot"; item: ItemId }
  /** „Opraw — {tusza}”: takes a carcass out of the backpack and puts its meat in (D-1311). */
  | { kind: "dress"; item: ItemId }
  | { kind: "tend"; item: ItemId }
  /** „Uderz — {rzecz}”: in a combat turn strikes with the weapon, taken from the main hand (D-144). */
  | { kind: "strike"; item: ItemId }
  /** „Rzuć — {broń}”: in a combat turn throws the weapon of the main hand, which is lost (D-774). */
  | { kind: "throwWeapon"; item: ItemId }
  | { kind: "kick" }
  | { kind: "dodge" }
  /** „Ucisk — {rzecz}”: in a combat turn uses up a piece of the item from a pocket and heals (D-144). */
  | { kind: "pressure"; item: ItemId }
  /** „Załóż — {rzecz}”: puts a piece of the item on from the backpack into the slot it fits (D-458). */
  | { kind: "equip"; item: ItemId }
  | { kind: "craft"; item: ItemId }
  /** „Napraw — {rzecz}”: gives back blows of wear to the item in the main hand, using up a piece (D-145). */
  | { kind: "repair"; item: ItemId }
  /** „Naostrz — {narzędzie}”: sharpens the tool the gear holds in the place its item fits, giving back wear (D-561). */
  | { kind: "sharpen"; item: ItemId }
  /** „Załataj — {ubranie}”: patches the clothing the character wears in its place, giving back minutes of wear (D-561). */
  | { kind: "patch"; item: ItemId }
  /** „Otul”: takes nothing and names nothing; its Otulina lasts after it (D-58, D-290). */
  | { kind: "wrap" }
  /** „Iskra”: a spell of combat that deals damage of its own and names nothing (D-144). */
  | { kind: "spark" }
  /** „Podmuch”: a spell of combat that ends the encounter in flight and names nothing (D-146). */
  | { kind: "gust" }
  /** „Zawierucha”: a spell of combat that takes the creature's next two turns and names nothing (D-140). */
  | { kind: "gale" }
  /** „Żar”: a spell of combat that sets the creature burning and names nothing (D-582). */
  | { kind: "ember" }
  /** „Szron”: a spell of combat that takes the creature's next turn and names nothing (D-582). */
  | { kind: "frost" }
  /** „Wyczuj — {rzecz}”: reveals the nearest unrevealed tile within its radius that the resource lies on (D-25). */
  | { kind: "sense"; resource: ResourceId }
  /** „Przywołaj — {jedzenie}”: brings a piece of the food from a revealed tile within reach of „Wyczuj” (D-775). */
  | { kind: "summon"; resource: ResourceId }
  /** „Odnów — {rzecz}”: gives back blows of wear to the item in the main hand (D-145). */
  | { kind: "renew"; item: ItemId }
  /** „Wielka odnowa”: mends the weapon and the shield in the hands down to half of their wear (D-773). */
  | { kind: "greatRenewal" }
  /**
   * „Zaklnij płomykiem”, „żarem”, „szronem” and „ciepłem”: put the power of a spell into the weapon in
   * the main hand or into the clothing worn (D-792).
   */
  | {
      kind: "enchantFlame" | "enchantEmber" | "enchantFrost" | "enchantWarmth";
      item: ItemId;
    }
>;

/**
 * What stands in a program where an element the game no longer has stood (D-547): its former name,
 * as the player reads it, and nothing else that could be run.
 */
export type GonePart = { gone: string };
/**
 * What stands in a filled rule of a function where the thing of a use does not fit (D-1202): the name of
 * that thing. Every judge passes over it as over a gone part, but the game still has the thing, so it is
 * never counted as gone, and no stored program holds one.
 */
export type MisfitPart = GonePart & { misfit: true };
/** A position of a trip list whose item is gone: the former name with the count it asked for. */
export type GoneEntry = GonePart & { count: number };

/** Tells the player's functions apart, as a `ProgramId` tells the programs apart. */
export type FunctionId = number;
/** What a use puts in the place of a variable: a thing, one the game no longer has, or a number. */
export type VariableValue = ItemId | GonePart | number;
/**
 * What a rule holds in place of an action where it uses a function (D-1140), with the value of each
 * variable of the function in this use alone (D-1141). `values` is absent where the function never had
 * a variable, so that such a use keeps one shape.
 */
export type FunctionUse = {
  use: FunctionId;
  values?: Record<VariableId, VariableValue>;
};
/** What can stand as the action of a rule. */
export type RuleAction = Action | GonePart | FunctionUse;

/** Stable within a program, including after a rule moves to another group. */
export type RuleId = number;
export type GroupId = number;

export type ProgramRule = {
  id: RuleId;
  condition: JoinedCondition;
  action: RuleAction;
};

export type RuleGroup = {
  id: GroupId;
  name: string;
  condition: JoinedCondition;
  rules: ProgramRule[];
};

export type TripEntry = { item: ItemId; count: number };

/**
 * Priority runs from the first row down; each list names an item at most once. `waitForAll` stands
 * for „Czekaj na komplet” (D-179); a plan without it means „Wchodź z tym, co jest”, so a program
 * that waits for nothing keeps one shape and one content fingerprint.
 */
export type TripPlan = {
  take: (TripEntry | GoneEntry)[];
  bring: (TripEntry | GoneEntry)[];
  waitForAll?: true;
};

export type Program = {
  tripPlan: TripPlan;
  groups: RuleGroup[];
  /** Identities allocated to the next group and rule, never derived from their positions. */
  nextGroupId: GroupId;
  nextRuleId: RuleId;
};

/** Tells the player's programs apart; given once, never again after a deletion (D-165). */
export type ProgramId = number;

/**
 * Where a character works by a program: `map` on a map, `camp` at the camp. It is chosen when the
 * program is made and never changes.
 */
export type ProgramKind = "map" | "camp";

/**
 * A program of the player's list (D-442). Its content revision is 0 when the program is made and
 * one higher at each save after which its rules, rule groups with their order or trip plan differ;
 * it is no part of the content.
 */
export type SavedProgram = {
  id: ProgramId;
  name: string;
  kind: ProgramKind;
  /** The trip plan of a camp program is empty, since a camp program has none. */
  program: Program;
  contentRevision: number;
};

/**
 * A variable of a function (D-1200): a thing, or a number of the one kind of condition `condition`
 * (D-1205). `initial` is the value a new use begins with (D-1201).
 */
export type FunctionVariable = { id: VariableId; name: string } & (
  | { kind: "thing"; initial: ItemId | GonePart }
  | {
      kind: "number";
      condition: Extract<Condition, { value: number }>["kind"];
      initial: number;
    }
);

/**
 * A function of the player (D-1140): a named, ordered list of program rules, with no condition of its
 * own, no rule group and no use of another function. It may be empty. Its rules alone may hold marks of
 * its variables, each standing for the value of the use that is carried out.
 */
export type ProgramFunction = {
  id: FunctionId;
  name: string;
  /** The kind of the programs that may use it. */
  kind: ProgramKind;
  rules: ProgramRule[];
  /** The identity allocated to the next rule of the function, never derived from a position. */
  nextRuleId: RuleId;
  /**
   * The variables in their order and the number the next one takes. Both are absent until the function
   * has a first variable, so a function that never had one keeps one shape.
   */
  variables?: FunctionVariable[];
  nextVariableId?: VariableId;
};

/** Why a typed program name is refused: nothing left after trimming, or another program's name. */
export type ProgramNameRefusal = "empty" | "taken";

/** The name a typed text gives a program, or the reason it gives none. */
export type ProgramNameCheck =
  { ok: true; name: string } | { ok: false; reason: ProgramNameRefusal };

/**
 * The copy a map run carries out (D-164): the copied content, the program it belongs to and its
 * base, the content of that program as the copy was taken from it or last saved into it.
 */
export type ProgramCopy = {
  program: Program;
  /** The number of the copy's program; null once that program is deleted. */
  programId: ProgramId | null;
  /** The name the copy's program had when it was deleted; null while `programId` names it. */
  deletedName: string | null;
  base: Program;
  /** The functions the copy carries out and those of its base; both absent with no function. */
  functions?: ProgramFunction[];
  baseFunctions?: ProgramFunction[];
};

/**
 * How an encounter ended: the creature beaten, the character dead, the creature leaving at the limit
 * of turns, or the character fleeing by „Podmuch”, a result of its own after which the attack stays
 * unbeaten and the next one may come after half the map's cooldown (D-146, D-142).
 */
export type CombatOutcome =
  "creatureDefeated" | "characterDied" | "creatureDeparted" | "characterFled";

/**
 * The character's defence against the blow of the creature's turn: the rule with „Odskocz” that acted,
 * whether the blow missed, and what „Kontra” dealt with the creature's health after it; or that such a
 * rule held and the character's resource did not reach its cost.
 */
export type CombatDefence =
  | {
      kind: "dodge";
      ruleId: RuleId;
      avoided: boolean;
      damage: number;
      creatureHealth: number;
    }
  | { kind: "noStrength" };

/**
 * What the creature did at once in the character's turn (D-1262): a dodge, a counterattack with the
 * character's health after it, or a defence that the action provoked and that only took its stamina.
 */
export type CombatReaction =
  | { kind: "dodge"; avoided: boolean }
  | { kind: "counterattack"; damage: number; characterHealth: number }
  | { kind: "drained" };

/**
 * The creature's turn: the blow it announced, or its lost turn, an entry of its own among the turns
 * (D-140). `missed` is true of a blow that a dodge avoided, whose damage is 0.
 */
export type CombatCreatureAction =
  | {
      kind: "strike";
      damage: number;
      characterHealth: number;
      missed: boolean;
      /** Null where no rule with „Odskocz” held. */
      defence: CombatDefence | null;
    }
  | { kind: "lost" };

/**
 * Otulina that lasts on a map run (D-58): the whole game minutes left of it, or, with „Druga skóra”
 * bought, the blows left before it breaks, which pass with no time. Each is 1 at least: an Otulina
 * with no minute or no blow left is none, and the map run then holds null.
 */
export type Wrap =
  | { kind: "timed"; minutesLeft: number }
  | { kind: "lasting"; blowsLeft: number };

/** A warm meal that lasts on a map run (D-58): the whole game minutes left of it, from 1. */
export type WarmMeal = { minutesLeft: number };

/** The kinds of the actions of combat: the ones only a fight carries out (D-140). */
export type CombatVerbKind =
  | "strike"
  | "throwWeapon"
  | "kick"
  | "dodge"
  | "pressure"
  | "spark"
  | "gust"
  | "gale"
  | "ember"
  | "frost";

/** The powers a weapon takes (D-791). */
export type WeaponPower = "flame" | "ember" | "frost";

/**
 * An action of the character in a combat turn: an action of combat, or „Załóż”, which takes a turn of
 * its own there as it takes its minutes outside a fight (D-140, D-458).
 */
export type CombatCharacterAction = {
  ruleId: RuleId;
  action: Extract<Action, { kind: CombatVerbKind | "equip" }>;
  /**
   * Whether the action first took a piece from the backpack into the empty slot it uses, in the same
   * turn (D-457): the strike taking the weapon it names into an empty main hand, „Ucisk” a bandage into
   * an empty pocket, which it then uses up.
   */
  refill: boolean;
  /**
   * The damage the action dealt: 0 for one that deals none, „Ucisk” and „Załóż”, and for one the
   * creature dodged.
   */
  damage: number;
  creatureHealth: number;
  /** The character's health after the action and before a counterattack, whose reaction holds the next. */
  characterHealth: number;
  /**
   * Whether the strike of the turn broke its weapon, the blow that reached the weapon's limit (D-145);
   * false for every other action.
   */
  broke: boolean;
  /**
   * The power of the weapon that acted at this blow (D-791); present only at that blow, a strike that
   * left the creature alive.
   */
  power?: WeaponPower;
  /** Whether the creature dodged the action, which then did nothing but take its cost (D-1262). */
  missed: boolean;
  /** Null where the creature did not react. */
  reaction: CombatReaction | null;
};

/**
 * What burning did to the creature in a turn. `ends` is true in the effect's last turn, and never where
 * that part of the creature ended the fight.
 */
export type CombatCreatureEffects = {
  /** The health the fire took and the creature's health after it. */
  burn?: { damage: number; creatureHealth: number; ends: boolean };
};

/**
 * What each side has to pay with (D-1260): the character its stamina or its nature energy, the creature
 * its stamina, null for one without a defence.
 */
export type CombatStrength = { character: number; creature: number | null };

/**
 * A round of a fight: the creature's announcement, the character's turn and the creature's turn, each with
 * the other side's reaction (D-140, D-146). The creature's turn is none only in the last round of an
 * encounter, where the character's turn ended the fight or where the fire beat the creature before its
 * blow.
 */
export type CombatExchange = {
  /** The place of the announced blow in the creature's sequence, counted from 0; null in a lost turn. */
  announced: number | null;
  /** Whether the creature had the stamina for a defence at the announcement; false in a lost turn. */
  defends: boolean;
  /**
   * The strength after the character's turn, after the creature's and after the return at the end of the
   * round, which a round that ended the fight does not give.
   */
  strengths: {
    afterCharacter: CombatStrength;
    afterCreature: CombatStrength;
    afterReturn: CombatStrength;
  };
  creatureAction: CombatCreatureAction | null;
  characterAction: CombatCharacterAction | null;
  /** Present only for a turn in which burning acted on the creature. */
  creatureEffects?: CombatCreatureEffects;
};

/**
 * What an encounter gave: besides the health of both sides, the exchanges and the starts of rules,
 * the gear, backpack, pieces, blows lost, nature energy and Otulina of the character as its turns
 * left them, which the map run takes when the turns resolve (D-141).
 */
export type CombatResult = {
  practice: Practice;
  characterHealth: number;
  creatureHealth: number;
  outcome: CombatOutcome;
  exchanges: CombatExchange[];
  ruleStarts: Record<RuleId, number>;
  gear: Gear;
  backpack: Backpack;
  backpackPieces: Piece[];
  gearPieces: GearPieces;
  wear: Wear;
  natureEnergy: number;
  wrap: Wrap | null;
};

export type ActiveCombat = {
  creatureId: CreatureId;
  attackMinute: number;
  resolveMinute: number;
  /**
   * In a journey alone: the tiles from the camp of the tile the fight began on, which give the numbers
   * of its creature to its end (D-1162). Absent on a game map.
   */
  tilesToCamp?: number;
};

/** The last attack remains readable after combat or an early completion. */
export type LastCombat = ActiveCombat & { result: CombatResult | null };

/** What the Understanding records of the campfire: it is discoverable, yet no item of the backpack. */
export type CampfireId = typeof CAMPFIRE.id;

/** What the Understanding records of a furnace: it is discoverable, yet no item of the backpack. */
export type FurnaceId = typeof FURNACE.id;

/**
 * What the player has discovered, by data identifiers; one for the whole game and every character.
 * A repertoire, the subset of it that a character can use, holds the same lists and the
 * predispositions it was computed through (`Repertoire`).
 */
export type Understanding = {
  trees: SkillId[];
  actions: Action["kind"][];
  conditions: Condition["kind"][];
  items: (ItemId | CampfireId | FurnaceId)[];
  creatures: CreatureId[];
  /** The archetypes the player knows, and so may create a character of (D-541). */
  archetypes: ArchetypeId[];
};

/**
 * How many things each list of the Understanding held when the player last entered the screen
 * Wiedza (D-531): a thing is new where its place in its list lies beyond the count. The lists grow
 * only at their end, by a discovery, so a count marks the same things whatever the screen's order.
 */
export type KnowledgeSeen = {
  trees: number;
  actions: number;
  conditions: number;
  items: number;
  creatures: number;
};

export type Tile = {
  /** Both coordinate forms, fixed. */
  col: number;
  row: number;
  at: Hex;
  revealed: boolean;
  /** Cost of entering this tile, in game minutes. */
  stepMinutes: number;
  /** A key present means the tile has the resource. */
  stock: Partial<Record<ResourceId, number>>;
};

/** The figure of an archetype standing on a tile of a map run, met where that tile is revealed (D-541). */
export type ArchetypeFigure = { archetype: ArchetypeId; at: Hex };

/** What the character is doing now. */
export type Activity =
  { kind: "rule"; ruleId: RuleId; action: Action } | { kind: "wait" };

export type CurrentActivity = {
  activity: Activity;
  startMinute: number;
  /** Greater than startMinute. */
  endMinute: number;
  /** Target tile of a move, else null. */
  stepTo: Hex | null;
};

/** The character's body; each number rounded to six decimal places. */
export type Body = {
  /** Degrees Celsius. */
  temperature: number;
  /** Percent. */
  satiety: number;
  health: number;
};

/** Pieces held of each item; an item not held stands at 0. */
export type Backpack = Record<ItemId, number>;

/**
 * A character's gear (D-451, D-456): each slot of the data holding the one item it holds, an item
 * that fits the slot's place, or none. It is no backpack (D-455).
 */
export type Gear = Record<GearSlot, ItemId | null>;

/**
 * The pieces a gear holds beside the items its slots name (D-451, D-469): for each slot, the piece
 * of a kind kept piece by piece, or none.
 */
export type GearPieces = Record<GearSlot, Piece | null>;

/**
 * The blows of wear lost by each kind of weapon counted in pieces (D-145, D-471), each below the
 * weapon's `blowLimit`, since the blow that reaches the limit breaks the weapon and sets its count
 * to 0. A weapon kept piece by piece has no count: the wear it has borne stands at its piece.
 */
export type Wear = Record<CountedWeaponId, number>;

/**
 * The character of a map run: the team's character it is, by its id, where it stands, its own copy
 * of the traits for the map run, what it carries, the gear of the map run, the pieces of the kinds
 * kept piece by piece and the blows lost by each kind of weapon counted in pieces. The backpack
 * keeps its counts of every item, and beside them the pieces in the order they came into it (D-469).
 */
export type RunCharacter = {
  skills: CharacterSkills;
  id: CharacterId;
  at: Hex;
  traits: Traits;
  backpack: Backpack;
  backpackPieces: Piece[];
  gear: Gear;
  gearPieces: GearPieces;
  wear: Wear;
};

/**
 * The thing whose dish works on a character and the minutes it still works, from 1 (D-1023). A map
 * run and the camp each hold their own, since no dish of the camp goes into a map run (D-1005).
 */
export type WorkingDish = { item: ItemId; minutesLeft: number };

/** A campfire standing on its tile; a tile holds at most one. */
export type Campfire = {
  at: Hex;
  /** Minutes of burning left; 0 means extinguished, standing on its tile unlit. */
  minutesLeft: number;
  /** Minutes its embers last yet; 0 while it burns, and 0 where it never burned (D-1024). */
  emberMinutesLeft: number;
  /** Whether a cooking has started on its embers since its last lighting (D-1024). */
  embersUsed: boolean;
};

/** What one of those fed on a map needs (D-1090): their satiety and the dish that works on them. */
export type FedState = { satiety: number; dish: WorkingDish | null };

/** The furnace of a map on its tile (D-993); it stands there lit or cold. */
export type Furnace = {
  at: Hex;
  /** Minutes of burning left; 0 means cold. */
  minutesLeft: number;
  /** Minutes its embers last yet; 0 while it burns. */
  emberMinutesLeft: number;
};

/** A lit piece of an item burning on its tile; gone once its minutes run out. */
export type BurningItem = {
  item: ItemId;
  at: Hex;
  /** Greater than 0. */
  minutesLeft: number;
};

export type DeathCause = "cold" | "hunger" | "combat";

/** The end of a map run in the character's death. */
export type Death = { minute: number; cause: DeathCause };

/** The good end of a run: the solving condition of the map met, or the return to the camp from a journey. */
export type Completion = { minute: number };

/** What a run on a game map goes over: the map, whose data hold its rules, and its tiles. */
export type MapGround = {
  mapId: MapId;
  /** Row-major: row 0 col 0, row 0 col 1, ... */
  tiles: Tile[];
};

/** What a journey goes over: a world with no bounds and no list of tiles (D-1160). */
export type JourneyGround = { world: JourneyWorld };

export type Ground = MapGround | JourneyGround;

/** Everything of a run but the ground it goes over: a journey holds the very same (D-71). */
export type RunBody = {
  practice: Practice;
  /** uint32 */
  seed: number;
  /** Game minutes since the start; 0 at start. */
  minute: number;
  character: RunCharacter;
  /**
   * For each counted item made or extracted in this map run that still counts as made or extracted
   * here, its number, at least 1 (D-136, D-469); empty at the start of every map run.
   */
  madeHereCounts: Partial<Record<ItemId, number>>;
  body: Body;
  /**
   * The character's nature energy, with which spells are paid: from 0 up to the cap of the data, the
   * cap at the start of every map run; six decimal places, as the body's numbers.
   */
  natureEnergy: number;
  /**
   * Whether the character's archetype has nature energy, bound at the start: the map run does not
   * know the archetype itself, and `natureEnergy` holds a number for every character.
   */
  hasNatureEnergy: boolean;
  /**
   * The figure standing on the map of this map run, or none. It is saved with the map run, since the
   * Understanding after a meeting no longer tells where the figure met stood (D-543).
   */
  figure: ArchetypeFigure | null;
  /**
   * The Otulina that lasts; none at the start of every map run, a restart included, so none goes on
   * from the map run before (D-58).
   */
  wrap: Wrap | null;
  /** The warm meal that lasts; none at the start of every map run, as no Otulina is (D-58). */
  warmMeal: WarmMeal | null;
  /** The dish that works; none at the start of every map run (D-1005). */
  dish: WorkingDish | null;
  /** None at start. */
  campfires: Campfire[];
  /** None at start. */
  burningItems: BurningItem[];
  /** Null on a map without a furnace; cold at start. */
  furnace: Furnace | null;
  /**
   * Those fed on the map, one for each of its data in their order; null on a map without them. Where
   * they stand is read from the data.
   */
  fed: FedState[] | null;
  /**
   * The successive game minutes, up to the latest, after which none of those fed was hungry (D-136);
   * 0 at start and on a map without them.
   */
  fedStreak: number;
  /** Absent in combat, and after combat death or completion before another ordinary pick. */
  current: CurrentActivity | null;
  activeCombat: ActiveCombat | null;
  lastCombat: LastCombat | null;
  /** Generator state of the independent attack stream. */
  attackRandom: number;
  /**
   * Minute zero or the end of the latest encounter. Whether that encounter ended in flight, after which
   * the cooldown is half the map's (D-142), is read from the result of `lastCombat`, which only the next
   * attack replaces.
   */
  attackCooldownStart: number;
  /** Generator state of the wander stream. */
  wanderRandom: number;
  /** Generator state of the gathering stream. */
  gatherRandom: number;
  /**
   * Generator state of the stream of pieces, from which the numbers of a piece made or won are
   * drawn (D-22, D-470); started from the seed at the start.
   */
  pieceRandom: number;
  /**
   * Generator state of the stream of the flint's uses, from which a finished lighting with the flint
   * draws whether it spares its use, with a bought rank of „Oszczędne krzesanie” (D-562, D-22);
   * started from the seed at the start.
   */
  flintRandom: number;
  /**
   * Generator state of the stream of extraction, a kind of draw of its own (D-22); started from the
   * seed at the start.
   */
  extractionRandom: number;
  /**
   * Generator state of the stream of cooking, a kind of draw of its own (D-22); started from the
   * seed at the start.
   */
  cookingRandom: number;
  /**
   * Generator state of the stream of dressing, a kind of draw of its own (D-22); started from the
   * seed at the start.
   */
  dressingRandom: number;
  /**
   * The successive game minutes, up to the latest, in which the character lost no health to cold or
   * hunger; 0 at start, and 0 in the game minute of death.
   */
  streak: number;
  /** Attacks defeated in this map run; losses to cold or hunger do not change it. */
  defeatedAttacks: number;
  /** Set once the character dies; then no game minute passes. */
  death: Death | null;
  /**
   * Set once the map run meets the solving condition of its map, or the character of a journey enters
   * the tile of the camp; then no game minute passes.
   */
  completion: Completion | null;
};

export type MapRun = MapGround & RunBody;

/** A run that crosses the unbounded world of a journey in place of a game map. */
export type JourneyRun = JourneyGround & RunBody & JourneyReach;

/** How far a journey has been from the camp, which a map run does not count. */
export type JourneyReach = {
  /**
   * The largest distance from the camp, in tiles of the hex grid, of a tile the character stood on in
   * this journey; 0 at the start.
   */
  farthest: number;
};

/** A run of either kind, for the rules that hold on a game map and on a journey alike. */
export type OutingRun = MapRun | JourneyRun;

/**
 * How a death was settled: the use of the resurrection it spent, with the uses spent after it (from
 * 1 up to the data's count), which stay the uses of that death however the team goes on;
 * everything it took, with the generation number the death gave the character, which stays the
 * number of that death however the character goes on; or nothing besides what the character
 * carried, the character having no practice yet, so that the team's resurrection and the character
 * stay as the death found them.
 */
export type DeathSettlement =
  | { kind: "resurrectionUsed"; usesSpent: number }
  | { kind: "progressLost"; generation: number }
  | { kind: "noPractice" };

/**
 * How the first completion of a map the account had not solved was settled at the real moment of its
 * reading: the use of the team's resurrection it returned, or the full stock it found, which stays.
 */
export type CompletionSettlement =
  { kind: "resurrectionRenewed" } | { kind: "resurrectionReady" };

/**
 * What the character was doing in a game minute of a manual map run, as the record counts it: the
 * kind of an ordinary action of the data (one that is no combat action), a wait, or a fight.
 */
export type MinuteKind =
  Exclude<Action["kind"], CombatVerbKind> | "wait" | "combat";

/** The game minutes of a manual map run by what the character was doing: every kind, 0 included. */
export type MinutesByAction = Record<MinuteKind, number>;

/** The map run of the game state: the map run of the minute with the record of its copy. */
export type GameMapRun = MapRun & {
  /** The greatest value `streak` held at the end of a game minute of this map run; 0 at start. */
  longestStreak: number;
  /** The greatest value `fedStreak` held at the end of a game minute of this map run; 0 at start. */
  longestFedStreak: number;
  /**
   * The game minutes of this map run by what the character was doing; each game minute passed counts
   * once, to what the character was doing at its start, so the counts sum to `minute`.
   */
  minutesByAction: MinutesByAction;
  /**
   * The items the character entered with: the entries of the backpack the send gave it, in the order
   * of the data's items, none with count 0. Bound at the start and carried unchanged to the run's
   * end, the saved document and back; a restart binds it anew.
   */
  enteredWith: TripEntry[];
  copy: ProgramCopy;
  /** Bound at entry; editing or switching the copy leaves this snapshot intact. */
  bringPlan: TripEntry[];
  /**
   * Actual deposit at completion, the bring list clipped as the completion finds it; null until a
   * completion, and `[]` where the clipped list is empty. Retained with the frozen end screen.
   */
  deposited: TripEntry[] | null;
  /**
   * Whether the map was solved when this map run started (D-214): the completion of a marked run
   * returns no use of the team's resurrection (D-190). Bound at the start and carried unchanged to
   * the run's end, the saved document and back; a restart binds it anew.
   */
  solvedMapRun: boolean;
  /**
   * Whether the run's character had completed the map when this map run started (D-489, D-214): a
   * marked run takes its equipment from the chest and deposits its bring list as any run does, but
   * pays no practice. Never set where `solvedMapRun` is not. Bound and carried as that mark is.
   */
  characterCompletedMap: boolean;
  /**
   * Whether the player's start began this map run paused for the tutorial (D-519) and it still stands
   * in that pause, at its first game minute: set by `sendPlayer`, dropped by „Wznów”, by bringing the hints back
   * (D-519) and by the first game minute passed. A load brings every map run that goes on back paused
   * (D-212), so after a reload the mark alone tells the first map run from a later one the player paused at once.
   */
  pausedForTutorial: boolean;
  /**
   * How the run's death was settled; null until `settleDeath` settles it, and null on a run with no
   * death. A settlement held is what keeps a death from being settled twice.
   */
  deathSettlement: DeathSettlement | null;
  /**
   * How the run's completion was settled: null until `settleCompletion` settles a completion of a
   * map the account had not solved when the run started, and null on every other run. Unlike a death,
   * a completion held unsettled is admitted by the load: the next reading of the clock settles it.
   */
  completionSettlement: CompletionSettlement | null;
};

/** The record a manual map run keeps for its end: the fields of `GameMapRun` that make it up. */
export type RunRecord = Pick<
  GameMapRun,
  "longestStreak" | "longestFedStreak" | "minutesByAction" | "enteredWith"
>;

/**
 * The journey of a character, going on, paused or ended and waiting for „Restart” or „Zakończ”: one
 * value with all that belongs to it, so that beside it a manual map run keeps the fields of the game
 * state, such as `ruleCounts` and `paused`, for itself.
 */
export type GameJourney = JourneyRun &
  RunRecord &
  Pick<GameMapRun, "copy" | "bringPlan" | "deposited" | "deathSettlement"> & {
    /**
    /**
     * The „Najdalej z powrotem” of the character at the start, the threshold of practice of this
     * journey; bound there, since a death may set the record of the character to 0 later.
     */
    practiceFrom: number;
    /** The „Najdalej” of the character at the start, bound there, since it rises with the journey. */
    farthestBefore: number;
    /**
     * The faults of the rules of this journey, apart from those of the map run (D-1475). Its `outing` is
     * always null: the marks of a journey go with it, and no map names them.
     */
    ruleFaults: RuleFaults;
    /** Starts per rule of the copy in this journey. */
    ruleCounts: Record<RuleId, number>;
    paused: boolean;
    /** What the last game minute of a discovery revealed; null once the player moves on. */
    discovery: Understanding | null;
    /** Scaled real ms not yet a game minute, 0 <= x < 1000. */
    realMsCarry: number;
  };

/** The run a screen shows: the map run of the game state, or the journey in its place (`outing.ts`). */
export type ShownRun = GameMapRun | GameJourney;

/**
 * How a judging's map run on one seed ended (D-439): the map solved, the character dead of `cause`
 * in game minute `minute`, or neither by the cap of game minutes, so undecided.
 */
export type SeedResult =
  | { kind: "solved" }
  | { kind: "death"; cause: DeathCause; minute: number }
  | { kind: "undecided" };

/**
 * A judging of a program on a map (D-439): the result of each of the twelve seeds in the order of
 * the data's seeds, the equipment every run entered with (the take list cut by the chest, the
 * height of the character's backpack (D-64), the map's list of items that do not go in (D-187) and
 * its entry cap, none of which leaves the chest), `wholeTake` where the program waits for the whole
 * set (D-179) and so the chest cut nothing, and for each seed the most health its runs took from the map's
 * creature in one fight (D-440), 0 where no fight resolved.
 */
export type Judging = {
  results: SeedResult[];
  equipment: TripEntry[];
  creatureDamage: number[];
  wholeTake: boolean;
};

/**
 * What an earning loop holds in place of a map run while it waits for the whole set of its program
 * (D-179): what the next map run starts by, and since when it waits.
 */
export type LoopWait = {
  mapId: MapId;
  /** The seed of the next map run, a uint32, drawn as if that map run had started at once. */
  seed: number;
  /** The real moment from which the loop waits. */
  sinceMs: number;
};

/** Where an earning loop stands: its map run going on, or the wait before its next one. */
export type LoopStage = { run: MapRun } | { run: null; waiting: LoopWait };

/**
 * An earning loop of one character (D-241): the content of the program taken at its start, a plain
 * map run, which always goes on, since the function that reaches its end deals with that end at
 * once, or in its place the wait for the next one, the number from 1 of that map run or of the one
 * waited for, the map runs completed, and the practice gathered from them since the player last took it
 * with „Odbierz” (D-189), which empties it together with the practice of the map run going on, so what the
 * loop and that run hold is exactly what waits to be paid. Each map run binds its lists anew from
 * `program`, so the loop keeps no copy of a manual map run and no link to the player's programs. It also
 * counts the map runs completed in a row with no death between them (`inARow`), which a death that does not
 * stop the loop sets back to 0, and the largest such number (`loopRecord`); `inARow` is never above
 * `loopRecord`.
 */
export type EarningLoop = LoopStage & {
  program: Program;
  runNumber: number;
  completed: number;
  inARow: number;
  loopRecord: number;
  practice: Practice;
};

/**
 * How the earning loop of a report's line stopped: the generation the death gave the character,
 * and whether it stopped in a catch-up (`away`) or in the open game.
 */
export type LoopStop = { generation: number; away: boolean };

/**
 * What a line of the report says of the waiting of its earning loop (D-246): the game minutes waited,
 * from 1, and what the whole set lacked when the absence ended, null where the loop did not wait
 * then. Nothing is missing where the loop waited only for the character's action to end.
 */
export type LoopWaited = { minutes: number; missing: TripEntry[] | null };

/**
 * A line of the report on earning loops (D-246): what one earning loop of one character did. It
 * closes at its stop, so a later earning loop of that character opens a line of its own. The
 * practice waiting at the loop is no part of the line: the view reads it from the loop whenever it
 * draws.
 */
export type AwayReportLine = {
  characterId: CharacterId;
  /** Whole game minutes caught up; 0 only on a line stopped in the open game. */
  minutes: number;
  /** This character's change of the chest, signed, by item; no zero is kept. */
  chest: Partial<Record<ItemId, number>>;
  resurrectionUsed: boolean;
  /** Null while the line is open. */
  stop: LoopStop | null;
  /** Only in the line of a loop that waited in an absence. */
  waited?: LoopWaited;
};

/** Tells the characters of the team apart; two characters may share a name. */
export type CharacterId = number;

/**
 * A character of the player's team; its traits are made when it is created and saved with it. The
 * generation number is 1 at creation and grows at a death with no use of the resurrection left, of a
 * character with practice.
 */
export type Character = {
  skills: CharacterSkills;
  id: CharacterId;
  name: string;
  archetypeId: ArchetypeId;
  traits: Traits;
  generation: number;
  /**
   * The gear the game keeps at the character outside a map run (D-452): for a character in an earning
   * loop the gear of its next map run (D-453). Empty at creation.
   */
  gear: Gear;
  /** The pieces of the kinds kept piece by piece the gear holds (D-469); none at creation. */
  gearPieces: GearPieces;
  /**
   * The slots the player changed on the screen Postać since the start of the map run going on of the
   * character's earning loop, each once (D-460); none at a character in no such map run.
   */
  changedSlots: GearSlot[];
  /** The acts of the player on the screen Postać that erase the character's judgings, from 0; it never goes down (D-463). */
  judgingResets: number;
  /**
   * The maps this character has completed itself, in the order of its first completion of each;
   * nothing removes one, no death included. A manual map run of such a map pays the character no
   * practice (D-489), and its earning loop goes only on such a map (D-490). Every map here is among
   * the solved maps of the game.
   */
  completedMaps: MapId[];
  /**
   * „Najdalej” (D-1531): the largest distance from the camp, in tiles of the hex grid, of a tile of a
   * journey the character stood on; 0 at creation.
   */
  farthest: number;
  /**
   * „Najdalej z powrotem” (D-1531): the farthest of the journeys the character returned from; 0 at
   * creation, and never above `farthest`.
   */
  farthestReturn: number;
  /**
   * The blows lost by each kind of weapon counted in pieces, which the character holds between map
   * runs (D-145): 0 for every such weapon at creation.
   */
  wear: Wear;
};

/** The team's chest: pieces held, by item; a key absent holds none. */
export type Chest = { pieces: Partial<Record<ItemId, number>> };

/**
 * The player's one team: its characters in the order they were created, its chest and its one
 * resurrection, shared by all the characters: the uses of it spent and not yet returned, and the
 * real moment the next one returns, which stands exactly while that count is above zero. The state
 * holds the uses as they stood when a death or a first solving last settled; `resurrectionAt` gives
 * them as they stand at a real moment. A saved document holds them as they stand at its save time
 * (`withSaveTime`).
 */
export type Team = {
  characters: Character[];
  chest: Chest;
  /**
   * The pieces of the kinds kept piece by piece the chest keeps beside its counts, in the order they
   * came into it (D-469); none in a new game.
   */
  chestPieces: Piece[];
  resurrectionUsesSpent: number;
  resurrectionNextReturnAtMs: number | null;
};

export type GameState = {
  /** The player's programs in the order they were created; at least one is a map program. */
  programs: SavedProgram[];
  /** The number the next created program takes. */
  nextProgramId: ProgramId;
  /**
   * The player's functions and the number the next created one takes. Both are absent until the player
   * has a first function, so a game without functions keeps one shape.
   */
  functions?: ProgramFunction[];
  nextFunctionId?: FunctionId;
  /** Per character, the map program assigned to it (D-170); none before the first pick or send. */
  mapPrograms: Partial<Record<CharacterId, ProgramId>>;
  /** Per character, the camp program assigned to it; none before the first pick. */
  campPrograms: Partial<Record<CharacterId, ProgramId>>;
  /** The program with which a character last entered a map; null before the first send. */
  lastEnteredProgram: ProgramId | null;
  /** What the player has discovered; never changed by creating, sending, restarting, ending or death. */
  understanding: Understanding;
  /** What the Understanding held at the player's last entering of Wiedza (D-531): a new game starts it at what its Understanding holds, and only `enterKnowledge` changes it afterwards. */
  knowledgeSeen: KnowledgeSeen;
  /**
   * Starts per rule in the current or last map run, by the rule identities of the copy during a map
   * run and of `countsProgram` after „Zakończ”; null before the first run and once cleared.
   */
  ruleCounts: Record<RuleId, number> | null;
  /** The program the counts stand beside after „Zakończ”; null during a map run and before. */
  countsProgram: ProgramId | null;
  team: Team;
  /** The id the next created character takes. */
  nextCharacterId: CharacterId;
  /**
   * The manual map run, and in a state of `journeyShown` the journey in its place; null = neither. What
   * needs a map run reads it by `mapRun`.
   */
  run: ShownRun | null;
  /**
   * The one journey of the game; absent without one. The saved document holds its world in a form of its
   * own (`savedGame`, D-1168).
   */
  journey?: GameJourney;
  /** Seed of the latest send; INITIAL_SEED at start. */
  lastSeed: number;
  paused: boolean;
  /**
   * The maps solved in this game, by identifier, in the order of their first completion, each
   * once; `[]` in a new game. Only the game minute of a completion adds to it, and nothing removes.
   */
  solvedMaps: MapId[];
  /**
   * The pace the player picked for the maps, 1 in a new game; only `setPace` changes it, so it stays
   * through pausing, restarting, ending and sending.
   */
  pace: Pace;
  /**
   * The pace the player picked for journeys (D-130), 1 in a new game; only `setJourneyPace` changes
   * it, so it stays from one journey to the next.
   */
  journeyPace: JourneyPace;
  /**
   * What the last game minute of a discovery revealed, set together with the pause that minute
   * leaves, and null once the player moves on (resume, restart, end, send); null in a new game.
   */
  discovery: Understanding | null;
  /** Scaled real ms (at the pace in force when passed) not yet a game minute, 0 <= x < 1000. */
  realMsCarry: number;
  /**
   * The earning loops, by the number of the character of each, so a character has at most one
   * (D-241); go over them by the team's list, never by this record. None in a new game.
   */
  loops: Partial<Record<CharacterId, EarningLoop>>;
  /** The practice paid at the stop, by character, until its next send or earning loop start (D-245). */
  stoppedLoops: Partial<Record<CharacterId, Practice>>;
  /** The report the player reads and closes (D-246); it lies here, so it survives a reload. */
  awayReport: AwayReportLine[];
  /**
   * The real moment of the save the state came from (D-248), written on the way to the document
   * only; null in a game that never came from a save. Only the catch-up reads it, on a loaded state.
   */
  saveTimeMs: number | null;
  /**
   * The real moment the game was made (D-04, D-441), given by the page to `newGame`, 0 where none is
   * given. It tells one game of an account from another; no function of the simulation reads it.
   */
  madeAtMs: number;
  /**
   * The hints of the tutorial (D-482): those counted as shown in this game, each once, in the order
   * they were counted, and whether the player has brought the hints back at least once in this game;
   * none shown and not brought back in a new game.
   */
  hints: { shown: HintId[]; restored: boolean };
  /**
   * The archetypes whose figure left its first tool in the chest, each once: the window that
   * introduces the archetype says so, also after a load (D-541, D-1019).
   */
  toolsLeftBy: ArchetypeId[];
  /** The faults of rules this game holds beside a journey's own; none in a new game. */
  ruleFaults: RuleFaults;
  /** The camp; nothing left, nobody's entry and no line in a new game. */
  camp: Camp;
};

/** Why the work of a character at the camp stands. */
export type CampStop =
  | { kind: "hunger"; cause: "noRule" | "noFood" | "other" }
  | { kind: "fire"; noEnergy: boolean }
  /** A making whose recipe names more nature energy than the character has. */
  | { kind: "energy" }
  | { kind: "leave"; item: ItemId }
  | { kind: "full" }
  | { kind: "missing"; item: ItemId };

/**
 * What the camp keeps of one character. While the character is on a map its entry keeps the values it
 * left the camp with, except the working dish, which it loses on leaving (D-1005); in an earning loop
 * each completed run replaces satiety and nature energy.
 */
export type CampCharacter = {
  satiety: number;
  natureEnergy: number;
  /** The camp seed, a uint32, from which the generators of the work at the camp start (D-22). */
  seed: number;
  /** Generator state of the numbers of a piece made at the camp. */
  pieceRandom: number;
  /** Generator state of the flint's uses at the camp. */
  flintRandom: number;
  /** Generator state of the stream of cooking at the camp (D-22). */
  cookingRandom: number;
  /** Generator state of the stream of dressing at the camp (D-22). */
  dressingRandom: number;
  /** The dish that works at the camp, or none. */
  dish: WorkingDish | null;
  /** The action under way, or none; `minutesLeft` from 1 up to `minutes`. */
  current: { action: Action; minutes: number; minutesLeft: number } | null;
  stop: CampStop | null;
};

/**
 * What one character did at the camp in an absence: the minutes spent there, from 1, what it made, its
 * practice, and how long and why its work stood, no longer together than those minutes.
 */
export type CampReportLine = {
  characterId: CharacterId;
  minutes: number;
  made: Partial<Record<ItemId, number>>;
  practice: Practice;
  stops: { stop: CampStop; minutes: number }[];
};

export type Camp = {
  /** Minutes of burning left; 0 is an extinguished campfire. */
  campfireMinutes: number;
  /** Minutes the embers of the campfire last yet, as a campfire of a map holds them (D-1024). */
  emberMinutesLeft: number;
  /** Whether a cooking has started on the embers since the campfire's last lighting (D-1024). */
  embersUsed: boolean;
  /** The pieces the camp leaves in the chest of an item, from 1; an item with no entry leaves 0. */
  leaveAtLeast: Partial<Record<ItemId, number>>;
  characters: Record<CharacterId, CampCharacter>;
  /** At most one line for a character. */
  report: CampReportLine[];
};

/**
 * Why a rule shows a fault: its own condition and that of its group contradict, another rule always
 * covers it, no list brings the carcass it dresses, or its stock threshold is too low.
 */
export type RuleFaultReason =
  "contradictory" | "covered" | "notBrought" | "threshold";

/** A fault of a rule: its reason and the real milliseconds it has waited, from 0 to 15 000 (15 000 means the mark stands). */
export type KeptRuleFault = { reason: RuleFaultReason; waitedMs: number };

/**
 * The faults of rules a game holds, by rule identity, and the map run that ended with them: the map
 * and the character of that run, or null while no run has ended with a fault. No explanation and no
 * number of a fault is stored, since the program gives them.
 */
export type RuleFaults = {
  rules: Record<RuleId, KeptRuleFault>;
  outing: { map: MapId; character: CharacterId } | null;
};
