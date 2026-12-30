/**
 * The shapes of a sprite that several files of the scene share: a picture as the view draws it, a
 * sprite placed in the scene, a point of it, how the scene stands, and the making of the first two
 * from the game's data. Pure; nothing runs when the module is imported.
 */
import type { ScenePicture, SceneSpot } from "../sim/data/scene.js";

/** How the scene stands: going, stopped by the player's pause, at a discovery, after a death or after a completion. */
export type SceneStanding =
  "going" | "paused" | "discovery" | "dead" | "completed";

/** A picture as the view draws it: its URL and the size and the frames of one frame. */
export type SceneSprite = {
  href: string;
  width: number;
  height: number;
  frames: number;
  /** Lines of frames, where the picture has more than one. */
  rows?: number;
};

/** A sprite placed in the scene: its left edge and the line it stands on, in the scene's pixels. */
export type ScenePlacedSprite = SceneSprite & { x: number; y: number };

/** A point of the scene, in its pixels. */
export type ScenePoint = { x: number; y: number };

export function spriteOf(picture: ScenePicture): SceneSprite {
  return {
    href: `/sprites/${picture.file}`,
    width: picture.width,
    height: picture.height,
    frames: picture.frames,
    ...(picture.rows !== undefined && { rows: picture.rows }),
  };
}

export function placedOf(
  spot: Pick<SceneSpot, "picture" | "place">,
): ScenePlacedSprite {
  return { ...spriteOf(spot.picture), x: spot.place.x, y: spot.place.y };
}
