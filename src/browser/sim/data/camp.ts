/** The numbers of the camp, where they differ from a map's (D-998). */
export const CAMP = {
  /**
   * Times longer that fuel burns in the campfire of the camp than on a map. A stick fed there burns
   * 4 hours, firewood 8 hours; the minutes a branch adds grow by the same factor. One mage must keep
   * one character warm, which a map's burning times do not allow at the camp.
   */
  fuelFactor: 12,
} as const;
