import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import {
  CAMP,
  SCENE,
  SCENE_CREATURES,
  SCENE_DUST,
  SCENE_FIGHT,
  SCENE_FIRE,
  SCENE_MAGES,
  SCENE_MOMENTS,
  SCENE_PROPS,
} from "../../dist/browser/sim/data/scene.js";
import {
  SCENE_SNOW,
  SCENE_TREE_PICTURES,
} from "../../dist/browser/sim/data/scene-landscape.js";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  creatureEffect,
  creaturePlace,
} from "../../dist/browser/view/scene-fight.js";
import { endedThing } from "../../dist/browser/view/scene-fight-shown.js";
import {
  sceneDrawing,
  warmthShown,
} from "../../dist/browser/view/scene-picture.js";
import {
  propSide,
  sceneEffect,
} from "../../dist/browser/view/scene-gathering.js";
import { chooseMovement } from "../../dist/browser/view/scene-movement.js";
import { GATHERING_MOVEMENTS } from "../../dist/browser/sim/data/movements-gathering.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { createOverlay } from "../../dist/browser/view/stage-overlay.js";
import {
  endEffectBegins,
  momentBegins,
} from "../../dist/browser/view/scene-moments.js";
import { campDrawing } from "../../dist/browser/view/camp-picture.js";
import { campPictures } from "../../dist/browser/view/camp-canvas.js";
import { CAMP_PICTURE } from "../../dist/browser/sim/data/camp-scene.js";
import { ARCHETYPE_LAYERS } from "../../dist/browser/sim/data/worn-things.js";
import { dressOf, readyFrame } from "../../dist/browser/view/worn-layers.js";
import { decodePng } from "./png-pixels.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";
import { onTile } from "./scene-timeline-fixture.mjs";

const SPRITES = fileURLToPath(
  new URL("../../assets/sprites/", import.meta.url),
);
const SENT = {
  mapId: "forest",
  // The first character a new game creates takes the id 1.
  characterId: 1,
};
const ALWAYS = { kind: "always" };
// The still picture of the forest, written out here and not read from the data of the scene (D-552).
const STILL_PICTURE = "forest-scene.png";

// The places of the scene (D-318) in the pixels of the 336 × 152 frame, as the data of the scene
// holds them (src/browser/sim/data/scene.ts). A place is the left edge and the line the picture
// stands on; the mage's place is its frame's left edge, its feet on the ground line. The mage's frame
// is 64 pixels wide and the old Loop's was 32, so the places of the sticks, the berry bush, the fire
// and the clearing are the old Loop's moved 16 pixels left, which keeps the figure's centre where
// the old Loop had it; the other props' places and the right edge are set otherwise in the data.
const GROUND = 136;
const MAGE_AT_STICKS = 42;
const MAGE_AT_BERRY = 224;
const MAGE_AT_MOSS = 32;
const MAGE_AT_FIBER = 14;
const MAGE_AT_STONE = 63;
const MAGE_AT_MUSHROOM = 191;
const MAGE_AT_HERB = 187;
const MAGE_AT_FIRE = 80;
const CLEARING = 144;
const RIGHT_EDGE = 275;
const COMBAT_KINDS = [
  "strike",
  "throwWeapon",
  "kick",
  "dodge",
  "spark",
  "gust",
  "gale",
  "ember",
  "frost",
];
const NO_UNDERSTANDING_ITEMS = {
  trees: [],
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
  archetypes: [],
};

/** A new game with one character sent into its map, its program explores at once. */
function sent() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({ condition: ALWAYS, action: { kind: "explore" } }),
  ).state;
  return send(createCharacter(program, "Ala").state, SENT, 1760000000000).state;
}

/** The state with some fields of its map run changed; the rest of the game stays as it is. */
function withRun(state, patch) {
  return { ...state, run: { ...state.run, ...patch } };
}

/** An action picked as the current activity from minute 0 to minute 10 of the map run. */
function current(action) {
  return {
    activity: { kind: "rule", ruleId: 1, action },
    startMinute: 0,
    endMinute: 10,
    stepTo: null,
  };
}

/** The sent state doing the action, at the start of the action. */
function doing(action, patch = {}) {
  return withRun(sent(), { current: current(action), ...patch });
}

const goalOf = (state) => sceneDrawing(state).mage.goal;
const doingOf = (state) => sceneDrawing(state).mage.doing;
// What the one place picks for the mage at the place of its doing.
const picked = (state) =>
  chooseMovement(MOVEMENTS, PLAYS, doingOf(state), "place", () => false);
const gathers = (state) =>
  Object.values(GATHERING_MOVEMENTS).includes(picked(state).movement);
const at = (x) => ({ kind: "at", place: { x, y: GROUND } });
// decision: D-720 "At an action done at the campfire the character faces the campfire, and at „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” it faces right once it stands at the right edge"
const AT_THE_FIRE = { ...at(MAGE_AT_FIRE), faces: "right" };
const AT_THE_EDGE = { ...at(RIGHT_EDGE), faces: "right" };
const STAYS = { kind: "stays" };

test("a game without a map run has no scene", () => {
  assert.equal(sceneDrawing(newGame()), null);
});

test("Zbierz walks the mage to the prop of its target, for each resource", () => {
  // decision: D-720 "Resources may share a movement, since the character goes to the prop of the very resource it gathers"
  // decision: D-318 "The character walks to the place its current action leads it to"
  assert.deepEqual(
    goalOf(doing({ kind: "gather", resource: "stick" })),
    at(MAGE_AT_STICKS),
  );
  assert.deepEqual(
    goalOf(doing({ kind: "gather", resource: "berry" })),
    at(MAGE_AT_BERRY),
  );
  assert.deepEqual(
    goalOf(doing({ kind: "gather", resource: "moss" })),
    at(MAGE_AT_MOSS),
  );
  assert.deepEqual(
    goalOf(doing({ kind: "gather", resource: "fiber" })),
    at(MAGE_AT_FIBER),
  );
  assert.deepEqual(
    goalOf(doing({ kind: "gather", resource: "stone" })),
    at(MAGE_AT_STONE),
  );
  assert.deepEqual(
    goalOf(doing({ kind: "gather", resource: "mushroom" })),
    at(MAGE_AT_MUSHROOM),
  );
  assert.deepEqual(
    goalOf(doing({ kind: "gather", resource: "herb" })),
    at(MAGE_AT_HERB),
  );
});

test("Obchód walks the mage to the prop of its target too", () => {
  // decision: D-318 "The character walks to the place its current action leads it to"
  assert.deepEqual(
    goalOf(doing({ kind: "patrol", resource: "stick" })),
    at(MAGE_AT_STICKS),
  );
  assert.deepEqual(
    goalOf(doing({ kind: "patrol", resource: "moss" })),
    at(MAGE_AT_MOSS),
  );
  assert.deepEqual(
    goalOf(doing({ kind: "patrol", resource: "fiber" })),
    at(MAGE_AT_FIBER),
  );
});

test("Wytwórz — ognisko, Zapal — ognisko and Zasil — Patyk walk the mage to the place of the fire", () => {
  // decision: D-318 "The character walks to the place its current action leads it to"
  const actions = [
    { kind: "craftCampfire" },
    { kind: "lightCampfire" },
    { kind: "feedCampfire", item: "stick" },
  ];
  for (const action of actions) {
    assert.deepEqual(goalOf(doing(action)), AT_THE_FIRE, action.kind);
  }
});

test("Zapal — Patyk and Zjedz — Jagoda leave the mage where it stands", () => {
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  const actions = [
    { kind: "lightItem", item: "stick" },
    { kind: "eat", item: "berry" },
  ];
  for (const action of actions) {
    assert.deepEqual(goalOf(doing(action)), STAYS, action.kind);
  }
});

test("Skrzesaj — ognisko walks the mage to the place of the fire, as Zapal — ognisko does", () => {
  // decision: D-318 "The character walks to the place its current action leads it to"
  assert.deepEqual(
    goalOf(doing({ kind: "flintCampfire" })),
    AT_THE_FIRE,
    "flintCampfire",
  );
});

test("Rozbierz — ognisko walks the mage to the place of the fire, while Wielka odnowa and Przywołaj leave it where it stands", () => {
  // decision: D-318 "With „Rozbierz — ognisko” it goes to the place of the campfire too."
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  assert.deepEqual(
    goalOf(doing({ kind: "dismantleCampfire" })),
    AT_THE_FIRE,
    "dismantleCampfire",
  );
  assert.deepEqual(
    goalOf(doing({ kind: "greatRenewal" })),
    STAYS,
    "greatRenewal",
  );
  assert.deepEqual(
    goalOf(doing({ kind: "summon", resource: "berry" })),
    STAYS,
    "summon",
  );
});

test("Skrzesaj — Patyk, Napraw, Naostrz and Załataj leave the mage where it stands, as Zapal — Patyk does", () => {
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  const actions = [
    { kind: "flintItem", item: "stick" },
    { kind: "repair", item: "club" },
    { kind: "sharpen", item: "stoneHatchet" },
    { kind: "patch", item: "fiberTunic" },
  ];
  for (const action of actions) {
    assert.deepEqual(goalOf(doing(action)), STAYS, action.kind);
  }
});

test("Wytwórz and Opatrz with an item as the target leave the mage where it stands", () => {
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  assert.deepEqual(goalOf(doing({ kind: "craft", item: "bandage" })), STAYS);
  assert.deepEqual(goalOf(doing({ kind: "tend", item: "bandage" })), STAYS);
});

test("„Wyrzuć — {rzecz}” leads the mage nowhere: it stays where it stands, as with „Zjedz” and „Wytwórz” with an item as the target", () => {
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  assert.deepEqual(goalOf(doing({ kind: "drop", item: "stick" })), STAYS);
  assert.deepEqual(goalOf(doing({ kind: "drop", item: "bandage" })), STAYS);
});

test("Uderz with the stick, Kopnij and Odskocz leave the mage where it stands", () => {
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  assert.deepEqual(
    goalOf(doing({ kind: "strike", item: "stick" })),
    STAYS,
    "strike",
  );
  assert.deepEqual(goalOf(doing({ kind: "kick" })), STAYS, "kick");
  assert.deepEqual(goalOf(doing({ kind: "dodge" })), STAYS, "dodge");
});

test("Eksploruj, Wędruj, Idź and Idź — ognisko lead the mage to the right edge, always the same place", () => {
  // decision: D-318 "The character walks to the place its current action leads it to"
  const actions = [
    { kind: "explore" },
    { kind: "wander" },
    { kind: "walkTo", resource: "stick" },
    { kind: "walkToCampfire" },
    { kind: "walkToWanderers" },
    { kind: "walkToCamp" },
  ];
  for (const action of actions) {
    assert.deepEqual(goalOf(doing(action)), AT_THE_EDGE, action.kind);
  }
});

test("while waiting, with no rule fitting, the mage goes to the middle of the clearing", () => {
  // decision: D-318 "The character walks to the place its current action leads it to"
  const waiting = withRun(sent(), {
    current: {
      activity: { kind: "wait" },
      startMinute: 0,
      endMinute: 10,
      stepTo: null,
    },
  });
  assert.deepEqual(goalOf(waiting), at(CLEARING));
});

test("in combat, with no current activity, the mage stays where it stands", () => {
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  assert.deepEqual(goalOf(withRun(sent(), { current: null })), STAYS);
});

test("after a death or a completion the mage stays where it stands", () => {
  assert.deepEqual(
    goalOf(
      doing(
        { kind: "gather", resource: "stick" },
        { death: { minute: 4, cause: "cold" } },
      ),
    ),
    STAYS,
  );
  assert.deepEqual(
    goalOf(withRun(sent(), { current: null, completion: { minute: 4 } })),
    STAYS,
  );
});

test("the mage's ready motions come from the data of its archetype, by their columns in the frames pictures of its layers", () => {
  assert.deepEqual(sceneDrawing(sent()).mage.columns, {
    idle: { first: 0, frames: 4 },
    run: { first: 4, frames: 6 },
    death: { first: 10, frames: 6 },
  });
});

test("the frame of the scene is 336 × 152 pixels", () => {
  // decision: D-349 "The scene has two sizes, one and two times its frame of 336 × 152 px"
  assert.equal(SCENE.width, 336);
  assert.equal(SCENE.height, 152);
});

test("a tile that holds four resources has their four props, each at its place", () => {
  // decision: D-316 "The scene shows the prop of a resource only while the character's tile is revealed and holds at least one piece of it"
  const state = onTile(sent(), { stick: 1, berry: 1, moss: 1, fiber: 1 });
  assert.deepEqual(sceneDrawing(state).props, [
    {
      resource: "stick",
      href: "/sprites/sticks.png",
      width: 22,
      height: 14,
      frames: 1,
      x: 80,
      y: 132,
    },
    {
      resource: "berry",
      href: "/sprites/berry-bush.png",
      width: 29,
      height: 27,
      frames: 1,
      x: 252,
      y: 122,
    },
    {
      resource: "moss",
      href: "/sprites/moss.png",
      width: 14,
      height: 12,
      frames: 1,
      x: 39,
      y: 128,
    },
    {
      resource: "fiber",
      href: "/sprites/dry-grass.png",
      width: 18,
      height: 24,
      frames: 1,
      x: 17,
      y: 126,
    },
  ]);
});

test("the props stand the same whatever the mage is doing", () => {
  // decision: D-316 "The scene shows the prop of a resource only while the character's tile is revealed and holds at least one piece of it"
  const stock = { stick: 2, moss: 1 };
  const idle = onTile(withRun(sent(), { current: null }), stock);
  const exploring = onTile(doing({ kind: "explore" }), stock);
  const { props } = sceneDrawing(exploring);
  assert.equal(props.length, 2);
  assert.deepEqual(props, sceneDrawing(idle).props);
});

test("the mage's place at each prop is the one the data give", () => {
  assert.equal(SCENE_PROPS.stick.mageAt, MAGE_AT_STICKS);
  assert.equal(SCENE_PROPS.berry.mageAt, MAGE_AT_BERRY);
  assert.equal(SCENE_PROPS.moss.mageAt, MAGE_AT_MOSS);
  assert.equal(SCENE_PROPS.fiber.mageAt, MAGE_AT_FIBER);
  assert.equal(SCENE_PROPS.stone.mageAt, MAGE_AT_STONE);
  assert.equal(SCENE_PROPS.mushroom.mageAt, MAGE_AT_MUSHROOM);
  assert.equal(SCENE_PROPS.herb.mageAt, MAGE_AT_HERB);
});

test("no campfire on the character's tile: no fire, though a campfire stands elsewhere", () => {
  // decision: D-316 "The campfire stands in the scene only while it stands on the character's tile"
  const state = sent();
  const elsewhere = withRun(state, {
    campfires: [{ at: { q: 99, r: 99 }, minutesLeft: 5 }],
  });
  assert.equal(sceneDrawing(state).fire, null);
  assert.equal(sceneDrawing(elsewhere).fire, null);
});

test("a burning campfire on the character's tile is drawn with its frames, at its place", () => {
  // decision: D-316 "The campfire stands in the scene only while it stands on the character's tile"
  const state = withRun(sent(), {
    campfires: [{ at: sent().run.character.at, minutesLeft: 42 }],
  });
  assert.deepEqual(sceneDrawing(state).fire, {
    href: "/sprites/fire.png",
    width: 32,
    height: 32,
    frames: 4,
    x: 124,
    y: 132,
    burning: true,
  });
});

test("an extinguished campfire on the character's tile is drawn in the same picture, not burning", () => {
  // decision: D-316 "The campfire stands in the scene only while it stands on the character's tile"
  const state = withRun(sent(), {
    campfires: [{ at: sent().run.character.at, minutesLeft: 0 }],
  });
  assert.deepEqual(sceneDrawing(state).fire, {
    href: "/sprites/fire.png",
    width: 32,
    height: 32,
    frames: 4,
    x: 124,
    y: 132,
    burning: false,
  });
});

test("the fire's data hold the place of the fire and the place the mage stands at it", () => {
  assert.equal(SCENE_FIRE.place.x, 124);
  assert.equal(SCENE_FIRE.mageAt, MAGE_AT_FIRE);
});

test("the badge shows the icon of the action, the file of the rule's row, for each action", () => {
  // decision: D-320 "Over the character's head stands a badge"
  // A kind of combat the data no longer hold, as the former strikeWithStick, would leave its action
  // among the ordinary ones the loop below reads.
  for (const kind of COMBAT_KINDS)
    assert.ok(
      Object.hasOwn(ACTIONS, kind),
      `precondition: ${kind} is an action of the data`,
    );
  const ordinary = Object.keys(ACTIONS).filter(
    (kind) => !COMBAT_KINDS.includes(kind),
  );
  // The verbs with a target get one of their own: the stick for „Zapal”, „Zasil”, „Wyrzuć” and „Skrzesaj”, the
  // berry for „Zjedz”, the bandage for „Wytwórz”, „Opatrz” and „Ucisk”, the club for „Załóż”, „Napraw” and „Odnów”,
  // the hatchet for „Naostrz” and the tunic for „Załataj” and „Zaklnij ciepłem”, the club for the other three
  // „Zaklnij”, „Dołóż do pieca” takes the stick and „Przekuj” the sword; „Przywołaj” takes the berry as the food it brings (a resource, not an item); „Ugotuj” and
  // „Ugotuj w garnku” take the soup, a dish the cook cooks, and „Opraw” a carcass; the words of the
  // badge read the target of every action that names one, so each is given the one it names.
  const TARGETS = {
    lightItem: "stick",
    flintItem: "stick",
    feedCampfire: "stick",
    drop: "stick",
    eat: "berry",
    feed: "berry",
    cookDish: "berrySoup",
    cookPot: "berrySoup",
    craft: "bandage",
    tend: "bandage",
    pressure: "bandage",
    equip: "club",
    repair: "club",
    renew: "club",
    sharpen: "stoneHatchet",
    patch: "fiberTunic",
    enchantFlame: "club",
    enchantEmber: "club",
    enchantFrost: "club",
    enchantWarmth: "fiberTunic",
    feedFurnace: "stick",
    reforge: "sword",
    dress: "wolfCarcass",
  };
  for (const kind of ordinary) {
    const action = ["walkTo", "gather", "patrol", "sense"].includes(kind)
      ? { kind, resource: "stick" }
      : kind === "summon"
        ? { kind, resource: "berry" }
        : kind === "chip" || kind === "split"
          ? { kind, resource: "ore" }
          : TARGETS[kind]
            ? { kind, item: TARGETS[kind] }
            : { kind };
    const badge = sceneDrawing(doing(action)).badge;
    assert.deepEqual(
      badge.look,
      { icon: ACTIONS[kind].icon, plate: ACTIONS[kind].plate },
      kind,
    );
  }
  assert.equal(
    sceneDrawing(doing({ kind: "explore" })).badge.look.icon,
    "explore",
  );
  assert.equal(
    sceneDrawing(doing({ kind: "gather", resource: "stick" })).badge.look.icon,
    "gather",
  );
  assert.equal(
    sceneDrawing(doing({ kind: "lightItem", item: "stick" })).badge.look.icon,
    "light-item",
  );
});

test("the badge of „Wytwórz” and „Opatrz” is the icon of the verb, and neither has the movement of a gathering", () => {
  // decision: D-320 "Over the character's head stands a badge"
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  const craft = sceneDrawing(doing({ kind: "craft", item: "bandage" }));
  assert.equal(craft.badge.look.icon, "craft");
  assert.equal(gathers(doing({ kind: "craft", item: "bandage" })), false);
  const tend = sceneDrawing(doing({ kind: "tend", item: "bandage" }));
  assert.equal(tend.badge.look.icon, "tend");
  assert.equal(gathers(doing({ kind: "tend", item: "bandage" })), false);
});

test("the progress is 0 at the start of the action, 0.45 midway with a carry, and 1 at its end", () => {
  // decision: D-320 "Over the character's head stands a badge"
  const start = sceneDrawing(doing({ kind: "gather", resource: "stick" }));
  assert.equal(start.badge.progress, 0);

  const midway = withRun(sent(), {
    current: current({ kind: "gather", resource: "stick" }),
    minute: 4,
  });
  const carried = sceneDrawing({ ...midway, realMsCarry: 500 });
  assert.ok(
    Math.abs(carried.badge.progress - 0.45) < 1e-9,
    `${carried.badge.progress}`,
  );

  const end = withRun(sent(), {
    current: current({ kind: "gather", resource: "stick" }),
    minute: 10,
  });
  assert.equal(sceneDrawing({ ...end, realMsCarry: 0 }).badge.progress, 1);
});

test("no badge while waiting, in combat, after a death and after a completion", () => {
  // decision: D-320 "While the character waits no icon, no words and no bar stand there"
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const waiting = withRun(sent(), {
    current: {
      activity: { kind: "wait" },
      startMinute: 0,
      endMinute: 10,
      stepTo: null,
    },
  });
  assert.equal(sceneDrawing(waiting).badge, null, "waiting");
  assert.equal(
    sceneDrawing(withRun(sent(), { current: null })).badge,
    null,
    "combat",
  );
  assert.equal(
    sceneDrawing(
      doing(
        { kind: "gather", resource: "stick" },
        { death: { minute: 4, cause: "cold" } },
      ),
    ).badge,
    null,
    "death",
  );
  assert.equal(
    sceneDrawing(
      doing(
        { kind: "gather", resource: "stick" },
        { completion: { minute: 4 } },
      ),
    ).badge,
    null,
    "completion",
  );
});

test("the badge stays at a pause and at a stop at a discovery", () => {
  // decision: D-320 "Over the character's head stands a badge"
  const paused = {
    ...doing({ kind: "gather", resource: "stick" }),
    paused: true,
  };
  assert.notEqual(sceneDrawing(paused).badge, null, "pause");
  const discovery = {
    ...paused,
    discovery: NO_UNDERSTANDING_ITEMS,
  };
  assert.notEqual(sceneDrawing(discovery).badge, null, "discovery");
});

test("a running map run is going", () => {
  const state = {
    ...doing({ kind: "explore" }),
    paused: false,
    discovery: null,
  };
  assert.equal(sceneDrawing(state).standing, "going");
});

test("the player's pause stops the scene, which is then greyed", () => {
  // decision: D-322 "While the player's pause holds a map run"
  const state = {
    ...doing({ kind: "explore" }),
    paused: true,
    discovery: null,
  };
  assert.equal(sceneDrawing(state).standing, "paused");
});

test("a loaded map run comes back paused, so it stands as at a pause", () => {
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused"
  // decision: D-322 "While the player's pause holds a map run"
  const running = sent();
  assert.equal(
    running.paused,
    false,
    "precondition: the saved run is not paused",
  );
  // The save stamps the real moment of the save on the state, as the view's store does before it saves.
  const loaded = loadSavedGame(savedGame(withSaveTime(running, 1760000000000)));
  assert.equal(loaded.ok, true, "the saved game loads");
  assert.equal(sceneDrawing(loaded.state).standing, "paused");
});

test("a stop at a discovery stands in colour: the discovery is held with the pause", () => {
  // decision: D-122 "A band in the role `discovery` above the program names what was discovered and the program rule the game wrote, the discoveries of one game minute in one band, with „Wznów”, whose „Wznów” goes on as the „Wznów” of the header does, and it stands until the player goes on, the scene keeping its colours"
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const state = {
    ...doing({ kind: "explore" }),
    paused: true,
    discovery: NO_UNDERSTANDING_ITEMS,
  };
  assert.equal(sceneDrawing(state).standing, "discovery");
});

test("a death stops the scene, the mage then grey", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const state = withRun(sent(), { death: { minute: 4, cause: "cold" } });
  assert.equal(sceneDrawing({ ...state, paused: false }).standing, "dead");
  assert.equal(sceneDrawing({ ...state, paused: true }).standing, "dead");
});

test("a completion stops the scene in colour", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const state = withRun(sent(), { completion: { minute: 4 } });
  assert.equal(sceneDrawing({ ...state, paused: false }).standing, "completed");
  assert.equal(
    sceneDrawing({ ...state, paused: true, discovery: NO_UNDERSTANDING_ITEMS })
      .standing,
    "completed",
  );
});

// invariant: loop2-container-sprites
test("every file the scene's, the camp picture's and the picture band's data name, and the still picture of the forest, stands directly in assets/sprites/ as a .png file", () => {
  // What the picture band's drawing asks for, as it asks: the address of each picture of a team of one at the camp.
  const camp = campDrawing(createCharacter(newGame(), "Ala").state);
  const asked = [camp.background, camp.fire, camp.chest];
  assert.equal(camp.members.length, 1);
  const names = [
    ...asked.map((sprite) => sprite.href.replace(/^\/sprites\//, "")),
    CAMP_PICTURE.ground.picture.file,
    CAMP_PICTURE.fire.full.file,
    CAMP_PICTURE.fire.low.file,
    CAMP_PICTURE.chest.picture.file,
    CAMP_PICTURE.log.picture.file,
    CAMP_PICTURE.signs.picture.file,
    ...campPictures(Object.keys(ARCHETYPE_LAYERS)).map(({ file }) => file),
    CAMP.background.file,
    CAMP.chest.file,
    STILL_PICTURE,
    SCENE_FIRE.picture.file,
    SCENE_FIRE.low.picture.file,
    SCENE_DUST.file,
    SCENE_SNOW.file,
    ...Object.values(SCENE_TREE_PICTURES).map((tree) => tree.file),
    ...Object.values(ARCHETYPE_LAYERS).flatMap(({ body, start, worn }) =>
      [body, ...Object.values(start), ...Object.values(worn)].flatMap(
        ({ frames, parts }) => [frames.file, parts.file],
      ),
    ),
    ...Object.values(SCENE_PROPS).map((prop) => prop.picture.file),
    ...Object.values(SCENE_CREATURES).flatMap((sheets) => [
      sheets.idle.file,
      sheets.run.file,
      sheets.bite.file,
      sheets.death.file,
    ]),
  ];
  assert.ok(names.length > 0);
  for (const name of names) {
    assert.equal(basename(name), name, `${name} is in a subdirectory`);
    assert.match(name, /\.png$/, name);
    assert.ok(
      existsSync(join(SPRITES, name)),
      `${name} is not in assets/sprites/`,
    );
  }
});

test("the cloud of dust comes from the data, with the frame size and the frame count of the files", () => {
  assert.deepEqual(SCENE_DUST, {
    file: "dust.png",
    width: 16,
    height: 16,
    frames: 7,
  });
});

test("the character has the movement of a gathering while it gathers, whichever the target, and at nothing else", () => {
  // decision: D-364 "While the character gathers"
  for (const resource of Object.keys(SCENE_PROPS)) {
    assert.equal(gathers(doing({ kind: "gather", resource })), true, resource);
    assert.equal(gathers(doing({ kind: "patrol", resource })), true, resource);
  }
  for (const action of [
    { kind: "explore" },
    { kind: "eat", item: "berry" },
    { kind: "kick" },
    { kind: "craftCampfire" },
  ])
    assert.equal(gathers(doing(action)), false, action.kind);
  assert.equal(gathers(withRun(sent(), { current: null })), false, "combat");
  assert.equal(
    gathers(
      doing(
        { kind: "gather", resource: "stick" },
        { death: { minute: 3, cause: "cold" } },
      ),
    ),
    false,
    "dead",
  );
  assert.equal(
    gathers(
      doing(
        { kind: "gather", resource: "stick" },
        { completion: { minute: 3 } },
      ),
    ),
    false,
    "completed",
  );
});

test("the drawing carries the doing as its kind, its target and its end, and none while waiting, in combat or after an end", () => {
  const gather = { kind: "gather", resource: "stick" };
  assert.deepEqual(doingOf(doing(gather)), {
    kind: "gather",
    target: "stick",
    endMinute: 10,
  });
  assert.deepEqual(doingOf(doing({ kind: "eat", item: "berry" })), {
    kind: "eat",
    target: "berry",
    endMinute: 10,
  });
  assert.deepEqual(doingOf(doing({ kind: "explore" })), {
    kind: "explore",
    target: null,
    endMinute: 10,
  });
  const waiting = {
    activity: { kind: "wait" },
    startMinute: 0,
    endMinute: 10,
    stepTo: null,
  };
  assert.equal(doingOf(withRun(sent(), { current: waiting })), null);
  assert.equal(doingOf(withRun(sent(), { current: null })), null);
  const death = { death: { minute: 3, cause: "cold" } };
  assert.equal(doingOf(doing(gather, death)), null);
  const completion = { completion: { minute: 3 } };
  assert.equal(doingOf(doing(gather, completion)), null);
});

// --- the effect of the end of a gathering (D-04, D-66, D-317) ---------------------------------------

const STICK = { kind: "gather", resource: "stick" };
const FIBER = { kind: "gather", resource: "fiber" };

/** The state with `count` pieces of the resource carried. */
function carrying(state, item, count) {
  return withRun(state, {
    character: {
      ...state.run.character,
      backpack: { ...state.run.character.backpack, [item]: count },
    },
  });
}

const finished = (action) => ({
  kind: "activityFinished",
  minute: 10,
  activity: { kind: "rule", ruleId: 1, action },
});

/** The effect of a reading that carries `events`, from `before` pieces to `after`, mage at 42. */
function effectOf(resource, before, after, events, mageX = MAGE_AT_STICKS) {
  return sceneEffect(
    carrying(sent(), resource, before),
    carrying(sent(), resource, after),
    events,
    mageX,
  );
}

test("a hit flies the resource's icon from the middle of its prop to the mage's body, 32 right of its frame's edge and 18 over the ground line", () => {
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  // Sticks at 80 × 132, 22 × 14: their middle is 91 and 125. The mage's frame at 42: body 74, line 136.
  assert.deepEqual(effectOf("stick", 0, 1, [finished(STICK)]), {
    kind: "flight",
    look: { icon: "stick" },
    from: { x: 91, y: 125 },
    to: { x: 74, y: 118 },
  });
  // The bush at 252 × 122, 29 × 27: the middle is 266.5 and 108.5; the mage's frame at 224: body 256.
  assert.deepEqual(
    effectOf(
      "berry",
      1,
      2,
      [finished({ kind: "gather", resource: "berry" })],
      224,
    ),
    {
      kind: "flight",
      look: { icon: "berry" },
      from: { x: 266.5, y: 108.5 },
      to: { x: 256, y: 118 },
    },
  );
});

test("a hit flies from the prop also where the mage has not reached it", () => {
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  // The fibre at 17 × 126, 18 × 24: its middle is 26 and 114; the mage still in the clearing, at 144.
  assert.deepEqual(effectOf("fiber", 0, 1, [finished(FIBER)], 144), {
    kind: "flight",
    look: { icon: "fiber" },
    from: { x: 26, y: 114 },
    to: { x: 176, y: 118 },
  });
});

test("„Obchód” flies one icon whatever it brought, and shows nothing when it brought nothing", () => {
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  // decision: D-365 "„Obchód” sends one icon for its whole result"
  const patrol = { kind: "patrol", resource: "moss" };
  const brought = effectOf("moss", 0, 9, [finished(patrol)], 32);
  assert.equal(brought.kind, "flight");
  assert.deepEqual(brought.look, { icon: "moss" });
  assert.equal(effectOf("moss", 4, 4, [finished(patrol)], 32), null);
});

test("a „Zbierz” that put no piece into the backpack puts the cloud of dust at the prop, centred on it with its bottom 2 under its line", () => {
  // decision: D-366 "When „Zbierz” or „Odłup” ends with no piece more in the backpack"
  // Sticks: middle 91, so the 16-wide frame starts at 83; the line is 132, so its bottom is at 134.
  assert.deepEqual(effectOf("stick", 3, 3, [finished(STICK)]), {
    kind: "dust",
    sprite: {
      href: "/sprites/dust.png",
      width: 16,
      height: 16,
      frames: 7,
      x: 83,
      y: 134,
    },
  });
  // The fibre: middle 26, line 126, wherever the mage stands.
  const fibre = effectOf("fiber", 0, 0, [finished(FIBER)], 144);
  assert.equal(fibre.kind, "dust");
  assert.equal(fibre.sprite.x, 18);
  assert.equal(fibre.sprite.y, 128);
});

test("no effect without exactly one end of a gathering, in a reading that has a map run before it", () => {
  // decision: D-367 "The scene shows an effect of the end of a gathering"
  // decision: D-367 "Any other reading starts none"
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  assert.equal(effectOf("stick", 0, 1, []), null, "no end");
  assert.equal(
    effectOf("stick", 0, 1, [finished({ kind: "eat", item: "berry" })]),
    null,
  );
  assert.equal(
    effectOf("stick", 0, 2, [finished(STICK), finished(STICK)]),
    null,
    "two ends are overdue",
  );
  assert.equal(
    effectOf("stick", 0, 1, [
      { kind: "mapRunStarted", seed: 1 },
      finished(STICK),
    ]),
    null,
    "a map run started",
  );
  assert.equal(
    sceneEffect(newGame(), carrying(sent(), "stick", 1), [finished(STICK)], 42),
    null,
    "no map run before",
  );
});

// D-367. A net change of the backpack decides hit or miss, so a reading in which an action that takes
// pieces out of it also ended cannot be read.
test("no effect where an action that takes pieces out of the backpack ended in the same reading", () => {
  // decision: D-367 "The scene shows an effect of the end of a gathering"
  for (const kind of [
    "craftCampfire",
    "lightCampfire",
    "lightItem",
    "feedCampfire",
    "eat",
    "feed",
    "dismantleCampfire",
    "enchantFlame",
    "enchantEmber",
    "enchantFrost",
    "enchantWarmth",
  ])
    assert.equal(
      effectOf("stick", 2, 2, [finished(STICK), finished({ kind })]),
      null,
      kind,
    );
  // The ends of an action that takes none do not hinder it.
  assert.equal(
    effectOf("stick", 2, 3, [finished({ kind: "explore" }), finished(STICK)])
      .kind,
    "flight",
  );
});

// D-367. Catches the four actions of the flint, the sharpening, the patching and the mending left out of the
// actions that take pieces out of the backpack: a stone gathered in the same reading that one of them ends
// in takes a piece out too, so no net change tells a hit.
test("a gathering of a stone that ends in the same reading as „Naostrz”, „Załataj”, „Napraw” or „Skrzesaj” starts no effect", () => {
  // decision: D-367 "The scene shows an effect of the end of a gathering"
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  const STONE = { kind: "gather", resource: "stone" };
  assert.equal(
    effectOf("stone", 2, 3, [finished(STONE)]).kind,
    "flight",
    "the control: a stone alone flies",
  );
  for (const action of [
    { kind: "sharpen", item: "stoneHatchet" },
    { kind: "patch", item: "fiberTunic" },
    { kind: "repair", item: "club" },
    { kind: "flintCampfire" },
    { kind: "flintItem", item: "stick" },
  ])
    assert.equal(
      effectOf("stone", 2, 3, [finished(STONE), finished(action)]),
      null,
      action.kind,
    );
});

// D-367. Catches „Wytwórz” or „Opatrz” treated as a gathering, which would show a flight or a cloud of
// dust at the end of a bandage; both take pieces out of the backpack, so no net change tells a hit.
test("the end of „Wytwórz” or „Opatrz” starts no effect of a gathering, alone or beside one", () => {
  // decision: D-367 "The scene shows an effect of the end of a gathering"
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  const craft = { kind: "craft", item: "bandage" };
  const tend = { kind: "tend", item: "bandage" };
  assert.equal(effectOf("stick", 2, 2, [finished(craft)]), null, "craft alone");
  assert.equal(effectOf("stick", 2, 2, [finished(tend)]), null, "tend alone");
  assert.equal(
    effectOf("stick", 2, 3, [finished(STICK), finished(craft)]),
    null,
    "craft beside a gathering",
  );
  assert.equal(
    effectOf("stick", 2, 3, [finished(STICK), finished(tend)]),
    null,
    "tend beside a gathering",
  );
});

// D-367. Catches „Wyrzuć” left out of the actions that take pieces out of the backpack: it takes one
// piece too, so a gathering that ends with it in the same reading has no net change that tells a hit.
// D-365, D-367. Catches a „Przywołaj” that flies from the mage's place, one that shows a miss, or one that
// is shown beside another gathering in the same reading. The berry bush and the mushroom are the props of the data.
test("the end of „Przywołaj” flies the thing from its prop to the mage, as a gathering of it does, and shows no miss", () => {
  // decision: D-365 "At the end of „Przywołaj” the icon of the thing it brings flies to the mage in the same way, from where it flies at a gathering of that thing."
  // decision: D-367 "„Przywołaj”, „Odłup” and „Rozłup” count here as gatherings, and „Rozbierz — ognisko”, which puts sticks into the backpack, shuts the effect out as an action that takes pieces out of the backpack does."
  const summon = (resource) => ({ kind: "summon", resource });
  // The bush at 252 × 122, 29 × 27, the mage at 224: as in the gathering of the berry.
  assert.deepEqual(effectOf("berry", 1, 2, [finished(summon("berry"))], 224), {
    kind: "flight",
    look: { icon: "berry" },
    from: { x: 266.5, y: 108.5 },
    to: { x: 256, y: 118 },
  });
  // The mushroom at 233 × 132, 16 × 16: its middle is 241 and its top 124; the mage at 191: body 223.
  assert.deepEqual(
    effectOf("mushroom", 0, 1, [finished(summon("mushroom"))], 191),
    {
      kind: "flight",
      look: { icon: "mushroom" },
      from: { x: 241, y: 124 },
      to: { x: 223, y: 118 },
    },
  );
  assert.equal(
    effectOf("berry", 1, 1, [finished(summon("berry"))], 224),
    null,
    "nothing brought, no miss shown",
  );
  assert.equal(
    effectOf("berry", 1, 2, [finished(summon("berry")), finished(STICK)], 224),
    null,
    "beside another gathering",
  );
});

test("the end of „Wyrzuć” beside a gathering starts no effect of it, as the other actions that take pieces out do", () => {
  // decision: D-367 "The scene shows an effect of the end of a gathering"
  // decision: D-367 "Any other reading starts none"
  assert.equal(
    effectOf("stick", 2, 3, [
      finished(STICK),
      finished({ kind: "drop", item: "stick" }),
    ]),
    null,
    "drop beside a gathering",
  );
});

test("the gathering mage faces its prop: the sticks and the bush lie to its right, the moss and the fibre to its left, and each on the other side from across it", () => {
  // decision: D-364 "While the character gathers"
  const facing = (action, mageX = goalOf(doing(action)).place?.x) => {
    const state = doing(action);
    return picked(state).turnsToProp
      ? propSide(doingOf(state).target, mageX)
      : null;
  };
  assert.equal(facing({ kind: "gather", resource: "stick" }), "right");
  assert.equal(facing({ kind: "gather", resource: "berry" }), "right");
  assert.equal(facing({ kind: "patrol", resource: "moss" }), "left");
  assert.equal(facing({ kind: "gather", resource: "moss" }), "left");
  assert.equal(facing({ kind: "gather", resource: "fiber" }), "left");
  assert.equal(facing({ kind: "explore" }), null);
  const across = (resource) => SCENE_PROPS[resource].across.mageAt;
  const patrol = (resource) =>
    facing({ kind: "patrol", resource }, across(resource));
  assert.equal(patrol("stick"), "left");
  assert.equal(patrol("moss"), "right");
});

// Derived from the places of the data, not from its `mageFaces`: the envelope of a standing character is
// columns 20 to 44 of its 64-pixel frame, so its middle is `SCENE.mageMiddle` right of the frame's edge, and a prop
// whose middle is to the right of it lies on the mage's right.
test("each prop's facing is the side its middle lies on, from the places of the data", () => {
  // decision: D-364 "While the character gathers"
  for (const [resource, prop] of Object.entries(SCENE_PROPS)) {
    const propMiddle = prop.place.x + prop.picture.width / 2;
    for (const { mageAt, mageFaces } of [prop, prop.across])
      assert.equal(
        mageFaces,
        propMiddle > mageAt + SCENE.mageMiddle ? "right" : "left",
        resource,
      );
    assert.notEqual(prop.mageFaces, prop.across.mageFaces, resource);
  }
});

// --- the smaller flame, the warmth, the gold and the frost -------------------------------------

const FIRE_AT = () => sent().run.character.at;
const burningWith = (minutesLeft) =>
  sceneDrawing(withRun(sent(), { campfires: [{ at: FIRE_AT(), minutesLeft }] }))
    .fire;

// D-373. Catches a smaller flame that comes at the wrong minute (the last 20 minutes of burning are
// the ones with 20 or fewer left), one an extinguished fire takes, and a burning fire left with the
// full flame.
test("a burning fire draws the smaller flame with 20 minutes of burning left or fewer, and the full flame with more", () => {
  // decision: D-316 "The campfire stands in the scene only while it stands on the character's tile"
  // decision: D-373 "A burning campfire in the scene shows its full flame"
  // decision: D-373 "An extinguished campfire stays as D-316 gives it"
  const FULL = "/sprites/fire.png";
  const SMALL = "/sprites/fire-small.png";
  assert.equal(burningWith(60).href, FULL);
  assert.equal(burningWith(20.5).href, FULL);
  assert.equal(burningWith(20).href, SMALL);
  assert.equal(burningWith(0.5).href, SMALL);
  const out = burningWith(0);
  assert.equal(out.href, FULL, "the extinguished fire stays as it is");
  assert.equal(out.burning, false);
  const small = burningWith(10);
  assert.deepEqual(
    { ...small, href: undefined },
    {
      href: undefined,
      width: 32,
      height: 32,
      frames: 4,
      x: 124,
      y: 132,
      burning: true,
    },
    "the same place, size and frame count as the full flame",
  );
});

// D-373, D-271, D-273. A new file of assets/sprites/ does not change that trust boundary of the part,
// which the permanent refusal test of sprite-file-content holds for every file the builds take; its content
// is checked here as well: it must hold pixels alone and be the full flame's sheet with only pixels of the
// flame changed, on the same stones and logs. Catches a file with a chunk that carries text or a profile,
// a sheet of another size, a colour the full flame's sheet does not have, any change to a stone or a log,
// and a taken pixel of the flame that shows anything but what stands under it.
test("the smaller flame's file holds pixels alone, is the full flame's sheet with only the flame's pixels changed, and has no new colour", () => {
  // decision: D-373 "A burning campfire in the scene shows its full flame"
  // decision: D-271 "A sprite file holds pixels alone"
  // The two reds, the orange and the yellow the flame is drawn in, as the pixels of fire.png hold them.
  const FLAME = ["168,22,20", "226,74,24", "245,147,40", "255,214,92"];
  const full = decodePng("fire.png");
  const small = decodePng("fire-small.png");
  const isFlame = (pixel) => FLAME.includes(pixel.slice(0, 3).join());
  assert.deepEqual(small.types, ["IHDR", "IDAT", "IEND"], "pixels alone");
  assert.deepEqual(
    [small.width, small.height],
    [128, 32],
    "four frames of 32 × 32",
  );
  const colours = new Set(full.pixels.flat().map(String));
  assert.deepEqual(
    small.pixels.flat().filter((pixel) => !colours.has(String(pixel))),
    [],
    "no new colour",
  );
  for (let y = 0; y < 32; y++)
    for (let x = 0; x < 128; x++)
      if (full.pixels[y][x].join() !== small.pixels[y][x].join())
        assert.ok(isFlame(full.pixels[y][x]), `${x},${y} was no flame`);
  // Under the flame the stones, the logs and the pit are one still picture in all eight frames.
  for (let y = 0; y < 32; y++)
    for (let x = 0; x < 32; x++) {
      const under = new Set(
        [full, small].flatMap(({ pixels }) =>
          [0, 32, 64, 96]
            .map((left) => pixels[y][left + x])
            .filter((pixel) => !isFlame(pixel))
            .map(String),
        ),
      );
      assert.ok(under.size <= 1, `${x},${y} shows ${[...under].join(" and ")}`);
    }
  // Each of the four frames loses part of its flame, none all of it.
  const flame = ({ pixels }, frame) =>
    pixels
      .flatMap((row) => row.slice(frame * 32, frame * 32 + 32))
      .filter(isFlame).length;
  for (let frame = 0; frame < 4; frame++) {
    assert.ok(flame(small, frame) > 0, `frame ${frame} still has a flame`);
    assert.ok(
      flame(small, frame) <= flame(full, frame) * 0.7,
      `frame ${frame} is clearly smaller`,
    );
  }
});

const run = (patch) => withRun(sent(), patch);
const lightAt = (patch) => {
  const { warmth, gold } = sceneDrawing(run(patch));
  return [warmth, gold];
};

// D-620. Catches a warmth that is not even in the streak, one that is full at another streak than
// the map asks for (Las 480, Las — głębiej 540), one that goes past it, and a gold before a
// completion or none at one. The required streaks are the maps' own data.
test("the warmth is the streak's share of the required streak, level above it, and the gold is 1 at a completion alone", () => {
  // decision: D-132 "After a completion the screen stays on the state of the game minute of the completion and time stands still for that map run, and „Teraz” reads the map's completion text, in Las „Las rozwiązany” and in Las — głębiej „Las — głębiej rozwiązany”, in the role `positive`, the clock in the header standing at that game minute, such as „Minuta 480”, and the end-of-run window (D-368) opens of itself over the screen, its header included and the menu bar not, under the same completion text as its title, in the role `positive`, and the light of the scene stands in full gold (D-315)"
  // decision: D-620 "Over that light the streak lays a slight warmth that grows evenly to the streak the map's condition asks for, and full warm gold comes only at a completion."
  assert.deepEqual(lightAt({ streak: 0 }), [0, 0]);
  assert.deepEqual(lightAt({ streak: 120 }), [0.25, 0]);
  assert.deepEqual(lightAt({ streak: 480 }), [1, 0]);
  assert.deepEqual(lightAt({ streak: 481 }), [1, 0]);
  assert.deepEqual(lightAt({ streak: 100000 }), [1, 0]);
  assert.deepEqual(
    lightAt({ streak: 480, completion: { minute: 480 } }),
    [1, 1],
  );
  assert.deepEqual(lightAt({ streak: 0, completion: { minute: 1 } }), [0, 1]);
  const deep = "forestDeep";
  assert.deepEqual(lightAt({ mapId: deep, streak: 270 }), [0.5, 0]);
  assert.deepEqual(lightAt({ mapId: deep, streak: 540 }), [1, 0]);
  assert.deepEqual(
    lightAt({ mapId: deep, streak: 540, defeatedAttacks: 1 }),
    [1, 0],
    "a streak that meets only one requirement is no completion",
  );
});

test("the warmth grows evenly in the streak, never down", () => {
  // decision: D-620 "Over that light the streak lays a slight warmth that grows evenly to the streak the map's condition asks for, and full warm gold comes only at a completion."
  let last = -1;
  for (let streak = 0; streak <= 600; streak++) {
    const [warmth] = lightAt({ streak });
    assert.ok(warmth >= last, `streak ${streak}`);
    last = warmth;
  }
  assert.equal(lightAt({ streak: 240 })[0] * 2, lightAt({ streak: 480 })[0]);
});

const frostAt = (temperature) =>
  sceneDrawing(run({ body: { ...sent().run.body, temperature } })).frost;

// D-372. Catches a frost at 37 °C, a first frost of one pixel or one that comes at another
// temperature, a thickness that does not follow the cold evenly from 37 to 35 °C (half, 8 pixels, at
// 36 °C), one that is not whole pixels, one that goes on below 35 °C, and one that shrinks as the body
// cools. A sixteenth of the way to half a pixel is 36.9375 °C.
test("the frost is none at 37 °C, half of 16 pixels at 36 °C and the whole 16 at 35 °C and below", () => {
  // decision: D-372 "The scene shows frost on the edges of its frame"
  assert.equal(frostAt(37), 0);
  assert.equal(frostAt(36.94), 0);
  assert.equal(frostAt(36.93), 2);
  assert.equal(frostAt(36.85), 2);
  assert.equal(frostAt(36.65), 3);
  assert.equal(frostAt(36.5), 4);
  assert.equal(frostAt(36), 8);
  assert.equal(frostAt(35.5), 12);
  assert.equal(frostAt(35), 16);
  assert.equal(frostAt(34.99), 16);
  assert.equal(frostAt(10), 16);
  assert.equal(frostAt(-300), 16);
  let last = -1;
  for (let degrees = 37; degrees >= 34; degrees -= 0.01) {
    const thickness = frostAt(degrees);
    assert.ok(Number.isInteger(thickness), `${degrees}`);
    assert.notEqual(thickness, 1, `${degrees}`);
    assert.ok(thickness >= last, `${degrees}`);
    last = thickness;
  }
});

test("the frost follows the body's temperature and nothing else, the streak included", () => {
  // decision: D-372 "The scene shows frost on the edges of its frame"
  assert.equal(sceneDrawing(run({ streak: 400 })).frost, 0);
  assert.equal(
    sceneDrawing(
      run({ streak: 400, body: { ...sent().run.body, temperature: 36 } }),
    ).frost,
    8,
  );
});

/** The colours the overlay paints on the frame with a frost of `thickness`, as `0xrrggbb`. */
function paintedColours(thickness) {
  const colours = new Set();
  const renderer = {
    setRenderTarget() {},
    render(cover) {
      const { data } = cover.material.map.image;
      for (let at = 0; at < data.length; at += 4)
        if (data[at + 3] === 255)
          colours.add((data[at] << 16) | (data[at + 1] << 8) | data[at + 2]);
    },
  };
  const frost = { fill: 0x010101, outline: 0x020202, crystal: 0x030303 };
  createOverlay(renderer, { frost }).draw({
    strengths: { frost: thickness },
    specks: [],
  });
  return colours;
}

// D-372. Catches a first frost that is the outline alone or the fill alone.
test("the first frost the overlay paints holds both its outline and its fill", () => {
  // decision: D-372 "Its inner edge is ragged, so its thickness is the depth of its deepest teeth, and where there is any frost it starts at two pixels of thickness, the outline together with the fill."
  assert.deepEqual(
    [...paintedColours(frostAt(36.93))].sort((a, b) => a - b),
    [0x010101, 0x020202],
  );
});

/** A warmth shown after a first draw at `shown` (an unplaced first one). */
const SHOWN = (shown, from = null, serial = 1) => ({ shown, from, serial });

// D-620, D-322. Catches a warmth that returns at once, one that returns while time stands, one that
// jumps at a death or a completion, and one that is restarted by a return already running.
test("the warmth shown stands at once at a first draw and where a map run starts, wherever it stood", () => {
  // decision: D-620 "A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs."
  assert.deepEqual(warmthShown(null, 0.4, "going", false), SHOWN(0.4));
  assert.deepEqual(
    warmthShown(SHOWN(0.8), 0, "going", true),
    SHOWN(0, null, 2),
  );
  assert.deepEqual(
    warmthShown(SHOWN(0.8, 0.8), 0, "paused", true),
    SHOWN(0, null, 2),
  );
});

test("while the scene goes on, a fall of the target starts a return from the warmth shown, and a rise only follows", () => {
  // decision: D-620 "A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs."
  assert.deepEqual(
    warmthShown(SHOWN(0.8), 0, "going", false),
    SHOWN(0, 0.8, 2),
  );
  assert.deepEqual(
    warmthShown(SHOWN(0.8), 0.7, "going", false),
    SHOWN(0.7, 0.8, 2),
  );
  assert.deepEqual(
    warmthShown(SHOWN(0.2), 0.3, "going", false),
    SHOWN(0.3, null, 1),
  );
  const same = SHOWN(0.2);
  assert.equal(warmthShown(same, 0.2, "going", false), same, "nothing changed");
  // A return that runs is kept, a rise and a further fall alike: no jump from where it has got to.
  const running = SHOWN(0, 0.8, 2);
  assert.deepEqual(
    warmthShown(running, 0.04, "going", false),
    SHOWN(0.04, 0.8, 2),
  );
  assert.deepEqual(
    warmthShown(SHOWN(0.04, 0.8, 2), 0, "going", false),
    SHOWN(0, 0.8, 2),
  );
});

test("while time stands, in the player's pause and at a discovery, the warmth shown is kept, and the return starts where the scene goes on", () => {
  // decision: D-620 "A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs."
  for (const standing of ["paused", "discovery"]) {
    const held = SHOWN(0.8);
    assert.equal(warmthShown(held, 0, standing, false), held, standing);
    assert.equal(warmthShown(held, 0.9, standing, false), held, standing);
  }
  const held = SHOWN(0.8);
  assert.deepEqual(
    warmthShown(warmthShown(held, 0, "paused", false), 0, "going", false),
    SHOWN(0, 0.8, 2),
  );
});

test("at a death and at a completion the warmth stands at once where the streak puts it, and a return running is dropped", () => {
  // decision: D-620 "A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs."
  assert.deepEqual(
    warmthShown(SHOWN(0.6), 0, "dead", false),
    SHOWN(0, null, 2),
  );
  assert.deepEqual(
    warmthShown(SHOWN(0.8), 1, "completed", false),
    SHOWN(1, null, 2),
  );
  assert.deepEqual(
    warmthShown(SHOWN(0, 0.8, 2), 0, "dead", false),
    SHOWN(0, null, 3),
  );
  const stood = SHOWN(1);
  assert.equal(warmthShown(stood, 1, "completed", false), stood);
});

// --- the three moments in which time stands still (D-322) ---------

const NOTHING = NO_UNDERSTANDING_ITEMS;
/** The state at a stop at a discovery of what `found` lists, the rest of the Understanding empty. */
const discovering = (found) => ({
  ...doing({ kind: "explore" }),
  paused: true,
  discovery: { ...NOTHING, ...found },
});
const dying = (cause) =>
  withRun({ ...sent(), paused: false }, { death: { minute: 4, cause } });
const completing = () =>
  withRun({ ...sent(), paused: false }, { completion: { minute: 4 } });
const momentOf = (state) => sceneDrawing(state).moment;

// Catches a scene that shows an effect of a moment while the map run goes on or the player pauses it.
test("the scene shows a moment only at a discovery, after a death and after a completion", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  assert.equal(momentOf({ ...doing(ACT_EXPLORE), paused: false }), null);
  assert.equal(momentOf({ ...doing(ACT_EXPLORE), paused: true }), null);
  assert.equal(
    momentOf(discovering({ actions: ["explore"] })).kind,
    "discovery",
  );
  assert.equal(momentOf(dying("hunger")).kind, "death");
  assert.equal(momentOf(completing()).kind, "completion");
});

const ACT_EXPLORE = { kind: "explore" };

// D-322. Catches a scene that begins a moment from anything but the events of a
// simulation call: a scene drawn again has none, and the events must be those of its own moment.
test("a moment has just begun where the events of the call carry its discovery, death or completion", () => {
  // decision: D-322 "Where the map run ends in the game minute of a discovery"
  const discovered = { kind: "discovered", minute: 3, ...NOTHING };
  const died = { kind: "characterDied", minute: 3, cause: "cold" };
  const solved = { kind: "mapRunCompleted", minute: 3 };
  const other = { kind: "moved", minute: 3, from: {}, to: {} };
  assert.equal(momentBegins("discovery", [other, discovered]), true);
  assert.equal(momentBegins("dead", [other, died]), true);
  assert.equal(momentBegins("completed", [solved]), true);
  assert.equal(momentBegins("discovery", []), false, "a scene drawn again");
  assert.equal(momentBegins("dead", [discovered, solved]), false);
  assert.equal(momentBegins("completed", [died]), false);
  assert.equal(momentBegins("going", [discovered, died, solved]), false);
  assert.equal(momentBegins("paused", [discovered, died, solved]), false);
});

// D-322. The game view waits for the effect of an end only where the scene plays one.
test("the end effect begins at the game minute of a death or a completion, not at a discovery", () => {
  assert.equal(
    endEffectBegins([{ kind: "characterDied", minute: 1, cause: "cold" }]),
    true,
  );
  assert.equal(endEffectBegins([{ kind: "mapRunCompleted", minute: 1 }]), true);
  assert.equal(
    endEffectBegins([{ kind: "discovered", minute: 1, ...NOTHING }]),
    false,
  );
  assert.equal(endEffectBegins([]), false);
});

// D-322. The icons are the files of the game's data: a discovered action's, a discovered
// item's, the campfire's and a creature's, in the order of the band's text, each on a plaque in a row over the
// clearing centred on the mage's middle, 144 + 32 = 176, the line 56, a step of 22. Catches a plaque for
// a thing with no icon, a missing icon, a row that is not centred and a plaque that comes out of the
// wrong pine: the left half of a row from the left pine, the right half from the right one.
test("a discovery shows the icon of each thing it revealed that has one, in a centred row over the clearing", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const moment = momentOf(
    discovering({
      actions: ["explore", "wander"],
      items: ["stick", "campfire"],
      conditions: ["always"],
      creatures: ["wolf"],
    }),
  );
  const left = { x: 120, y: 50 };
  const right = { x: 265, y: 50 };
  assert.deepEqual(
    moment.plaques.map((p) => [p.look.icon, p.x, p.y, p.from]),
    [
      ["explore", 132, 56, left],
      ["wander", 154, 56, left],
      ["stick", 176, 56, right],
      ["campfire", 198, 56, right],
      ["wolf", 220, 56, right],
    ],
  );
  assert.equal(moment.key, "discovery:" + sent().run.minute);
});

// Catches two plaques of one icon: „Idź” and „Idź — ognisko” share an icon, and so do „Wytwórz” and
// „Wytwórz — ognisko”; one discovery shows each picture once.
test("a discovery shows an icon once, however many of the things it revealed share it", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const moment = momentOf(
    discovering({
      actions: ["walkTo", "walkToCampfire", "craft", "craftCampfire"],
    }),
  );
  assert.deepEqual(
    moment.plaques.map((p) => [p.look.icon, p.x]),
    [
      ["walk-to", 165],
      ["craft", 187],
    ],
  );
});

// Catches a plaque, or a band, for what the data gives no icon: conditions and skill trees
// are named by the band over the program alone (D-122).
test("a discovery of conditions and skill trees alone shows no plaque", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const moment = momentOf(
    discovering({
      conditions: ["always", "temperatureBelow"],
      trees: ["exploration"],
    }),
  );
  assert.equal(moment.kind, "discovery");
  assert.deepEqual(moment.plaques, []);
});

// Catches a creature left without its plaque: the wolf has an icon in the data, so the first attack's
// discovery shows its head on one plaque in the middle of the row, coming from the right pine.
test("a discovery of the wolf alone shows its head on one plaque in the middle of the row", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const moment = momentOf(discovering({ creatures: ["wolf"] }));
  assert.deepEqual(
    moment.plaques.map((p) => [p.look.icon, p.x, p.y, p.from]),
    [["wolf", 176, 56, { x: 265, y: 50 }]],
  );
});

// Catches a meeting with no plaque, the archetype's icon shown twice or ahead of the things found.
test("a meeting shows the icon of the archetype on one plaque after the things it revealed", () => {
  // decision: D-322 "At the discovery of an archetype (D-541) the icon of the archetype comes out on a plaque as the icon of every other thing discovered does"
  const moment = momentOf(
    discovering({ creatures: ["wolf"], archetypes: ["craftsman"] }),
  );
  assert.deepEqual(
    moment.plaques.map((p) => [p.look.icon, p.x]),
    [
      ["wolf", 165],
      ["craftsman", 187],
    ],
  );
});

// Catches a figure that stands for no meeting, outlives the stop or stands at the end of the map run.
test("the drawing holds the met archetype in its starting clothes at the stop of its meeting alone", () => {
  // decision: D-322 "Where the map run ends in that game minute, the scene shows no such figure"
  const meeting = discovering({ archetypes: ["craftsman"] });
  const { met } = sceneDrawing(meeting);
  assert.deepEqual(
    [
      met.dress.layers.map(({ pictures }) => pictures.frames.file),
      met.columns.run.frames,
    ],
    [
      [
        "craftsman-body.png",
        "craftsman-start-legs.png",
        "craftsman-start-torso.png",
        "craftsman-start-head.png",
      ],
      6,
    ],
  );
  assert.equal(sceneDrawing(discovering({ creatures: ["wolf"] })).met, null);
  assert.equal(sceneDrawing({ ...meeting, discovery: null }).met, null);
  assert.equal(
    sceneDrawing(withRun(meeting, { completion: { minute: 4 } })).met,
    null,
  );
});

// Catches a discovery that shows the bandage's icon from anywhere but its row, or the verb's icon
// missing from the plaques of a discovery of „Opatrz”: the verb's icon comes first, the actions before
// the items, each on its own plaque in a centred row.
test("a discovery of „Opatrz” and of the bandage shows the verb's icon and the bandage's, from its row", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const moment = momentOf(
    discovering({ actions: ["tend"], items: ["bandage"] }),
  );
  assert.deepEqual(
    moment.plaques.map((p) => [p.look.icon, p.x]),
    [
      ["tend", 165],
      ["bandage", 187],
    ],
  );
});

// Catches a row that runs out of the frame: eight to a row, the ninth in a second row 22 above the
// first, centred alone.
test("nine plaques stand in two rows, eight and one, each row centred", () => {
  const moment = momentOf(
    discovering({
      actions: [
        "explore",
        "wander",
        "walkTo",
        "gather",
        "craftCampfire",
        "lightCampfire",
        "feedCampfire",
        "eat",
        "kick",
      ],
    }),
  );
  assert.equal(moment.plaques.length, 9);
  assert.deepEqual(
    moment.plaques.map((p) => [p.x, p.y]),
    [
      [99, 56],
      [121, 56],
      [143, 56],
      [165, 56],
      [187, 56],
      [209, 56],
      [231, 56],
      [253, 56],
      [176, 34],
    ],
  );
});

// D-322. Catches a cold layer after a death of hunger or in a fight, which the scene
// does not show, and a death of cold with none.
test("after a death the scene shows the fall, and the cold layer after a death of cold alone", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  assert.deepEqual(momentOf(dying("cold")), {
    kind: "death",
    key: "death:4",
    cold: true,
  });
  assert.equal(momentOf(dying("hunger")).cold, false);
  assert.equal(momentOf(dying("combat")).cold, false);
});

// D-322. Catches plaques of a discovery over a death or a completion in the game minute
// of that discovery: the scene shows the effect of the end alone.
test("a death or a completion in the game minute of a discovery shows the effect of the end alone", () => {
  // decision: D-322 "Where the map run ends in the game minute of a discovery"
  const held = { ...NOTHING, actions: ["explore"] };
  const died = withRun(
    { ...sent(), paused: true, discovery: held },
    { death: { minute: 4, cause: "hunger" } },
  );
  assert.equal(momentOf(died).kind, "death");
  const done = withRun(
    { ...sent(), paused: false, discovery: held },
    { completion: { minute: 4 } },
  );
  assert.equal(momentOf(done).kind, "completion");
});

// D-322, D-271. The specks lie in a part of the frame, not over the whole scene, each a
// whole pixel of the scene on its grid rising by whole pixels, over the snow of the open ground the
// forest picture holds there: a speck that rose over a tree would be a colour on a ground it does not
// stand out from.
test("the specks of a completion rise over a part of the frame, on the scene's grid, over the open snow alone", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  // decision: D-271 "The view may draw without a picture file only what has no drawing of its own"
  const { specks } = momentOf(completing());
  assert.ok(specks.length >= 12, "enough of them to be a shower");
  const frame = decodePng(STILL_PICTURE);
  const luminance = ([r, g, b]) => {
    const linear = (v) => ((v / 255 + 0.055) / 1.055) ** 2.4;
    return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
  };
  for (const { x, y, rise, delay } of specks) {
    for (const value of [x, y, rise, delay / 100])
      assert.ok(Number.isInteger(value), `${x},${y}: a whole number`);
    assert.ok(rise >= 1 && delay >= 0 && delay <= 900);
    for (let row = y - rise; row <= y; row++)
      assert.ok(
        luminance(frame.pixels[row][x]) > 0.5,
        `speck ${x},${y} passes over ${row} where the picture is no snow`,
      );
  }
  const xs = specks.map((speck) => speck.x);
  const tops = specks.map((speck) => speck.y - speck.rise);
  const area =
    ((Math.max(...xs) - Math.min(...xs)) *
      (SCENE.groundLine - Math.min(...tops))) /
    (frame.width * frame.height);
  assert.ok(area < 0.25, "a part of the frame, not the whole scene");
});

// Catches a plaque row that would stand over the character's badge or outside the frame: the places the data
// gives are inside the frame of 336 × 152.
test("the places of the moments in the data lie inside the frame", () => {
  const { centreX, y, step, perRow, rowStep } = SCENE_MOMENTS.discovery;
  assert.equal(centreX, SCENE.clearingX + SCENE.mageMiddle);
  assert.ok(centreX - (perRow / 2) * step > 0);
  assert.ok(centreX + (perRow / 2) * step < SCENE.width);
  assert.ok(y - rowStep > 0, "a second row stands in the frame");
});

// D-322, D-271, D-273. The mage's frames of dying are six of 64 × 64 pixels, laid of the layers of its
// starting clothes, whose files hold pixels alone; in the first the mage stands, taller than wide, in the
// last it lies, wider than tall, and in every one its lowest pixel is the frame's bottom row, the ground
// line, so the fall does not float. Catches a file with a chunk of text or a profile, a frame whose mage
// hangs above the ground and a last frame in which the mage still stands. Where the pixels come from is not
// this test's: the layers are joined from the mage's parts (D-539), and `tests/mage-sprites.test.mjs`
// compares them with what the script joins.
test("the mage's frames of dying are six, on layers of pixels alone, the first standing and the last lying on the ground line", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  // decision: D-271 "A sprite file holds pixels alone"
  const { first, frames } = SCENE_MAGES.elementalMage.death;
  assert.equal(frames, 6);
  const dress = dressOf("elementalMage", null);
  const images = new Map(
    dress.layers.map(({ pictures }) => [
      pictures.frames.file,
      decodePng(pictures.frames.file),
    ]),
  );
  for (const [file, image] of images)
    assert.deepEqual(image.types, ["IHDR", "IDAT", "IEND"], file);
  // A frame as it is laid: the alpha of each pixel, over every layer and depth.
  const laid = (column) => {
    const cells = readyFrame(dress, column, false);
    return (x, y) =>
      cells.some(({ picture, cell }) => {
        const line = Math.floor(cell / picture.frames) * 64 + y;
        const left = (cell % picture.frames) * 64 + x;
        return images.get(picture.file).pixels[line][left][3] > 0;
      });
  };
  const boxes = [];
  for (let frame = 0; frame < 6; frame++) {
    const filled = laid(first + frame);
    let [left, top, right, bottom] = [64, 64, -1, -1];
    for (let y = 0; y < 64; y++)
      for (let x = 0; x < 64; x++)
        if (filled(x, y)) {
          [left, top] = [Math.min(left, x), Math.min(top, y)];
          [right, bottom] = [Math.max(right, x), Math.max(bottom, y)];
        }
    boxes.push({ width: right - left + 1, height: bottom - top + 1, bottom });
  }
  for (const box of boxes) assert.equal(box.bottom, 63, "on the ground line");
  assert.ok(boxes[0].height > boxes[0].width, "the first frame stands");
  assert.ok(boxes[5].width > boxes[5].height, "the last frame lies");
});

// --- the creature that attacks (D-316, D-271, D-317) -----------------------------------------------

const FIGHT_FROM = 181;
const ACTIVE = {
  creatureId: "wolf",
  attackMinute: FIGHT_FROM,
  resolveMinute: FIGHT_FROM + 5,
};
const RESULT = (outcome) => ({ outcome });
const SCENE_WIDTH = 336;
const MAGE_WIDTH = 64;

/** The sent state in the minutes of a combat: no current activity, the combat active. */
const fighting = () =>
  withRun(sent(), {
    current: null,
    minute: FIGHT_FROM,
    activeCombat: ACTIVE,
    lastCombat: { ...ACTIVE, result: null },
  });

/** The state after a combat that had the result given. */
const afterFight = (outcome, patch = {}) =>
  withRun(sent(), {
    minute: FIGHT_FROM + 5,
    activeCombat: null,
    lastCombat: { ...ACTIVE, result: RESULT(outcome) },
    ...patch,
  });

const creatureOf = (state) => sceneDrawing(state).creature;

// D-316. Catches a scene that shows no creature in the minutes of a combat, and a creature drawn from
// files the data does not name or from another size than theirs.
test("through the minutes of a combat the scene draws the wolf, from the files and frames of the data", () => {
  // decision: D-148 "An attacking creature appears in the encounter's text and in the scene"
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right"
  const creature = creatureOf(fighting());
  assert.equal(creature.key, "fight:181");
  assert.deepEqual(
    [creature.idle, creature.run, creature.bite, creature.death],
    [
      { href: "/sprites/wolf-idle.png", width: 64, height: 32, frames: 1 },
      { href: "/sprites/wolf-run.png", width: 64, height: 32, frames: 5 },
      { href: "/sprites/wolf-bite.png", width: 64, height: 32, frames: 5 },
      { href: "/sprites/wolf-death.png", width: 64, height: 32, frames: 4 },
    ],
  );
});

// D-316. Catches a wolf left in the scene after any end of a combat but the mage's death and a
// map run solved in the combat, and one that disappears at those two.
test("the wolf stays after the mage's death in the fight and after a map run solved in a combat, and after no other end", () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone"
  assert.equal(creatureOf(sent()), null, "no combat yet");
  for (const outcome of ["creatureDefeated", "creatureDeparted"])
    assert.equal(creatureOf(afterFight(outcome)), null, outcome);
  const died = afterFight("characterDied", {
    death: { minute: FIGHT_FROM + 5, cause: "combat" },
  });
  assert.equal(creatureOf(died).key, "fight:181");
  const solved = withRun(fighting(), {
    activeCombat: null,
    completion: { minute: FIGHT_FROM + 2 },
  });
  assert.equal(creatureOf(solved).key, "fight:181");
  // A completion after a combat that had a result leaves none, and nor does a death of cold.
  assert.equal(
    creatureOf(afterFight("creatureDefeated", { completion: { minute: 300 } })),
    null,
  );
  assert.equal(
    creatureOf(
      afterFight("creatureDefeated", { death: { minute: 300, cause: "cold" } }),
    ),
    null,
  );
});

// D-316. Catches a wolf on the wrong side, one that overlaps the figure of the mage, leaves a different
// gap from the data's or leaves the picture, at the places of the data of the scene: the props' first
// places, the fire's, the clearing and the right edge. The mage's figure is taken as the data's envelope of
// columns from its frame's left edge, and when it faces left, the mirror of them about the frame's middle,
// so the envelope at the right edge starts 19 columns in. The frame fits on the right only from a place
// of 213 or less, so at the berry bush the wolf stands on the left, as at the right edge.
test("the wolf stands on the right of the mage at each place the data gives but the berry bush and the right edge, and on its left there, the gap of the data from its figure and inside the picture", () => {
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right"
  const { gap, mageFigure } = SCENE_FIGHT;
  const { berry, ...others } = SCENE_PROPS;
  const right = [
    ...Object.values(others).map((prop) => prop.mageAt),
    SCENE_FIRE.mageAt,
    SCENE.clearingX,
  ];
  for (const x of right) {
    const place = creaturePlace(x, MAGE_WIDTH, 64, SCENE_WIDTH);
    assert.equal(place.side, "right", `mage at ${x}`);
    assert.equal(
      place.x,
      x + mageFigure.right + 1 + gap,
      `mage at ${x}: the gap`,
    );
    assert.ok(place.x + 64 <= SCENE_WIDTH, `mage at ${x}: inside the picture`);
  }
  for (const x of [berry.mageAt, SCENE.rightEdgeX]) {
    const place = creaturePlace(x, MAGE_WIDTH, 64, SCENE_WIDTH);
    assert.equal(place.side, "left", `mage at ${x}`);
    assert.equal(
      place.x + 64 + gap,
      x + (MAGE_WIDTH - 1 - mageFigure.right),
      `mage at ${x}: the gap, the figure mirrored`,
    );
    assert.ok(place.x >= 0, `mage at ${x}: inside the picture`);
  }
  const edge = creaturePlace(SCENE.rightEdgeX, MAGE_WIDTH, 64, SCENE_WIDTH);
  const figureLeft = SCENE.rightEdgeX + (MAGE_WIDTH - 1 - mageFigure.right);
  // The middle of the gap lies between the figure and the wolf on either side.
  assert.equal(
    creaturePlace(144, MAGE_WIDTH, 64, SCENE_WIDTH).middle,
    144 + mageFigure.right + 1 + gap / 2,
  );
  assert.equal(edge.middle, figureLeft - gap / 2);
});

const ATTACKED = { kind: "attacked", minute: FIGHT_FROM, creature: "wolf" };
const ENDED = (outcome) => ({
  kind: "combatEnded",
  minute: FIGHT_FROM + 5,
  outcome,
});

// D-317, D-316. Catches an effect that is not made at the attack, a run in that carries the wrong
// fight, a run in of a creature whose combat has ended and that only stands, and a reading with no
// previous reading, a map run started or several ends that shows one.
test("the wolf runs in at the reading whose events carry its attack, and at none else", () => {
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right, and it runs in from the edge of the frame on the side it stands on, the character turning toward it."
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  const before = sent();
  const effect = creatureEffect(
    before,
    fighting(),
    [ATTACKED],
    144,
    MAGE_WIDTH,
    SCENE_WIDTH,
  );
  assert.deepEqual(effect, { kind: "creatureIn", key: "fight:181" });
  const none = (events, from = before, to = fighting()) =>
    creatureEffect(from, to, events, 144, MAGE_WIDTH, SCENE_WIDTH);
  assert.equal(none([]), null, "no event of a fight");
  assert.equal(none([ATTACKED, ENDED("creatureDefeated")]), null, "overdue");
  assert.equal(
    none([{ kind: "mapRunStarted", seed: 1 }, ATTACKED]),
    null,
    "a map run started",
  );
  assert.equal(
    none([ATTACKED], { ...before, run: null }),
    null,
    "no run before",
  );
  const died = afterFight("characterDied", {
    death: { minute: FIGHT_FROM + 5, cause: "combat" },
  });
  assert.equal(
    none([ATTACKED], before, died),
    null,
    "the combat is over, the creature only stands",
  );
});

// D-317, D-316. Catches an end that shows the wrong effect, one made for a defeat, whose fall was in
// the last turn, or for the mage's death, a departure with the wrong creature, place or way of going, and
// one for a reading whose previous state held no combat.
test("a wolf that departs carries its place and whether it is blown off, and a defeat or the mage's death shows no effect", () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone"
  const was = fighting();
  const run = (outcome, mageX = 144) =>
    creatureEffect(was, afterFight(outcome), [ENDED(outcome)], mageX, 64, 336);
  for (const [outcome, blown] of [
    ["creatureDeparted", false],
    ["characterFled", true],
  ]) {
    const { kind, creature, place, blown: off } = run(outcome);
    assert.deepEqual(
      [kind, creature, place.side, place.x, off],
      ["creatureLeaves", "wolf", "right", 203, blown],
    );
  }
  // At the right edge the wolf stands on the left of the mage.
  const { place } = run("creatureDeparted", 275);
  assert.deepEqual([place.side, place.x], ["left", 216]);
  assert.equal(run("creatureDefeated"), null, "the defeat");
  assert.equal(run("characterDied"), null, "the mage's death");
  assert.equal(
    creatureEffect(
      sent(),
      afterFight("creatureDeparted"),
      [ENDED("creatureDeparted")],
      144,
      64,
      336,
    ),
    null,
    "no combat before",
  );
});

const BEAR_FIGHT = {
  creatureId: "bear",
  attackMinute: FIGHT_FROM,
  resolveMinute: FIGHT_FROM + 5,
};

/** The state in the minutes of a combat with the bear. */
const fightingTheBear = () =>
  withRun(sent(), {
    current: null,
    minute: FIGHT_FROM,
    activeCombat: BEAR_FIGHT,
    lastCombat: { ...BEAR_FIGHT, result: null },
  });

// D-316. Catches a creature that floats above the ground line or sinks into it: the rows a creature is
// lowered by are the rows between the bottom of its standing figure and the bottom of its frame, which the
// pixels of its idle sheet give (the wolf's feet are on the bottom row, 32 of 32, the bear's end at row 60
// of 64, measured with `sheet-frames.mjs measure`), so a new sheet or a changed number breaks it.
test("each creature is lowered by the rows its standing figure stops short of the bottom of its frame", () => {
  const lowestRow = (picture) => {
    const image = decodePng(picture.file);
    for (let y = picture.height - 1; y >= 0; y--)
      for (let x = 0; x < picture.width; x++)
        if (image.pixels[y][x][3] > 0) return y + 1;
    throw new Error(`${picture.file} holds no visible pixel`);
  };
  for (const [id, sheets] of Object.entries(SCENE_CREATURES))
    assert.equal(
      SCENE_FIGHT.sink[id],
      sheets.idle.height - lowestRow(sheets.idle),
      id,
    );
  assert.deepEqual(SCENE_FIGHT.sink, { wolf: 0, bear: 4, fox: 16 });
});

// D-316. Catches a creature drawn on the bottom edge of its frame whatever its figure: the drawing carries the
// rows its creature is lowered by, which the scene adds to the ground line, and the wolf is lowered by none.
test("the drawing of the creature in the scene carries the rows it is lowered by, the bear's 4 and the wolf's none", () => {
  assert.equal(creatureOf(fighting()).sink, 0);
  assert.equal(creatureOf(fightingTheBear()).sink, 4);
  assert.deepEqual(
    [
      creatureOf(fightingTheBear()).bite.href,
      creatureOf(fightingTheBear()).idle.height,
    ],
    ["/sprites/bear-bite.png", 64],
  );
});

// D-316, D-317. Catches a creature that lies or runs off on the bottom edge of its frame instead of
// lowered by its rows: the ground line is 136, so the bear stands on 140 and the wolf on 136.
test("the bear that lies beaten or runs off stands on the ground line lowered by its rows, the wolf on the line", () => {
  const place = { side: "right", x: 203, middle: 196 };
  for (const doing of ["fall", "runOff"]) {
    assert.equal(endedThing("bear", place, doing, 0, false).y, 140, doing);
    assert.equal(endedThing("wolf", place, doing, 0, false).y, 136, doing);
  }
});

// D-271, D-273, D-316. The wolf's files hold pixels alone, are the sheets of the data in size, hold only
// fully opaque or fully clear pixels, and each frame has the wolf's feet on its bottom row, the first frame
// of the death sheet standing and the last lying, so the bite, the death and the run do not jump when the
// animation changes. Catches a file with a chunk that carries text or a profile, a sheet of another size, a
// frame cut off the ground and a death sheet that does not end lying. Where the pixels come from is not
// tested: the frames are the game's own drawing (D-271, D-640).
test("the wolf's files hold pixels alone, in frames of 64 × 32 with the feet on the bottom row", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  const frameOf = (image, frame) => {
    let [left, top, right, bottom] = [64, 32, -1, -1];
    for (let y = 0; y < 32; y++)
      for (let x = 0; x < 64; x++) {
        const alpha = image.pixels[y][frame * 64 + x][3];
        assert.ok(alpha === 0 || alpha === 255, "no half-clear pixel");
        if (alpha > 0) {
          [left, top] = [Math.min(left, x), Math.min(top, y)];
          [right, bottom] = [Math.max(right, x), Math.max(bottom, y)];
        }
      }
    return { width: right - left + 1, height: bottom - top + 1, bottom };
  };
  for (const [name, picture] of Object.entries(SCENE_CREATURES.wolf)) {
    const image = decodePng(picture.file);
    assert.deepEqual(
      image.types,
      ["IHDR", "IDAT", "IEND"],
      `${name}: pixels alone`,
    );
    assert.deepEqual(
      [image.width, image.height],
      [64 * picture.frames, 32],
      `${name}: the data's size`,
    );
    for (let frame = 0; frame < picture.frames; frame++)
      assert.equal(frameOf(image, frame).bottom, 31, `${name} frame ${frame}`);
  }
  const death = decodePng(SCENE_CREATURES.wolf.death.file);
  const first = frameOf(death, 0);
  const last = frameOf(death, 3);
  assert.ok(first.height > 25, "the first frame stands");
  assert.ok(last.width > last.height * 2, "the last frame lies");
});

// D-271, D-273, D-389. The picture band's two files hold pixels alone and are the pictures of the data in size: the
// clearing 672 × 48, which at twice its pixels is the widest content of 1344 px and a band of 96 px (D-280,
// D-349, D-389), with no clear pixel, the chest only fully opaque or fully clear pixels (the pack's own).
// Catches a file re-exported with a chunk that carries text or a colour profile, and a file of another size.
// Where the pixels come from is not tested: they are the pack's own pixels, which only the source sheet shows.
test("the picture band's files hold pixels alone, in the size of the data", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  // decision: D-389 "The picture at the top of a window of the tutorial that opens a new part of the game (D-272) is a picture band of the camp, about 96 px high, drawn at twice the pixels of its picture"
  const clearing = decodePng(CAMP.background.file);
  const chest = decodePng(CAMP.chest.file);
  for (const [name, image] of [
    ["the clearing", clearing],
    ["the chest", chest],
  ])
    assert.deepEqual(
      image.types,
      ["IHDR", "IDAT", "IEND"],
      `${name}: pixels alone`,
    );
  assert.deepEqual([clearing.width, clearing.height], [672, 48]);
  assert.deepEqual([chest.width, chest.height], [26, 21]);
  assert.equal(
    clearing.pixels.flat().every((pixel) => pixel[3] === 255),
    true,
    "the clearing has no clear pixel",
  );
  assert.equal(
    chest.pixels.flat().every((pixel) => pixel[3] === 0 || pixel[3] === 255),
    true,
    "the chest has no half-clear pixel",
  );
});
