// One action or one condition of a program of an old saved document, as the reader of the programs
// (`carried-programs.ts`) takes it (D-206): its identifiers looked up among the former names (D-549), its form
// under today's identifiers, and the words it is named by where the game no longer has it (D-547). It reads
// own data properties alone, and `Unkept` is all it throws for a value of a document.
import { itemTargets } from "./action-targets.js";
import { programConditionDef } from "./camp-programs.js";
import { ACTIONS } from "./data/actions.js";
import type { ConditionDef } from "./data/conditions.js";
import { GEAR_PLACES, type GearPlace } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { listWithoutHoles, ownField } from "./document-checks.js";
import {
  actionName,
  conditionName,
  directionPiece,
  namesInRow,
  targetName,
} from "./element-words.js";
import {
  formerIdentifier,
  type FormerAnswer,
  type FormerSource,
} from "./former-names-lookup.js";
import type { Action, Condition, ProgramKind } from "./types.js";

/** What stops the reading of one program; the reader of the programs then names it as lost. */
export class Unkept extends Error {}

export function unkept(): never {
  throw new Unkept("carried program: not kept");
}

export function listOf(value: unknown): unknown[] {
  return listWithoutHoles(value) ?? unkept();
}

export function textOf(value: unknown): string {
  return typeof value === "string" ? value : unkept();
}

/** The fields of an element that name its target, each with the catalogue its identifier is of. */
const TARGET_CATALOGUES = {
  resource: "items",
  item: "items",
  place: "gearPlaces",
} as const;

type TargetField = keyof typeof TARGET_CATALOGUES;

type Target = { id: string; answer: FormerAnswer };

/** An element of a program as the document writes it, its identifiers looked up (D-549). */
export type ProgramElement = {
  kind: string;
  answer: FormerAnswer;
  value: unknown;
  /** The kind of a move a condition names; it has no former names. */
  move: unknown;
  /** The land a condition names; it has no former names. */
  land: unknown;
  /** The key of „Wędruj” that turns it farther from the camp. */
  away: unknown;
  /**
   * A condition's key of its second direction: as the document holds it, turned where the former
   * name of its kind names a direction.
   */
  opposite: unknown;
  /** The direction the name of a condition the game cannot keep is said in. */
  namedOpposite: boolean;
  targets: Partial<Record<TargetField, Target>>;
  /** The things of „Idź” after the first, those that can be read (D-1230). */
  besides: Target[];
};

export function element(
  value: unknown,
  catalogue: "actions" | "conditions",
  source: FormerSource | undefined,
): ProgramElement {
  const kind = textOf(ownField(value, "kind"));
  const targets: ProgramElement["targets"] = {};
  for (const field of Object.keys(TARGET_CATALOGUES) as TargetField[]) {
    const id = ownField(value, field);
    if (typeof id !== "string") continue;
    const answer = formerIdentifier(TARGET_CATALOGUES[field], id, source);
    targets[field] = { id, answer };
  }
  const besides = (listWithoutHoles(ownField(value, "besides")) ?? [])
    .map((thing) => ownField(thing, "resource"))
    .filter((id) => typeof id === "string")
    .map((id) => ({
      id,
      answer: formerIdentifier(TARGET_CATALOGUES.resource, id, source),
    }));
  const answer = formerIdentifier(catalogue, kind, source);
  const held = ownField(value, "opposite");
  // Only a condition has a direction; a successor of another element that names one turns nothing.
  const turned =
    catalogue === "conditions" && answer.kind === "today" && answer.opposite;
  return {
    kind,
    answer,
    value: ownField(value, "value"),
    move: ownField(value, "move"),
    land: ownField(value, "land"),
    away: ownField(value, "away"),
    opposite: turned ? turnedDirection(held) : held,
    // A value that is no direction leaves the direction the kind itself names.
    namedOpposite: turned ? held !== true : held === true,
    targets,
    besides,
  };
}

/** The key of the other direction; a value that is no direction stays for the check to refuse. */
function turnedDirection(held: unknown): unknown {
  if (held === undefined) return true;
  return held === true ? undefined : held;
}

/** An element under today's identifiers; one the data lack stays, for the check to refuse. */
export function translated(read: ProgramElement): object {
  const { kind, answer, value, move, land, away, opposite, targets } = read;
  const now = (held: FormerAnswer, id: string) =>
    held.kind === "today" ? held.id : id;
  const named = Object.entries(targets).map(([field, target]) => [
    field,
    now(target.answer, target.id),
  ]);
  return {
    ...(Object.fromEntries(named) as Partial<Record<TargetField, string>>),
    kind: now(answer, kind),
    value,
    ...(move === undefined ? {} : { move }),
    ...(land === undefined ? {} : { land }),
    ...(away === undefined ? {} : { away }),
    // Left out where the document has none: the check refuses the key on a kind of one direction.
    ...(opposite === undefined ? {} : { opposite }),
  };
}

/** A target as the player reads it in a rule; one with no row keeps its identifier as it stands. */
function targetWords(
  field: TargetField,
  target: Target | undefined,
): string | undefined {
  if (!target) return undefined;
  const { id, answer } = target;
  if (answer.kind === "gone")
    return answer.name === id ? id : targetName(answer.name);
  return targetName(
    field === "place"
      ? GEAR_PLACES[answer.id as GearPlace].name
      : ITEMS[answer.id as ItemId].name,
  );
}

export function actionWords({
  answer,
  targets,
  besides,
}: ProgramElement): string {
  const label =
    answer.kind === "today"
      ? ACTIONS[answer.id as Action["kind"]].label
      : answer.name;
  const takesItem =
    answer.kind === "today"
      ? itemTargets(answer.id as Action["kind"]).length > 0
      : targets.item !== undefined;
  const field = takesItem ? "item" : "resource";
  const first = targetWords(field, targets[field]);
  // What stands in `besides` of an action whose kind of today takes no more than one thing is no part of it.
  const several = answer.kind === "gone" || answer.id === "walkTo";
  const names = [
    first,
    ...(several ? besides : []).map((each) => targetWords("resource", each)),
  ].filter((name) => name !== undefined);
  return actionName({
    label,
    target: names.length === 0 ? undefined : namesInRow(names),
  });
}

/** The field that names the target of a condition: by today's kind, or whichever a gone one holds. */
function conditionField(
  def: ConditionDef | undefined,
  targets: ProgramElement["targets"],
): TargetField | undefined {
  if (!def)
    return (Object.keys(TARGET_CATALOGUES) as TargetField[]).find(
      (field) => targets[field],
    );
  // A kind of a move and a land are no elements of a catalogue, so a condition is named without them.
  if (def.target === "none" || def.target === "move" || def.target === "land")
    return undefined;
  return def.target === "gear" ? "place" : def.target;
}

/** A condition's name; a number the kind takes and the document holds unreadably is left out. */
export function conditionWords(
  { answer, value, namedOpposite, targets }: ProgramElement,
  programKind: ProgramKind,
): string {
  const def: ConditionDef | undefined =
    answer.kind === "today"
      ? programConditionDef(programKind, answer.id as Condition["kind"])
      : undefined;
  const takesNumber = !def || def.defaultValue !== undefined;
  const field = conditionField(def, targets);
  const name = field && targetWords(field, targets[field]);
  return conditionName({
    label: def?.label ?? (answer as { name: string }).name,
    direction: def && directionPiece(def, namedOpposite),
    value:
      takesNumber && typeof value === "number" && Number.isFinite(value)
        ? value
        : undefined,
    unit: def?.unit,
    target:
      name === undefined
        ? undefined
        : { name, joint: field === "place" ? "—" : "·" },
  });
}
