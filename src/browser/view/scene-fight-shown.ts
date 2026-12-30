/**
 * What the scene of a map run shows of the fight whose plan the memory keeps, at an instant of it: the
 * answer of the fight at an instant put into the scene's pixels, the creature, its signs and the spells
 * as things and the character as its figure with the halves of a broken weapon (D-316, D-831, D-833). It
 * says where the two sides and the pictures stand; what they show is the frame's to say. It names no
 * creature and no action (D-18). Pure: no page and no clock; nothing runs when the module is imported.
 */
import {
  CREATURE_BOXES,
  type CreatureDoing,
} from "../sim/data/creature-movements.js";
import type { CreatureId } from "../sim/data/creatures.js";
import { SCENE, SCENE_CREATURES, SCENE_FIGHT } from "../sim/data/scene.js";
import { creatureImage, fightFrame } from "./scene-fight-frame.js";
import type { FightEffect, FightFrame } from "./scene-fight-frame.js";
import type { CreaturePlace } from "./scene-fight.js";
import type { Facing, FightPlace, SceneMemory } from "./scene-memory.js";
import { movementImage } from "./scene-movement.js";
import type { MovementData } from "./scene-movement.js";
import type { SceneDrawing } from "./scene-picture.js";
import { spriteOf } from "./scene-sprite.js";
import type { ScenePoint } from "./scene-sprite.js";
import { dressOf } from "./worn-layers.js";
import { EFFECT_MS, onSheet, sceneFigure, thingOf } from "./scene-thing.js";
import type {
  SceneFigure,
  SceneInstant,
  SceneMark,
  SceneThing,
} from "./scene-thing.js";

/** The things of the fight that stand behind the character, from the lowest, and the character. */
export type FightShown = {
  things: SceneThing[];
  character: SceneThing | SceneFigure;
};

/** 1 for what faces right and -1 for what faces left, to turn a way ahead into one across the frame. */
const ahead = (faces: Facing): number => (faces === "right" ? 1 : -1);

const creatureFaces = ({ side }: CreaturePlace): Facing =>
  side === "right" ? "left" : "right";

/** The creature where it stands, or on its way there from the edge of the frame on its side. */
function creatureThing(
  { creature: image, runIn }: Pick<FightFrame, "creature" | "runIn">,
  place: CreaturePlace,
  sink: number,
): SceneThing {
  const { picture, frame, shift } = image;
  const faces = creatureFaces(place);
  const edge = place.side === "right" ? SCENE.width : -picture.width;
  const x = runIn === null ? place.x : edge + (place.x - edge) * runIn;
  return thingOf(
    {
      ...picture,
      x: x + ahead(faces) * shift.forward,
      y: SCENE.groundLine + sink - shift.up,
    },
    { frame, faces, mirrored: faces === "right" },
  );
}

/**
 * The creature of a fight that is over, by the place it stood at: on the last image of its fall, or
 * going off to the edge of the frame it came from, `share` of the way through the time of its effect.
 * It runs off facing that edge, and is blown off to it facing the way it faced in the fight (D-316).
 * Under reduced motion it stands at its place on the still picture of the movement (D-317).
 */
export function endedThing(
  id: CreatureId,
  place: CreaturePlace,
  doing: Extract<CreatureDoing, "fall" | "runOff" | "blownOff">,
  share: number,
  reducedMotion: boolean,
): SceneThing {
  const still = doing === "fall" || reducedMotion;
  const creature = creatureImage(id, doing, still ? null : share * EFFECT_MS);
  // Going off is the run in walked backwards.
  const runIn = still ? null : 1 - share;
  const sink = SCENE_FIGHT.sink[id];
  const thing = creatureThing({ creature, runIn }, place, sink);
  if (doing !== "runOff") return thing;
  return { ...thing, faces: place.side, mirrored: place.side === "right" };
}

/** The creature standing: its middle and height, and the column of a point `along` it from the nose. */
function bodyOf(id: CreatureId, place: CreaturePlace) {
  const { left, right, top, bottom } = CREATURE_BOXES[id];
  const { width } = SCENE_CREATURES[id].idle;
  // The box is of the frame as drawn, which faces left.
  const column = (along: number) => {
    const drawn = left + along * (right - left);
    return place.x + (creatureFaces(place) === "left" ? drawn : width - drawn);
  };
  return { column, middle: column(0.5), height: bottom - top };
}

/** A picture of a spell or a sign, its anchor on `at`; the pictures are drawn with the caster on the left. */
function effectThing<Place>(
  { picture, anchor, cell }: FightEffect<Place>,
  at: ScenePoint,
  faces: Facing,
  mark: SceneMark,
): SceneThing {
  const mirrored = faces === "left";
  const x = at.x - (mirrored ? picture.width - anchor.x : anchor.x);
  const y = at.y - anchor.y + picture.height;
  const sprite = { ...spriteOf(picture), x, y };
  return thingOf(sprite, { frame: cell, faces, mirrored, mark });
}

/** The spell's pictures on the line from where it is cast to the creature, the flash over the other. */
function spellThings(
  { spell }: FightFrame,
  id: CreatureId,
  { x, creature }: FightPlace,
): SceneThing[] {
  if (spell === null) return [];
  const faces = creature.side;
  const { middle, height } = bodyOf(id, creature);
  const { forward, up } = spell.castFrom;
  const from = {
    x: x + SCENE.mageMiddle + ahead(faces) * forward,
    y: SCENE.groundLine - up,
  };
  return [spell.steady, spell.flash].flatMap((effect) => {
    if (effect === null) return [];
    const { way } = effect.place;
    const end = SCENE.groundLine - effect.place.up * height;
    const at = {
      x: from.x + way * (middle - from.x),
      y: from.y + way * (end - from.y),
    };
    return [effectThing(effect, at, faces, "spell")];
  });
}

/**
 * The signs on the creature and those of what it announces, which go where its movement takes it, down
 * with its back and with a part of it that the drawing moves; one at its feet stays on the ground.
 */
function signThings(
  { signs, announcement, creature: { shift, sunk, signShifts } }: FightFrame,
  id: CreatureId,
  { creature }: FightPlace,
): SceneThing[] {
  const { column, height } = bodyOf(id, creature);
  const way = ahead(creatureFaces(creature));
  const all: (FightFrame["announcement"][number] & {
    kind?: FightFrame["signs"][number]["kind"];
  })[] = [...signs, ...announcement];
  return all.map((sign) => {
    const up = Math.max(0, sign.place.up * height - sunk);
    const own = (sign.kind && signShifts[sign.kind]) ?? { forward: 0, up: 0 };
    const at = {
      x: column(sign.place.along) + way * (shift.forward + own.forward),
      y: SCENE.groundLine - up - shift.up - own.up,
    };
    return effectThing(sign, at, creature.side, "sign");
  });
}

/**
 * The character turned to the creature, in the movement of the frame and in the clothes the frame gives
 * it. The halves of a broken weapon
 * and a thrown one are drawn behind the figure, so they never cover its face.
 */
function characterOf(
  { character, worn, pieces }: FightFrame,
  drawing: SceneDrawing,
  { x, creature }: FightPlace,
  since: number,
  instant: SceneInstant,
  data: MovementData,
): SceneThing | SceneFigure {
  const { movement, held, ms } = character;
  const place = { x, y: SCENE.groundLine, faces: creature.side };
  const dress =
    worn === null ? drawing.mage.dress : dressOf(drawing.mage.archetype, worn);
  if (movement.kind === "sheet") {
    const wearer = { ...drawing.mage, dress };
    return onSheet(wearer, movement.sheet, since, instant, place);
  }
  const image = movementImage(movement, ms);
  const { figure } = drawing.mage;
  const shown = sceneFigure(figure, image, held, data.things, place, dress);
  return { ...shown, layers: [...pieces, ...shown.layers] };
}

/**
 * What the scene shows of the fight under way; null where the memory keeps no plan of it. The creature
 * stands at the place the memory keeps, and the pictures stand by that place.
 */
export function fightShown(
  drawing: SceneDrawing,
  memory: SceneMemory,
  instant: SceneInstant,
  data: MovementData,
): FightShown | null {
  const { fight, shown, lastState } = memory;
  const combat = lastState.run?.activeCombat;
  const { creature } = drawing;
  if (!fight?.plan || !combat || creature === null || shown === null)
    return null;
  if (fight.attackMinute !== combat.attackMinute) return null;
  const { place, plan } = fight;
  const id = combat.creatureId;
  const frame = fightFrame(plan, instant.scene, instant.reducedMotion, {
    creature: id,
    figure: drawing.mage.figure,
    faces: place.creature.side,
    data,
  });
  return {
    things: [
      creatureThing(frame, place.creature, creature.sink),
      ...spellThings(frame, id, place),
      ...signThings(frame, id, place),
    ],
    character: characterOf(frame, drawing, place, shown.start, instant, data),
  };
}
