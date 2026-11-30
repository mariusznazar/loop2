import {
  bodyMinute,
  eatenBody,
  type HealthLossCause,
  paidNatureEnergy,
  regainedNatureEnergy,
  startingBody,
  startingNatureEnergy,
  tendedBody,
} from "./body.js";
import { resolveCombat } from "./combat.js";
import { attackCooldownPassed } from "./combat-spells.js";
import {
  backpackCap,
  backpackCount,
  copyGearPieces,
  copyPiece,
  newBackpack,
  newGear,
  newGearPieces,
  newTraits,
} from "./character.js";
import { ACTIONS } from "./data/actions.js";
import { BALANCE } from "./data/balance.js";
import { CAMPFIRE } from "./data/campfire.js";
import { ITEMS } from "./data/items.js";
import type { MapDef } from "./data/maps.js";
import { PATROL_LIMIT } from "./data/skills.js";
import {
  actionMinutes,
  copySkills,
  healingOf,
  practiced,
  skillBonus,
  sumPractice,
  targetItem,
} from "./skills.js";
import { neighbours, sameHex, tileAt } from "./hex.js";
import { drawLayout } from "./layout.js";
import {
  campfireLightCount,
  campfireTarget,
  chooseActivity,
  equipped,
  itemFor,
  natureEnergyCost,
  repaired,
  senseRadius,
  walkTarget,
} from "./program.js";
import { madeInBackpack } from "./pieces.js";
import { nextRandom, streamState } from "./random.js";
import { castWrap, renewed, sensed, wrapMinute } from "./spells.js";
import { newWear } from "./wear.js";
import { warmthAt, worldMinute } from "./world.js";
import type {
  Action,
  Activity,
  Backpack,
  Campfire,
  CharacterId,
  CharacterSkills,
  CombatExchange,
  CombatOutcome,
  CreatureId,
  CurrentActivity,
  DeathCause,
  Gear,
  GearPieces,
  Hex,
  ItemId,
  MapId,
  MapRun,
  Piece,
  Program,
  ResourceId,
  Traits,
  Understanding,
  Wear,
} from "./types.js";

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
  | {
      kind: "activityStarted";
      minute: number;
      activity: Activity;
      stepTo: Hex | null;
    }
  | { kind: "activityFinished"; minute: number; activity: Activity }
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
  | { kind: "mapRunCompleted"; minute: number }
  | { kind: "attacked"; minute: number; creature: CreatureId }
  | { kind: "combatExchange"; minute: number; exchange: CombatExchange }
  | { kind: "combatEnded"; minute: number; outcome: CombatOutcome }
  /** What a game minute revealed to the player, each list in the order of its data. */
  | ({ kind: "discovered"; minute: number } & Understanding);

/**
 * Chooses the next activity at the run's minute with the given program and starts it.
 * Only a started Wędruj draws, once, from the wander generator.
 */
function startActivity(
  run: Omit<MapRun, "current">,
  program: Program,
): { current: CurrentActivity; wanderRandom: number; event: GameEvent } {
  const activity = chooseActivity(run, program);
  let wanderRandom = run.wanderRandom;
  let stepTo: Hex | null = null;
  let minutes: number = BALANCE.waitMinutes;

  if (activity.kind === "rule") {
    const action = activity.action;
    switch (action.kind) {
      case "explore":
        minutes = ACTIONS.explore.minutes;
        break;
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
      case "walkToCampfire": {
        const target =
          action.kind === "walkTo"
            ? walkTarget(run, action.resource)
            : campfireTarget(run);
        const next = target!.next;
        stepTo = { ...next };
        minutes = tileAt(run.tiles, next)!.stepMinutes;
        break;
      }
      case "gather":
      case "patrol":
      case "craftCampfire":
      case "lightCampfire":
      case "lightItem":
      case "feedCampfire":
      case "eat":
      case "tend":
      case "equip":
      case "repair":
      case "wrap":
      case "sense":
      case "renew":
        minutes = ACTIONS[action.kind].minutes;
        break;
      case "craft":
        // The minutes of the verb come from the property of its target that its row names.
        minutes = ITEMS[action.item][ACTIONS.craft.minutes.fromTarget]!.minutes;
        break;
    }
    minutes = actionMinutes(
      minutes,
      action.kind,
      run.character.skills,
      targetItem(action),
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

/** What the end of a gathering changes. */
type Gathering = Pick<MapRun, "tiles" | "character" | "gatherRandom">;

/**
 * The end of a gathering of `resource`, step 5 of D-71: one draw from the gathering generator. A
 * hit, with the data's chance, moves one piece from the character's tile into the backpack as the
 * item of that resource — where the tile still holds a piece and the backpack has room, so never
 * more than lies on the tile —; a miss changes neither (D-66). A tile gathered to 0 pieces keeps
 * the key of its resource.
 */
function finishGathering(
  state: Gathering,
  resource: ResourceId,
  patrol: boolean,
): Gathering {
  const draw = patrol
    ? { state: state.gatherRandom, value: 0 }
    : nextRandom(state.gatherRandom);
  const { character } = state;
  const here = tileAt(state.tiles, character.at);
  const pieces = here?.revealed ? (here.stock[resource] ?? 0) : 0;
  const hit =
    patrol ||
    draw.value <
      BALANCE.gatherChance + skillBonus(character.skills, "gatherChance");
  if (
    !hit ||
    pieces <= 0 ||
    backpackCount(character.backpack) >= backpackCap(character)
  )
    return { ...state, gatherRandom: draw.state };
  // The item of a resource is the item of the same identifier (items.ts).
  const item: ItemId = resource;
  const amount = Math.min(
    pieces,
    backpackCap(character) - backpackCount(character.backpack),
    patrol ? PATROL_LIMIT : 1 + skillBonus(character.skills, "gatherAmount"),
  );
  return {
    tiles: state.tiles.map((tile) =>
      tile === here
        ? { ...tile, stock: { ...tile.stock, [resource]: pieces - amount } }
        : tile,
    ),
    character: {
      ...character,
      backpack: {
        ...character.backpack,
        [item]: character.backpack[item] + amount,
      },
    },
    gatherRandom: draw.state,
  };
}

/** The backpack with `count` pieces of `item` taken out. */
function without(backpack: Backpack, item: ItemId, count: number): Backpack {
  return { ...backpack, [item]: backpack[item] - count };
}

/** What the end of an action of the character on the campfire or the backpack changes. */
type Landing = Pick<
  MapRun,
  | "character"
  | "body"
  | "natureEnergy"
  | "wrap"
  | "campfires"
  | "burningItems"
  | "pieceRandom"
>;

/**
 * The end of crafting, lighting, feeding or eating, step 5 of D-71: its effect takes hold and the
 * pieces it uses leave the backpack, together. The pieces are those the data marks for the use,
 * chosen by `itemFor`. Crafting puts an unlit campfire on the character's tile; lighting gives the
 * campfire there its minutes of burning; lighting an item puts one piece of it burning on the
 * tile; feeding adds the fuel's minutes to the campfire there, whatever its minutes left, 0
 * included (D-69, D-71); eating adds the food's satiety, not above the starting satiety (D-59);
 * „Wytwórz” takes the recipe's pieces of its target and puts one piece of the target in as the last of
 * the backpack, needing no room, as the recipe uses at least one piece, and where the target is kept
 * piece by piece draws its numbers from the generator of pieces with the skills the map run started
 * with (D-470, D-473); „Opatrz” takes one piece of its target and raises
 * health by the target's healing, not above full health (D-145); „Załóż” moves one piece of its
 * target, the first of its kind, from the backpack into the slot it fits and the piece the slot held
 * into the backpack as the last (D-458, D-474); „Napraw” takes the piece the mark of repair of its target's row names and lowers the count
 * of blows of the target's kind by the blows the mark gives back (D-145); „Otul” gives the Otulina
 * `castWrap` gives, a new one (D-58); „Odnów” gives back blows of wear to the piece of its target in
 * the main hand, as `renewed` gives (D-145, D-451). Where what the action needs is
 * no longer there, nothing changes — health full at the end of „Opatrz” included. The health „Opatrz” gives back is the target's healing with the bought
 * ranks of its tree (`healingOf`, D-145).
 */
function landUse(state: Landing, action: Action): Landing {
  const { character } = state;
  const at = character.at;
  const here = state.campfires.find((campfire) => sameHex(campfire.at, at));
  const backpack = character.backpack;
  const using = (item: ItemId, count: number) => ({
    ...character,
    backpack: without(backpack, item, count),
  });
  switch (action.kind) {
    case "craftCampfire": {
      const { item, count } = CAMPFIRE.craft;
      if (here || backpack[item] < count) return state;
      return {
        ...state,
        character: using(item, count),
        campfires: [...state.campfires, { at: { ...at }, minutesLeft: 0 }],
      };
    }
    case "lightCampfire": {
      const { item } = CAMPFIRE.light;
      const count = campfireLightCount(character.skills);
      if (!here || here.minutesLeft > 0 || backpack[item] < count) return state;
      return {
        ...state,
        character: using(item, count),
        campfires: state.campfires.map((campfire) =>
          campfire === here
            ? { ...campfire, minutesLeft: CAMPFIRE.burnMinutes }
            : campfire,
        ),
      };
    }
    case "lightItem": {
      const item = itemFor(backpack, "lightable");
      const lightable = item && ITEMS[item].lightable;
      if (!item || !lightable) return state;
      return {
        ...state,
        character: using(item, 1),
        burningItems: [
          ...state.burningItems,
          { item, at: { ...at }, minutesLeft: lightable.burnMinutes },
        ],
      };
    }
    case "feedCampfire": {
      const item = itemFor(backpack, "fuel");
      const fuel = item && ITEMS[item].fuel;
      if (!here || !item || !fuel) return state;
      return {
        ...state,
        character: using(item, 1),
        campfires: state.campfires.map((campfire) =>
          campfire === here
            ? {
                ...campfire,
                minutesLeft:
                  campfire.minutesLeft +
                  fuel.burnMinutes +
                  skillBonus(character.skills, "fuel"),
              }
            : campfire,
        ),
      };
    }
    case "eat": {
      const item = itemFor(backpack, "food");
      const food = item && ITEMS[item].food;
      if (!item || !food) return state;
      return {
        ...state,
        character: using(item, 1),
        body: eatenBody(state.body, food.satiety),
      };
    }
    case "craft": {
      const recipe = ITEMS[action.item].recipe;
      if (!recipe || recipe.uses.some((use) => backpack[use.item] < use.count))
        return state;
      const crafted = recipe.uses.reduce(
        (kept, use) => without(kept, use.item, use.count),
        backpack,
      );
      const made = madeInBackpack(
        crafted,
        character.backpackPieces,
        action.item,
        character.skills,
        state.pieceRandom,
      );
      return {
        ...state,
        character: {
          ...character,
          backpack: made.backpack,
          backpackPieces: made.backpackPieces,
        },
        pieceRandom: made.state,
      };
    }
    case "equip": {
      const put = equipped(character, action.item);
      if (put === null) return state;
      return { ...state, character: { ...character, ...put } };
    }
    case "repair": {
      const mended = repaired(character, action.item);
      if (mended === null) return state;
      return { ...state, character: { ...character, ...mended } };
    }
    case "tend": {
      const healing = ITEMS[action.item].healing;
      if (
        !healing ||
        backpack[action.item] < 1 ||
        state.body.health >= BALANCE.body.startHealth
      )
        return state;
      return {
        ...state,
        character: using(action.item, 1),
        body: tendedBody(state.body, healingOf(character.skills, action.item)),
      };
    }
    case "wrap":
      return { ...state, wrap: castWrap(character.skills) };
    case "renew": {
      const renewal = renewed(character, action.item);
      return renewal === null ? state : { ...state, character: renewal };
    }
    default:
      return state;
  }
}

/**
 * The end of an action on the campfire or the backpack, as `landUse` gives it, with a spell's price
 * in nature energy taken together with its pieces where its effect takes hold. Where the energy no
 * longer reaches the price, or the effect does not take hold, nothing changes and nothing is paid.
 */
function finishUse(state: Landing, action: Action): Landing {
  const cost = natureEnergyCost(action, state.character.skills);
  if (state.natureEnergy < cost) return state;
  const landed = landUse(state, action);
  if (landed === state || cost === 0) return landed;
  return {
    ...landed,
    natureEnergy: paidNatureEnergy(landed.natureEnergy, cost),
  };
}

/**
 * A new map run at minute 0: the layout drawn from the seed, the first activity chosen, the generator
 * of pieces started from the seed (D-22), and no Otulina (D-58). The character carries the given traits, or those
 * of a new character, the entry equipment and a copy of the given pieces of its backpack, none where
 * none are given, and holds a copy of the given gear, the empty gear where none is given, a copy of the
 * pieces the gear holds, none where none are given (D-469), and a copy of the given counts of blows
 * its weapons have lost, a new character's where none are given (D-145).
 */
export function newMapRun(
  map: MapDef,
  seed: number,
  program: Program,
  ids: { mapId: MapId; characterId: CharacterId },
  traits: Traits = newTraits(),
  skills: CharacterSkills = {},
  backpack: Backpack = newBackpack(),
  gear: Gear = newGear(),
  wear: Wear = newWear(),
  backpackPieces: readonly Piece[] = [],
  gearPieces: GearPieces = newGearPieces(),
): { run: MapRun; events: GameEvent[] } {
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
    body: startingBody(),
    natureEnergy: startingNatureEnergy(),
    wrap: null,
    campfires: [],
    burningItems: [],
    wanderRandom: streamState(seed, "wander"),
    gatherRandom: streamState(seed, "gather"),
    pieceRandom: streamState(seed, "piece"),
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

/**
 * Whether the map run has ended: the character died or the map run completed. `purchaseOpen` in
 * skills.ts writes the same test out, since this module imports that one; a new kind of end goes
 * into both.
 */
export function mapRunEnded(run: MapRun): boolean {
  return run.death !== null || run.completion !== null;
}

/** The solving requirements of a map, in the order the condition is written (D-133). */
export type SolvingRequirementKind =
  "streak" | "defeatedAttacks" | "backpackItem";

/** What a requirement says of the map run: its count, the number the map requires, and whether it is met. */
type RequirementCount = {
  /** The map run's count: its current streak, its beaten attacks or the pieces in its backpack. */
  count: number;
  /** The number the map's solving condition requires. */
  required: number;
  met: boolean;
};

/**
 * One requirement of a map's solving condition, with the map run's count of it. The requirement of
 * pieces names its item.
 */
export type SolvingRequirement =
  | ({ kind: "streak" | "defeatedAttacks" } & RequirementCount)
  | ({ kind: "backpackItem"; item: ItemId } & RequirementCount);

/**
 * Each requirement present in the map's solving condition, streak first, beaten attacks second and
 * the pieces of an item in the backpack third, with the map run's count of it. The pieces counted are
 * those in the backpack as it stands, a piece in the gear counting for none (D-136, D-455). A
 * requirement the map's data leaves out is not given. It reads the map run as it stands, also after
 * its end. Inputs stay unchanged.
 */
export function solvingRequirements(
  run: MapRun,
  map: MapDef,
): SolvingRequirement[] {
  const { streak, defeatedAttacks, backpackItem } = map.solving;
  const requirements: SolvingRequirement[] = [];
  if (streak !== undefined)
    requirements.push({
      kind: "streak",
      count: run.streak,
      required: streak,
      met: run.streak >= streak,
    });
  if (defeatedAttacks !== undefined)
    requirements.push({
      kind: "defeatedAttacks",
      count: run.defeatedAttacks,
      required: defeatedAttacks,
      met: run.defeatedAttacks >= defeatedAttacks,
    });
  if (backpackItem !== undefined) {
    const pieces = run.character.backpack[backpackItem.item];
    requirements.push({
      kind: "backpackItem",
      item: backpackItem.item,
      count: pieces,
      required: backpackItem.count,
      met: pieces >= backpackItem.count,
    });
  }
  return requirements;
}

/**
 * Whether the map run meets every solving requirement the map data defines.
 */
export function meetsSolving(run: MapRun, map: MapDef): boolean {
  return solvingRequirements(run, map).every((requirement) => requirement.met);
}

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
 * The events of the campfires that went out in one world step: each campfire whose minutes of
 * burning fell from above zero to zero. `worldMinute` maps the campfires one to one and in order,
 * so the campfires before and after the step pair by position.
 */
function extinguishedEvents(
  before: Campfire[],
  after: Campfire[],
  minute: number,
): GameEvent[] {
  return after.flatMap((campfire, i): GameEvent[] =>
    before[i].minutesLeft > 0 && campfire.minutesLeft === 0
      ? [{ kind: "campfireExtinguished", minute, at: { ...campfire.at } }]
      : [],
  );
}

/**
 * One game minute, in the order of D-71, up to the pick. First the body, warmed by what burns on
 * its tile and by Otulina, which passes its minute there (`wrapMinute`), and the nature energy
 * regained after satiety has fallen; where the character dies, the
 * step stops there: what burns and the tiles stay as they
 * stood, the current activity too, giving no finish, and no program rule is picked. Otherwise what
 * burns loses a minute and the tiles renew their stock; then, when the current activity ends in
 * this minute, its finish applies. Combat minutes skip the body, the nature energy and Otulina included, and
 * the ordinary action, advancing only the world and streak here. `finishMinute` must follow to resolve combat, completion,
 * attacks and the ordinary pick. Where the step takes a streak above zero to zero, its events begin
 * with the loss of the streak, in the minute of a death too, ahead of the death. A campfire whose
 * minutes of burning run out in the world's step gives its event after the loss, ahead of the
 * finished activity; the minute of a death passes no world, so it gives none. A map run that
 * has ended passes no minute. Inputs stay unchanged.
 */
export function minuteBeforePick(run: MapRun, map: MapDef): MinuteBeforePick {
  if (mapRunEnded(run)) return { run, events: [], picks: false };
  const minute = run.minute + 1;
  if (run.activeCombat) {
    const world = worldMinute(run, map, minute);
    return {
      run: { ...run, minute, streak: run.streak + 1, ...world },
      events: extinguishedEvents(run.campfires, world.campfires, minute),
      picks: false,
    };
  }
  // Otulina warms with what burns on the tile and passes its minute in the body's step (D-71).
  const { warmth, wrap } = wrapMinute(run);
  const lived = bodyMinute(
    run.body,
    warmthAt(run, run.character.at) + warmth,
    map,
    BALANCE.body.healthRegain +
      skillBonus(run.character.skills, "healthRegain"),
  );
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
        body: lived.body,
        natureEnergy,
        wrap,
        streak: streakAfter(run.streak, lived.lostHealth),
        death: { minute, cause },
      },
      events: [
        ...streakLossEvents(run.streak, lived.healthLoss, minute),
        { kind: "characterDied", minute, cause },
      ],
      picks: false,
    };
  }
  const body = lived.body;
  const streak = streakAfter(run.streak, lived.lostHealth);
  const lossEvents = streakLossEvents(run.streak, lived.healthLoss, minute);
  const world = worldMinute(run, map, minute);
  const worldEvents = extinguishedEvents(
    run.campfires,
    world.campfires,
    minute,
  );
  // `<` rather than `!==`: an activity of 0 minutes from faulty data finishes in the next minute
  // instead of never; for every duration of 1 minute or more the two are the same.
  if (!run.current || minute < run.current.endMinute)
    return {
      run: { ...run, minute, body, natureEnergy, wrap, streak, ...world },
      events: [...lossEvents, ...worldEvents],
      picks: false,
    };

  const finished = run.current;
  const events: GameEvent[] = [
    ...lossEvents,
    ...worldEvents,
    { kind: "activityFinished", minute, activity: finished.activity },
  ];
  let tiles = world.tiles;
  let character = run.character;
  let gatherRandom = run.gatherRandom;
  let practice = run.practice;
  let landed: Landing = {
    character,
    body,
    natureEnergy,
    wrap,
    campfires: world.campfires,
    burningItems: world.burningItems,
    pieceRandom: run.pieceRandom,
  };

  if (finished.activity.kind === "rule") {
    const action = finished.activity.action;
    if (action.kind === "gather" || action.kind === "patrol") {
      const gathered = finishGathering(
        { tiles, character, gatherRandom },
        action.resource,
        action.kind === "patrol",
      );
      if (gathered.character !== character)
        practice = practiced(practice, action.kind);
      ({ tiles, character, gatherRandom } = gathered);
    } else if (action.kind === "explore") {
      const at = run.character.at;
      const here = tileAt(world.tiles, at);
      if (here && !here.revealed) {
        const targets =
          skillBonus(character.skills, "scout") > 0
            ? [here, ...neighbours(world.tiles, at)]
            : [here];
        tiles = world.tiles.map((tile) => {
          if (tile.revealed || !targets.includes(tile)) return tile;
          events.push({ kind: "tileRevealed", minute, at: { ...tile.at } });
          return { ...tile, revealed: true };
        });
        practice = practiced(practice, action.kind);
      }
    } else if (action.kind === "sense") {
      // „Wyczuj” pays at its landing whatever it finds, and practises only where it reveals (D-25).
      const cost = natureEnergyCost(action, character.skills);
      if (natureEnergy >= cost) {
        const radius = senseRadius(character.skills);
        const cast = sensed(tiles, character, action.resource, radius, minute);
        tiles = cast.tiles;
        events.push(...cast.events);
        if (cast.events.length > 0) practice = practiced(practice, action.kind);
        const paid = paidNatureEnergy(natureEnergy, cost);
        landed = { ...landed, natureEnergy: paid };
      }
    } else if (finished.stepTo) {
      const to = finished.stepTo;
      character = { ...run.character, at: { ...to } };
      events.push({
        kind: "moved",
        minute,
        from: { ...run.character.at },
        to: { ...to },
      });
    } else {
      const used = finishUse(landed, action);
      if (used !== landed)
        practice = practiced(practice, action.kind, targetItem(action));
      landed = used;
      character = landed.character;
    }
  }

  return {
    run: {
      ...run,
      minute,
      tiles,
      character,
      body: landed.body,
      natureEnergy: landed.natureEnergy,
      wrap: landed.wrap,
      campfires: landed.campfires,
      burningItems: landed.burningItems,
      gatherRandom,
      pieceRandom: landed.pieceRandom,
      practice,
      streak,
    },
    events,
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
  if (mapRunEnded(run)) return { run, events: [] };
  const finished = finishMinute(stepped, map, program);
  return {
    run: finished.run,
    events: [...stepped.events, ...finished.events],
  };
}

/**
 * Finishes an already advanced minute: combat turns, death, completion, attack and ordinary pick.
 * The caller supplies its current repertoire-filtered program after ordinary discoveries.
 * Returned events contain only this phase, not the input phase's events. Inputs stay unchanged.
 */
export function finishMinute(
  stepped: MinuteBeforePick,
  map: MapDef,
  program: Program,
): { run: MapRun; events: GameEvent[] } {
  let run = stepped.run;
  if (mapRunEnded(run)) return { run, events: [] };
  const events: GameEvent[] = [];
  const combat = run.activeCombat;
  let picks = stepped.picks;
  if (combat && run.minute >= combat.resolveMinute) {
    const result = resolveCombat(run, combat.creatureId, program);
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
      ...result.exchanges.map((exchange): GameEvent => ({
        kind: "combatExchange",
        minute: run.minute,
        exchange,
      })),
    );
    events.push({
      kind: "combatEnded",
      minute: run.minute,
      outcome: result.outcome,
    });
    if (result.outcome === "characterDied") {
      run = { ...run, death: { minute: run.minute, cause: "combat" } };
      events.push({
        kind: "characterDied",
        minute: run.minute,
        cause: "combat",
      });
      return { run, events };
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
    return { run, events };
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
    return { run: picked.run, events: [...events, ...picked.events] };
  }
  return { run, events };
}
