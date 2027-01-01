export const BALANCE = {
  /** Places in the team's chest, for all its things together. */
  chestCapacity: 60,
  /** Game minutes that pass in one real second at the pace 1. */
  gameMinutesPerRealSecond: 1,
  /**
   * Real seconds of one game minute of an earning loop. The speed control (`paces`) does not reach
   * it: an earning loop goes with the world's time. Given in seconds so that every real moment of
   * the loop clock is a whole number of milliseconds.
   */
  loopMinuteRealSeconds: 60,
  /** The paces the player picks from; the game starts at the first. */
  paces: [1, 2, 4, 8, 16],
  /** The paces of a journey, which has its own (D-130); the game starts at the first. */
  journeyPaces: [1, 2],
  /** Minutes the character waits when no rule applies. */
  waitMinutes: 1,
  /** Maximum exchanges resolved in one encounter. */
  combatTurns: 40,
  /** Whole game minutes after an attack before all its turns resolve. */
  combatMinutes: 5,
  /** Chance that a gathering succeeds. */
  gatherChance: 0.7,
  body: {
    /** Starting values, which are also the caps: warming and eating stop here. */
    startTemperature: 37.0,
    startSatiety: 100,
    startHealth: 100,
    /** The body cools only on a map whose ambient temperature lies below this one, in degrees Celsius. */
    coolsBelow: 20,
    /**
     * Degrees Celsius lost a minute for each degree the ambient temperature lies below `coolsBelow`,
     * and for the square of those degrees, so that each further degree of cold counts for more.
     */
    coolingPerDegreeBelow: 0.0004,
    coolingPerSquaredDegreeBelow: 0.00004,
    /**
     * The most of that cooling, in whole percents, that worn clothing and armour, a warm meal and a
     * working brew take away together, however much is worn; below 100, so such a body cools wherever
     * a bare one does (D-58).
     */
    insulationCap: 70,
    satietyLossPerMinute: 0.6,
    /** Chilled below this temperature; starving below this satiety. */
    chilledBelow: 35.0,
    starvingBelow: 30,
    healthLossChilled: 0.35,
    healthLossStarving: 0.35,
    /** Regained a minute in which the character is neither chilled nor starving. */
    healthRegain: 0.05,
  },
  /** Uses of the team's resurrection a full stock holds, and a new game starts with. */
  resurrectionUses: 3,
  /**
   * Real minutes until one spent use of the resurrection returns: after the clock started, and after
   * the use before it returned. Counted by the real clock, not the game's: a game minute can be made
   * to pass at will (D-219).
   */
  resurrectionRenewalRealMinutes: 240,
  /**
   * Game minutes after which a judging gives up a map run that has neither solved the map nor ended
   * in a death (D-439): such a seed is undecided. A run that ends in the cap's own minute counts.
   */
  judgingCapMinutes: 4000,
  /**
   * The seeds of a judging (D-22, D-439): the same twelve on every map, for every program and
   * character, so the same program is judged the same way each time.
   */
  judgingSeeds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  /** The mage's nature energy, with which spells are paid. */
  natureEnergy: {
    /** The cap, which is also the energy every map run starts with. */
    max: 100,
    /** Regained a game minute outside combat in which the character is well fed. */
    regain: 0.5,
    /** Well fed at this satiety or above, read after the game minute's fall. */
    wellFedFrom: 60,
    /** Regained at the end of a round of a fight (D-1260). */
    regainPerRound: 0,
  },
  /** The stamina of a character that fights with it (D-1260): every fight starts with the cap. */
  stamina: {
    max: 100,
    /** Regained at the end of a round of a fight. */
    regainPerRound: 20,
  },
} as const;

/** Seed of the first send; later sends derive theirs from the previous one. */
export const INITIAL_SEED = 1;
