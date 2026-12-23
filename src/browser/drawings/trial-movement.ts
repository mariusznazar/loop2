/**
 * The trial of the drawings page (D-600, D-710): one movement that imitates no action and uses all a
 * description can say, the play that puts its thing into the hand, and the thing, an oblong whose two
 * ends differ in shape and colour, so that a wrong turn or a wrong mirroring is seen at once. The game
 * holds none of it. Nothing runs when the module is imported.
 */
import type { HeldThing } from "../sim/data/figures.js";
import type { MovementImage } from "../sim/data/movements.js";
import type { Trial } from "./movement-rows.js";

const THING_ID = "trial";

const THING: HeldThing = {
  picture: {
    // From `pictures/` of the page, where the command puts this directory's pictures.
    file: "pictures/trial-thing.png",
    width: 20,
    height: 20,
    frames: 2,
  },
  straight: { cell: 0, grip: { x: 9, y: 5 } },
  slanted: { cell: 1, grip: { x: 6, y: 6 } },
};

/** Legs together, under any torso. */
const STANDING = {
  nearLeg: { drawing: "straight" },
  farLeg: { drawing: "straight" },
} as const satisfies Partial<MovementImage["parts"]>;

const IMAGES: readonly [MovementImage, ...MovementImage[]] = [
  // Stands, the thing upright before it and the far arm hanging.
  {
    beats: 4,
    parts: {
      torso: { drawing: "upright" },
      head: { drawing: "level" },
      nearArm: { drawing: "bent" },
      farArm: { drawing: "straight" },
      ...STANDING,
    },
    things: { near: { drawing: "straight", turns: 2 } },
  },
  // The four postures of the legs in a walk, the thing carried from behind the body to the front.
  {
    parts: {
      torso: { drawing: "leaning" },
      head: { drawing: "level" },
      nearArm: { drawing: "straight", turns: 3 },
      farArm: { drawing: "slanted" },
      nearLeg: { drawing: "ahead" },
      farLeg: { drawing: "behind" },
    },
    things: { near: { drawing: "slanted", turns: 3 } },
  },
  {
    parts: {
      torso: { drawing: "leaning" },
      head: { drawing: "level" },
      nearArm: { drawing: "slanted", turns: 3 },
      farArm: { drawing: "bent" },
      nearLeg: { drawing: "straight" },
      farLeg: { drawing: "bent" },
    },
    things: { near: { drawing: "straight", turns: 3 } },
  },
  {
    parts: {
      torso: { drawing: "leaning" },
      head: { drawing: "level" },
      nearArm: { drawing: "straight" },
      farArm: { drawing: "straight", turns: 3 },
      nearLeg: { drawing: "behind" },
      farLeg: { drawing: "ahead" },
    },
    things: { near: { drawing: "slanted", turns: 1 } },
  },
  {
    parts: {
      torso: { drawing: "leaning" },
      head: { drawing: "level" },
      nearArm: { drawing: "slanted" },
      farArm: { drawing: "slanted", turns: 3 },
      nearLeg: { drawing: "bent" },
      farLeg: { drawing: "straight" },
    },
    things: { near: { drawing: "straight", turns: 1 } },
  },
  // Off the ground, the arm straight up and the thing over the back.
  {
    beats: 2,
    shift: { forward: 3, up: 5 },
    parts: {
      torso: { drawing: "upright" },
      head: { drawing: "raised" },
      nearArm: { drawing: "straight", turns: 2 },
      farArm: { drawing: "slanted", turns: 1 },
      ...STANDING,
    },
    things: { near: { drawing: "slanted", turns: 2 } },
  },
  // The arm comes down before the body, from the brow to level.
  {
    parts: {
      torso: { drawing: "leaning" },
      head: { drawing: "level" },
      nearArm: { drawing: "bent", turns: 1 },
      farArm: { drawing: "straight", turns: 1 },
      ...STANDING,
    },
    things: { near: { drawing: "slanted", turns: 1 } },
  },
  {
    beats: 3,
    parts: {
      torso: { drawing: "leaning" },
      head: { drawing: "level" },
      nearArm: { drawing: "straight", turns: 1 },
      farArm: { drawing: "slanted" },
      ...STANDING,
    },
    things: { near: { drawing: "slanted" } },
  },
  {
    beats: 2,
    parts: {
      torso: { drawing: "leaning" },
      head: { drawing: "bowed" },
      nearArm: { drawing: "straight", turns: 1 },
      farArm: { drawing: "bent" },
      ...STANDING,
    },
    things: { near: { drawing: "straight" } },
  },
  // Crouches with both hands empty.
  {
    beats: 3,
    parts: {
      torso: { drawing: "stooped" },
      head: { drawing: "bowed" },
      nearArm: { drawing: "straight" },
      farArm: { drawing: "slanted" },
      nearLeg: { drawing: "bent" },
      farLeg: { drawing: "bent" },
    },
  },
  // Both hands before the chest, the far arm over the head and before the torso.
  {
    beats: 3,
    order: ["farLeg", "nearLeg", "torso", "head", "farArm", "nearArm"],
    parts: {
      torso: { drawing: "upright" },
      head: { drawing: "bowed" },
      nearArm: { drawing: "folded" },
      farArm: { drawing: "folded" },
      ...STANDING,
    },
    things: { near: { drawing: "slanted", turns: 1 } },
  },
  // Lies on its back, every part turned with the torso, the chin on the chest: the brim of the mage's
  // hat would reach into the ground from a head thrown back.
  {
    beats: 4,
    parts: {
      torso: { drawing: "upright", turns: 1 },
      head: { drawing: "bowed", turns: 1 },
      nearArm: { drawing: "slanted", turns: 1 },
      farArm: { drawing: "straight", turns: 2 },
      nearLeg: { drawing: "straight", turns: 1 },
      farLeg: { drawing: "straight", turns: 1 },
    },
    things: { near: { drawing: "slanted", turns: 1 } },
  },
  {
    beats: 2,
    parts: {
      torso: { drawing: "upright" },
      head: { drawing: "level" },
      nearArm: { drawing: "bent" },
      farArm: { drawing: "bent" },
      ...STANDING,
    },
    things: { near: { drawing: "straight", turns: 2 } },
  },
];

export const TRIAL: Trial = {
  label: "ruch próbny",
  movement: {
    kind: "described",
    images: IMAGES,
    beatMs: 120,
    repeats: false,
    when: "both",
    // The first posture of the walk: both arms, the hand and both ends of the thing are clear of the body.
    still: 1,
    holds: { near: null },
  },
  play: { things: { near: THING_ID } },
  things: { [THING_ID]: THING },
};
