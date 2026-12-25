// What the tests of the mode `progression` share: the row of their made-up warm maps and the median
// they count by hand.

/** A made-up warm map of 4 by 4, on which a character dies of hunger alone, with no resources and no solving condition. */
export const WARM_MAP = {
  region: "Las",
  width: 4,
  height: 4,
  entrance: { col: 1, row: 1 },
  ambientTemperature: 36,
  stepMinutes: 5,
  solvingText: "bez utraty zdrowia",
  goalText: "Przetrwać.",
  completionText: "Rozwiązana",
};

/** The median of the numbers as a person counts it, a middle pair taken as its rounded mean. */
export function medianOf(numbers) {
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = sorted.length / 2;
  return Number.isInteger(middle)
    ? Math.round((sorted[middle - 1] + sorted[middle]) / 2)
    : sorted[Math.floor(middle)];
}
