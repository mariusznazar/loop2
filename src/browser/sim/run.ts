import {
  bodyMinute,
  type HealthLossCause,
  paidNatureEnergy,
  regainedNatureEnergy,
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
import { BALANCE } from "./data/balance.js";
import { type ItemId } from "./data/items.js";
import type { MapId } from "./data/maps.js";
import type { MapDef } from "./data/map-defs.js";
import {
  actionMinutes,
  actionTarget,
  copySkills,
  practiced,
  skillBonus,
  sumPractice,
  targetItem,
  dataMinutes,
} from "./skills.js";
import { finishExtraction, type ExtractionAction } from "./extraction.js";
import { finishGathering } from "./gathering.js";
import { neighbours, offsetToAxial, tileAt } from "./hex.js";
import { clothingWarmth } from "./enchanting.js";
import { brokenTool, finishUse, type Landing } from "./landing.js";
import { burnedLanterns } from "./burning-pieces.js";
import { drawLayout } from "./layout.js";
import {
  campfireTarget,
  furnaceTarget,
  chooseActivity,
  natureEnergyCost,
  senseRadius,
  walkTarget,
} from "./program.js";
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
  mealMinute,
  wornMinute,
} from "./worn.js";
import { skillsOn } from "./understanding.js";
import { mapRunEnded } from "./run-end.js";
import { meetsSolving } from "./solving.js";
import type {
  Action,
  Activity,
  ArchetypeFigure,
  Backpack,
  CharacterId,
  CharacterSkills,
  CombatExchange,
  CombatOutcome,
  CurrentActivity,
  DeathCause,
  Gear,
  GearPieces,
  Hex,
  MapRun,
  Program,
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
  /** A map run of an earning loop of this character reached an end and was dealt with at once. */
  | { kind: "loopRunEnded"; characterId: CharacterId }
  /** The waiting earning loop of this character found its whole set and set off with it (D-179). */
  | { kind: "loopSetOff"; characterId: CharacterId }
  | {
      kind: "activityStarted";
      minute: number;
      activity: Activity;
      stepTo: Hex | null;
    }
  | { kind: "activityFinished"; minute: number; activity: Activity }
  /**
   * A piece broke: the toporek a gathering wore out, the flint a striking did, the whetstone a
   * sharpening did or the tool an extraction wore out or split with, after the activity that ends in
   * that minute (D-145, D-561, D-953, D-955), a piece of clothing worn through its minutes, after
   * that activity and before a death (D-340, D-481), or armour broken by a blow, after the turn of
   * combat that broke it (D-481, D-1021).
   */
  | { kind: "pieceBroke"; minute: number; item: ItemId }
  /** A lantern of the backpack burnt its last minute and left it; no break of a piece (D-1016). */
  | { kind: "lanternWentOut"; minute: number; item: ItemId }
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
  /** What a game minute revealed to the player, each list in the order of its data. */
  | ({ kind: "discovered"; minute: number } & Understanding);

/**
 * Chooses the next activity at the run's minute with the given program and starts it.
 * Only a started Wędruj draws, once, from the wander generator. The pick and the minutes read the
 * character's skills as the map of the map run lets them act (D-120).
 */
function startActivity(
  run: Omit<MapRun, "current">,
  program: Program,
): { current: CurrentActivity; wanderRandom: number; event: GameEvent } {
  const skills = skillsOn(run.character.skills, run.mapId);
  const acting = { ...run, character: { ...run.character, skills } };
  const activity = chooseActivity(acting, program);
  let wanderRandom = run.wanderRandom;
  let stepTo: Hex | null = null;
  let minutes: number = BALANCE.waitMinutes;

  if (activity.kind === "rule") {
    const action = activity.action;
    switch (action.kind) {
      case "wander": {
        const around = neighbours(run.tiles, run.character.at);
        const unrevealed = around.filter((tile) => !tile.revealed);
        const candidates = unrevealed.length > 0 ? unrevealed : around;
        const draw = nextRandom(run.wanderRandom);
        wanderRandom = draw.state;
        const target = candidates[Math.floor(draw.value * candidates.length)];
        stepTo = { ...target.at };
        minutes = target.stepMinutes;
        break;
      }
      case "walkTo":
      case "walkToCampfire":
      case "walkToFurnace": {
        const target =
          action.kind === "walkTo"
            ? walkTarget(acting, action.resource)
            : action.kind === "walkToCampfire"
              ? campfireTarget(acting)
              : furnaceTarget(acting);
        const next = target!.next;
        stepTo = { ...next };
        minutes = tileAt(run.tiles, next)!.stepMinutes;
        break;
      }
      case "explore":
      case "gather":
      case "patrol":
      case "drop":
      case "craftCampfire":
      case "lightCampfire":
      case "dismantleCampfire":
      case "lightItem":
      case "flintCampfire":
      case "flintItem":
      case "lanternCampfire":
      case "feedCampfire":
      case "lightFurnace":
      case "feedFurnace":
      case "rekindleFurnace":
      case "reforge":
      case "tend":
      case "equip":
      case "repair":
      case "sharpen":
      case "patch":
      case "wrap":
      case "sense":
      case "renew":
      case "greatRenewal":
      case "summon":
      case "enchantFlame":
      case "enchantEmber":
      case "enchantFrost":
      case "enchantWarmth":
      case "craft":
      case "eat":
      case "chip":
      case "split":
        minutes = dataMinutes(action)!;
        break;
    }
    minutes = actionMinutes(
      minutes,
      action.kind,
      skills,
      actionTarget(action),
      run.character,
    );
  }

  const current: CurrentActivity = {
    activity,
    startMinute: run.minute,
    endMinute: run.minute + minutes,
    stepTo,
  };
  return {
    current,
    wanderRandom,
    event: {
      kind: "activityStarted",
      minute: run.minute,
      activity,
      stepTo: stepTo && { ...stepTo },
    },
  };
}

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
  const {
    traits = newTraits(),
    skills = {},
    backpack = newBackpack(),
    gear = newGear(),
    wear = newWear(),
    backpackPieces = [],
    gearPieces = newGearPieces(),
    hasNatureEnergy = true,
    figure = null,
  } = options;
  const { tiles, entrance } = drawLayout(map, seed);
  const base = {
    mapId: ids.mapId,
    seed,
    minute: 0,
    practice: {},
    tiles,
    character: {
      id: ids.characterId,
      at: entrance,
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
    figure: figure && { ...figure, at: { ...figure.at } },
    wrap: null,
    warmMeal: null,
    campfires: [],
    burningItems: [],
    furnace: map.furnace
      ? {
          at: offsetToAxial(map.furnace.col, map.furnace.row),
          minutesLeft: 0,
          emberMinutesLeft: 0,
        }
      : null,
    wanderRandom: streamState(seed, "wander"),
    gatherRandom: streamState(seed, "gather"),
    pieceRandom: streamState(seed, "piece"),
    flintRandom: streamState(seed, "sparing"),
    extractionRandom: streamState(seed, "extraction"),
    attackRandom: streamState(seed, "attack"),
    attackCooldownStart: 0,
    activeCombat: null,
    lastCombat: null,
    streak: 0,
    defeatedAttacks: 0,
    death: null,
    completion: null,
  };
  const started = startActivity(base, program);
  return {
    run: {
      ...base,
      current: started.current,
      wanderRandom: started.wanderRandom,
    },
    events: [started.event],
  };
}

/**
 * The body/world/action phase of a minute, not a complete minute. Where `picks` is true an
 * ordinary activity ended; `finishMinute` still checks combat, completion and attacks before
 * deciding whether to start another one. Discovery can update the program between these phases.
 */
export type MinuteBeforePick = {
  run: MapRun;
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
  Pick<MapRun, "tiles" | "gatherRandom" | "extractionRandom" | "practice">;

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
): Landed {
  if (action.kind === "gather" || action.kind === "patrol") {
    const gathered = finishGathering(
      {
        tiles: left.tiles,
        character: left.character,
        gatherRandom: left.gatherRandom,
      },
      action.resource,
      action.kind === "patrol",
      skills,
    );
    // A piece moved into the backpack is the successful effect (D-66); a worn tool is no such effect.
    const moved = gathered.character.backpack !== left.character.backpack;
    return {
      left: {
        ...left,
        tiles: gathered.tiles,
        character: gathered.character,
        gatherRandom: gathered.gatherRandom,
        practice: moved ? practiced(left.practice, action.kind) : left.practice,
      },
      events:
        gathered.broken === null
          ? []
          : [{ kind: "pieceBroke", minute, item: gathered.broken }],
    };
  }
  if (action.kind === "chip" || action.kind === "split")
    return extractedHere(left, action, skills, minute, asked);
  if (action.kind === "explore") return explored(left, skills, minute);
  if (action.kind === "sense") return sensedHere(left, action, skills, minute);
  if (action.kind === "summon") return summonedHere(left, action, skills);
  if (stepTo)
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
  const used = finishUse(left, action, skills, asked);
  const broken = brokenTool(left.character, used.character, action);
  return {
    left:
      used === left
        ? used
        : {
            ...used,
            practice: practiced(used.practice, action.kind, targetItem(action)),
          },
    events:
      broken === null ? [] : [{ kind: "pieceBroke", minute, item: broken }],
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
      tiles: left.tiles,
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
  const here = tileAt(left.tiles, at);
  if (!here || here.revealed) return { left, events: [] };
  const targets =
    skillBonus(skills, "scout") > 0
      ? [here, ...neighbours(left.tiles, at)]
      : [here];
  const events: GameEvent[] = [];
  const tiles = left.tiles.map((tile) => {
    if (tile.revealed || !targets.includes(tile)) return tile;
    events.push({ kind: "tileRevealed", minute, at: { ...tile.at } });
    return { ...tile, revealed: true };
  });
  return {
    left: { ...left, tiles, practice: practiced(left.practice, "explore") },
    events,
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
    left.tiles,
    { at: left.character.at, skills },
    action.resource,
    senseRadius(skills),
    minute,
  );
  return {
    left: {
      ...left,
      tiles: cast.tiles,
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
 * it gives none. The lanterns of the backpack burn in every game minute, those of a fight and of a
 * death included, and before an ending action lands, so that one made in this minute burns from the
 * next; the event of one that went out follows those of the fires. A map run that has ended passes
 * no minute. The body and the finish read the character's skills as the map lets them act (D-120).
 * Inputs stay unchanged.
 */
export function minuteBeforePick(run: MapRun, map: MapDef): MinuteBeforePick {
  if (mapRunEnded(run)) return { run, events: [], picks: false };
  const minute = run.minute + 1;
  const lamps = burnedLanterns(run.character);
  const lampEvents = lamps.wentOut.map((item): GameEvent => ({
    kind: "lanternWentOut",
    minute,
    item,
  }));
  if (run.activeCombat) {
    const world = worldMinute(run, map, minute);
    return {
      run: {
        ...run,
        minute,
        character: lamps.character,
        streak: run.streak + 1,
        ...world,
      },
      events: [...extinguishedEvents(run, world, minute), ...lampEvents],
      picks: false,
    };
  }
  const skills = skillsOn(run.character.skills, run.mapId);
  // Otulina warms with what burns on the tile and passes its minute in the body's step (D-71).
  const { warmth, wrap } = wrapMinute(run);
  const lived = bodyMinute(
    run.body,
    // Warm clothing adds nothing while Otulina warms (D-58).
    warmthAt(run, run.character.at) + (warmth || clothingWarmth(run)),
    map,
    BALANCE.body.healthRegain + skillBonus(skills, "healthRegain"),
    coolingTakenAway(run.character, run.warmMeal),
  );
  // A minute of the warm meal passes in the body's step, as the clothing wears (D-71).
  const warmMeal = mealMinute(run.warmMeal);
  // The clothing that slowed this minute's cooling bears the minute, before an action lands (D-481).
  const character = wornMinute(lamps.character);
  const worn: GameEvent[] = breakingClothing(run.character).map((item) => ({
    kind: "pieceBroke",
    minute,
    item,
  }));
  // Nature energy comes back in the body's step, right after satiety falls (D-71).
  const natureEnergy = regainedNatureEnergy(
    run.natureEnergy,
    lived.body.satiety,
  );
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
        streak: streakAfter(run.streak, lived.lostHealth),
        death: { minute, cause },
      },
      events: [
        ...streakLossEvents(run.streak, lived.healthLoss, minute),
        ...lampEvents,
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
        streak,
        ...world,
      },
      events: [...lossEvents, ...worldEvents, ...lampEvents, ...worn],
      picks: false,
    };

  const finished = run.current;
  const before: ActivityLeft = {
    character,
    madeHereCounts: run.madeHereCounts,
    body,
    natureEnergy,
    wrap,
    warmMeal,
    campfires: world.campfires,
    burningItems: world.burningItems,
    furnace: world.furnace,
    pieceRandom: run.pieceRandom,
    flintRandom: run.flintRandom,
    tiles: world.tiles,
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
          askedItems(map),
        )
      : { left: before, events: [] };
  return {
    run: { ...run, minute, ...landed.left, streak },
    events: [
      ...lossEvents,
      ...worldEvents,
      ...lampEvents,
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
export function pickActivity(
  run: MapRun,
  program: Program,
): { run: MapRun; events: GameEvent[] } {
  const started = startActivity(run, program);
  return {
    run: {
      ...run,
      current: started.current,
      wanderRandom: started.wanderRandom,
    },
    events: [started.event],
  };
}

/**
 * One complete run minute, including combat, completion, attacks and the ordinary pick. The
 * supplied program is already filtered to the character's repertoire; game-level discovery
 * belongs to `advanceMinutes`. A map run that has ended passes no minute. Inputs stay unchanged.
 */
export function stepMinute(
  run: MapRun,
  map: MapDef,
  program: Program,
): { run: MapRun; events: GameEvent[] } {
  const stepped = minuteBeforePick(run, map);
  const finished = finishMinute(stepped, map, program);
  return {
    run: finished.run,
    events: [...stepped.events, ...finished.events],
  };
}

/**
 * Finishes an already advanced minute: combat turns, death, completion, attack and ordinary pick.
 * The caller supplies its current repertoire-filtered program after ordinary discoveries.
 * Returned events contain only this phase, not the input phase's events. Where a fight was resolved,
 * the gear each of its turns left is returned too. Inputs stay unchanged.
 */
export function finishMinute(
  stepped: MinuteBeforePick,
  map: MapDef,
  program: Program,
): { run: MapRun; events: GameEvent[]; gearAfterTurns?: TurnGear[] } {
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
      const looting = lootBeaten(run.character, combat.creatureId, run.minute);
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
  if (meetsSolving(run, map)) {
    run = {
      ...run,
      completion: { minute: run.minute },
      activeCombat: null,
      ...(combat && { attackCooldownStart: run.minute }),
    };
    events.push({ kind: "mapRunCompleted", minute: run.minute });
    return { run, events, ...fought };
  }
  // Even the final combat minute cannot draw another attack.
  if (!combat) {
    const attacker = map.attackers?.[0];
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
