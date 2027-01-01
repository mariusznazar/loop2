/**
 * The composing of the entries of the chronicle (D-338 to D-345):
 * from an event of the simulation or an act of the player on the copy to an entry's kind, game
 * minute, text and role, and the comparison of the copy's program before and after an act, with the
 * hint of a move the program editor gives. Pure: every text is composed once, from the result being
 * recorded, and nothing here keeps state or draws. Nothing runs when the module is imported.
 */
import { CAMPFIRE } from "../sim/data/campfire.js";
import { FED_PEOPLE } from "../sim/data/fed-people.js";
import { FURNACE } from "../sim/data/furnace.js";
import { ITEMS, type ItemDef, type ItemId } from "../sim/data/items.js";
import { MAPS } from "../sim/data/maps.js";
import type { Gender } from "../sim/data/resources.js";
import { sameVariable } from "../sim/function-uses.js";
import { filledRule } from "../sim/function-variables.js";
import type { LootEvent } from "../sim/loot.js";
import { placesOf } from "../sim/places.js";
import { RETURNED_TO_CAMP } from "../sim/now-next.js";
import { mapRun, shownRun } from "../sim/outing.js";
import { innerRuleOf, isFunctionUse } from "../sim/program-functions.js";
import { sameData } from "../sim/program-lookup.js";
import type { GameEvent, StreakLossCause } from "../sim/run.js";
import type {
  FunctionUse,
  GameState,
  GroupId,
  Program,
  ProgramCopy,
  ProgramFunction,
  ProgramRule,
  RuleAction,
  RuleGroup,
  RuleId,
  TripEntry,
  Understanding,
} from "../sim/types.js";
import { runnerWords } from "./archetype-words.js";
import { capitalized } from "./capitalized.js";
import { breakWords, brokenItemWords, refillWords } from "./combat-line.js";
import { discoveryBandText } from "./discovery-band-text.js";
import { archetypeDeathText, startWords, WAIT_TEXT } from "./now-lines.js";
import { ruleNumber } from "./program-editor.js";
import { ruleSentence } from "./rule-sentence.js";
import { useText } from "./variable-words.js";

/**
 * The kind of an entry, which decides both the filter that shows it and the role of its text:
 * „Czynności”, „Odkrycia”, „Walka”, „Moje zmiany”, „Passa” and „Świat” (D-343, D-344).
 */
export type ChronicleKind =
  "action" | "discovery" | "combat" | "change" | "streak" | "world";

/** The role of an entry's text (D-39, D-40, D-343, D-344). */
export type ChronicleRole =
  "text" | "discovery" | "player-change" | "danger" | "positive";

/** One entry of the chronicle: its kind, its game minute, its text and the role of its text. */
export type ChronicleEntry = {
  readonly kind: ChronicleKind;
  readonly minute: number;
  readonly text: string;
  readonly role: ChronicleRole;
};

/**
 * Which rule or rule group the player moved in an edit of the copy, as the program editor knows it
 * at a drop: a swap of two neighbours leaves the copies unable to tell which one moved.
 */
export type MoveHint =
  { kind: "rule"; ruleId: RuleId } | { kind: "group"; groupId: GroupId };

/**
 * What an act of the player on the copy was: an edit, with the hint of a move where the editor gives
 * one, a discard of the copy's changes, a save into the copy's program, a save as a new program, or
 * a switch of the character to another program.
 */
export type CopyAct =
  | { kind: "edit"; move: MoveHint | null }
  | { kind: "discard" }
  | { kind: "save" }
  | { kind: "saveAsNew" }
  | { kind: "switch" };

/** The cause of a loss of the streak in the words of its entry (D-341). */
const STREAK_CAUSES: Record<StreakLossCause, string> = {
  cold: "zdrowie spadło od zimna",
  hunger: "zdrowie spadło od głodu",
  coldAndHunger: "zdrowie spadło od zimna i głodu",
  programChanged: "zmiana programu",
  programSwitched: "przełączenie na inny program",
};

/**
 * A rule in one string, as the chronicle gives it (D-288): „{condition} → {action}”, the action of a
 * use of a function being the name the function of `functions` bears and the values of the use.
 */
function sentence(
  rule: ProgramRule,
  functions: readonly ProgramFunction[],
): string {
  const { condition, action } = ruleSentence(rule);
  const use = isFunctionUse(rule.action) ? rule.action : null;
  const held = functions.find((each) => each.id === use?.use);
  return `${condition} → ${use && held ? useText(held, use, "map") : action}`;
}

/** The functions the rules of a program name before an act and after it. */
type Functions = {
  before: readonly ProgramFunction[];
  now: readonly ProgramFunction[];
};

/**
 * Whether two actions of a rule are one. A use of a function stays one where each variable the
 * function had and still has holds the value it held: a variable added, named or deleted changes
 * nothing the rules of the function do (D-1204).
 */
function sameAction(
  was: RuleAction,
  is: RuleAction,
  { before, now }: Functions,
): boolean {
  if (!isFunctionUse(was) || !isFunctionUse(is) || was.use !== is.use)
    return sameData(was, is);
  const old = before.find((each) => each.id === was.use);
  const used = now.find((each) => each.id === is.use);
  if (!old || !used) return sameData(was, is);
  return (old.variables ?? []).every(
    (variable) =>
      !used.variables?.some((each) => sameVariable(each, variable)) ||
      sameData(was.values?.[variable.id], is.values?.[variable.id]),
  );
}

/** Where a rule stands in a program: its group, the editor's number and the rule. */
type RulePlace = {
  groupId: GroupId;
  groupIndex: number;
  ruleIndex: number;
  number: string;
  rule: ProgramRule;
};

/** Where a group stands in a program: its index and the group. */
type GroupPlace = { index: number; group: RuleGroup };

function rulePlaces(program: Program): Map<RuleId, RulePlace> {
  const places = new Map<RuleId, RulePlace>();
  program.groups.forEach((group, groupIndex) =>
    group.rules.forEach((rule, ruleIndex) =>
      places.set(rule.id, {
        groupId: group.id,
        groupIndex,
        ruleIndex,
        number: ruleNumber(groupIndex, ruleIndex),
        rule,
      }),
    ),
  );
  return places;
}

function groupPlaces(program: Program): Map<GroupId, GroupPlace> {
  return new Map(
    program.groups.map((group, index) => [group.id, { index, group }]),
  );
}

/**
 * Of items listed in their order before an act, each with its position after it, those whose order
 * against the others changed: all but the largest set kept in the same order (a longest increasing
 * subsequence of the positions after). Where several such sets are as large, the one kept is the
 * first the search finds, so the choice is fixed for the same input.
 */
function reordered<Id>(items: { id: Id; after: number }[]): Set<Id> {
  const length = items.map(() => 1);
  const previous = items.map(() => -1);
  for (let i = 0; i < items.length; i += 1)
    for (let j = 0; j < i; j += 1)
      if (items[j].after < items[i].after && length[j] + 1 > length[i]) {
        length[i] = length[j] + 1;
        previous[i] = j;
      }
  let last = -1;
  for (let i = 0; i < items.length; i += 1)
    if (last === -1 || length[i] > length[last]) last = i;
  const kept = new Set<Id>();
  for (let i = last; i !== -1; i = previous[i]) kept.add(items[i].id);
  return new Set(
    items.filter((item) => !kept.has(item.id)).map((item) => item.id),
  );
}

/**
 * The groups the player moved: the one the hint names where its place changed, and those whose
 * order against the other groups found in both programs changed.
 */
function movedGroups(
  before: Map<GroupId, GroupPlace>,
  after: Map<GroupId, GroupPlace>,
  move: MoveHint | null,
): Set<GroupId> {
  const hinted =
    move?.kind === "group" &&
    before.has(move.groupId) &&
    after.has(move.groupId) &&
    before.get(move.groupId)!.index !== after.get(move.groupId)!.index
      ? move.groupId
      : null;
  const common = [...before.entries()]
    .filter(([id]) => after.has(id) && id !== hinted)
    .sort(([, a], [, b]) => a.index - b.index)
    .map(([id]) => ({ id, after: after.get(id)!.index }));
  const moved = reordered(common);
  if (hinted !== null) moved.add(hinted);
  return moved;
}

/**
 * The rules the player moved: the one the hint names where its group or number changed, those whose
 * group changed, and those whose order against the other rules of their group, found in the group
 * in both programs, changed — never a rule whose number shifted only because another rule or group
 * moved, came or went.
 */
function movedRules(
  before: Map<RuleId, RulePlace>,
  after: Map<RuleId, RulePlace>,
  move: MoveHint | null,
): Set<RuleId> {
  const moved = new Set<RuleId>();
  if (move?.kind === "rule") {
    const was = before.get(move.ruleId);
    const is = after.get(move.ruleId);
    if (was && is && (was.groupId !== is.groupId || was.number !== is.number))
      moved.add(move.ruleId);
  }
  const stayed = new Map<
    GroupId,
    { id: RuleId; at: number; after: number }[]
  >();
  for (const [id, was] of before) {
    const is = after.get(id);
    if (!is || moved.has(id)) continue;
    if (was.groupId !== is.groupId) {
      moved.add(id);
      continue;
    }
    const list = stayed.get(was.groupId) ?? [];
    list.push({ id, at: was.ruleIndex, after: is.ruleIndex });
    stayed.set(was.groupId, list);
  }
  for (const list of stayed.values()) {
    list.sort((a, b) => a.at - b.at);
    for (const id of reordered(list)) moved.add(id);
  }
  return moved;
}

/** The items of `places` in program order, by group index and then by index in the group. */
function inOrder(places: Map<RuleId, RulePlace>): [RuleId, RulePlace][] {
  return [...places.entries()].sort(
    ([, a], [, b]) => a.groupIndex - b.groupIndex || a.ruleIndex - b.ruleIndex,
  );
}

/**
 * The entries of the rules removed, added, changed and moved between `before` and `after`, two
 * numberings of rules; a rule of a group `gone` leaves gives no entry of its removal.
 */
function ruleChangeTexts(
  before: Map<RuleId, RulePlace>,
  after: Map<RuleId, RulePlace>,
  gone: (groupId: GroupId) => boolean,
  move: MoveHint | null,
  functions: Functions,
): string[] {
  const texts: string[] = [];
  const readBefore = (rule: ProgramRule) => sentence(rule, functions.before);
  const read = (rule: ProgramRule) => sentence(rule, functions.now);
  for (const [id, was] of inOrder(before))
    if (!after.has(id) && !gone(was.groupId))
      texts.push(`Usunięto regułę ${was.number}: ${readBefore(was.rule)}`);
  for (const [id, is] of inOrder(after))
    if (!before.has(id))
      texts.push(`Dodano regułę ${is.number}: ${read(is.rule)}`);
  for (const [id, is] of inOrder(after)) {
    const was = before.get(id);
    if (
      was &&
      (!sameData(was.rule.condition, is.rule.condition) ||
        !sameAction(was.rule.action, is.rule.action, functions))
    )
      texts.push(
        `Zmieniono regułę ${is.number}: „${readBefore(was.rule)}” na „${read(is.rule)}”`,
      );
  }
  const moved = movedRules(before, after, move);
  for (const [id, is] of inOrder(after))
    if (moved.has(id))
      texts.push(
        `Przesunięto regułę ${before.get(id)!.number} na ${is.number}: ${read(is.rule)}`,
      );
  return texts;
}

/** `held` with each rule filled with the values of `use` (D-1141). */
function filledFunction(
  held: ProgramFunction,
  use: FunctionUse,
): ProgramFunction {
  return {
    ...held,
    rules: held.rules.map((rule) => filledRule(rule, held, use)),
  };
}

/** The rules of a function numbered as its use by the rule numbered `number` shows them. */
function functionPlaces(
  { rules }: ProgramFunction,
  number: string,
): Map<RuleId, RulePlace> {
  return new Map(
    rules.map((rule, ruleIndex) => [
      rule.id,
      {
        groupId: 0,
        groupIndex: 0,
        ruleIndex,
        number: `${number}.${ruleIndex + 1}`,
        rule,
      },
    ]),
  );
}

/**
 * The entries of the changes of the rules of the functions of the copy (D-1148): one for each change,
 * however many rules use the function, read as the first of them in which it shows: under its number,
 * the rules before the change and after it filled with its values. A change after which every use reads
 * as before gives none.
 * A function the copy did not hold before, or no longer uses, gives none, since the entry of the
 * program's rule names it.
 */
function functionChangeTexts(
  before: ProgramCopy,
  after: ProgramCopy,
  move: MoveHint | null,
): string[] {
  const places = inOrder(rulePlaces(after.program));
  const moved = move?.kind === "rule" ? innerRuleOf(move.ruleId) : null;
  return (after.functions ?? []).flatMap((is) => {
    const was = before.functions?.find((each) => each.id === is.id);
    if (was === undefined) return [];
    for (const [, { number, rule }] of places) {
      const { action } = rule;
      if (!isFunctionUse(action) || action.use !== is.id) continue;
      const texts = ruleChangeTexts(
        functionPlaces(filledFunction(was, action), number),
        functionPlaces(filledFunction(is, action), number),
        () => false,
        moved === null ? null : { kind: "rule", ruleId: moved.inner },
        // The rules of a function use none.
        { before: [], now: [] },
      );
      if (texts.length > 0) return texts;
    }
    return [];
  });
}

/**
 * The texts of the entries of an edit of the copy, comparing its program before the act with its
 * program after it, rules and groups matched by their identities (D-342): a group removed,
 * added, renamed or given another condition, moved; then a rule removed from a group that stays,
 * added, changed in its condition or action, moved; then a changed trip plan. A rule's entry names
 * the editor's number and its row's sentence: before the act for a removed rule, after it
 * otherwise, and both numbers for a move. A group's entry names it, by its name before the act for
 * a removed group and after it otherwise; the rules of a removed group, and the numbers the rules of
 * a moved group took, give none. An edit after which the copy is the same gives nothing. The hint
 * names the rule or group the player moved, where the copies alone cannot tell it. A use of a
 * function is read with the function of `functions` after the act and of `functionsBefore` before
 * it. Pure.
 */
export function copyChangeTexts(
  before: Program,
  after: Program,
  move: MoveHint | null,
  functions: readonly ProgramFunction[] = [],
  functionsBefore: readonly ProgramFunction[] = functions,
): string[] {
  const groupsBefore = groupPlaces(before);
  const groupsAfter = groupPlaces(after);
  const rulesBefore = rulePlaces(before);
  const rulesAfter = rulePlaces(after);
  const texts: string[] = [];

  for (const group of before.groups)
    if (!groupsAfter.has(group.id))
      texts.push(`Usunięto grupę „${group.name}”`);
  for (const group of after.groups)
    if (!groupsBefore.has(group.id)) texts.push(`Dodano grupę „${group.name}”`);
  for (const group of after.groups) {
    const was = groupsBefore.get(group.id)?.group;
    if (
      was &&
      (was.name !== group.name || !sameData(was.condition, group.condition))
    )
      texts.push(`Zmieniono grupę „${group.name}”`);
  }
  const groupsMoved = movedGroups(groupsBefore, groupsAfter, move);
  for (const group of after.groups)
    if (groupsMoved.has(group.id))
      texts.push(`Przesunięto grupę „${group.name}”`);

  texts.push(
    ...ruleChangeTexts(
      rulesBefore,
      rulesAfter,
      (id) => !groupsAfter.has(id),
      move,
      { before: functionsBefore, now: functions },
    ),
  );

  if (!sameData(before.tripPlan, after.tripPlan))
    texts.push("Zmieniono plan wyprawy");
  return texts;
}

/**
 * The name of the program the copy of the state's run, a journey included, belongs to, or had when it
 * was deleted: the name the player knows the program played by, in the chronicle and in the program
 * panel. The state holds a run.
 */
export function copyProgramName(state: GameState): string {
  const copy = shownRun(state)!.copy;
  return (
    state.programs.find((saved) => saved.id === copy.programId)?.name ??
    copy.deletedName ??
    ""
  );
}

/**
 * The entries of an act of the player on the copy, in the role `player-change`, at the game minute
 * of the run after the act, which after its end is the minute of the end (D-342):
 * for an edit, one entry for each change `copyChangeTexts` finds; for a discard „Porzucono
 * niezapisane zmiany” alone; for a save, a save as a new program and a switch the sentence with the name of the
 * program the copy belongs to after the act. None without a run. Pure.
 */
export function actEntries(
  act: CopyAct,
  before: GameState,
  after: GameState,
): ChronicleEntry[] {
  const run = shownRun(after);
  if (!run) return [];
  const was = shownRun(before);
  let texts: string[];
  switch (act.kind) {
    case "edit":
      texts = was
        ? [
            ...copyChangeTexts(
              was.copy.program,
              run.copy.program,
              act.move,
              run.copy.functions,
              was.copy.functions,
            ),
            ...functionChangeTexts(was.copy, run.copy, act.move),
          ]
        : [];
      break;
    case "discard":
      texts = ["Porzucono niezapisane zmiany"];
      break;
    case "save":
      texts = [`Zapisano zmiany w programie „${copyProgramName(after)}”`];
      break;
    case "saveAsNew":
      texts = [`Zapisano jako nowy program „${copyProgramName(after)}”`];
      break;
    case "switch":
      texts = [`Przełączono postać na program „${copyProgramName(after)}”`];
      break;
  }
  return texts.map((text) => ({
    kind: "change",
    minute: run.minute,
    text,
    role: "player-change",
  }));
}

/**
 * What a `discovered` event revealed: every list the event carries, whatever their number, with the
 * event's kind and minute left out. A list the event gains passes through without a change here.
 */
function revealed(
  event: Extract<GameEvent, { kind: "discovered" }>,
): Understanding {
  const notLists: readonly string[] = ["kind", "minute"];
  return Object.fromEntries(
    Object.entries(event).filter(([key]) => !notLists.includes(key)),
  ) as Understanding;
}

/**
 * The entry one event of the simulation gives (D-340, D-341, D-344, D-345): the start of a program
 * rule's action in the words of its row, the start of a wait in the words of „Teraz”, a discovery as
 * the band's text for the state returned with it, a loss of the streak, a campfire or the furnace
 * going out, a dish that another one replaced while it still worked (D-344, D-1023), a portion given to
 * one of those fed and one of them who got hungry, which stands with the losses of the streak (D-344,
 * D-1090, D-1091), a death in the
 * words of „Teraz”, a completion in the map's text, the return of a journey to the camp in the words
 * of „Teraz” (D-344), the break of a piece
 * outside combat,
 * „{Przedmiot} pękł” with no actor, at the minute it breaks (D-340, D-145, D-481), the
 * refill of an empty slot in a turn of an encounter, in the words the paragraph writes it in, with no
 * actor (D-340, D-457), and the loot of a beaten attack (D-340, D-480). Null for every other event, a
 * turn of an encounter with no refill among them; the break of a weapon in a turn is no entry of this
 * function, since a turn can give both it and a refill, and `eventEntries` gives it (D-340). An attack
 * gives no entry here, since the chronicle places the paragraph of the encounter itself (D-147), and
 * whether a wait's start gives an entry is the chronicle's to decide. `after` is the game state of the
 * result the event came with. Pure.
 */
export function eventEntry(
  event: GameEvent,
  after: GameState,
): ChronicleEntry | null {
  switch (event.kind) {
    case "activityStarted":
      return {
        kind: "action",
        minute: event.minute,
        text:
          event.activity.kind === "rule"
            ? startWords(event.activity.action)
            : WAIT_TEXT,
        role: "text",
      };
    case "discovered":
      return {
        kind: "discovery",
        minute: event.minute,
        text: discoveryBandText({ ...after, discovery: revealed(event) }) ?? "",
        role: "discovery",
      };
    case "streakLost":
      return {
        kind: "streak",
        minute: event.minute,
        text: `Passa ${event.streak} przerwana: ${STREAK_CAUSES[event.cause]}`,
        role: "danger",
      };
    case "campfireExtinguished":
      return {
        kind: "world",
        minute: event.minute,
        text: `${capitalized(CAMPFIRE.name)} wygasło`,
        role: "text",
      };
    case "furnaceExtinguished":
      return {
        kind: "world",
        minute: event.minute,
        text: `${capitalized(FURNACE.name)} wygasł`,
        role: "text",
      };
    case "dishReplaced":
      return {
        kind: "world",
        minute: event.minute,
        text: replacedDishWords(event.item),
        role: "text",
      };
    case "fedPortion": {
      const { name, ate } = FED_PEOPLE[event.person];
      return {
        kind: "world",
        minute: event.minute,
        text: `${name} ${ate} ${ITEMS[event.item].accusative}`,
        role: "text",
      };
    }
    case "fedHungry": {
      const { name, hungry } = FED_PEOPLE[event.person];
      return {
        kind: "streak",
        minute: event.minute,
        text: `${name} jest ${hungry}`,
        role: "danger",
      };
    }
    case "characterDied":
      return {
        kind: "world",
        minute: event.minute,
        text: archetypeDeathText(event.cause, runnerWords(after)),
        role: "text",
      };
    case "mapRunCompleted": {
      const run = mapRun(after);
      return run
        ? {
            kind: "world",
            minute: event.minute,
            text: MAPS[run.mapId].completionText,
            role: "positive",
          }
        : null;
    }
    case "returnedToCamp":
      return {
        kind: "world",
        minute: event.minute,
        text: RETURNED_TO_CAMP,
        role: "positive",
      };
    case "pieceBroke":
      return {
        kind: "action",
        minute: event.minute,
        text: brokenItemWords(event.item),
        role: "text",
      };
    case "combatExchange":
      return refillEntry(event);
    case "looted":
      return lootEntry(event);
    default:
      return null;
  }
}

/** The verb of a dish replaced while it still worked, in the form each gender of a name takes. */
const STOPPED_WORKING: Record<Gender, string> = {
  masculine: "przestał działać",
  feminine: "przestała działać",
  neuter: "przestało działać",
  plural: "przestały działać",
};

/**
 * The entry's words of a dish that another dish replaced while it still worked: the dish's name with
 * its verb, as the chronicle writes it (D-344, D-1023).
 */
function replacedDishWords(item: ItemId): string {
  const { name, gender }: ItemDef = ITEMS[item];
  return `${capitalized(name)} ${STOPPED_WORKING[gender]}`;
}

/**
 * The names of the pieces of a loot's list, each in lower case, with „{n} × ” before a name only where
 * {n} is above 1, joined by „, ” (D-340). Pure.
 */
function lootList(pieces: TripEntry[]): string {
  return pieces
    .map(({ item, count }) => {
      const name = ITEMS[item].name.toLowerCase();
      return count > 1 ? `${count} × ${name}` : name;
    })
    .join(", ");
}

/**
 * Why the lost part of a loot was lost. A thing of several places, as a carcass is, can be lost while the
 * backpack still has room, and „plecak pełny” would then be untrue (D-1314). The simulation gives a
 * carcass as lost only where the list „Wynieś” asked for it. Pure.
 */
function lossReason({ lost }: LootEvent): string {
  return lost.some(({ item }) => placesOf(item) > 1)
    ? "za mało miejsca w plecaku"
    : "plecak pełny";
}

/**
 * The entry of the loot of a beaten attack (D-340, D-480), with no actor, at the game minute the turns
 * of its encounter resolve: „Bierze łup: {lista}” where all of it goes into the backpack, „Bierze łup:
 * {wzięte}; przepada, bo plecak pełny: {stracone}” where a part of it does, and „Łup przepada, bo plecak
 * pełny: {lista}” where none does, with another reason in both where a thing of several places is lost
 * (`lossReason`). It is an action's entry, as the refill of the hand is. Null for a loot with nothing
 * taken and nothing lost. Pure.
 */
function lootEntry(loot: LootEvent): ChronicleEntry | null {
  if (loot.taken.length === 0 && loot.lost.length === 0) return null;
  const taken = lootList(loot.taken);
  const lost = lootList(loot.lost);
  let text: string;
  if (loot.lost.length === 0) text = `Bierze łup: ${taken}`;
  else if (loot.taken.length === 0)
    text = `Łup przepada, bo ${lossReason(loot)}: ${lost}`;
  else text = `Bierze łup: ${taken}; przepada, bo ${lossReason(loot)}: ${lost}`;
  return { kind: "action", minute: loot.minute, text, role: "text" };
}

/** A turn of an encounter, as the simulation tells it. */
type CombatTurn = Extract<GameEvent, { kind: "combatExchange" }>;

/**
 * The entry of the refill of an empty slot in a turn: the words the paragraph writes it in, with no
 * actor, at the game minute the turns of the encounter resolve (D-340, D-457). The blows stay in the
 * paragraph alone (D-147, D-340). Null for a turn with no refill and one in which the character did
 * nothing.
 */
function refillEntry(turn: CombatTurn): ChronicleEntry | null {
  const action = turn.exchange.characterAction;
  return action?.refill
    ? {
        kind: "action",
        minute: turn.minute,
        text: capitalized(refillWords(action.action)),
        role: "text",
      }
    : null;
}

/**
 * The entry of the break of the weapon a turn's strike broke, „{Przedmiot} pękł” with no actor, at
 * the game minute the turns of the encounter resolve (D-340, D-145); a break outside
 * combat is the entry `eventEntry` gives its own event. Read from the turn itself, never from a
 * comparison of readings. Null for a turn whose strike broke nothing.
 */
function breakEntry(turn: CombatTurn): ChronicleEntry | null {
  const action = turn.exchange.characterAction;
  return action?.broke
    ? {
        kind: "action",
        minute: turn.minute,
        text: breakWords(action.action),
        role: "text",
      }
    : null;
}

/**
 * The entries one event of the simulation gives, in the order they stand in the chronicle (D-340):
 * the entry `eventEntry` gives it, and for a turn of an encounter the refill of the hand before the
 * break of the weapon its strike broke, so that the entries of one encounter, whose events come in
 * the order of its turns, follow that order: the refill before the break in one turn, a break before
 * the refill of the next. Empty for an event that gives none. Pure.
 */
export function eventEntries(
  event: GameEvent,
  after: GameState,
): ChronicleEntry[] {
  const entries: ChronicleEntry[] = [];
  if (event.kind === "combatExchange") {
    const refill = refillEntry(event);
    if (refill) entries.push(refill);
    const broken = breakEntry(event);
    if (broken) entries.push(broken);
    return entries;
  }
  const entry = eventEntry(event, after);
  if (entry) entries.push(entry);
  return entries;
}
