import type { CharacterId, GameState } from "../sim/types.js";

/** Stub: the first failing cases, before the functions are written. */
export type SendRole = "text-secondary" | "danger" | "text-disabled";

/** One part of a line on a tile of the card. */
export type SendPart = { text: string; role: SendRole };

export function takesPick(_state: GameState, _characterId: CharacterId): boolean {
  return false;
}

export function firstPick(_state: GameState): CharacterId | null {
  return null;
}

export function pickAfter(
  _state: GameState,
  _picked: CharacterId | null,
): CharacterId | null {
  return null;
}

export function tileLine(
  _state: GameState,
  _characterId: CharacterId,
  _nowMs: number,
): SendPart[] {
  return [];
}

export function enterText(_state: GameState, _picked: CharacterId | null): string {
  return "";
}

export function enterActive(
  _state: GameState,
  _picked: CharacterId | null,
): boolean {
  return false;
}

export type RunNote = {
  parts: { lead: string; link: string };
  runCharacterId: CharacterId;
};

export function runNote(_state: GameState): RunNote | null {
  return null;
}

export function emptyTeamSentence(_state: GameState): string | null {
  return null;
}
