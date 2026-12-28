// A map run a few game minutes from a completion, for the tests of the absence.

/**
 * The fields of a map run that put it `minutes` game minutes from a completion, its character healthy
 * and exploring, the exploration under way ending a minute after `startMinute`.
 */
export const shortOfCompletion = (minutes, startMinute = 0) => ({
  body: { temperature: 37, satiety: 100, health: 100 },
  streak: 480 - minutes,
  current: {
    activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
    startMinute,
    endMinute: startMinute + 1,
    stepTo: null,
  },
});
