import {
  bodyMinute,
  type HealthLossCause,
  paidNatureEnergy,
  regainedNatureEnergy,
  satietyFallOf,
  startingBody,
  startingNatureEnergy,
} from "./body.js";
import { resolveTurns, type TurnGear } from "./combat.js";
import { attackCooldownPassed } from "./combat-spells.js";
import {
  copyGearPieces,
  copyPiece,
  newBackpack,
  newGear,
  newGearPieces,
  newTraits,
} from "./character.js";
import { isCombatVerb, movesCharacter } from "./action-kinds.js";
import { BALANCE } from "./data/balance.js";
import { type ItemId } from "./data/items.js";
import type { MapId } from "./data/maps.js";
import type { MapDef } from "./data/map-defs.js";
import {
  copySkills,
  practiced,
  skillBonus,
  sumPractice,
  targetItem,
} from "./skills.js";
import { finishExtraction, type ExtractionAction } from "./extraction.js";
import {
  countedFed,
  fallenFed,
  startingFed,
  type FedHungryEvent,
  type FedPortionEvent,
  portionGivenEvent,
} from "./fed.js";
import { finishGathering } from "./gathering.js";
import { workingEntries } from "./gone-parts.js";
import {
  groundTile,
  tilesWithin,
  withRevealed,
  type GroundTiles,
} from "./ground.js";
import { offsetToAxial, sameHex } from "./hex.js";
import { CAMP } from "./journey-tiles.js";
import { newJourneyWorld } from "./journey-world.js";
import { clothingWarmth } from "./enchanting.js";
import {
  brokenTool,
  finishUse,
  type Landing,
  type UseAction,
} from "./landing.js";
import { drawLayout } from "./layout.js";
import { natureEnergyCost } from "./action-price.js";
import { senseRadius } from "./program.js";
import { startActivity, type ActivityStartedEvent } from "./activity-start.js";
import { lootBeaten, type LootEvent } from "./loot.js";
import { askedItems } from "./made-here.js";
import { nextRandom, streamState } from "./random.js";
import { sensed, wrapMinute } from "./spells.js";
import { summoned } from "./branch-actions.js";
import { newWear } from "./wear.js";
import { warmthAt, worldMinute, type World } from "./world.js";
import {
  breakingClothing,
  coolingTakenAway,
  dishMinute,
  mealMinute,
  wornMinute,
} from "./worn.js";
import { mapRunEnded } from "./run-end.js";
import { meetsSolving } from "./solving.js";
import {
  skillsHere,
  suppressedHere,
  surroundingsHere,
} from "./surroundings.js";
import type {
  Action,
  Activity,
  ArchetypeFigure,
  Backpack,
  CharacterId,
  CharacterSkills,
  CombatExchange,
  CombatOutcome,
  DeathCause,
  Gear,
  GearPieces,
  Ground,
  Hex,
  JourneyRun,
  MapRun,
  OutingRun,
  Program,
  RunBody,
  TripEntry,
  Understanding,
  Wear,
} from "./types.js";
import type { CreatureId } from "./data/creatures.js";
import type { Piece } from "./pieces.js";
import type { Traits } from "./data/traits.js";

/**
 * Why a streak above zero fell to zero: the body lost health to cold, to hunger or to both in the
 * same game minute, the rules or rule groups of the copy changed, or the character switched to
 * another program.
 */
export type StreakLossCause =
  HealthLossCause | "programChanged" | "programSwitched";

/** What happened in the simulation, minute-stamped, in order of occurrence. */
export type GameEvent =
  | { kind: "mapRunStarted"; seed: number }
  | { kind: "mapRunEnded" }
  | { kind: "journeyStarted"; seed: number }
  | { kind: "journeyEnded" }
  /** The character of a journey entered the tile of the camp, which ends the journey. */
  | { kind: "returnedToCamp"; minute: number }
  /** A map run of an earning loop of this character reached an end and was dealt with at once. */
  | { kind: "loopRunEnded"; characterId: CharacterId }
  /** The waiting earning loop of this character found its whole set and set off with it (D-179). */
  | { kind: "loopSetOff"; characterId: CharacterId }
  | ActivityStartedEvent
  | { kind: "activityFinished"; minute: number; activity: Activity }
  /**
   * A piece broke: the toporek a gathering wore out, the flint a striking did, the whetstone a
   * sharpening did or the tool an extraction wore out or split with, after the activity that ends in
   * that minute (D-145, D-561, D-953, D-955), a piece of clothing worn through its minutes, after
   * that activity and before a death (D-340, D-481), or armour broken by a blow, after the turn of
   * combat that broke it (D-481, D-1021).
   */
  | { kind: "pieceBroke"; minute: number; item: ItemId }
  /**
   * A dish that still worked was replaced by another dish eaten in this game minute; `item` names the
   * one replaced. A dish whose time passed, and the same dish eaten again, give none (D-1023).
   */
  | { kind: "dishReplaced"; minute: number; item: ItemId }
  | { kind: "tileRevealed"; minute: number; at: Hex }
  | { kind: "moved"; minute: number; from: Hex; to: Hex }
  | { kind: "characterDied"; minute: number; cause: DeathCause }
  /** A streak above zero fell to zero in this game minute; `streak` is the count before the loss. */
  | {
      kind: "streakLost";
      minute: number;
      streak: number;
      cause: StreakLossCause;
    }
  /** A campfire's last minute of burning passed in this game minute; `at` is its tile. */
  | { kind: "campfireExtinguished"; minute: number; at: Hex }
  /** The furnace's last minute of burning passed in this game minute; `at` is its tile. */
  | { kind: "furnaceExtinguished"; minute: number; at: Hex }
  | { kind: "mapRunCompleted"; minute: number }
  | { kind: "attacked"; minute: number; creature: CreatureId }
  | { kind: "combatExchange"; minute: number; exchange: CombatExchange }
  | { kind: "combatEnded"; minute: number; outcome: CombatOutcome }
  /** The loot of a beaten attack, after the events of its turns (D-480). */
  | LootEvent
  | FedHungryEvent
  /** A portion given with „Nakarm” went to one of those fed (D-479, D-1091). */
  | FedPortionEvent
  /** What a game minute revealed to the player, each list in the order of its data. */
  | ({ kind: "discovered"; minute: number } & Understanding);

/** What a map run starts with besides its map, seed, program and ids; each field has a new character's default. */
export type MapRunOptions = {
  traits?: Traits;
  skills?: CharacterSkills;
  backpack?: Backpack;
  gear?: Gear;
  wear?: Wear;
  backpackPieces?: readonly Piece[];
  gearPieces?: GearPieces;
  hasNatureEnergy?: boolean;
  figure?: ArchetypeFigure | null;
};

/**
 * A new map run at minute 0: the layout drawn from the seed, the first activity chosen, the
 * generator of pieces started from the seed (D-22), and no Otulina and no warm meal (D-58). The
 * character carries the given traits, entry equipment, backpack pieces, gear, gear pieces and
 * counts of blows, copied, and a new character's where none are given (D-469, D-145).
 */
export function newMapRun(
  map: MapDef,
  seed: number,
  program: Program,
  ids: { mapId: MapId; characterId: CharacterId },
  options: MapRunOptions = {},
): { run: MapRun; events: GameEvent[] } {
  const { tiles, entrance } = drawLayout(map, seed);
  const { figure = null } = options;
  return pickActivity(
    {
      mapId: ids.mapId,
      tiles,
      ...startingRunBody(seed, ids.characterId, entrance, options),
      figure: figure && { ...figure, at: { ...figure.at } },
      furnace: map.furnace
        ? {
            at: offsetToAxial(map.furnace.col, map.furnace.row),
            minutesLeft: 0,
            emberMinutesLeft: 0,
          }
        : null,
      fed: startingFed(map),
    },
    program,
  );
}

/**
 * A new journey at minute 0 on the tile of the camp, in the world of `seed`, which gives every other
 * draw of the journey too (D-22, D-1160). It has no figure to meet, no furnace and nobody to feed; all
 * else starts as on a map (`newMapRun`).
 */
export function newJourneyRun(
  seed: number,
  program: Program,
  characterId: CharacterId,
  options: Omit<MapRunOptions, "figure"> = {},
): { run: JourneyRun; events: GameEvent[] } {
  return pickActivity(
    {
      world: newJourneyWorld(seed),
      ...startingRunBody(seed, characterId, CAMP, options),
    },
    program,
  );
}

/** What every run starts with, on any ground: a rested body, the generators of the seed and no event yet. */
function startingRunBody(
  seed: number,
  characterId: CharacterId,
  at: Hex,
  {
    traits = newTraits(),
    skills = {},
    backpack = newBackpack(),
    gear = newGear(),
    wear = newWear(),
    backpackPieces = [],
    gearPieces = newGearPieces(),
    hasNatureEnergy = true,
  }: MapRunOptions,
): RunBody {
  return {
    seed,
    minute: 0,
    practice: {},
    character: {
      id: characterId,
      at: { ...at },
      traits: { ...traits },
      skills: copySkills(skills),
      backpack: { ...backpack },
      backpackPieces: backpackPieces.map(copyPiece),
      gear: { ...gear },
      gearPieces: copyGearPieces(gearPieces),
      wear: { ...wear },
    },
    madeHereCounts: {},
    body: startingBody(),
    natureEnergy: startingNatureEnergy(),
    hasNatureEnergy,
    figure: null,
    wrap: null,
    warmMeal: null,
    dish: null,
    campfires: [],
    burningItems: [],
    furnace: null,
    fed: null,
    fedStreak: 0,
    wanderRandom: streamState(seed, "wander"),
    gatherRandom: streamState(seed, "gather"),
    pieceRandom: streamState(seed, "piece"),
    flintRandom: streamState(seed, "sparing"),
    extractionRandom: streamState(seed, "extraction"),
    cookingRandom: streamState(seed, "cooking"),
    dressingRandom: streamState(seed, "dressing"),
    attackRandom: streamState(seed, "attack"),
    attackCooldownStart: 0,
    activeCombat: null,
    lastCombat: null,
    streak: 0,
    defeatedAttacks: 0,
    death: null,
    completion: null,
    current: null,
  };
}

/**
 * The body/world/action phase of a minute, not a complete minute. Where `picks` is true an
 * ordinary activity ended; `finishMinute` still checks combat, completion and attacks before
 * deciding whether to start another one. Discovery can update the program between these phases.
 */
export type MinuteBeforePick<Run extends OutingRun = MapRun> = {
  run: Run;
  events: GameEvent[];
  picks: boolean;
};

/** The streak after a game minute's body step: one more where no health was lost, otherwise 0. */
function streakAfter(streak: number, lostHealth: boolean): number {
  return lostHealth ? 0 : streak + 1;
}

/**
 * The event of a streak above zero lost in this game minute's body step, as a list of none or one;
 * the cause is the body's own reading of chill and starvation after the step.
 */
function streakLossEvents(
  streak: number,
  healthLoss: HealthLossCause | null,
  minute: number,
): GameEvent[] {
  if (streak === 0 || healthLoss === null) return [];
  return [{ kind: "streakLost", minute, streak, cause: healthLoss }];
}

/**
 * The events of what went out in one world step: each campfire, then the furnace of the map, whose
 * minutes of burning fell from above zero to zero. `worldMinute` maps the campfires one to one and
 * in order, so the campfires before and after the step pair by position.
 */
function extinguishedEvents(
  before: Pick<World, "campfires" | "furnace">,
  after: Pick<World, "campfires" | "furnace">,
  minute: number,
): GameEvent[] {
  const events = after.campfires.flatMap((campfire, i): GameEvent[] =>
    before.campfires[i].minutesLeft > 0 && campfire.minutesLeft === 0
      ? [{ kind: "campfireExtinguished", minute, at: { ...campfire.at } }]
      : [],
  );
  const { furnace } = after;
  if (furnace && before.furnace!.minutesLeft > 0 && furnace.minutesLeft === 0)
    events.push({
      kind: "furnaceExtinguished",
      minute,
      at: { ...furnace.at },
    });
  return events;
}

/**
 * What an activity that ends leaves of its map run: the fields of a landing on the campfire, the
 * furnace or the backpack, the tiles, the generators of gathering and of extraction and the
 * practice. Each kind of action gives it whole and new, so that no field stands in two copies of
 * which one would go stale.
 */
type ActivityLeft = Landing &
  Pick<RunBody, "gatherRandom" | "extractionRandom" | "practice">;

/** What the landing of an action leaves, and the events of the landing in their order. */
type Landed = { left: ActivityLeft; events: GameEvent[] };

/**
 * The landing of `action` in `minute`, from what the minute left before it: a gathering, an
 * extraction, an exploring, „Wyczuj”, a move onto `stepTo`, or an action on the campfire, the
 * furnace or the backpack. Practice is added only where the effect takes hold (D-193).
 */
function actionLanded(
  left: ActivityLeft,
  action: Action,
  stepTo: Hex | null,
  skills: CharacterSkills,
  minute: number,
  asked: readonly ItemId[],
  map: MapDef | null,
): Landed {
  if (movesCharacter(action)) return moved(left, stepTo!, minute);
  // An action of combat never starts outside a fight.
  if (isCombatVerb(action)) return { left, events: [] };
  switch (action.kind) {
    case "gather":
    case "patrol":
      return gatheredHere(left, action, skills, minute);
    case "chip":
    case "split":
      return extractedHere(left, action, skills, minute, asked);
    case "explore":
      return explored(left, skills, minute);
    case "sense":
      return sensedHere(left, action, skills, minute);
    case "summon":
      return summonedHere(left, action, skills);
    default:
      return usedHere(left, action, skills, minute, asked, map);
  }
}

/** The part of a run that says what it goes over, and nothing else of the run. */
function groundOf(run: Ground): Ground {
  return "world" in run
    ? { world: run.world }
    : { mapId: run.mapId, tiles: run.tiles };
}

/** The tiles alone of a wider value that holds a ground. */
function tilesOf(ground: GroundTiles): GroundTiles {
  return "world" in ground ? { world: ground.world } : { tiles: ground.tiles };
}

/** The landing of a move: the character on the tile it stepped onto. */
function moved(left: ActivityLeft, stepTo: Hex, minute: number): Landed {
  return {
    left: { ...left, character: { ...left.character, at: { ...stepTo } } },
    events: [
      {
        kind: "moved",
        minute,
        from: { ...left.character.at },
        to: { ...stepTo },
      },
    ],
  };
}

/**
 * The landing of „Zbierz” or „Obchód”. A piece moved into the backpack is the successful effect (D-66);
 * a worn tool is no such effect.
 */
function gatheredHere(
  left: ActivityLeft,
  action: Extract<Action, { kind: "gather" | "patrol" }>,
  skills: CharacterSkills,
  minute: number,
): Landed {
  const gathered = finishGathering(
    {
      ...groundOf(left),
      character: left.character,
      gatherRandom: left.gatherRandom,
    },
    action.resource,
    action.kind === "patrol",
    skills,
  );
  const entered = gathered.character.backpack !== left.character.backpack;
  return {
    left: {
      ...left,
      ...tilesOf(gathered),
      character: gathered.character,
      gatherRandom: gathered.gatherRandom,
      practice: entered ? practiced(left.practice, action.kind) : left.practice,
    },
    events:
      gathered.broken === null
        ? []
        : [{ kind: "pieceBroke", minute, item: gathered.broken }],
  };
}

/** The landing of an action on the campfire, the furnace, the backpack or the body, by `finishUse`. */
function usedHere(
  left: ActivityLeft,
  action: UseAction,
  skills: CharacterSkills,
  minute: number,
  asked: readonly ItemId[],
  map: MapDef | null,
): Landed {
  const used = finishUse(left, action, skills, asked);
  const broken = brokenTool(left.character, used.character, action);
  // A dish eaten now takes the place of one that still works; the same dish, or none working, is no
  // replacement (D-1023).
  const replaced =
    action.kind === "eat" &&
    left.dish !== null &&
    left.dish.item !== action.item &&
    used.dish?.item === action.item
      ? left.dish.item
      : null;
  const events: GameEvent[] = [];
  if (broken !== null)
    events.push({ kind: "pieceBroke", minute, item: broken });
  if (replaced !== null)
    events.push({ kind: "dishReplaced", minute, item: replaced });
  // Nobody is fed on a journey, which has no map.
  const portion = map && portionGivenEvent(left, used, action, map, minute);
  if (portion !== null) events.push(portion);
  return {
    left:
      used === left
        ? used
        : {
            ...used,
            practice: practiced(used.practice, action.kind, targetItem(action)),
          },
    events,
  };
}

/**
 * The landing of „Odłup” or „Rozłup”. Practice follows the success the extraction gives back and not
 * the change of the state, since a miss changes it by the wear of the tool alone (D-193, D-953).
 */
function extractedHere(
  left: ActivityLeft,
  action: ExtractionAction,
  skills: CharacterSkills,
  minute: number,
  asked: readonly ItemId[],
): Landed {
  const end = finishExtraction(
    {
      ...groundOf(left),
      character: left.character,
      madeHereCounts: left.madeHereCounts,
      extractionRandom: left.extractionRandom,
    },
    action,
    skills,
    asked,
  );
  return {
    left: {
      ...left,
      ...end.state,
      practice: end.succeeded
        ? practiced(left.practice, action.kind)
        : left.practice,
    },
    events:
      end.broken === null
        ? []
        : [{ kind: "pieceBroke", minute, item: end.broken }],
  };
}

/**
 * The landing of an exploring: the character's tile revealed, and with „Zwiad” its neighbours too,
 * each with its event. A tile already revealed gives nothing to reveal and so no practice (D-25).
 */
function explored(
  left: ActivityLeft,
  skills: CharacterSkills,
  minute: number,
): Landed {
  const at = left.character.at;
  const here = groundTile(left, at);
  if (!here || here.revealed) return { left, events: [] };
  const radius = skillBonus(skills, "scout") > 0 ? 1 : 0;
  const places = tilesWithin(left, at, radius)
    .filter((tile) => !tile.revealed)
    .map((tile) => tile.at);
  return {
    left: {
      ...left,
      ...withRevealed(left, places),
      practice: practiced(left.practice, "explore"),
    },
    events: places.map((place) => ({
      kind: "tileRevealed",
      minute,
      at: { ...place },
    })),
  };
}

/**
 * The landing of „Wyczuj”: it pays its energy whatever it finds and practises only where it reveals
 * (D-25), so it pays here and not through `finishUse`, which pays only where an effect takes hold.
 * Short of its price it lands with no effect (D-177).
 */
function sensedHere(
  left: ActivityLeft,
  action: Extract<Action, { kind: "sense" }>,
  skills: CharacterSkills,
  minute: number,
): Landed {
  const cost = natureEnergyCost(action, skills);
  if (left.natureEnergy < cost) return { left, events: [] };
  const cast = sensed(
    left,
    { at: left.character.at, skills },
    action.resource,
    senseRadius(skills),
    minute,
  );
  return {
    left: {
      ...left,
      ...cast.ground,
      natureEnergy: paidNatureEnergy(left.natureEnergy, cost),
      practice:
        cast.events.length > 0
          ? practiced(left.practice, action.kind)
          : left.practice,
    },
    events: cast.events,
  };
}

/**
 * The landing of „Przywołaj”: the piece comes and its price leaves together, with its practice (D-775);
 * short of its price, or with nothing to bring, it lands with no effect (D-177).
 */
function summonedHere(
  left: ActivityLeft,
  action: Extract<Action, { kind: "summon" }>,
  skills: CharacterSkills,
): Landed {
  const cost = natureEnergyCost(action, skills);
  const cast = summoned(left, action.resource, senseRadius(skills));
  if (cast === null || left.natureEnergy < cost) return { left, events: [] };
  return {
    left: {
      ...left,
      ...cast,
      natureEnergy: paidNatureEnergy(left.natureEnergy, cost),
      practice: practiced(left.practice, action.kind),
    },
    events: [],
  };
}

/**
 * One game minute, in the order of D-71, up to the pick: the body (warmed by what burns and by
 * Otulina or warm clothing, its cooling slowed by the clothing and armour worn and a warm meal, D-58, D-481),
 * then the world, then the finish of the current activity where it ends in this minute. Where the
 * character dies the step stops there: nothing else moves and no rule is picked. Combat minutes skip
 * the body and the ordinary action, advancing only the world and the streak. `finishMinute` must
 * follow to resolve combat, completion, attacks and the ordinary pick. The event of a lost streak
 * comes first, in the minute of a death too, ahead of the death; those of a campfire or the furnace
 * that went out follow, ahead of the finished activity; the minute of a death passes no world, so
 * it gives none. Those fed lose satiety in the body's step and their count is read after the minute,
 * in a fight too. A map run that has ended passes no minute. The body and the finish read the
 * character's skills as the place where it stands lets them act (D-120).
 * Inputs stay unchanged.
 */
export function minuteBeforePick<Run extends OutingRun>(
  run: Run,
  map: MapDef | null,
): MinuteBeforePick<Run> {
  if (mapRunEnded(run)) return { run, events: [], picks: false };
  const minute = run.minute + 1;
  if (run.activeCombat) {
    const world = worldMinute(run, map, minute);
    const fed = countedFed(run, run.fed, map, minute);
    return {
      run: {
        ...run,
        minute,
        streak: run.streak + 1,
        ...fed.left,
        ...world,
      },
      events: [...extinguishedEvents(run, world, minute), ...fed.events],
      picks: false,
    };
  }
  const skills = skillsHere(run);
  // Otulina warms with what burns on the tile and passes its minute in the body's step (D-71).
  const { warmth, wrap } = wrapMinute(run);
  const lived = bodyMinute(
    run.body,
    // Warm clothing adds nothing while Otulina warms (D-58).
    warmthAt(run, run.character.at) + (warmth || clothingWarmth(run)),
    surroundingsHere(run, map),
    BALANCE.body.healthRegain + skillBonus(skills, "healthRegain"),
    coolingTakenAway(run.character, run.warmMeal, run.dish),
    satietyFallOf(run.dish),
  );
  // A minute of the warm meal and of the working dish passes in the body's step, as the clothing
  // wears (D-71, D-1023).
  const warmMeal = mealMinute(run.warmMeal);
  const dish = dishMinute(run.dish);
  // The clothing that slowed this minute's cooling bears the minute, before an action lands (D-481).
  const character = wornMinute(run.character);
  const worn: GameEvent[] = breakingClothing(run.character).map((item) => ({
    kind: "pieceBroke",
    minute,
    item,
  }));
  // Nature energy comes back in the body's step, right after satiety falls (D-71).
  const natureEnergy = regainedNatureEnergy(
    run.natureEnergy,
    lived.body.satiety,
    run.dish,
  );
  const fed = countedFed(run, fallenFed(run.fed), map, minute);
  if (lived.death) {
    const cause = lived.death;
    return {
      run: {
        ...run,
        minute,
        character,
        body: lived.body,
        natureEnergy,
        wrap,
        warmMeal,
        dish,
        streak: streakAfter(run.streak, lived.lostHealth),
        ...fed.left,
        death: { minute, cause },
      },
      events: [
        ...streakLossEvents(run.streak, lived.healthLoss, minute),
        ...fed.events,
        ...worn,
        { kind: "characterDied", minute, cause },
      ],
      picks: false,
    };
  }
  const body = lived.body;
  const streak = streakAfter(run.streak, lived.lostHealth);
  const lossEvents = streakLossEvents(run.streak, lived.healthLoss, minute);
  const world = worldMinute(run, map, minute);
  const worldEvents = extinguishedEvents(run, world, minute);
  // `<` rather than `!==`: an activity of 0 minutes from faulty data finishes in the next minute
  // instead of never; for every duration of 1 minute or more the two are the same.
  if (!run.current || minute < run.current.endMinute)
    return {
      run: {
        ...run,
        minute,
        character,
        body,
        natureEnergy,
        wrap,
        warmMeal,
        dish,
        streak,
        ...fed.left,
        ...world,
      },
      events: [...lossEvents, ...fed.events, ...worldEvents, ...worn],
      picks: false,
    };

  const finished = run.current;
  const before: ActivityLeft = {
    ...groundOf({ ...run, ...tilesOf(world) }),
    character,
    madeHereCounts: run.madeHereCounts,
    body,
    natureEnergy,
    wrap,
    warmMeal,
    dish,
    campfires: world.campfires,
    burningItems: world.burningItems,
    furnace: world.furnace,
    fed: fed.left.fed,
    pieceRandom: run.pieceRandom,
    flintRandom: run.flintRandom,
    cookingRandom: run.cookingRandom,
    dressingRandom: run.dressingRandom,
    gatherRandom: run.gatherRandom,
    extractionRandom: run.extractionRandom,
    practice: run.practice,
  };
  const landed =
    finished.activity.kind === "rule"
      ? actionLanded(
          before,
          finished.activity.action,
          finished.stepTo,
          skills,
          minute,
          map ? askedItems(map) : [],
          map,
        )
      : { left: before, events: [] };
  // A portion given at this end counts for this minute: those fed are read once more after it.
  const fedAtEnd = countedFed(run, landed.left.fed, map, minute);
  return {
    run: { ...run, minute, ...landed.left, streak, ...fedAtEnd.left },
    events: [
      ...lossEvents,
      ...fedAtEnd.events,
      ...worldEvents,
      { kind: "activityFinished", minute, activity: finished.activity },
      ...landed.events,
      ...worn,
    ],
    picks: true,
  };
}

/**
 * The pick of D-71's last step: the next activity chosen in the run's minute with the program
 * given now, and the run holding it. Used after completion and attacks have been ruled out.
 * Inputs are not changed.
 */
export function pickActivity<Run extends OutingRun>(
  run: Run,
  program: Program,
): { run: Run; events: GameEvent[] } {
  const started = startActivity(run, program);
  return {
    run: {
      ...run,
      current: started.current,
      wanderRandom: started.wanderRandom,
      campfires: started.campfires,
    },
    events: [started.event],
  };
}

/**
 * One complete run minute, including combat, completion, attacks and the ordinary pick. The
 * supplied program is already filtered to the character's repertoire; game-level discovery
 * belongs to `advanceMinutes`. A map run that has ended passes no minute. A beaten attack reads
 * `bring` as `finishMinute` does. Inputs stay unchanged.
 */
export function stepMinute(
  run: MapRun,
  map: MapDef,
  program: Program,
  bring: readonly TripEntry[] = workingEntries(program.tripPlan.bring),
): { run: MapRun; events: GameEvent[] } {
  const stepped = minuteBeforePick(run, map);
  const finished = finishMinute(stepped, map, program, bring);
  return {
    run: finished.run,
    events: [...stepped.events, ...finished.events],
  };
}

/**
 * Whether the minute ends the run well: on a map its solving condition is met, and on a journey one of
 * the minute's steps entered the tile of the camp. Standing there from the start ends nothing.
 */
function reachesGoodEnd(
  run: OutingRun,
  map: MapDef | null,
  events: readonly GameEvent[],
): boolean {
  if (map !== null && !("world" in run)) return meetsSolving(run, map);
  return events.some(
    (event) => event.kind === "moved" && sameHex(event.to, CAMP),
  );
}

/**
 * Finishes an already advanced minute: combat turns, death, completion, attack and ordinary pick.
 * The caller supplies its current repertoire-filtered program after ordinary discoveries.
 * Returned events contain only this phase, not the input phase's events. Where a fight was resolved,
 * the gear each of its turns left is returned too. `bring` is the list „Wynieś” as it stood at the
 * start of the map run, which says what carcass the loot brings (D-439, D-480); it is the program's
 * where the program cannot change during the run. Inputs stay unchanged.
 */
export function finishMinute<Run extends OutingRun>(
  stepped: MinuteBeforePick<Run>,
  map: MapDef | null,
  program: Program,
  bring: readonly TripEntry[] = workingEntries(program.tripPlan.bring),
): { run: Run; events: GameEvent[]; gearAfterTurns?: TurnGear[] } {
  let run = stepped.run;
  if (mapRunEnded(run)) return { run, events: [] };
  const events: GameEvent[] = [];
  const combat = run.activeCombat;
  let picks = stepped.picks;
  const fought: { gearAfterTurns?: TurnGear[] } = {};
  if (combat && run.minute >= combat.resolveMinute) {
    const { result, gearAfterTurns, brokenInTurns } = resolveTurns(
      run,
      combat.creatureId,
      program,
    );
    fought.gearAfterTurns = gearAfterTurns;
    run = {
      ...run,
      // The gear, the backpack, their pieces and the blows lost as the turns left them (D-457, D-145).
      character: {
        ...run.character,
        gear: { ...result.gear },
        backpack: { ...result.backpack },
        backpackPieces: result.backpackPieces.map(copyPiece),
        gearPieces: copyGearPieces(result.gearPieces),
        wear: { ...result.wear },
      },
      body: { ...run.body, health: result.characterHealth },
      // The nature energy and the Otulina as the turns left them, with health (D-141).
      natureEnergy: result.natureEnergy,
      wrap: result.wrap && { ...result.wrap },
      practice: sumPractice(run.practice, result.practice),
      activeCombat: null,
      lastCombat: { ...combat, result },
      attackCooldownStart: run.minute,
      defeatedAttacks:
        run.defeatedAttacks + (result.outcome === "creatureDefeated" ? 1 : 0),
    };
    events.push(
      ...result.exchanges.flatMap((exchange, turn): GameEvent[] => [
        { kind: "combatExchange", minute: run.minute, exchange },
        ...brokenInTurns[turn].map((item): GameEvent => ({
          kind: "pieceBroke",
          minute: run.minute,
          item,
        })),
      ]),
    );
    events.push({
      kind: "combatEnded",
      minute: run.minute,
      outcome: result.outcome,
    });
    if (result.outcome === "creatureDefeated") {
      const looting = lootBeaten(
        run.character,
        combat.creatureId,
        run.minute,
        suppressedHere(run),
        bring,
      );
      run = { ...run, character: looting.character };
      if (looting.event) events.push(looting.event);
    }
    if (result.outcome === "characterDied") {
      run = { ...run, death: { minute: run.minute, cause: "combat" } };
      events.push({
        kind: "characterDied",
        minute: run.minute,
        cause: "combat",
      });
      return { run, events, ...fought };
    }
    picks = true;
  }
  if (reachesGoodEnd(run, map, stepped.events)) {
    run = {
      ...run,
      completion: { minute: run.minute },
      activeCombat: null,
      ...(combat && { attackCooldownStart: run.minute }),
    };
    events.push({
      kind: map ? "mapRunCompleted" : "returnedToCamp",
      minute: run.minute,
    });
    return { run, events, ...fought };
  }
  // Even the final combat minute cannot draw another attack.
  if (!combat) {
    const attacker = map?.attackers?.[0];
    // The cooldown is half the map's after a flight by „Podmuch” (D-142).
    if (attacker && attackCooldownPassed(run, attacker.cooldownMinutes)) {
      const draw = nextRandom(run.attackRandom);
      run = { ...run, attackRandom: draw.state };
      if (draw.value < attacker.chancePerMinute) {
        const activeCombat = {
          creatureId: attacker.id,
          attackMinute: run.minute,
          resolveMinute: run.minute + BALANCE.combatMinutes,
        };
        run = {
          ...run,
          current: null,
          activeCombat,
          lastCombat: { ...activeCombat, result: null },
        };
        events.push({
          kind: "attacked",
          minute: run.minute,
          creature: attacker.id,
        });
        return { run, events };
      }
    }
  }
  if (picks) {
    const picked = pickActivity(run, program);
    return {
      run: picked.run,
      events: [...events, ...picked.events],
      ...fought,
    };
  }
  return { run, events, ...fought };
}
