/** The numbers of the camp, where they differ from a map's (D-1007). */
export const CAMP = {
  /**
   * Times longer that fuel burns in the campfire of the camp than on a map. A stick fed there burns
   * 4 hours, firewood 8 hours; the minutes a branch adds grow by the same factor. One mage must keep
   * one character warm, which a map's burning times do not allow at the camp.
   */
  fuelFactor: 12,
  /**
   * Minutes of burning a lighting of the campfire of the camp gives it: 8 hours. Its own number, not
   * the map's 60 times the factor, so that the lighting and the fuel do not read as one rule (D-1007).
   */
  lightMinutes: 480,
  /**
   * Minutes a lighting of the campfire of the camp takes from the lantern that lights it, or all it
   * has left where that is less, so that the cook does not have the mage's fire for free (D-1016).
   */
  lanternMinutes: 60,
} as const;
