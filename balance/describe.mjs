// The description of a program in the words the game shows the player: the labels of its conditions
// and actions, the names of its resources and items, the numbers with their units, all taken from the
// game's data at the time of the call, so an overlay that renames or adds one is described as the
// game would show it. The structure words around them are the instrument's own and are English.
// A program of the game's shape (src/browser/sim/types.ts) comes in; Markdown text goes out.

import { ACTIONS } from "../dist/browser/sim/data/actions.js";
import {
  CONDITIONS,
  CONNECTIVES,
} from "../dist/browser/sim/data/conditions.js";
import { GEAR_PLACES } from "../dist/browser/sim/data/gear.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { RESOURCES } from "../dist/browser/sim/data/resources.js";
import {
  conditionName,
  targetName,
} from "../dist/browser/sim/element-words.js";

/** The definition of a kind in a table of the data, or an error naming what the data lacks. */
function definitionOf(table, what, kind) {
  if (!Object.hasOwn(table, kind))
    throw new Error(`describe: the data holds no ${what} ${kind}`);
  return table[kind];
}

/** The name the game shows for an item or a resource of the data. */
function nameOf(table, what, id) {
  return definitionOf(table, what, id).name;
}

/** The word of the direction a condition holds in, none for a condition of one direction. */
function directionPiece({ directions }, condition) {
  if (directions === undefined) return undefined;
  const word =
    condition.opposite === true ? directions.opposite : directions.plain;
  return { word, joint: directions.joint };
}

/** The target a condition names, none for a condition that names nothing. */
function targetPiece({ item, resource, place }) {
  if (item !== undefined)
    return { name: targetName(nameOf(ITEMS, "item", item)), joint: "·" };
  if (resource !== undefined) {
    const name = nameOf(RESOURCES, "resource", resource);
    return { name: targetName(name), joint: "·" };
  }
  if (place === undefined) return undefined;
  return {
    name: targetName(nameOf(GEAR_PLACES, "gear place", place)),
    joint: "—",
  };
}

/**
 * The condition as the game words it: its name, the word of its direction, its number with the unit
 * and its target, as the program editor shows it. A condition of several, a list (D-491), is its
 * parts in one string, joined by the word of the list's connective, „i” or „lub”, a bracket in
 * parentheses, as the chronicle gives it (D-288); a connective the data lack is an error.
 */
function conditionText(condition) {
  if (condition.parts !== undefined) {
    const { word } = definitionOf(
      CONNECTIVES,
      "connective",
      condition.connective,
    );
    return condition.parts
      .map((part) =>
        part.parts === undefined
          ? conditionText(part)
          : `(${conditionText(part)})`,
      )
      .join(` ${word} `);
  }
  const definition = definitionOf(CONDITIONS, "condition", condition.kind);
  return conditionName({
    label: definition.label,
    direction: directionPiece(definition, condition),
    value: condition.value,
    unit: definition.unit,
    target: targetPiece(condition),
  });
}

/**
 * The action as the game words it: the label, and the resource or the item it names where it names
 * one; an item stands with its name capital, as the game shows an item target („Wytwórz —
 * Opatrunek”). An item the data lack is an error naming it.
 */
function actionText(action) {
  const { label } = definitionOf(ACTIONS, "action", action.kind);
  if (action.item !== undefined)
    return `${label} — ${targetName(nameOf(ITEMS, "item", action.item))}`;
  return action.resource === undefined
    ? label
    : `${label} — ${nameOf(RESOURCES, "resource", action.resource)}`;
}

/** The entries of a trip plan list as `count × name`, or `nothing` for an empty list. */
function tripText(entries) {
  if (entries.length === 0) return "nothing";
  return entries
    .map(({ item, count }) => `${count} × ${nameOf(ITEMS, "item", item)}`)
    .join(", ");
}

/** `count word` with the plural `s` where the count is not 1. */
function counted(count, word) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

/**
 * One program as Markdown under the name it is known by: its size and trip plan, then each rule
 * group with its condition and its rules numbered through the whole program, in the order the game
 * runs them.
 */
export function describeProgram(name, program) {
  const ruleTotal = program.groups.reduce(
    (sum, group) => sum + group.rules.length,
    0,
  );
  const lines = [
    `**${name}** — ${counted(ruleTotal, "rule")} in ${counted(program.groups.length, "group")}. ` +
      `Take: ${tripText(program.tripPlan.take)}. Bring: ${tripText(program.tripPlan.bring)}.`,
    "",
  ];
  let number = 1;
  for (const group of program.groups) {
    lines.push(
      `- Group "${group.name}" — when: ${conditionText(group.condition)}`,
    );
    for (const rule of group.rules) {
      lines.push(
        `    ${number}. ${conditionText(rule.condition)} → ${actionText(rule.action)}`,
      );
      number += 1;
    }
  }
  return lines.join("\n");
}

/**
 * The neutral label of each program of `registry` (identifier to program): `P1` for the first, `P2`
 * for the second, in the order of the registry. The map check names a program by this label, because
 * an identifier can state the rules of its program in other words (D-428).
 */
export function programLabels(registry) {
  return Object.fromEntries(
    Object.keys(registry).map((id, index) => [id, `P${index + 1}`]),
  );
}

/**
 * Every program of `registry` (identifier to program) described, one after another, each headed by
 * its neutral label and its identifier, so the list is the key from a label of the table to a program.
 */
export function describePrograms(registry) {
  const labels = programLabels(registry);
  return (
    Object.entries(registry)
      .map(([id, program]) => describeProgram(`${labels[id]} ${id}`, program))
      .join("\n\n") + "\n"
  );
}
