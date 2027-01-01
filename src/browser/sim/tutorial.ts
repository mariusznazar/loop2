import { send, setPaused, type GameResult } from "./game.js";
import { withFirstRuleWritten } from "./first-rule.js";
import { holdsRuleWith } from "./understanding.js";
import { mapRun } from "./outing.js";
import type { CharacterId, GameState, ProgramId } from "./types.js";
import type { MapId } from "./data/maps.js";

/**
 * Starts a map run for the player as `send` does; where the window of the first map run does not count
 * as shown — the first map run of a game, and the first after the hints are brought back — the map run
 * stands at its first game minute in the same pause as after „Pauza”, until the player resumes it
 * (D-519), marked as begun so, so that a reload, which brings every map run back paused (D-212), still
 * tells it from a later one. Every other start begins running; „Restart” keeps calling `restart`, which
 * does. A send that starts no map run, the whole set of „Czekaj na komplet” not ready, changes nothing
 * here either.
 */
export function sendPlayer(
  state: GameState,
  ids: { mapId: MapId; characterId: CharacterId; programId?: ProgramId },
  realMs: number,
): GameResult {
  const sent = send(state, ids, realMs);
  if (sent.state === state) return sent;
  if (sent.state.hints.shown.includes("firstRunWindow")) return sent;
  const paused = setPaused(sent.state, true).state;
  // `send` has just started the map run, so the state holds one.
  const run = { ...mapRun(paused)!, pausedForTutorial: true };
  return { ...sent, state: { ...paused, run } };
}

/**
 * The step of the first rule (D-482): „Zawsze → Eksploruj” written into the copy of the map run, its
 * base and the program it belongs to, while that program is on the list, as the game writes the rule
 * of the first chill (D-123), so it is no unsaved change of the copy; the counts of the rules are
 * reconciled and the content revision of the program rises by one (D-442), which erases the judgings
 * the browser remembers for it (D-440). Where the copy holds a rule „Eksploruj” already, nothing is
 * written, as at the first chill. The map run's program is read from the copy at each game minute, so
 * the rule is carried out from the next pick on. Throws without a map run. Inputs are not changed.
 */
export function writeFirstRule(state: GameState): GameResult {
  const run = mapRun(state);
  if (!run) throw new Error("writeFirstRule: there is no map run");
  const { copy } = run;
  if (holdsRuleWith(copy, "explore")) return { state, events: [] };
  const wrote = withFirstRuleWritten(state, copy);
  return {
    state: { ...wrote.state, run: { ...run, copy: wrote.copy } },
    events: [],
  };
}
