import { ARCHETYPES, type ArchetypeId } from "../sim/data/archetypes.js";
import { BALANCE } from "../sim/data/balance.js";
import { ITEMS, type ItemDef, type ItemId } from "../sim/data/items.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { RESOURCES, type ResourceId } from "../sim/data/resources.js";
import { fedGroupOf } from "../sim/fed.js";
import { mapOfLoop, runOfLoop } from "../sim/loop-state.js";
import { resurrectionAt } from "../sim/resurrection.js";
import type { CharacterId, GameState } from "../sim/types.js";
import {
  couldEverDo,
  couldEverExtract,
  couldEverMake,
} from "../sim/understanding.js";
import { archetypeWords } from "./archetype-words.js";
import { inCamp } from "./character-status.js";
import { runWaitingParts } from "./team-lines.js";

/** The roles a part of a line on a tile of the card „Wyślij na wyprawę” stands in (D-217, D-505). */
export type SendRole = "text-secondary" | "danger" | "text-disabled";

/** One part of a line on a tile of the card: its words and the role they stand in. */
export type SendPart = { text: string; role: SendRole };

/** The sentence under the inactive buttons while a manual map run waits or has ended (D-287). */
export type RunNote = {
  parts: { lead: string; link: string };
  runCharacterId: CharacterId;
};

/** The sentence of a team with no character, in the card (D-329). */
export const EMPTY_TEAM_SENTENCE =
  "Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.";

/**
 * Whether the character can be sent, so takes a pick in the card: neither in an earning loop, one that
 * waits included though its character is at the camp, nor the character of the manual map run, whether
 * that run goes on, waits in a pause or has ended (D-329, D-55). Pure.
 */
export function takesPick(state: GameState, characterId: CharacterId): boolean {
  return state.loops[characterId] === undefined && inCamp(state, characterId);
}

/**
 * The character the card opens with where the whole team is picked over the maps (with a character picked
 * there, `card-pick.ts`): the first character of the team, in the order of D-54, that takes a pick, or null
 * where none does. Pure.
 */
export function firstPick(state: GameState): CharacterId | null {
  const first = state.team.characters.find((character) =>
    takesPick(state, character.id),
  );
  return first === undefined ? null : first.id;
}

/**
 * The pick after a change: the picked character while it stays in the team and takes a pick, otherwise
 * the first character that does (D-329, as after „Puść w pętlę”). Pure.
 */
export function pickAfter(
  state: GameState,
  picked: CharacterId | null,
): CharacterId | null {
  const listed = state.team.characters.some(
    (character) => character.id === picked,
  );
  if (picked !== null && listed && takesPick(state, picked)) return picked;
  return firstPick(state);
}

/**
 * The line of a tile in the card, from the state of the character and the team's resurrection at the real
 * moment `nowMs` (D-217, D-505). A character that takes a pick reads „W obozie · wskrzeszenia {u} z {c}”,
 * its resurrection part in `text-secondary` and in `danger` at zero uses. A character that takes none reads
 * its state cut down to the map, „Pętla: {mapa}” or „Przejście: {mapa}” with „ · postać zginęła” or
 * „ · mapa rozwiązana” after the map run has ended, and the whole line stands in `text-disabled`, at zero
 * uses too. The line has no dot before it, since it is no line of what the character does (D-447). Pure.
 */
export function tileLine(
  state: GameState,
  characterId: CharacterId,
  nowMs: number,
): SendPart[] {
  const { usesLeft } = resurrectionAt(state.team, nowMs);
  const resurrection = `wskrzeszenia ${usesLeft} z ${BALANCE.resurrectionUses}`;
  if (takesPick(state, characterId)) {
    return [
      { text: "W obozie · ", role: "text-secondary" },
      {
        text: resurrection,
        role: usesLeft === 0 ? "danger" : "text-secondary",
      },
    ];
  }
  const stateText = stateOutsideCamp(state, characterId);
  const whole =
    stateText === null ? resurrection : `${stateText} · ${resurrection}`;
  return [{ text: whole, role: "text-disabled" }];
}

/**
 * The state of a character that takes no pick, cut down to the map: „Pętla: {mapa}” in an earning loop,
 * with „ · czeka na komplet” where the loop holds no run, otherwise the map run of the character with
 * „ · postać zginęła” or „ · mapa rozwiązana” once it has ended. Null where the character is the character
 * of no map run. Pure.
 */
function stateOutsideCamp(
  state: GameState,
  characterId: CharacterId,
): string | null {
  const loop = state.loops[characterId];
  if (loop !== undefined) {
    const line = `Pętla: ${MAPS[mapOfLoop(loop)].name}`;
    return runOfLoop(loop) === null ? `${line} · czeka na komplet` : line;
  }
  const run = state.run;
  if (run === null) return null;
  const line = `Przejście: ${MAPS[run.mapId].name}`;
  if (run.death !== null) return `${line} · postać zginęła`;
  if (run.completion !== null) return `${line} · mapa rozwiązana`;
  return line;
}

/**
 * The text of the main button: „Wejdź jako {imię} →” with the name of the picked character, and „Wejdź →”
 * with none (D-287). Pure.
 */
export function enterText(
  state: GameState,
  picked: CharacterId | null,
): string {
  const character =
    picked === null
      ? undefined
      : state.team.characters.find((listed) => listed.id === picked);
  return character === undefined ? "Wejdź →" : `Wejdź jako ${character.name} →`;
}

/**
 * Whether the main button is active: a character is picked, no manual map run stands in the game, since
 * a map run that waits or has ended keeps it inactive (D-287, D-55), and nothing is missing of the whole
 * set the program waits for, `missing` being the sentence that says what is (D-179). Pure.
 */
export function enterActive(
  state: GameState,
  picked: CharacterId | null,
  missing: string | null,
): boolean {
  return picked !== null && state.run === null && missing === null;
}

/**
 * The sentence under the buttons while a manual map run waits or has ended, with the character of that run
 * for its link to the screen of the run (D-287); null where no run stands. Pure.
 */
export function runNote(state: GameState): RunNote | null {
  const run = state.run;
  if (run === null) return null;
  return {
    parts: runWaitingParts(run.mapId),
    runCharacterId: run.character.id,
  };
}

/** Whether the thing is had from a carcass alone: dressed from one, or made of a thing that is. */
function fromCarcass(id: ItemId): boolean {
  const dressed = Object.values<ItemDef>(ITEMS).some(
    ({ dressing }) => dressing?.item === id,
  );
  const { recipe, dish }: ItemDef = ITEMS[id];
  const pieces = recipe?.uses ?? dish?.of ?? [];
  return dressed || pieces.some(({ item }) => fromCarcass(item));
}

/**
 * Whether those fed on the map `mapId` eat only things that come from a carcass and a character of
 * `archetype` could never dress one there (D-1331). A branch not yet bought counts as one it could
 * buy, as `couldEverDo` looks at none.
 */
function cannotFeed(archetype: ArchetypeId, mapId: MapId): boolean {
  const eats = fedGroupOf(MAPS[mapId])?.eats;
  if (eats === undefined || eats === "asTheCharacter") return false;
  if (!(Object.keys(eats) as ItemId[]).every(fromCarcass)) return false;
  return !(Object.keys(ITEMS) as ItemId[]).some((item) => {
    const { dressing }: ItemDef = ITEMS[item];
    return (
      dressing !== undefined &&
      couldEverDo({ kind: "dress", item }, archetype, mapId)
    );
  });
}

/**
 * The warning of a character of the archetype `archetype` that could never make a thing the order of
 * the map `mapId` asks for, „Mag nie robi toporków, więc tej mapy nie rozwiąże.”, or never extract
 * the material the map asks for, „Mag nie wydobywa rudy, więc tej mapy nie rozwiąże.”, or never feed
 * those fed on it, „Mag nie oprawia zwierząt, więc tej mapy nie rozwiąże.” (`cannotFeed`); null where
 * it could, and on a map that asks for none of these (D-327, D-1331). A kit is named by its own words,
 * also where one part alone is out of reach. Pure.
 */
export function cannotMakeSentence(
  archetype: ArchetypeId,
  mapId: MapId,
): string | null {
  const { madeHere, extractedHere } = MAPS[mapId].solving;
  const { predispositions } = ARCHETYPES[archetype];
  const sentence = (deed: string) =>
    `${archetypeWords(archetype).capital} nie ${deed}, więc tej mapy nie rozwiąże.`;
  if (extractedHere !== undefined) {
    const { item } = extractedHere;
    if (couldEverExtract(item, predispositions, mapId)) return null;
    // A material that is extracted is a resource, whose row holds the genitive.
    return sentence(`wydobywa ${RESOURCES[item as ResourceId].genitive}`);
  }
  const lacked = madeHere?.items.find(
    ({ item }) => !couldEverMake(item, predispositions, mapId),
  );
  if (lacked === undefined)
    return cannotFeed(archetype, mapId) ? sentence("oprawia zwierząt") : null;
  const thing = madeHere?.kit?.many ?? ITEMS[lacked.item].plural.many;
  return sentence(`robi ${thing}`);
}

/** The sentence of a team with no character, or null where the team holds one (D-329). Pure. */
export function emptyTeamSentence(state: GameState): string | null {
  return state.team.characters.length === 0 ? EMPTY_TEAM_SENTENCE : null;
}
