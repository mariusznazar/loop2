/**
 * The plan of a fight (D-831): the scene time each of its turns begins and ends at, whether the turn is
 * shown, where its threat and its steps stand in it and which of its flashes the limit leaves (D-317),
 * and what the plan has at an instant. The plan is made at a reading, anew from the one before it where
 * the pace or the turns changed, and a frame only looks an instant up in it, so an instant asked for
 * twice is the same. It names no creature, action or picture. Pure: no page and no clock; nothing runs
 * when the module is imported.
 */
import { BALANCE } from "../sim/data/balance.js";
import { sameTurnLook, type TurnLook } from "./scene-turn-looks.js";

/** How long the creature that attacks runs in, in milliseconds at the pace 1. */
const RUN_IN_MS = 300;

/** The shortest time left at an attack: no result can come before the clock's next reading. */
const SHORTEST_LEFT_MS = 200;

/** The shortest turn whose actions a player can tell, in milliseconds of real time, however many steps it has. */
const SHORTEST_TURN_MS = 160;

/** How many flashes may begin in any `FLASH_WINDOW_MS`, both ends of it counted in (D-317). */
const MOST_FLASHES = 3;
const FLASH_WINDOW_MS = 1000;

/** The shortest answer to a hit a player can tell, in milliseconds of real time: one image of an animal's hurt. */
const SHORTEST_ANSWER_MS = 100;

/** Less than this is the rounding of a time, in milliseconds. */
const ROUNDING_MS = 1e-6;

/** When in a step the character hits the creature and how long the whole answer to it is, in milliseconds. */
export type StepHit = { atMs: number; answerMs: number };

/**
 * A turn as the plan is asked for it: what it shows and the length of each of its steps, in milliseconds,
 * that of the longer of the movements of its two sides begun together.
 */
export type FightTurn = {
  look: TurnLook;
  stepsMs: readonly number[];
  /** For each step the hit in it, or null where it has none; absent where no step has one. */
  hits?: readonly (StepHit | null)[];
  /**
   * For each step the time its flash begins at, counted in the step's own length, or null where the
   * step has none; absent where no step has one.
   */
  flashesAtMs?: readonly (number | null)[];
};

/** The fight under way at the reading that makes its plan. */
export type FightRead = {
  /** None where no blow falls, the map being solved first, or where the turns are not counted yet. */
  turns: readonly FightTurn[];
  /** The real time to the end of the fight at the pace of the reading. */
  leftMs: number;
  /** The game minutes from the attack to the end of the fight. */
  minutes: number;
  pace: number;
};

/**
 * What the plan is made at: the reading that brings the attack; the stop of a discovery in the very
 * minute of the attack, however the scene came to it; or a reading of a fight under way for which no
 * plan is kept, after a load or a return to the screen.
 */
export type PlanMadeAt = "attack" | "attackStop" | "fightUnderWay";

/** Scene times. */
type Span = { begins: number; ends: number };

/** What a step asks for: the length of its movements begun together, its hit and when its flash begins in it. */
type StepTiming = {
  movementsMs: number;
  hit: StepHit | null;
  flashAtMs: number | null;
};

/** What a turn gives a step: its own length, and from when in it the creature answers a hit; null at none. */
type GivenLength = { lengthMs: number; answersFromMs: number | null };

/**
 * A step under way when the pace changes begins where, at its new speed, it would have begun to be as
 * far as it is, and not where it did.
 */
export type PlannedStep = Span &
  StepTiming &
  GivenLength & {
    /**
     * When its flash begins; null where it has none, where the limit leaves no room for it and where it
     * would show late. Nothing flashes under reduced motion, whatever stands here.
     */
    flashFrom: number | null;
    /** Where its still picture gives way to the next one under reduced motion. */
    stillEnds: number;
  };

export type PlannedTurn = Span & {
  look: TurnLook;
  /** Whether it is long enough to show; through any other turn both sides threaten. */
  shown: boolean;
  /**
   * The same under reduced motion. The two differ in a turn whose blows a change of the pace left too
   * little time while it still threatened: its still pictures, which begin with the turn, go on.
   */
  stillsShown: boolean;
  /** When the threat that stands in it began: earlier than the turn where it runs on from a turn passed over. */
  threatFrom: number;
  /**
   * One for each step of the look; from the turn's beginning to the first of them the threat stands.
   * They end before the turn only where the pace fell while they played.
   */
  steps: PlannedStep[];
  /**
   * From when, to the end of the turn, the creature loses it, how long the movement of that is and the
   * time one repeat of it takes, less than the length only where the turn ends before the first one.
   */
  loses: { begins: number; lengthMs: number; repeatMs: number } | null;
};

export type FightPlan = {
  /** The run-in of the creature; null where it already stands. */
  runIn: Span | null;
  turnsFrom: number;
  turns: PlannedTurn[];
  /** When the threat began that stands where there are no turns. */
  threatFrom: number;
  /** The pace the plan was made at. */
  pace: number;
  /** When the flashes shown shortly before the plan was made began, those of an earlier fight too. */
  flashed: readonly number[];
};

/** What a fight shows at an instant; `turn` and `step` count in the plan and in the look. */
export type FightInstant =
  | { kind: "runIn"; share: number }
  /** Neither side does anything yet. */
  | { kind: "stands" }
  /** `ms` counts from the beginning of the threat, and is null under reduced motion. */
  | { kind: "threat"; turn: number | null; ms: number | null }
  /**
   * The free time of a turn the creature loses, before its steps or after them, in which the character
   * stands ready.
   * `losingMs` is null while the creature stands still, before the spell or the blow that takes the turn.
   */
  | { kind: "wait"; turn: number; ms: number; losingMs: number | null }
  /**
   * `ms` counts in the step's own length, so that both sides, and the pictures that go with them, take
   * one share of a shortened turn; it is null under reduced motion. `losingMs` is the same of the
   * movement of a lost turn, which goes on under every step from when the creature loses the turn; it
   * is null where the creature does not, and under reduced motion, where the answer of the step tells.
   */
  | {
      kind: "step";
      turn: number;
      step: number;
      ms: number | null;
      losingMs: number | null;
    };

/** The time played of a movement `lengthMs` long, `passed` after its start, in a time that may be shorter. */
function ownTime(passed: number, givenMs: number, lengthMs: number): number {
  if (givenMs <= 0) return lengthMs;
  // Multiplied before divided, so a boundary between two images stays exact.
  return givenMs < lengthMs ? (passed * lengthMs) / givenMs : passed;
}

/** When the flash of a step begins; null where the step has none or it would have begun before `now`. */
function flashIn(
  { begins, ends }: Span,
  { lengthMs, flashAtMs }: Pick<PlannedStep, "lengthMs" | "flashAtMs">,
  now: number,
): number | null {
  if (flashAtMs === null) return null;
  const from = begins + (flashAtMs * (ends - begins)) / lengthMs;
  return from < now ? null : from;
}

const withoutFlash = (step: PlannedStep): PlannedStep => ({
  ...step,
  flashFrom: null,
});

/**
 * The length the turn gives each of its steps (D-831). An answer that begins at the hit makes its step
 * longer by what goes past the movements; that much comes from the time the turn leaves free, and where
 * it is not enough the answers are shorter by one share. One too short to be told begins with the movement.
 */
function lengthsIn(
  timings: readonly StepTiming[],
  slotMs: number,
): GivenLength[] {
  const past = timings.map(({ movementsMs, hit }) =>
    hit === null ? 0 : Math.max(0, hit.atMs + hit.answerMs - movementsMs),
  );
  const sum = (lengths: readonly number[]) =>
    lengths.reduce((total, ms) => total + ms, 0);
  const movementsMs = sum(timings.map((timing) => timing.movementsMs));
  const free = Math.max(0, slotMs - movementsMs);
  const share = Math.min(1, free / Math.max(sum(past), ROUNDING_MS));
  // Where the movements alone fill the turn, they and what is left of the answers go faster.
  const pace = Math.min(1, slotMs / movementsMs);
  return timings.map((timing, index) => {
    const lengthMs = timing.movementsMs + past[index] * share;
    const { hit } = timing;
    if (hit === null || (lengthMs - hit.atMs) * pace < SHORTEST_ANSWER_MS)
      return { lengthMs: timing.movementsMs, answersFromMs: null };
    return { lengthMs, answersFromMs: hit.atMs };
  });
}

/** The steps at the end of the turn at their own lengths, or through all of it at one share of them. */
function stepsIn(
  turn: Span,
  timings: readonly StepTiming[],
  now: number,
  slotMs = turn.ends - turn.begins,
): PlannedStep[] {
  const lengths = lengthsIn(timings, slotMs);
  const total = lengths.reduce((sum, { lengthMs }) => sum + lengthMs, 0);
  const givenMs = Math.min(slotMs, total);
  // Taken from the turn itself where the steps fill it: a rounding between the two would be a threat.
  let begins = slotMs > total ? turn.ends - total : turn.begins;
  let after = total;
  return lengths.map((given, index) => {
    const { movementsMs, hit, flashAtMs } = timings[index];
    const { lengthMs } = given;
    after -= lengthMs;
    // Steps that take no time, of a turn with no action, would give 0/0.
    const left = total === 0 ? 0 : (after * givenMs) / total;
    const span = { begins, ends: turn.ends - left };
    begins = span.ends;
    return {
      ...span,
      ...given,
      movementsMs,
      hit,
      flashAtMs,
      flashFrom: flashIn(span, { lengthMs, flashAtMs }, now),
      stillEnds: turn.begins + (slotMs * (index + 1)) / timings.length,
    };
  });
}

/**
 * From when the creature loses the turn: from its beginning; from the spell of the character that takes
 * it in the same turn, which the look tells by a creature that only stands at it; or, where the power of
 * a weapon takes it, from the end of the blow, which the creature is hit by first.
 */
function losesIn(
  turn: Span,
  { steps }: TurnLook,
  planned: readonly PlannedStep[],
): PlannedTurn["loses"] {
  const lost = steps.findIndex(
    (step) => step.side === "creature" && step.action === "lost",
  );
  if (lost === -1) return null;
  const taken = steps.findIndex(
    (step) =>
      step.side === "character" &&
      (step.answer === "stands" || step.power?.takesTurn),
  );
  let { begins } = turn;
  if (taken !== -1 && taken < lost) {
    const step = steps[taken];
    const byBlow = step.side === "character" && step.power?.takesTurn;
    begins = byBlow ? planned[taken].ends : planned[taken].begins;
  }
  const { lengthMs } = planned[lost];
  return { begins, lengthMs, repeatMs: Math.min(lengthMs, turn.ends - begins) };
}

/**
 * The turns of a fight dividing the scene time from `from` to `ends` equally, planned at `now`. The
 * threat that stands at `from` began at `threatFrom` and runs on into the first of them.
 */
function dividedTurns(
  turns: readonly FightTurn[],
  { begins: from, ends }: Span,
  now: number,
  threatFrom = from,
): PlannedTurn[] {
  const slotMs = (ends - from) / turns.length;
  const shown = slotMs >= SHORTEST_TURN_MS;
  const edge = (index: number) => from + ((ends - from) * index) / turns.length;
  return turns.map(({ look, stepsMs, hits, flashesAtMs }, index) => {
    const turn = { begins: edge(index), ends: edge(index + 1) };
    const timings = stepsMs.map((movementsMs, step) => ({
      movementsMs,
      hit: hits?.[step] ?? null,
      flashAtMs: flashesAtMs?.[step] ?? null,
    }));
    const steps = stepsIn(turn, timings, now, slotMs);
    return {
      ...turn,
      look,
      shown,
      stillsShown: shown,
      threatFrom: shown && index > 0 ? turn.begins : threatFrom,
      steps: shown ? steps : steps.map(withoutFlash),
      loses: losesIn(turn, look, steps),
    };
  });
}

/**
 * The turns with the flashes the limit leaves room for: one is kept where fewer than three began in the
 * second before it, those of `flashed` counted in. One that began before `now` stays as it is.
 */
function withinFlashLimit(
  turns: readonly PlannedTurn[],
  flashed: readonly number[],
  now: number,
): PlannedTurn[] {
  const began = [...flashed];
  const limited = (step: PlannedStep): PlannedStep => {
    const { flashFrom } = step;
    if (flashFrom === null || flashFrom < now) return step;
    const near = began.filter((from) => from >= flashFrom - FLASH_WINDOW_MS);
    if (near.length >= MOST_FLASHES) return withoutFlash(step);
    began.push(flashFrom);
    return step;
  };
  return turns.map((turn) => ({ ...turn, steps: turn.steps.map(limited) }));
}

/**
 * When the flashes that a plan has shown before `now` began, as far back as they still bear on the
 * limit: what the plan of the next fight takes as its `flashed`.
 */
export function flashesShown(
  { turns, flashed }: FightPlan,
  now: number,
): number[] {
  const planned = turns.flatMap(({ steps }) =>
    steps.flatMap(({ flashFrom }) => (flashFrom === null ? [] : [flashFrom])),
  );
  // A plan made anew keeps the turns behind it and holds their flashes in `flashed` too.
  return [...new Set([...flashed, ...planned])].filter(
    (from) => from < now && from >= now - FLASH_WINDOW_MS,
  );
}

/**
 * The plan of a fight read at the scene time `now`, for which no plan is kept. `flashed` holds when the
 * flashes shown shortly before began, as `flashesShown` gives them of the fight before.
 */
export function planFight(
  { turns, leftMs, minutes, pace }: FightRead,
  now: number,
  madeAt: PlanMadeAt,
  flashed: readonly number[] = [],
): FightPlan {
  const planOf = (runIn: Span | null, slots: Span): FightPlan => ({
    runIn,
    turnsFrom: slots.begins,
    turns: withinFlashLimit(dividedTurns(turns, slots, now), flashed, now),
    threatFrom: slots.begins,
    pace,
    flashed,
  });
  if (madeAt === "fightUnderWay") {
    // Only the turns' share of a fight is bounded: a longer one, of a saved game changed by hand, has
    // its turns in its last minutes, and both sides threaten until they are counted (D-386).
    const counted =
      turns.length === 0 ? minutes : Math.min(minutes, BALANCE.combatMinutes);
    const wholeMs =
      (counted * 1000) / (BALANCE.gameMinutesPerRealSecond * pace);
    const ends = now + leftMs;
    const begins = ends - wholeMs + Math.min(RUN_IN_MS / pace, wholeMs);
    return planOf(null, { begins, ends });
  }
  const sceneMs = Math.max(leftMs, SHORTEST_LEFT_MS);
  const runInMs = madeAt === "attack" ? Math.min(RUN_IN_MS / pace, sceneMs) : 0;
  const begins = now + runInMs;
  const runIn = runInMs === 0 ? null : { begins: now, ends: begins };
  return planOf(runIn, { begins, ends: now + sceneMs });
}

/** How much of a step has played at an instant, counted in its own length. */
function playedOf({ begins, ends, lengthMs }: PlannedStep, at: number): number {
  if (at <= begins) return 0;
  return at >= ends ? lengthMs : ownTime(at - begins, ends - begins, lengthMs);
}

/**
 * The steps of a turn that has begun them, from as far as they are at `now`: the rest of them ends with
 * the turn, or sooner where at its own length it needs less than the turn has.
 */
function stepsGoingOn(
  steps: readonly PlannedStep[],
  ends: number,
  now: number,
): PlannedStep[] {
  const rest = steps.map((step) => step.lengthMs - playedOf(step, now));
  const total = rest.reduce((sum, ms) => sum + ms, 0);
  const share = Math.min(1, (ends - now) / total);
  const stop = share < 1 ? ends : now + total;
  let before = now;
  let after = total;
  return steps.map((step, index) => {
    if (rest[index] === 0) return step;
    const { lengthMs, flashAtMs } = step;
    const played = lengthMs - rest[index];
    after -= rest[index];
    const stepEnds = stop - after * share;
    // A step still to come begins where the one before it ends, with no rounding between the two.
    const begins = played === 0 ? before : stepEnds - lengthMs * share;
    const span = { begins, ends: stepEnds };
    before = stepEnds;
    // The time of a flash the step has passed stands: it was shown then, or left out for good.
    const passed = flashAtMs !== null && flashAtMs < played;
    const flashFrom = passed ? step.flashFrom : flashIn(span, step, now);
    return { ...step, ...span, flashFrom };
  });
}

/** The movement of a loss that has begun, going on from as far as it is to the new end of its turn. */
function losesOn(
  { begins, lengthMs, repeatMs }: NonNullable<PlannedTurn["loses"]>,
  ends: number,
  now: number,
): PlannedTurn["loses"] {
  const played = ownTime(now - begins, repeatMs, lengthMs);
  const rest = lengthMs - played;
  const share = rest > 0 ? Math.min(1, (ends - now) / rest) : 1;
  return {
    begins: now - played * share,
    lengthMs,
    repeatMs: lengthMs * share,
  };
}

/** The turn under way at `now` with the end that a change of the pace gives it. */
function pacedTurn(
  before: PlannedTurn,
  ends: number,
  now: number,
): PlannedTurn {
  const share = (ends - now) / (before.ends - now);
  const withSteps = (steps: readonly PlannedStep[]): PlannedTurn => ({
    ...before,
    ends,
    steps: steps.map((step, index) => {
      const { stillEnds } = before.steps[index];
      const moved = now + (stillEnds - now) * share;
      return { ...step, stillEnds: stillEnds <= now ? stillEnds : moved };
    }),
  });
  // A turn passed over is never made up for, also where it would now be long enough.
  if (!before.shown) return withSteps(before.steps);
  const begun = now > before.steps[0].begins;
  if (!begun && ends - now < SHORTEST_TURN_MS)
    return {
      ...withSteps(before.steps.map(withoutFlash)),
      shown: false,
      threatFrom: before.loses === null ? before.threatFrom : now,
    };
  const steps = begun
    ? stepsGoingOn(before.steps, ends, now)
    : stepsIn({ begins: now, ends }, before.steps, now);
  const { begins, look, loses } = before;
  return {
    ...withSteps(steps),
    loses:
      loses !== null && loses.begins <= now
        ? losesOn(loses, ends, now)
        : losesIn({ begins, ends }, look, steps),
  };
}

/** When the threat that stands at the end of a turn began: at that very end where none stands there. */
function threatAfter({ shown, threatFrom, steps, loses, ends }: PlannedTurn) {
  if (!shown) return threatFrom;
  return loses === null ? steps[steps.length - 1].ends : ends;
}

/** The first turn that shows something else than the plan has for it; null where none does. */
function firstChanged(
  before: readonly PlannedTurn[],
  turns: readonly FightTurn[],
): number | null {
  const count = Math.max(before.length, turns.length);
  for (let index = 0; index < count; index += 1) {
    const [old, read] = [before.at(index), turns.at(index)];
    if (!old || !read || !sameTurnLook(old.look, read.look)) return index;
  }
  return null;
}

/** The turns a new plan keeps, and from when the rest of the turns divide the time. */
type Kept = { turns: PlannedTurn[]; from: number; threatFrom: number };

/**
 * What the plan before keeps at `now`: the turns whose time has begun, up to the first one that
 * changed, the one under way ending at the new pace. `turnsFrom` is when the turns begin.
 */
function keptTurns(
  before: FightPlan,
  changed: number | null,
  {
    pace,
    fightEnds,
    turnsFrom,
  }: Record<"pace" | "fightEnds" | "turnsFrom", number>,
  now: number,
): Kept {
  const begun = before.turns.filter(({ begins }) => begins < now);
  const goesBack = changed !== null && changed < begun.length;
  const last = begun.at(-1);
  if (goesBack || last === undefined || last.ends <= now) {
    const from = Math.max(now, turnsFrom);
    const standing = fightAt(before, now, false);
    return {
      turns: goesBack ? begun.slice(0, changed) : begun,
      from,
      threatFrom: standing.kind === "threat" ? now - (standing.ms ?? 0) : from,
    };
  }
  const planEnds = before.turns[before.turns.length - 1].ends;
  const share = (fightEnds - now) / (planEnds - now);
  const underWay =
    pace === before.pace
      ? last
      : pacedTurn(last, now + (last.ends - now) * share, now);
  return {
    turns: [...begun.slice(0, -1), underWay],
    from: underWay.ends,
    threatFrom: threatAfter(underWay),
  };
}

/**
 * The plan of a fight made anew from the one before it at `now`, a reading at which time goes on; the
 * very same plan where neither the pace nor what the turns show has changed. A change of the pace plays
 * no turn again and makes up for none passed over; a change of what the turns show goes back to the
 * first turn that changed, where its time has begun (D-830).
 */
export function planFightAnew(
  before: FightPlan,
  { turns, leftMs, pace }: Omit<FightRead, "minutes">,
  now: number,
): FightPlan {
  const changed = firstChanged(before.turns, turns);
  if (changed === null && pace === before.pace) return before;
  const atPace = (time: number) => now + ((time - now) * before.pace) / pace;
  // The run-in takes its own share of the new pace, and keeps how far the creature is.
  const arriving = now < before.turnsFrom;
  const turnsFrom = arriving ? atPace(before.turnsFrom) : before.turnsFrom;
  const runIn =
    before.runIn !== null && arriving
      ? { begins: atPace(before.runIn.begins), ends: turnsFrom }
      : before.runIn;

  const fightEnds = now + Math.max(0, leftMs);
  const times = { pace, fightEnds, turnsFrom };
  const kept = keptTurns(before, changed, times, now);
  const later = dividedTurns(
    turns.slice(kept.turns.length),
    { begins: kept.from, ends: Math.max(kept.from, fightEnds) },
    now,
    kept.threatFrom,
  );
  const flashed = flashesShown(before, now);
  return {
    runIn,
    turnsFrom,
    turns: withinFlashLimit([...kept.turns, ...later], flashed, now),
    threatFrom: kept.threatFrom,
    pace,
    flashed,
  };
}

/** How far the movement of a lost turn is, over and over to the end of the turn; null before it. */
function losingAt({ loses, steps }: PlannedTurn, at: number): number | null {
  if (loses === null || at < loses.begins) return null;
  const { begins, lengthMs, repeatMs } = loses;
  const played = ownTime(at - begins, repeatMs, lengthMs) % lengthMs;
  // At the end of the steps the last image stands, not the first one of another repeat.
  const stands = at === steps[steps.length - 1].ends;
  return stands && played < ROUNDING_MS ? lengthMs : played;
}

/**
 * What a turn that is shown has at an instant from its beginning on. After the steps the free time that
 * a slower pace left shows what stood before them, and in the last turn of the fight their last image.
 */
function shownTurnAt(
  planned: PlannedTurn,
  turn: number,
  at: number,
  isLast: boolean,
  reducedMotion: boolean,
): FightInstant {
  const { steps, loses, begins, threatFrom } = planned;
  const last = steps.length - 1;
  const current = (over: (step: PlannedStep) => number) => {
    const index = steps.findIndex((step) => at < over(step));
    return index === -1 ? last : index;
  };
  if (reducedMotion) {
    const step = current(({ stillEnds }) => stillEnds);
    return { kind: "step", turn, step, ms: null, losingMs: null };
  }
  const free = (from: number, threatens: number): FightInstant =>
    loses === null
      ? { kind: "threat", turn, ms: at - threatens }
      : { kind: "wait", turn, ms: at - from, losingMs: losingAt(planned, at) };
  if (at < steps[0].begins) return free(begins, threatFrom);
  const stepsEnd = steps[last].ends;
  if (at >= stepsEnd && !isLast) return free(stepsEnd, stepsEnd);
  const step = current(({ ends }) => ends);
  const ms = playedOf(steps[step], at);
  const losingMs = losingAt(planned, Math.min(at, stepsEnd));
  return { kind: "step", turn, step, ms, losingMs };
}

/**
 * What the plan has at the scene time `at`. Until time goes on from the beginning of the turns the two
 * sides only stand, so that a fight stopped there, at the discovery of its attack, shows no threat.
 * After the last turn its last image stands, or the threat goes on where that turn is passed over.
 */
export function fightAt(
  { runIn, turnsFrom, turns, threatFrom }: FightPlan,
  at: number,
  reducedMotion: boolean,
): FightInstant {
  if (runIn !== null && at < runIn.ends && !reducedMotion) {
    const passed = Math.max(0, at - runIn.begins);
    return { kind: "runIn", share: passed / (runIn.ends - runIn.begins) };
  }
  if (at <= turnsFrom) return { kind: "stands" };
  const found = turns.findIndex(({ ends }) => at < ends);
  const turn = found === -1 ? turns.length - 1 : found;
  const planned = turns.at(turn);
  if (planned && (reducedMotion ? planned.stillsShown : planned.shown)) {
    const isLast = turn === turns.length - 1;
    return shownTurnAt(planned, turn, at, isLast, reducedMotion);
  }
  return {
    kind: "threat",
    turn: planned === undefined ? null : turn,
    ms: reducedMotion ? null : at - (planned?.threatFrom ?? threatFrom),
  };
}
