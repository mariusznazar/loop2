import type { ItemAction } from "./action-targets.js";
import { FORMER_ACTION_ITEMS } from "./data/items.js";
import { checkProgram, ProgramCheckError } from "./programs.js";
import { SAVED_GAME_VERSION } from "./saved-game.js";
import type { Program } from "./types.js";

/**
 * One item of the list of programs of a previous save, as the reader gives it: a program with its
 * trimmed name and its content as the program check built it, or an item skipped and named by its
 * name where that is a text, else by its place on the list counted from 1.
 */
export type PreviousItem =
  | { kind: "read"; name: string; program: Program }
  | { kind: "skipped"; name: string }
  | { kind: "skipped"; place: number };

/** The programs a document gives in order, or the refusal to read it at all. */
export type PreviousPrograms =
  { ok: false } | { ok: true; items: PreviousItem[] };

const UNREADABLE: PreviousPrograms = { ok: false };

function isPlainObject(value: unknown): value is object {
  if (typeof value !== "object" || value === null || Array.isArray(value))
    return false;
  const prototype: unknown = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

/** The value of an own data key; an inherited key, an accessor or no key gives undefined. */
function ownData(object: object, key: string): { value: unknown } | undefined {
  const descriptor = Object.getOwnPropertyDescriptor(object, key);
  return descriptor && "value" in descriptor
    ? { value: descriptor.value as unknown }
    : undefined;
}

/** Whether the object's own keys are exactly `keys`, no key besides them and none missing. */
function hasExactKeys(object: object, keys: readonly string[]): boolean {
  const names = Reflect.ownKeys(object);
  return (
    names.length === keys.length && keys.every((key) => names.includes(key))
  );
}

/** A list with no hole and no key besides its indexes and its length; undefined for any other value. */
function listWithoutHoles(value: unknown): unknown[] | undefined {
  if (!Array.isArray(value) || Object.getPrototypeOf(value) !== Array.prototype)
    return undefined;
  if (Reflect.ownKeys(value).length !== value.length + 1) return undefined;
  const items: unknown[] = [];
  for (let index = 0; index < value.length; index += 1) {
    const slot = ownData(value, String(index));
    if (!slot) return undefined;
    items.push(slot.value);
  }
  return items;
}

/** A version the document may carry: a safe integer from 1 up to the current version, itself included. */
function readableVersion(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isSafeInteger(value) &&
    value >= 1 &&
    value <= SAVED_GAME_VERSION
  );
}

/** The first version whose items carry the content revision beside `id`, `name` and `program` (D-442). */
const FIRST_VERSION_WITH_REVISION = 9;

const KEYS_BEFORE_REVISION = ["id", "name", "program"] as const;
const KEYS_WITH_REVISION = [
  ...KEYS_BEFORE_REVISION,
  "contentRevision",
] as const;

/**
 * A kind of action that a change of the game rewrote: the last version of a document that wrote it,
 * and the action that took its place, with the item the former action acted on as its target (D-401,
 * D-443).
 */
interface FormerAction {
  readonly lastVersion: number;
  readonly becomes: ItemAction;
}

/**
 * The kinds of action that a change of the game rewrote, by their former kind. A change that
 * rewrites a kind of action adds its row here, for as long as a previous save may come from a version
 * that wrote the former kind.
 */
const FORMER_ACTIONS: ReadonlyMap<string, FormerAction> = new Map([
  [
    "strikeWithStick",
    {
      lastVersion: 12,
      becomes: { kind: "strike", item: FORMER_ACTION_ITEMS.strikeWithStick },
    },
  ],
  [
    "eat",
    {
      lastVersion: 15,
      becomes: { kind: "eat", item: FORMER_ACTION_ITEMS.eat },
    },
  ],
  [
    "feedCampfire",
    {
      lastVersion: 15,
      becomes: { kind: "feedCampfire", item: FORMER_ACTION_ITEMS.feedCampfire },
    },
  ],
  [
    "lightItem",
    {
      lastVersion: 15,
      becomes: { kind: "lightItem", item: FORMER_ACTION_ITEMS.lightItem },
    },
  ],
]);

/**
 * An action read in a document of `version`: the action that took the place of its kind where the
 * table names the kind and the version is not above the last one that wrote it, a fresh copy of the
 * table's action, else the action as it stands. Whatever the action held beyond its kind is dropped
 * with the former kind, as the program check drops what it does not read. Reads only the own `kind`
 * of a plain object.
 */
function translatedAction(action: unknown, version: number): unknown {
  if (!isPlainObject(action)) return action;
  const kind = ownData(action, "kind");
  if (!kind || typeof kind.value !== "string") return action;
  const former = FORMER_ACTIONS.get(kind.value);
  return former && version <= former.lastVersion
    ? { ...former.becomes }
    : action;
}

/** A copy of a rule with its action translated; a value that is no plain object with an action stays as it is. */
function translatedRule(rule: unknown, version: number): unknown {
  if (!isPlainObject(rule)) return rule;
  const action = ownData(rule, "action");
  return action
    ? { ...rule, action: translatedAction(action.value, version) }
    : rule;
}

/** A copy of a rule group with its rules translated; a value that is no plain object with a list of rules stays as it is. */
function translatedGroup(group: unknown, version: number): unknown {
  if (!isPlainObject(group)) return group;
  const rules = ownData(group, "rules");
  if (!rules || !Array.isArray(rules.value)) return group;
  const held: unknown[] = rules.value;
  return {
    ...group,
    rules: held.map((rule) => translatedRule(rule, version)),
  };
}

/**
 * A copy of a program of a document of `version` with the action of each rule translated by the table
 * of the former kinds, before the program check reads it; everything else in the program is copied as
 * it stands, and a value that is no plain object with a list of groups stays as it is, for the check
 * to refuse. Neither the program nor anything in it is changed or handed on.
 */
function translatedProgram(program: unknown, version: number): unknown {
  if (!isPlainObject(program)) return program;
  const groups = ownData(program, "groups");
  if (!groups || !Array.isArray(groups.value)) return program;
  const held: unknown[] = groups.value;
  return {
    ...program,
    groups: held.map((group) => translatedGroup(group, version)),
  };
}

/**
 * One item of the list, at its place counted from 1, of a document of `version`. An item is read
 * only when it is a plain object with exactly the keys `id`, `name`, `program` and the content
 * revision in a document of version 9 or above, or exactly `id`, `name` and `program` in one of an
 * earlier version, its name is a text not empty after trimming and the program check accepts its
 * program, which it reads after the table of the former kinds of action has been applied to a copy of
 * it; any other item is skipped and named. The values of `id` and of the content revision are
 * neither read nor checked, and the result holds no revision, since a program pulled starts at
 * revision 0. Only the program check's own refusal is a skip; every other error propagates.
 */
function readItem(
  value: unknown,
  place: number,
  version: number,
): PreviousItem {
  const named = isPlainObject(value) ? ownData(value, "name") : undefined;
  const name =
    named && typeof named.value === "string" && named.value.trim() !== ""
      ? named.value.trim()
      : undefined;
  if (!isPlainObject(value) || name === undefined)
    return { kind: "skipped", place };
  const keys =
    version >= FIRST_VERSION_WITH_REVISION
      ? KEYS_WITH_REVISION
      : KEYS_BEFORE_REVISION;
  if (!hasExactKeys(value, keys)) return { kind: "skipped", name };
  const program = ownData(value, "program");
  if (!program) return { kind: "skipped", name };
  try {
    return {
      kind: "read",
      name,
      program: checkProgram(translatedProgram(program.value, version), null),
    };
  } catch (error) {
    if (error instanceof ProgramCheckError) return { kind: "skipped", name };
    throw error;
  }
}

/**
 * The programs of a previous save's document, read one by one: `version`, `game.programs` and the
 * items of that list are read, nothing else of the document is. A document that is not a plain
 * object with a readable version and a game whose programs are a list without holes is unreadable,
 * and so is one of a version above the current one. The document is changed by no read, and the
 * result shares nothing with it.
 */
export function readPreviousPrograms(saved: unknown): PreviousPrograms {
  if (!isPlainObject(saved)) return UNREADABLE;
  const version = ownData(saved, "version");
  if (!version || !readableVersion(version.value)) return UNREADABLE;
  const documentVersion = version.value;
  const game = ownData(saved, "game");
  if (!game || !isPlainObject(game.value)) return UNREADABLE;
  const programs = ownData(game.value, "programs");
  const items = programs ? listWithoutHoles(programs.value) : undefined;
  if (!items) return UNREADABLE;
  return {
    ok: true,
    items: items.map((item, index) =>
      readItem(item, index + 1, documentVersion),
    ),
  };
}
