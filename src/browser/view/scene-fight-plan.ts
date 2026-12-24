/**
 * The plan of a fight (D-831): the scene time each of its turns begins and ends at, whether the turn is
 * shown, and where its threat and its steps stand in it, and what the plan has at an instant. The plan
 * is made at a reading, and a frame only looks an instant up in it, so an instant asked for twice is the
 * same. It names no creature, action or picture. Pure: no page and no clock; nothing runs when the
 * module is imported.
 */
import { BALANCE } from "../sim/data/balance.js";
import type { TurnLook } from "./scene-turn-looks.js";

/** How long the creature that attacks runs in, in milliseconds at the pace 1. */
const RUN_IN_MS = 300;

/** The shortest time left at an attack: no result can come before the clock's next reading. */
const SHORTEST_LEFT_MS = 200;

/** The shortest turn whose actions a player can tell, in milliseconds of real time, however many steps it has. */
const SHORTEST_TURN_MS = 160;

/** A turn as the plan is asked for it: what it shows and the length of each of its steps, in milliseconds. */
export type FightTurn = { look: TurnLook; stepsMs: readonly number[] };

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

export type PlannedStep = Span & {
  lengthMs: number;
  /** Where its still picture gives way to the next one under reduced motion. */
  stillEnds: number;
};

export type PlannedTurn = Span & {
  look: TurnLook;
  /** Whether it is long enough to show; through any other turn both sides threaten. */
  shown: boolean;
  /** When the threat that stands in it began: earlier than the turn where it runs on from a turn passed over. */
  threatFrom: number;
  /** One for each step of the look; from the turn's beginning to the first of them the threat stands. */
  steps: PlannedStep[];
  /** From when, to the end of the turn, the creature loses it, and how long the movement of that is. */
  loses: { begins: number; lengthMs: number } | null;
};

export type FightPlan = {
  /** The run-in of the creature; null where it already stands. */
  runIn: Span | null;
  turnsFrom: number;
  turns: PlannedTurn[];
};

/** What a fight shows at an instant; `turn` and `step` count in the plan and in the look. */
export type FightInstant =
  | { kind: "runIn"; share: number }
  /** Neither side does anything yet. */
  | { kind: "stands" }
  /** `ms` counts from the beginning of the threat, and is null under reduced motion. */
  | { kind: "threat"; turn: number | null; ms: number | null }
  /**
   * The time before the steps of a turn the creature loses, in which the character stands ready.
   * `losingMs` is null while the creature stands still, before the spell that takes the turn.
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
  // Multiplied before divided, so a boundary between two images stays exact.
  return givenMs < lengthMs ? (passed * lengthMs) / givenMs : passed;
}

/** The steps at the end of the turn at their own lengths, or through all of it at one share of them. */
function stepsIn(
  turn: Span,
  slotMs: number,
  lengths: readonly number[],
): PlannedStep[] {
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const given = Math.min(slotMs, total);
  // Taken from the turn itself where the steps fill it: a rounding between the two would be a threat.
  let begins = slotMs > total ? turn.ends - total : turn.begins;
  let after = total;
  return lengths.map((lengthMs, index) => {
    after -= lengthMs;
    const step = { begins, ends: turn.ends - (after * given) / total };
    begins = step.ends;
    return {
      ...step,
      lengthMs,
      stillEnds: turn.begins + (slotMs * (index + 1)) / lengths.length,
    };
  });
}

/**
 * From when the creature loses the turn: from its beginning, or from the spell of the character that
 * takes it in the same turn, which the look tells by a creature that only stands at it.
 */
function losesIn(
  begins: number,
  { steps }: TurnLook,
  planned: readonly PlannedStep[],
): PlannedTurn["loses"] {
  const lost = steps.findIndex(
    (step) => step.side === "creature" && step.action === "lost",
  );
  if (lost === -1) return null;
  const taken = steps.findIndex(
    (step) => step.side === "character" && step.answer === "stands",
  );
  return {
    begins: taken === -1 || taken > lost ? begins : planned[taken].begins,
    lengthMs: planned[lost].lengthMs,
  };
}

/** The turns of a fight dividing the scene time from `from` to `ends` equally. */
function dividedTurns(
  turns: readonly FightTurn[],
  from: number,
  ends: number,
): PlannedTurn[] {
  const slotMs = (ends - from) / turns.length;
  const shown = slotMs >= SHORTEST_TURN_MS;
  const edge = (index: number) => from + ((ends - from) * index) / turns.length;
  return turns.map(({ look, stepsMs }, index) => {
    const turn = { begins: edge(index), ends: edge(index + 1) };
    const steps = stepsIn(turn, slotMs, stepsMs);
    return {
      ...turn,
      look,
      shown,
      threatFrom: shown ? turn.begins : from,
      steps,
      loses: losesIn(turn.begins, look, steps),
    };
  });
}

/** The plan of a fight read at the scene time `now`. */
export function planFight(
  { turns, leftMs, minutes, pace }: FightRead,
  now: number,
  madeAt: PlanMadeAt,
): FightPlan {
  if (madeAt === "fightUnderWay") {
    // Only the turns' share of a fight is bounded: a longer one, of a saved game changed by hand, has
    // its turns in its last minutes, and both sides threaten until they are counted (D-386).
    const counted =
      turns.length === 0 ? minutes : Math.min(minutes, BALANCE.combatMinutes);
    const wholeMs =
      (counted * 1000) / (BALANCE.gameMinutesPerRealSecond * pace);
    const ends = now + leftMs;
    const turnsFrom = ends - wholeMs + Math.min(RUN_IN_MS / pace, wholeMs);
    return {
      runIn: null,
      turnsFrom,
      turns: dividedTurns(turns, turnsFrom, ends),
    };
  }
  const sceneMs = Math.max(leftMs, SHORTEST_LEFT_MS);
  const runInMs = madeAt === "attack" ? Math.min(RUN_IN_MS / pace, sceneMs) : 0;
  const turnsFrom = now + runInMs;
  return {
    runIn: runInMs === 0 ? null : { begins: now, ends: turnsFrom },
    turnsFrom,
    turns: dividedTurns(turns, turnsFrom, now + sceneMs),
  };
}

/** How far the movement of a lost turn is, over and over to the end of the turn; null before it. */
function losingAt({ loses, ends }: PlannedTurn, at: number): number | null {
  if (loses === null || at < loses.begins) return null;
  const { begins, lengthMs } = loses;
  const played = ownTime(at - begins, ends - begins, lengthMs) % lengthMs;
  // At the end of the turn the last image stands, not the first one of another repeat.
  return at === ends && played === 0 ? lengthMs : played;
}

/** What a turn that is shown has at an instant from its beginning to its end. */
function shownTurnAt(
  planned: PlannedTurn,
  turn: number,
  at: number,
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
  const step = current(({ ends }) => ends);
  const { lengthMs, ...span } = steps[step];
  const losingMs = losingAt(planned, at);
  if (at < span.begins)
    return loses === null
      ? { kind: "threat", turn, ms: at - threatFrom }
      : { kind: "wait", turn, ms: at - begins, losingMs };
  const ms = ownTime(at - span.begins, span.ends - span.begins, lengthMs);
  return { kind: "step", turn, step, ms, losingMs };
}

/**
 * What the plan has at the scene time `at`. Until time goes on from the beginning of the turns the two
 * sides only stand, so that a fight stopped there, at the discovery of its attack, shows no threat.
 * After the last turn its last image stands, or the threat goes on where that turn is passed over.
 */
export function fightAt(
  { runIn, turnsFrom, turns }: FightPlan,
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
  if (planned?.shown)
    return shownTurnAt(
      planned,
      turn,
      Math.min(at, planned.ends),
      reducedMotion,
    );
  return {
    kind: "threat",
    turn: planned === undefined ? null : turn,
    ms: reducedMotion ? null : at - (planned?.threatFrom ?? turnsFrom),
  };
}
