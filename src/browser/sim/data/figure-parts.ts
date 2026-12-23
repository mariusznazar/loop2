/**
 * The split of a character's figure into parts, the same for every character, so that one description
 * of a movement moves them all: it names a part and one of its drawings, and every figure has a
 * drawing of that name in its own look. Which pixels a drawing holds, and where its points lie, is
 * each figure's own and does not stand here.
 *
 * What holds for every drawing of a part:
 * - It shows the figure facing right; a figure facing left is mirrored whole, its points with it.
 *   Forward is the way the figure faces, and the near side is the one turned to the viewer.
 * - It is drawn whole, with what another part usually covers, and holds no pixel of another part, so
 *   no arm stays painted on the torso.
 * - Its points are whole pixels, each on a pixel the drawing of the bare body fills. Every drawing has
 *   its own: the hand of the bent arm lies elsewhere than the hand of the straight one.
 * - It is moved by whole pixels and turned by quarter turns alone, so its pixels stay equal (D-349).
 *   A turn is the part's own: turning the torso moves the points it carries and turns no part on them.
 *   The names below are of the drawing before a turn; what a turn makes of it stands beside them.
 */

/** A point a part is placed by or carries, by the name a figure gives its pixel under. */
export type PartPoint =
  | "base"
  | "neck"
  | "nearShoulder"
  | "farShoulder"
  | "nearHip"
  | "farHip"
  | "pivot"
  | "hand";

/**
 * How many quarter turns a drawing is turned about the point it is placed by, against the clock on a
 * figure facing right: one turns what hangs down to point forward, two to point up, three to point
 * back. A pixel `x` to the right of that point and `y` below it goes to `y` to the right and `-x` below.
 */
export type QuarterTurns = 0 | 1 | 2 | 3;

type PartKindRow = {
  /** The point that falls on the place the part is given, and about which the part turns. */
  placedBy: PartPoint;
  /** The other points each of its drawings gives: where further parts hang, or a thing is held. */
  carries: readonly PartPoint[];
  /** The common names of its drawings; at most four for a limb, three for the torso and the head. */
  drawings: readonly string[];
};

/** The kinds of parts; the two arms share the names of their drawings, and so do the two legs. */
export const PART_KINDS = {
  /** Placed by its base, the pixel in the middle between the hips. */
  torso: {
    placedBy: "base",
    carries: ["neck", "nearShoulder", "farShoulder", "nearHip", "farHip"],
    drawings: [
      // The back straight up, the neck above the base: standing. Turned once it lies on its back, the
      // neck behind; turned three times it lies on its front, the neck ahead.
      "upright",
      // The back slanted a little forward, the neck and the shoulders two or three pixels ahead of the
      // base: a run, a strike, work in front of the body.
      "leaning",
      // The back bent deep, nearer to level than to upright, the shoulders well ahead of the base and
      // the neck in front of them: work at the ground.
      "stooped",
    ],
  },
  /**
   * Face, hair and beard, placed by the pixel that sits on the torso's neck. The drawings differ by the
   * tilt of the whole head, not by the face alone.
   */
  head: {
    placedBy: "neck",
    carries: [],
    drawings: [
      // The face straight ahead.
      "level",
      // The chin on the chest, the face turned down to the hands or the ground.
      "bowed",
      // The chin up and the back of the head low: looking at the sky, or thrown back by a blow.
      "raised",
    ],
  },
  /**
   * Shoulder to hand with the sleeve, placed by its pivot at the shoulder. `hand` is the middle of the
   * fist, which is drawn closed in every drawing, so that it looks right empty and holding.
   *
   * A held thing is a picture of its own and no part of the arm. Its grip, the pixel it is held by,
   * belongs to the thing and falls on the arm's `hand`, whichever drawing the arm has and however it is
   * turned, so any thing can be put in any hand. The thing lies just behind its arm, so the fist covers
   * the grip.
   */
  arm: {
    placedBy: "pivot",
    carries: ["hand"],
    drawings: [
      // Hangs straight down, the hand under the shoulder. Turned: level ahead, straight up, level back.
      "straight",
      // Straight, half way between down and forward, the hand as far ahead of the shoulder as below it.
      // Turned: up ahead, up behind, down behind. With `straight` it gives the eight ways of a swing.
      "slanted",
      // The upper arm down, the forearm level forward: the hand in front of the waist, at work or
      // carrying. Turned once, the upper arm is level ahead and the forearm up, the hand before the brow.
      "bent",
      // The elbow bent sharply, the forearm back up to the body: the hand in front of the upper chest,
      // just under the chin, for the mouth, a wound or clothes.
      "folded",
    ],
  },
  /** Hip to foot, placed by its pivot at the hip. */
  leg: {
    placedBy: "pivot",
    carries: [],
    drawings: [
      // Straight down, the foot flat under the hip. Turned once it is a kick, the leg level and the toes
      // up; with a lying torso it is turned as the torso is.
      "straight",
      // Straight, set forward, the heel on the ground about half a leg ahead of the hip: the front leg
      // of a step.
      "ahead",
      // Set back, the toes on the ground about half a leg behind the hip, the heel up: the back leg of
      // a step. It is no turn of `ahead`, whose angle is not half of a quarter turn.
      "behind",
      // The thigh level forward and the shin down, the foot flat below the knee: a crouch, a sitting
      // figure, a knee lifted in a step. Turned three times, the thigh is down and the shin level back:
      // kneeling on that knee.
      "bent",
    ],
  },
} as const satisfies Record<string, PartKindRow>;

export type PartKind = keyof typeof PART_KINDS;

/** The common names of the drawings of a kind of part. */
export type PartDrawing<Kind extends PartKind> =
  (typeof PART_KINDS)[Kind]["drawings"][number];

type FigurePartRow = {
  kind: PartKind;
  /** The torso's point the part is placed on; the torso has none, since a movement places it itself. */
  on: (typeof PART_KINDS)["torso"]["carries"][number] | null;
};

/**
 * The six parts, in their usual order from the back to the front: the torso covers the tops of the legs,
 * the beard lies on the torso, and the near hand passes before the face. A movement may order them
 * otherwise where this order does not serve.
 */
export const FIGURE_PARTS = {
  farArm: { kind: "arm", on: "farShoulder" },
  farLeg: { kind: "leg", on: "farHip" },
  nearLeg: { kind: "leg", on: "nearHip" },
  torso: { kind: "torso", on: null },
  head: { kind: "head", on: "neck" },
  nearArm: { kind: "arm", on: "nearShoulder" },
} as const satisfies Record<string, FigurePartRow>;

export type FigurePart = keyof typeof FIGURE_PARTS;
