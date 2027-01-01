import { LANDS } from "../sim/data/lands.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { canSendMap } from "../sim/game.js";
import { journeysOpen } from "../sim/journey-opening.js";
import { journeyStanding } from "../sim/journey-tiles.js";
import { mapRun } from "../sim/outing.js";
import type {
  GameJourney,
  CharacterId,
  FunctionId,
  GameState,
  OutingRun,
  ProgramId,
} from "../sim/types.js";

/** A screen the address names, or the screen an address leads to (D-281). */
export type Screen =
  | { readonly kind: "headquarters" }
  | { readonly kind: "character"; readonly characterId: CharacterId }
  | { readonly kind: "programs" }
  | { readonly kind: "program"; readonly programId: ProgramId }
  | { readonly kind: "function"; readonly functionId: FunctionId }
  | { readonly kind: "run"; readonly characterId: CharacterId }
  | { readonly kind: "maps" }
  | { readonly kind: "map"; readonly mapId: MapId }
  | { readonly kind: "journeyPage" }
  | { readonly kind: "journey"; readonly characterId: CharacterId }
  | { readonly kind: "knowledge" }
  | { readonly kind: "accounts" };

/**
 * Every kind of `Screen`, which the registry of screens checks that its entries hold (D-408). The
 * record names each kind once, so a kind added to `Screen` and left out of it stops the build, and a
 * name that is no kind stops it too.
 */
const KIND_NAMED = {
  headquarters: true,
  character: true,
  programs: true,
  program: true,
  function: true,
  run: true,
  maps: true,
  map: true,
  journeyPage: true,
  journey: true,
  knowledge: true,
  accounts: true,
} as const satisfies Record<Screen["kind"], true>;
export const SCREEN_KINDS = Object.keys(KIND_NAMED) as Screen["kind"][];

/** The items of the menu bar that a screen can mark (D-280, D-277). */
export type MenuItem = "headquarters" | "programs" | "maps" | "knowledge";

/**
 * An entry of the menu bar back to a map run or a journey, with the address it leads to (D-280). `waits`
 * names what a journey waits for the player with (D-1472): the bar then draws its link in the colour of
 * that, in a row of its own that stays at the top of the window.
 */
export type ReturnEntry = {
  readonly text: string;
  readonly address: string;
  readonly waits?: "discovery" | "return" | "death";
};

const CHARACTER = /^#\/postac\/([1-9][0-9]*)$/;
const CHARACTER_RUN = /^#\/postac\/([1-9][0-9]*)\/przejscie$/;
const CHARACTER_JOURNEY = /^#\/postac\/([1-9][0-9]*)\/podroz$/;
const PROGRAM = /^#\/programy\/([1-9][0-9]*)$/;
const FUNCTION = /^#\/programy\/funkcja\/([1-9][0-9]*)$/;
const MAP = /^#\/mapy\/(.+)$/;

/** The number a decimal digit string names, or null where it names no safe whole number. */
function number(digits: string): number | null {
  const value = Number(digits);
  return Number.isSafeInteger(value) ? value : null;
}

/** The identifier of a map in the data, or null where the text names no map of the data. */
function mapId(name: string): MapId | null {
  return Object.hasOwn(MAPS, name) ? (name as MapId) : null;
}

/**
 * The screen the fragment of the page's address names, or null where it names none. The fragment
 * is read as `location.hash` gives it, `#` included, and never decoded: an encoded or upper-case
 * address names no screen. Emailed-link fragments name no screen, since the page handles them
 * first (D-156, D-224, D-225). Pure.
 */
export function readScreenAddress(hash: string): Screen | null {
  if (hash === "#/") return { kind: "headquarters" };
  if (hash === "#/programy") return { kind: "programs" };
  if (hash === "#/mapy") return { kind: "maps" };
  if (hash === "#/wiedza") return { kind: "knowledge" };
  if (hash === "#/konta") return { kind: "accounts" };
  // Read before the address of a map, whose form it has.
  if (hash === "#/mapy/podroz") return { kind: "journeyPage" };
  const map = MAP.exec(hash);
  if (map) {
    const id = mapId(map[1]);
    return id === null ? null : { kind: "map", mapId: id };
  }
  const run = CHARACTER_RUN.exec(hash);
  if (run) {
    const characterId = number(run[1]);
    return characterId === null ? null : { kind: "run", characterId };
  }
  const journey = CHARACTER_JOURNEY.exec(hash);
  if (journey) {
    const characterId = number(journey[1]);
    return characterId === null ? null : { kind: "journey", characterId };
  }
  const character = CHARACTER.exec(hash);
  if (character) {
    const characterId = number(character[1]);
    return characterId === null ? null : { kind: "character", characterId };
  }
  const program = PROGRAM.exec(hash);
  if (program) {
    const programId = number(program[1]);
    return programId === null ? null : { kind: "program", programId };
  }
  const held = FUNCTION.exec(hash);
  if (held) {
    const functionId = number(held[1]);
    return functionId === null ? null : { kind: "function", functionId };
  }
  return null;
}

function hasCharacter(state: GameState, characterId: CharacterId): boolean {
  return state.team.characters.some(
    (character) => character.id === characterId,
  );
}

/** The screen Postać of the character, or Siedziba where the team holds none of that number. */
function characterScreen(state: GameState, characterId: CharacterId): Screen {
  return hasCharacter(state, characterId)
    ? { kind: "character", characterId }
    : { kind: "headquarters" };
}

/**
 * The existing screen nearest the named one (D-281): the screen of a map run or of a journey with
 * no such outing of its character gives that character's screen; it, or a character screen, of a
 * number no character carries gives Siedziba; a program screen of a number no program carries and a
 * function screen of a number no function of the list carries give Programy;
 * a map screen of a map off the list of open maps gives Siedziba, the list being the maps whose
 * opening map the game has solved (D-149); the page of a journey gives Siedziba until the journeys
 * are open (D-1471); the list of accounts gives itself to an account with the
 * owner role and Siedziba to any other (D-281, D-410); no named screen gives Siedziba. Pure.
 */
export function resolveScreen(
  named: Screen | null,
  state: GameState,
  owner: boolean,
): Screen {
  if (named === null) return { kind: "headquarters" };
  switch (named.kind) {
    case "headquarters":
    case "programs":
    case "maps":
    case "knowledge":
      return named;
    case "accounts":
      return owner ? named : { kind: "headquarters" };
    case "map":
      return canSendMap(state.solvedMaps, named.mapId)
        ? named
        : { kind: "headquarters" };
    case "journeyPage":
      return journeysOpen(state.solvedMaps) ? named : { kind: "headquarters" };
    case "character":
      return characterScreen(state, named.characterId);
    case "run":
      return state.run?.character.id === named.characterId
        ? named
        : characterScreen(state, named.characterId);
    case "journey":
      return state.journey?.character.id === named.characterId
        ? named
        : characterScreen(state, named.characterId);
    case "program":
      return state.programs.some((program) => program.id === named.programId)
        ? named
        : { kind: "programs" };
    case "function":
      return state.functions?.some((held) => held.id === named.functionId)
        ? named
        : { kind: "programs" };
  }
}

/** The fragment of the page's address that names a screen (D-281). Pure. */
export function screenAddress(screen: Screen): string {
  switch (screen.kind) {
    case "headquarters":
      return "#/";
    case "character":
      return `#/postac/${screen.characterId}`;
    case "programs":
      return "#/programy";
    case "program":
      return `#/programy/${screen.programId}`;
    case "function":
      return `#/programy/funkcja/${screen.functionId}`;
    case "run":
      return `#/postac/${screen.characterId}/przejscie`;
    case "maps":
      return "#/mapy";
    case "map":
      return `#/mapy/${screen.mapId}`;
    case "journeyPage":
      return "#/mapy/podroz";
    case "journey":
      return `#/postac/${screen.characterId}/podroz`;
    case "knowledge":
      return "#/wiedza";
    case "accounts":
      return "#/konta";
  }
}

/**
 * The item of the menu bar that marks a screen (D-277, D-280): Siedziba on Siedziba and on the
 * character's screen, Programy on the programs screen, on a program's and on a function's, Mapy on
 * the maps screen, on a map's and on the page of a journey, Wiedza on the screen Wiedza, and none on
 * the screen of a map run or of a journey, or on the list of accounts (D-411). Pure.
 */
export function markedMenuItem(screen: Screen): MenuItem | null {
  switch (screen.kind) {
    case "headquarters":
    case "character":
      return "headquarters";
    case "programs":
    case "program":
    case "function":
      return "programs";
    case "maps":
    case "map":
    case "journeyPage":
      return "maps";
    case "knowledge":
      return "knowledge";
    case "run":
    case "journey":
    case "accounts":
      return null;
  }
}

/** The minute the clock of a run shows: that of its end once it has ended. */
export function clockMinute(run: OutingRun): number {
  return run.death?.minute ?? run.completion?.minute ?? run.minute;
}

/**
 * The menu bar's „Wróć do przejścia · {mapa} · minuta {m}” for a game state holding a manual map
 * run, going on or ended and waiting for „Restart” or „Zakończ” (D-280), with the address of its
 * screen; null where the game state holds no map run. The minute is the one the clock in the header
 * of that screen writes, and the map's name comes from the data. Pure.
 */
export function returnToRunEntry(state: GameState): ReturnEntry | null {
  const run = mapRun(state);
  if (run === null) return null;
  return {
    text: `Wróć do przejścia · ${MAPS[run.mapId].name} · minuta ${clockMinute(run)}`,
    address: screenAddress({ kind: "run", characterId: run.character.id }),
  };
}

/**
 * What a journey waits for the player with, or null while it goes on or stands paused. A return and a
 * death stand until „Restart” or „Zakończ”, and a discovery until „Wznów” clears it; a discovery in the
 * minute that ended the journey gives way to the end.
 */
function journeyWaits(journey: GameJourney): ReturnEntry["waits"] | null {
  if (journey.death !== null) return "death";
  if (journey.completion !== null) return "return";
  return journey.discovery === null ? null : "discovery";
}

const WAITING_TEXTS = {
  discovery: "Podróż: nowe odkrycie →",
  return: "Podróż: postać wróciła →",
  death: "Podróż: postać zginęła →",
} as const;

/**
 * The menu bar's link to the journey for a game state holding one (D-1472), with the address of its
 * screen; null where the game state holds none. It reads „Wróć do podróży · {kraina} · minuta {m}”, the
 * land that of the tile the character stands on, with „(pauza)” while the journey stands paused, and
 * what waits for the player once a discovery, a return or a death does. Pure.
 */
export function returnToJourneyEntry(state: GameState): ReturnEntry | null {
  const journey = state.journey;
  if (journey === undefined) return null;
  const address = screenAddress({
    kind: "journey",
    characterId: journey.character.id,
  });
  const waits = journeyWaits(journey);
  if (waits) return { text: WAITING_TEXTS[waits], address, waits };
  const { land } = journeyStanding(journey);
  const paused = journey.paused ? " (pauza)" : "";
  return {
    text: `Wróć do podróży · ${LANDS[land].name} · minuta ${clockMinute(journey)}${paused}`,
    address,
  };
}
