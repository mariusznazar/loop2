// Those fed on the running scene and on the drawings page: what the drawing holds of them, which of
// their two frames shows, where they and the character stand and how they lie among the other things.
// Each scene case lays them on Las (forest), whose entrance
// on column 1 and row 1 is the tile of the character. Every place, file and frame is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { SCENE_PICTURES } from "../../dist/browser/view/scene-pictures.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import { DRAWINGS_MODULES } from "./drawings-modules.mjs";
import {
  characterOf,
  doing,
  image,
  sceneOf,
  sent,
  waiting,
  withRun,
} from "./scene-timeline-fixture.mjs";

const { drawingsList, GAME_DRAWINGS } = await import(
  new URL("drawings/drawings-list.js", DRAWINGS_MODULES)
);

const HERE = { col: 1, row: 1 };
const ELSEWHERE = { col: 3, row: 3 };

/** Runs `run` with those fed laid on the tile of Las given. */
const fedOn = (at, run) =>
  withLaidMap("forest", { fed: { at, people: ["oldMan", "girl"] } }, run);

/** The state with the old man and the girl at these satieties. */
const fed = (state, oldMan, girl) =>
  withRun(state, {
    fed: [
      { satiety: oldMan, dish: null },
      { satiety: girl, dish: null },
    ],
  });

const isFed = (thing) =>
  !("layers" in thing) && image(thing)[0].startsWith("fed-");

const fedShown = (shown) => shown.things.filter(isFed).map(image);

test("the drawings page lists the log and each of those fed, fed and hungry, at their places of the scene", () => {
  // decision: D-600 "The page shows everything the game's data give the scene to draw"
  const list = drawingsList(GAME_DRAWINGS, []);
  const group = list.find((each) => each.identifier === "fed");
  assert.equal(group?.label, "wędrowcy");
  assert.equal(group.kind, "things");
  assert.deepEqual(
    group.rows.map((row) => {
      const [{ drawing, loads }] = row.cells;
      const [{ frame, x, y }] = drawing.clip.images[0].sprites;
      return [row.label, loads.map(({ href }) => href), frame, x, y];
    }),
    [
      ["pień", ["/sprites/fed-log.png"], 0, 192, 136],
      ["Starzec, najedzony", ["/sprites/fed-old-man.png"], 0, 196, 136],
      ["Starzec, głodny", ["/sprites/fed-old-man.png"], 1, 196, 136],
      ["Dziewczynka, najedzona", ["/sprites/fed-girl.png"], 0, 220, 136],
      ["Dziewczynka, głodna", ["/sprites/fed-girl.png"], 1, 220, 136],
    ],
  );
});

test("every picture the scene loads is on the drawings page", () => {
  // decision: D-600 "The page shows everything the game's data give the scene to draw"
  const listed = new Set(
    drawingsList(GAME_DRAWINGS, []).flatMap((group) =>
      group.rows.flatMap((row) =>
        row.cells.flatMap((cell) => cell.loads.map((load) => load.href)),
      ),
    ),
  );
  assert.deepEqual(
    SCENE_PICTURES.map(({ file }) => `/sprites/${file}`).filter(
      (href) => !listed.has(href),
    ),
    [],
  );
});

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
