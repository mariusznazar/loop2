// The rules of the records of journeys and of their practice (D-1530, D-1531): what a minute of a
// journey adds to it, what the character's records take from it and what its return pays. One rule of
// them stands elsewhere: a death that takes the character's practice zeroes its „Najdalej z powrotem”,
// which `teamAfterDeath` in `resurrection.ts` does with the rest of what that death takes.
import { tilesToCamp } from "./journey-tiles.js";
import { paidPractice } from "./skills.js";
import type { Character, GameJourney, OutingRun, Team } from "./types.js";

/**
 * The run `after` a game minute that began as `before`. On a journey the practice of the minute counts
 * only where the character stands farther from the camp than the journey's threshold, so that the
 * practice held always equals what a return pays. A move gives no practice, so the tile at the end of
 * the minute is the one the character stood on when an effect came. A map run is given back as it is.
 */
export function withPracticeCounted<Run extends OutingRun>(
  before: Run,
  after: Run,
): Run {
  if (!("practiceFrom" in after)) return after;
  const { practiceFrom } = after as Run & Pick<GameJourney, "practiceFrom">;
  return tilesToCamp(after.character.at) > practiceFrom
    ? after
    : { ...after, practice: before.practice };
}

/** `team` with „Najdalej” of the journey's character no nearer than the journey has been. */
export function teamHavingBeen(team: Team, journey: GameJourney): Team {
  const { farthest } = journey;
  return withTraveller(team, journey, (held) =>
    held.farthest >= farthest ? held : { ...held, farthest },
  );
}

/**
 * `team` once the journey's character is back at the camp: the practice of the journey paid to it and
 * its „Najdalej z powrotem” no nearer than the journey has been. Called once, in the minute of the return.
 */
export function teamAfterReturn(team: Team, journey: GameJourney): Team {
  return withTraveller(team, journey, (held) => ({
    ...held,
    skills: paidPractice(held.skills, journey.practice),
    farthestReturn: Math.max(held.farthestReturn, journey.farthest),
  }));
}

/** `team` with the journey's character changed by `change`; the very team where nothing changes. */
function withTraveller(
  team: Team,
  journey: GameJourney,
  change: (held: Character) => Character,
): Team {
  const held = team.characters.find(({ id }) => id === journey.character.id)!;
  const changed = change(held);
  if (changed === held) return team;
  return {
    ...team,
    characters: team.characters.map((other) =>
      other === held ? changed : other,
    ),
  };
}
