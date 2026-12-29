// The reader of the list of programs of an old saved document (D-206): an element the game no longer
// has is translated by its former name or becomes a gone part (D-547), and a program that cannot be
// kept is lost by its name. It reads own data properties alone and throws for no value of a document.
import { itemTargets } from "./action-targets.js";
import { programConditionDef, programMayHold } from "./camp-programs.js";
import { addedUpTo, carriedNumbers } from "./carried-numbers.js";
import { ACTIONS } from "./data/actions.js";
import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
  type ArchetypeId,
} from "./data/archetypes.js";
import type { ConditionDef } from "./data/conditions.js";
import { GEAR_PLACES, type GearPlace } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import {
  isPlainObject,
  listWithoutHoles,
  ownData,
  ownField,
} from "./document-checks.js";
import {
  actionName,
  conditionName,
  directionPiece,
  targetName,
} from "./element-words.js";
import {
  formerIdentifier,
  type FormerAnswer,
  type FormerSource,
} from "./former-names-lookup.js";
import { goneParts, holdsActionOfToday } from "./gone-parts.js";
import {
  allowedResources,
  checkAction,
  checkStoredProgram,
  CONDITION_DEPTH_BOUND,
  ProgramCheckError,
} from "./program-check.js";
import {
  emptyProgram,
  FIRST_PROGRAM_NAME,
  freeName,
  suggestedProgramName,
} from "./programs.js";
import type { SkillId } from "./data/skills.js";
import { givenName, identity, orNothing } from "./saved-game.js";
import { skillsGrowing, targetItem } from "./skills.js";
import type {
  Action,
  Condition,
  Program,
  ProgramId,
  ProgramKind,
  SavedProgram,
} from "./types.js";

/** The mage is the archetype a character is created with; the others are the archetypes it is not. */
const mageSkills: readonly SkillId[] =
  ARCHETYPES[CREATED_ARCHETYPE].predispositions;
const otherArchetypes = (Object.keys(ARCHETYPES) as ArchetypeId[]).filter(
  (id) => id !== CREATED_ARCHETYPE,
);
const otherSkills: readonly SkillId[] = otherArchetypes.flatMap(
  (id) => ARCHETYPES[id].predispositions,
);

/**
 * The words of the mage and of the maker in the notice's sentence, as the data gives them (D-563). The
 * maker is the archetype holding a skill of a making the mage passes over; a skill of its own that
 * makes nothing, such as the cooking, does not count.
 */
export function passedOverWords(): { mageWord: string; makerWord: string } {
  const passedOver = (Object.keys(ITEMS) as ItemId[])
    .map((item) => ({ kind: "craft" as const, item }))
    .filter(mageSkipsRule)
    .flatMap((action) => skillsGrowing(action.kind, targetItem(action)));
  const maker = otherArchetypes.find((id) =>
    ARCHETYPES[id].predispositions.some((skill) => passedOver.includes(skill)),
  );
  if (maker === undefined)
    throw new Error("passedOverWords: no archetype besides the mage makes");
  return {
    mageWord: ARCHETYPES[CREATED_ARCHETYPE].word,
    makerWord: ARCHETYPES[maker].word,
  };
}

/**
 * Whether the mage passes over a rule with this action: a repair, or the making of a thing that only
 * skills of the other archetypes grow (D-563). Read from the data of the skills, not from a list of names.
 */
function mageSkipsRule(action: Action): boolean {
  if (action.kind === "repair") return true;
  if (action.kind !== "craft") return false;
  const growers = skillsGrowing(action.kind, action.item);
  return (
    growers.length > 0 &&
    growers.every((skill) => !mageSkills.includes(skill)) &&
    growers.some((skill) => otherSkills.includes(skill))
  );
}

/** What the reader gives of a list of programs. */
export type CarriedPrograms = {
  /** At least one a map program: with none kept, one empty program as a new game holds. */
  programs: SavedProgram[];
  nextProgramId: ProgramId;
  /** The names of the programs that could not be kept. */
  lost: string[];
  /** The numbers the document gave that a program still holds; every other number is new. */
  documentNumbers: ReadonlySet<ProgramId>;
  /** False where the document holds no list of programs to read. */
  listRead: boolean;
};

/** What stops the reading of one program; the reader then names it as lost. */
class Unkept extends Error {}

function unkept(): never {
  throw new Unkept("carried program: not kept");
}

/** Whether a check of a program takes what it is given; every error but its refusal passes through. */
function admitted(check: () => unknown): boolean {
  try {
    check();
    return true;
  } catch (error) {
    if (error instanceof ProgramCheckError) return false;
    throw error;
  }
}

function listOf(value: unknown): unknown[] {
  return listWithoutHoles(value) ?? unkept();
}

function textOf(value: unknown): string {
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
type ProgramElement = {
  kind: string;
  answer: FormerAnswer;
  value: unknown;
  /**
   * A condition's key of its second direction: as the document holds it, turned where the former
   * name of its kind names a direction.
   */
  opposite: unknown;
  /** The direction the name of a condition the game cannot keep is said in. */
  namedOpposite: boolean;
  targets: Partial<Record<TargetField, Target>>;
};

function element(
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
  const answer = formerIdentifier(catalogue, kind, source);
  const held = ownField(value, "opposite");
  // Only a condition has a direction; a successor of another element that names one turns nothing.
  const turned =
    catalogue === "conditions" && answer.kind === "today" && answer.opposite;
  return {
    kind,
    answer,
    value: ownField(value, "value"),
    opposite: turned ? turnedDirection(held) : held,
    // A value that is no direction leaves the direction the kind itself names.
    namedOpposite: turned ? held !== true : held === true,
    targets,
  };
}

/** The key of the other direction; a value that is no direction stays for the check to refuse. */
function turnedDirection(held: unknown): unknown {
  if (held === undefined) return true;
  return held === true ? undefined : held;
}

/** An element under today's identifiers; one the data lack stays, for the check to refuse. */
function translated(read: ProgramElement): object {
  const { kind, answer, value, opposite, targets } = read;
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

function actionWords({ answer, targets }: ProgramElement): string {
  const label =
    answer.kind === "today"
      ? ACTIONS[answer.id as Action["kind"]].label
      : answer.name;
  const takesItem =
    answer.kind === "today"
      ? itemTargets(answer.id as Action["kind"]).length > 0
      : targets.item !== undefined;
  const field = takesItem ? "item" : "resource";
  return actionName({ label, target: targetWords(field, targets[field]) });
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
  if (def.target === "none") return undefined;
  return def.target === "gear" ? "place" : def.target;
}

/** A condition's name; a number the kind takes and the document holds unreadably is left out. */
function conditionWords(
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

/** What the reader of a program's parts reads them by: the kind of the program and the former names. */
type Reading = { kind: ProgramKind; source: FormerSource | undefined };

/** An action of the program, or a gone part where the data or the program's kind do not take it. */
function carriedAction(value: unknown, { kind, source }: Reading): unknown {
  if (isPlainObject(value) && ownData(value, "gone"))
    return { gone: ownField(value, "gone") };
  const read = element(value, "actions", source);
  const now = translated(read);
  return admitted(() => checkAction(now, allowedResources(null))) &&
    programMayHold(kind, now as Action)
    ? now
    : { gone: actionWords(read) };
}

/** A program that holds `condition` alone, for the check of a stored condition. */
function probe(condition: unknown): object {
  return {
    tripPlan: { take: [], bring: [] },
    groups: [{ id: 1, name: "", condition, rules: [] }],
    nextGroupId: 2,
    nextRuleId: 1,
  };
}

/** A condition that is no list and no gone part. */
function carriedClosedCondition(
  value: unknown,
  { kind, source }: Reading,
): unknown {
  const read = element(value, "conditions", source);
  const now = translated(read);
  return admitted(() => checkStoredProgram(probe(now), kind))
    ? now
    : { gone: conditionWords(read, kind) };
}

/**
 * A list of conditions standing `depth` deep, the depth checked before its parts are read, so no
 * value takes the reader deeper than the bound (D-491).
 */
function carriedList(value: unknown, depth: number, reading: Reading): unknown {
  if (depth > CONDITION_DEPTH_BOUND) unkept();
  const connective = textOf(ownField(value, "connective"));
  const parts = listOf(ownField(value, "parts"));
  const now = formerIdentifier("connectives", connective, reading.source);
  if (now.kind === "gone") return { gone: now.name };
  return {
    connective: now.id,
    parts: parts.map((part) => carriedCondition(part, depth + 1, reading)),
  };
}

function carriedCondition(
  value: unknown,
  depth: number,
  reading: Reading,
): unknown {
  if (!isPlainObject(value)) unkept();
  if (ownData(value, "gone")) return { gone: ownField(value, "gone") };
  return ownData(value, "kind")
    ? carriedClosedCondition(value, reading)
    : carriedList(value, depth, reading);
}

/** A position of a trip list without its count: today's item, or a gone part under its name. */
function carriedThing(
  entry: unknown,
  source: FormerSource | undefined,
): { item: string } | { gone: string } {
  if (isPlainObject(entry) && ownData(entry, "gone"))
    return { gone: textOf(ownField(entry, "gone")) };
  const now = formerIdentifier(
    "items",
    textOf(ownField(entry, "item")),
    source,
  );
  return now.kind === "today" ? { item: now.id } : { gone: now.name };
}

/** A trip list, two positions of one item or of one gone name made one with the counts added. */
function carriedTripList(
  value: unknown,
  source: FormerSource | undefined,
): object[] {
  const merged = new Map<string, { count: number }>();
  for (const entry of listOf(value)) {
    const count =
      orNothing(() => identity(ownField(entry, "count"))) ?? unkept();
    const thing = carriedThing(entry, source);
    // No item's identifier holds a space, so no gone name is taken for an item.
    const key = "item" in thing ? thing.item : `gone ${thing.gone}`;
    const held = merged.get(key)?.count ?? 0;
    merged.set(key, { ...thing, count: addedUpTo(held, count) });
  }
  return [...merged.values()];
}

/**
 * The trip plan of a map program as the document holds it. A switch the document lacks stays out, so
 * the program enters with what there is (D-182); any other value of it stands for the check to refuse.
 */
function carriedTripPlan(
  plan: unknown,
  source: FormerSource | undefined,
): object {
  const waitForAll = ownField(plan, "waitForAll");
  return {
    take: carriedTripList(ownField(plan, "take"), source),
    bring: carriedTripList(ownField(plan, "bring"), source),
    ...(waitForAll === undefined ? {} : { waitForAll }),
  };
}

/**
 * The content of one program built anew from what the document holds, for the check to read. A camp
 * program has no trip plan, so its lists come out empty, without the switch, whatever the document
 * holds.
 */
function rebuilt(value: unknown, reading: Reading): object {
  const plan = ownField(value, "tripPlan");
  const condition = (held: unknown) =>
    carriedCondition(ownField(held, "condition"), 1, reading);
  return {
    nextGroupId: ownField(value, "nextGroupId"),
    nextRuleId: ownField(value, "nextRuleId"),
    tripPlan:
      reading.kind === "camp"
        ? { take: [], bring: [] }
        : carriedTripPlan(plan, reading.source),
    groups: listOf(ownField(value, "groups")).map((group) => ({
      id: ownField(group, "id"),
      name: ownField(group, "name"),
      condition: condition(group),
      rules: listOf(ownField(group, "rules")).map((rule) => ({
        id: ownField(rule, "id"),
        condition: condition(rule),
        action: carriedAction(ownField(rule, "action"), reading),
      })),
    })),
  };
}

/** One program's content as the check of a stored program gives it, or nothing where it is lost. */
function carriedProgram(value: unknown, reading: Reading): Program | undefined {
  try {
    return checkStoredProgram(rebuilt(value, reading), reading.kind);
  } catch (error) {
    if (error instanceof Unkept || error instanceof ProgramCheckError)
      return undefined;
    throw error;
  }
}

/** The names of the programs that hold a gone part, the trip plan included (D-547). */
export function namesWithGone(programs: readonly SavedProgram[]): string[] {
  return programs
    .filter((saved) =>
      Object.values(goneParts(saved.program)).some((names) => names.length),
    )
    .map((saved) => saved.name);
}

/** The names of the programs with a rule the mage passes over (D-563), in the order of the list; a trip plan counts for none. */
export function namesPassedOver(programs: readonly SavedProgram[]): string[] {
  return programs
    .filter((saved) =>
      saved.program.groups.some((group) =>
        group.rules.some(
          (rule) => holdsActionOfToday(rule) && mageSkipsRule(rule.action),
        ),
      ),
    )
    .map((saved) => saved.name);
}

/**
 * The programs of an old document from its list and its counter of program numbers. A name already
 * borne by a program carried before is numbered, and an unreadable one gives way to the name of a
 * new program (D-169); each program starts at content revision 0 (D-442). A program whose `kind` is
 * not `camp`, as every program of a version before the kinds, is a map program. `source` gives the former
 * names, the game's own where none is given.
 */
export function carriedPrograms(
  list: unknown,
  counter: unknown,
  source?: FormerSource,
): CarriedPrograms {
  const items = listWithoutHoles(list);
  const kept: SavedProgram[] = [];
  const held: unknown[] = [];
  const lost: string[] = [];
  const taken = new Set<string>();
  const keep = (
    documentNumber: unknown,
    name: string,
    kind: ProgramKind,
    program: Program,
  ) => {
    const free = freeName(taken, name);
    taken.add(free.toLowerCase());
    held.push(documentNumber);
    kept.push({ id: 0, name: free, kind, program, contentRevision: 0 });
  };
  for (const item of items ?? []) {
    const kind = ownField(item, "kind") === "camp" ? "camp" : "map";
    const name =
      orNothing(() => givenName(ownField(item, "name"))) ??
      suggestedProgramName(kept, kind);
    const program = carriedProgram(ownField(item, "program"), { kind, source });
    if (program) keep(ownField(item, "id"), name, kind, program);
    else lost.push(name);
  }
  if (!kept.some((saved) => saved.kind === "map"))
    keep(undefined, FIRST_PROGRAM_NAME, "map", emptyProgram());
  const { numbers, stayed, next } = carriedNumbers(held, counter);
  const programs = kept.map((saved, at) => ({ ...saved, id: numbers[at] }));
  return {
    programs,
    nextProgramId: next,
    lost,
    documentNumbers: stayed,
    listRead: items !== undefined,
  };
}
