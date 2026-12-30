// The course of a map run as plain data, to compare a program that uses functions with one of the same rules
// in their place.
import assert from "node:assert/strict";
import { advanceMinutes, send } from "../../dist/browser/sim/game.js";
import { innerRuleOf } from "../../dist/browser/sim/program-functions.js";

/**
 * The course of `minutes` game minutes of a map run of `program`, minute by minute: the map run and the
 * counts, without the copy, and the events. `named` gives the number that stands for that of a rule.
 */
export function course(game, { mapId, seedMs, minutes, named = (id) => id }) {
  const plain = ({ state, events }) => {
    const run = { ...state.run };
    delete run.copy;
    return JSON.parse(
      JSON.stringify({
        run,
        counts: Object.entries(state.ruleCounts)
          .map(([id, count]) => [named(Number(id)), count])
          .sort(([one], [other]) => one - other),
        understanding: state.understanding,
        marks: Object.entries(state.ruleFaults.rules)
          .map(([id, mark]) => [named(Number(id)), mark])
          .sort(([one], [other]) => one - other),
        events,
      }),
      (key, value) =>
        key === "ruleId"
          ? named(value)
          : key === "ruleStarts"
            ? Object.fromEntries(
                Object.entries(value).map(([id, count]) => [
                  named(Number(id)),
                  count,
                ]),
              )
            : value,
    );
  };
  let result = send(game, { mapId, characterId: 1 }, seedMs);
  const minuteByMinute = [plain(result)];
  for (let minute = 0; minute < minutes; minute += 1) {
    result = advanceMinutes(result.state, 1);
    minuteByMinute.push(plain(result));
  }
  return minuteByMinute;
}

/** `named` of `course` for composed numbers: `twins` gives the twin of rule `inner` used by `user`. */
export const twinNumbers = (twins) => (id) => {
  const composed = innerRuleOf(id);
  if (composed === null) return twins[id];
  return twins[`${composed.user}/${composed.inner}`];
};

/** Fails at the first minute in which the two courses differ. */
export function assertSameCourse(withFunctions, twin, message) {
  for (const [minute, expected] of twin.entries())
    assert.deepEqual(withFunctions[minute], expected, `${message}, ${minute}`);
}
