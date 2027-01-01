// Composes a saved document with a journey of „Ala” for the walk of slice 7 (working copy, kept in the
// executor's directory). The journey's fields come from the argument, a JSON object; the team's record of
// the character follows them, as the game keeps it. Prints the document; checks it loads first.
import { withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  always,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "../../tests/sim/journey-fixture.mjs";

const { completion: returned, ...fields } = JSON.parse(process.argv[2] ?? "{}");
const program = tripProgram(
  { take: [{ item: "stick", count: 2 }] },
  always({ kind: "wander" }),
);
const started = setOff(atCamp(program, { stick: 2 }));
const ended = returned
  ? { completion: { minute: started.journey.minute }, deposited: [] }
  : {};
const journey = withJourney(started, { ...ended, ...fields });
const farthest = journey.journey.farthest;
const record = Math.max(farthest, journey.journey.farthestBefore);
const state = {
  ...journey,
  team: {
    ...journey.team,
    characters: journey.team.characters.map((each) =>
      each.id === 1
        ? {
            ...each,
            farthest: record,
            farthestReturn: journey.journey.practiceFrom,
          }
        : each,
    ),
  },
};
const document = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(document)));
if (!loaded.ok) {
  console.error("refused:", loaded.reason);
  process.exit(1);
}
console.log(JSON.stringify(document));
