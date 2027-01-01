// Those fed on the running scene: what the drawing holds of them, which of
// their two frames shows, where they and the character stand and how they lie among the other things.
// Each scene case lays them on Las (forest), whose entrance
// on column 1 and row 1 is the tile of the character. Every place, file and frame is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { SCENE_FED } from "../../dist/browser/sim/data/scene.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import {
  characterOf,
  doing,
  image,
  sceneOf,
  sent,
  waiting,
  withRun,
} from "./scene-timeline-fixture.mjs";

const HERE = { col: 1, row: 1 };
const ELSEWHERE = { col: 3, row: 3 };

/** Runs `run` with those fed laid on the tile of Las given, the wanderers unless others are named. */
const fedOn = (at, run, people = ["oldMan", "girl"]) =>
  withLaidMap("forest", { fed: { at, people } }, run);

/** The state with those fed at these satieties, in the order of the map. */
const fed = (state, ...satieties) =>
  withRun(state, {
    fed: satieties.map((satiety) => ({ satiety, dish: null })),
  });

const isFed = (thing) =>
  !("layers" in thing) && image(thing)[0].startsWith("fed-");

const fedShown = (shown) => shown.things.filter(isFed).map(image);

test("each of those fed shows its own picture for its own satiety, hungry below 30", () => {
  // decision: D-1097 "Each of them has a picture for fed and one for hungry, which stand in the game's data, and shows the one its own satiety gives, whatever the satiety of the others."
  fedOn(HERE, () => {
    const framesAt = (oldMan, girl) =>
      fedShown(sceneOf(fed(sent(), oldMan, girl)).at(0));
    const frames = (oldMan, girl) => [
      ["fed-log.png", 0],
      ["fed-old-man.png", oldMan],
      ["fed-girl.png", girl],
    ];
    assert.deepEqual(framesAt(100, 30), frames(0, 0));
    assert.deepEqual(framesAt(29, 80), frames(1, 0));
    assert.deepEqual(framesAt(80, 20), frames(0, 1));
    assert.deepEqual(framesAt(0, 29), frames(1, 1));
  });
});

test("the lynxes are drawn without the log, each in the picture its own satiety gives it", () => {
  // decision: D-1097 "Each of them has a picture for fed and one for hungry, which stand in the game's data, and shows the one its own satiety gives, whatever the satiety of the others."
  fedOn(HERE, () => {
    const framesAt = (lynx, kitten) =>
      fedShown(sceneOf(fed(sent(), lynx, kitten)).at(0));
    const frames = (lynx, kitten) => [
      ["fed-lynx.png", lynx],
      ["fed-lynx-kitten.png", kitten],
    ];
    assert.deepEqual(framesAt(100, 30), frames(0, 0));
    assert.deepEqual(framesAt(29, 80), frames(1, 0));
    assert.deepEqual(framesAt(80, 20), frames(0, 1));
    assert.deepEqual(framesAt(0, 29), frames(1, 1));
  }, ["lynx", "lynxKitten"]);
});

/** Runs `run` with these background pictures laid over those the data give the lynxes. */
function withLynxBackgrounds(backgrounds, run) {
  const ofTheData = SCENE_FED.backgrounds.lynxes;
  SCENE_FED.backgrounds.lynxes = backgrounds;
  try {
    run();
  } finally {
    SCENE_FED.backgrounds.lynxes = ofTheData;
  }
}

test("a background picture of two states stands behind its group and turns to the hungry one while anyone of the group is hungry", () => {
  // decision: D-1097 "Each group of those fed has in the game's data background pictures of its own, or none, which stand behind it in the scene, and one with two states has a picture for no one of the group hungry and one for any of them hungry."
  const den = {
    picture: { file: "fed-den.png", width: 50, height: 40, frames: 3 },
    place: { x: 190, y: 130 },
    frames: { fed: 1, hungry: 2 },
  };
  const stones = {
    picture: { file: "fed-stones.png", width: 20, height: 8, frames: 1 },
    place: { x: 200, y: 134 },
  };
  const shownAt = (lynx, kitten) =>
    fedShown(sceneOf(fed(sent(), lynx, kitten)).at(0));
  const shown = (denFrame, lynx, kitten) => [
    ["fed-den.png", denFrame],
    ["fed-stones.png", 0],
    ["fed-lynx.png", lynx],
    ["fed-lynx-kitten.png", kitten],
  ];
  const lynxes = ["lynx", "lynxKitten"];
  withLynxBackgrounds([den, stones], () =>
    fedOn(
      HERE,
      () => {
        assert.deepEqual(shownAt(100, 30), shown(1, 0, 0));
        assert.deepEqual(shownAt(29, 80), shown(2, 1, 0));
        assert.deepEqual(shownAt(80, 20), shown(2, 0, 1));
        assert.deepEqual(shownAt(0, 29), shown(2, 1, 1));
        const [drawnDen] = sceneDrawing(fed(sent(), 80, 80)).fed;
        assert.deepEqual([drawnDen.x, drawnDen.y], [190, 130]);
      },
      lynxes,
    ),
  );
});

test("under reduced motion those fed are the same still pictures", () => {
  fedOn(HERE, () => {
    const state = fed(sent(), 20, 80);
    const still = sceneOf(state, { reducedMotion: true });
    const moving = sceneOf(state);
    assert.deepEqual(fedShown(still.at(0)), fedShown(moving.at(0)));
    assert.deepEqual(fedShown(moving.at(500)), fedShown(moving.at(0)));
    assert.equal(fedShown(still.at(500)).length, 3);
  });
});

test("those fed stand at their places, over the furnace and under the campfire and the character", () => {
  fedOn(HERE, () => {
    const state = fed(sent(), 80, 80);
    const { at } = state.run.character;
    const shown = sceneOf(
      withRun(state, {
        furnace: { at, minutesLeft: 0, emberMinutesLeft: 0 },
        campfires: [{ at, minutesLeft: 42 }],
      }),
    ).at(0);
    assert.deepEqual(
      shown.things
        .filter(isFed)
        .map(({ x, y, grey, mirrored }) => [x, y, grey, mirrored]),
      [
        [192, 136, false, false],
        [196, 136, false, false],
        [220, 136, false, false],
      ],
    );
    const files = shown.things.map((thing) =>
      thing === characterOf(shown) ? "character" : image(thing)[0],
    );
    assert.deepEqual(
      files.filter((file) => file !== "stick.png"),
      [
        "furnace.png",
        "fed-log.png",
        "fed-old-man.png",
        "fed-girl.png",
        "fire.png",
        "character",
      ],
    );
  });
});

test("on another tile than theirs, and on a map without them, the scene draws none of them", () => {
  // decision: D-1097 "The scene shows those fed on a map (D-1090) only while the character stands on their tile"
  fedOn(ELSEWHERE, () => {
    assert.deepEqual(fedShown(sceneOf(fed(sent(), 80, 80)).at(0)), []);
  });
  assert.deepEqual(fedShown(sceneOf(sent()).at(0)), []);
});

const BESIDE = { kind: "at", place: { x: 144, y: 136 }, faces: "right" };
const FEED = { kind: "feed", item: "berry" };

test("on their tile the character waits and feeds beside them, facing them, and works a prop at the prop", () => {
  // decision: D-318 "With „Nakarm” it goes to those fed on the map, and with „Idź — podopieczni” to the right edge of the scene."
  fedOn(HERE, () => {
    const goalOf = (state) => sceneDrawing(fed(state, 80, 80)).mage.goal;
    assert.deepEqual(goalOf(waiting()), BESIDE);
    assert.deepEqual(goalOf(doing(FEED)), BESIDE);
    assert.notDeepEqual(
      goalOf(doing({ kind: "gather", resource: "stick" })),
      BESIDE,
    );
  });
});

test("elsewhere the character stands where it stands without those fed", () => {
  const states = [waiting(), doing(FEED)];
  const without = states.map((state) => sceneDrawing(state).mage.goal);
  fedOn(ELSEWHERE, () => {
    assert.deepEqual(
      states.map((state) => sceneDrawing(fed(state, 80, 80)).mage.goal),
      without,
    );
  });
});

test("a character that comes back from the edge to feed stops beside them and turns to them", () => {
  fedOn(HERE, () => {
    const scene = sceneOf(fed(doing({ kind: "explore" }), 80, 80));
    scene.read(5000, fed(doing(FEED), 80, 80));
    const character = scene.character(20000);
    assert.equal(character.x, 144);
    assert.equal(character.faces, "right");
  });
});
