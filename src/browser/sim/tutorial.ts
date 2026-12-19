import { send, setPaused, type GameResult } from "./game.js";
import { holdsRuleWith, withFirstChillRule } from "./understanding.js";
import {
  programById,
  reconcileCounts,
  withProgramContent,
} from "./programs.js";
import type { CharacterId, GameState, MapId, ProgramId } from "./types.js";

/**
 * Starts a map run for the player as `send` does; where the window of the first map run does not count
 * as shown — the first map run of a game, and the first after the hints are brought back — the map run
 * stands at its first game minute in the same pause as after „Pauza”, until the player resumes it
 * (D-519). Every other start begins running; „Restart” keeps calling `restart`, which does.
 */
export function sendPlayer(
  state: GameState,
  ids: { mapId: MapId; characterId: CharacterId; programId?: ProgramId },
  realMs: number,
): GameResult {
  const sent = send(state, ids, realMs);
  if (sent.state.hints.shown.includes("firstRunWindow")) return sent;
  return { ...sent, state: setPaused(sent.state, true).state };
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
  const run = state.run;
  if (!run) throw new Error("writeFirstRule: there is no map run");
  const { copy } = run;
  if (holdsRuleWith(copy.program, "explore")) return { state, events: [] };
  const written = withFirstChillRule(copy.program);
  const owner = programById(state.programs, copy.programId);
  return {
    state: {
      ...state,
      ruleCounts: reconcileCounts(state.ruleCounts, copy.program, written),
      ...(owner && {
        programs: withProgramContent(
          state.programs,
          owner.id,
          withFirstChillRule(owner.program),
        ),
      }),
      run: {
        ...run,
        copy: {
          ...copy,
          program: written,
          base: withFirstChillRule(copy.base),
        },
      },
    },
    events: [],
  };
}
