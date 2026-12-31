/**
 * The program rules a character will certainly not carry out on a map (D-1020), judged before the entry by
 * the function the map run judges by, so both give the same reason (D-310). A lack that can pass — of an
 * item, of energy, a condition that does not hold — is none of them. Pure.
 */
import { ACTIONS, type ActionDef } from "./data/actions.js";
import type { ArchetypeId } from "./data/archetypes.js";
import type { ItemId } from "./data/items.js";
import { MAPS, type MapId } from "./data/maps.js";
import { isGonePart } from "./gone-parts.js";
import { sameData } from "./program-lookup.js";
import { targetItem } from "./skills.js";
import { backpackToolKind } from "./tools.js";
import { letsIn } from "./trip.js";
import { suppressedOn } from "./surroundings.js";
import type {
  Action,
  Character,
  GonePart,
  Program,
  ProgramRule,
  Understanding,
} from "./types.js";
import {
  characterReach,
  couldEverDo,
  outsideCondition,
  outsideRule,
  type OutsidePart,
  type Reach,
} from "./understanding.js";

/** An action that lights the same thing, with the item it asks for in the backpack; null for none. */
export type Substitute = { action: Action; needs: ItemId | null };

/**
 * What one line says: a rule group whose condition the character cannot use, or the part of a rule it
 * cannot use, each with its reason; `substitutes` are the lightings that stand in for the action.
 */
export type UnusableLine =
  | { of: "group"; name: string; reason: string }
  | (OutsidePart & { reason: string; substitutes: Substitute[] });

/** The rules of a program a character will not carry out: how many of how many, and the lines about them. */
export type UnusableRules = {
  count: number;
  total: number;
  lines: UnusableLine[];
};

/** Who is judged and where: the archetype and the skills of a character, the map, and its reach there. */
type Judged = {
  archetype: ArchetypeId;
  skills: Character["skills"];
  mapId: MapId;
  reach: Reach;
};

/** The item an action asks for in the backpack on a map: a thing only held there, or a tool it uses (D-560). */
function neededItem(action: Action): ItemId | null {
  return (
    (ACTIONS[action.kind] as ActionDef).needsInBackpack ??
    backpackToolKind(action.kind, targetItem(action))
  );
}

/** The other actions that light what `action` lights, with its target, in the order of the data. */
function otherLightings(action: Action): Action[] {
  const { lights } = ACTIONS[action.kind] as ActionDef;
  if (lights === undefined) return [];
  return (Object.keys(ACTIONS) as Action["kind"][])
    .filter(
      (kind) =>
        kind !== action.kind && (ACTIONS[kind] as ActionDef).lights === lights,
    )
    .map((kind) => ({ ...action, kind }) as Action);
}

/** Every rule of the program the character can carry out on the map, in a rule group it can use. */
function usableRules(program: Program, judged: Judged): ProgramRule[] {
  const { reach, skills } = judged;
  return program.groups
    .filter(
      (group) => outsideCondition(reach, group.condition, skills) === null,
    )
    .flatMap((group) => group.rules)
    .filter((rule) => outsideRule(reach, rule, skills) === null);
}

/**
 * The lightings that stand in for an action another archetype does: those the archetype of the character
 * does on the map, discovered or not, whose item can enter the map. None where the program already holds
 * a rule with one of them that the character can carry out.
 */
function substitutesOf(
  action: Action | GonePart,
  usable: readonly ProgramRule[],
  { archetype, mapId }: Judged,
): Substitute[] {
  if (isGonePart(action)) return [];
  const open = otherLightings(action)
    .filter((other) => couldEverDo(other, archetype, mapId))
    .map((other) => ({ action: other, needs: neededItem(other) }))
    .filter(({ needs }) => needs === null || letsIn(MAPS[mapId], needs));
  const held = open.some((other) =>
    usable.some((rule) => sameData(rule.action, other.action)),
  );
  return held ? [] : open;
}

/**
 * The rules of `program` that `character` will not carry out on the map `mapId`, or null where it can carry
 * out every one. The lines stand in the order of the program, a line that repeats another once, while the
 * count counts every rule; a rule group whose condition the character cannot use has one line, and all its
 * rules count. Inputs are not changed.
 */
export function unusableRules(
  understanding: Understanding,
  character: Pick<Character, "archetypeId" | "skills">,
  program: Program,
  mapId: MapId,
): UnusableRules | null {
  const { archetypeId: archetype, skills } = character;
  const reach = characterReach(
    understanding,
    archetype,
    skills,
    suppressedOn(mapId),
  );
  const judged: Judged = { archetype, skills, mapId, reach };
  const usable = usableRules(program, judged);
  const lines: UnusableLine[] = [];
  const say = (line: UnusableLine): void => {
    if (!lines.some((other) => sameData(other, line))) lines.push(line);
  };
  for (const { name, condition, rules } of program.groups) {
    const outside = outsideCondition(reach, condition, skills);
    if (outside !== null) {
      // A rule group with no rule holds nothing the character would not carry out.
      if (rules.length > 0) say({ of: "group", name, reason: outside.reason });
      continue;
    }
    for (const rule of rules) {
      const found = outsideRule(reach, rule, skills);
      if (found === null) continue;
      const { cause, reason, part } = found;
      const substitutes =
        cause === "taught" && part.of === "action"
          ? substitutesOf(part.action, usable, judged)
          : [];
      say({ ...part, reason, substitutes });
    }
  }
  const total = program.groups.reduce(
    (sum, { rules }) => sum + rules.length,
    0,
  );
  const count = total - usable.length;
  return count === 0 ? null : { count, total, lines };
}
