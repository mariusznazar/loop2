// Invariant walk-target: A program rule that goes to one or several resources takes the character one
// move toward one of the revealed tiles holding some of each of them that lie nearest in game minutes
// of walking.
//
// The map run is driven through the public functions of the built game: `createCharacter`,
// `setProgram`, `send` and `advanceMinutes` one game minute at a time, from a game whose
// Understanding holds everything the data lists and whose first map is solved, so that the rules
// of the program stay what the check drives. After every input the JSON of the map run is
// recorded.
//
// Reading of the sentence:
// - a program rule that goes to resources, carried out: the map run's `current` activity is a rule
//   whose action is `{kind: 'walkTo', resource}`, with the second and the third resource in `besides`
//   where it has them, starting at its `startMinute`;
// - a revealed tile holding some of each: a tile with `revealed` true and a stock of every one of the
//   resources above 0;
// - game minutes of walking from one tile to another: the least sum, over the tiles entered on the
//   way from one to its neighbour (axial offsets written out below), of the game minutes of
//   entering each (`stepMinutes`); any tile of the map run may be passed through;
// - one move toward one of the nearest: the move's target tile (`stepTo`) is a neighbour of the
//   character's tile, the character stands on it at the move's end, and entering it plus walking
//   on from it to some revealed tile holding some of each that lies nearest takes exactly the game
//   minutes of walking from the character's tile to that tile; a going started where no revealed
//   tile holds some of each is no move toward one, and one started where the character stands on
//   such a tile is none either, since that tile itself lies nearest, at 0 minutes.
//
// Where going to a resource can start at all is walk-feasibility, checked in
// `walk-feasibility.test.mjs`; this check reads only the goings that were started.
//
// Scenarios on the map Las (`forest`) with the archetype `elementalMage`: for each R of
// stick, berry, moss, fiber, stick with berry, and berry with stick and moss, 235 game minutes on the seeds of the real times T, T_OTHER and
// MORE, in which the program "always -> go to R", "always -> explore", "always -> wander"
// alternates every 40 game minutes with "always -> explore", "always -> wander", so that the
// character roams away before it goes again. Every going to R the runs start is
// checked.
//
// Controls, so the check can fail: the runs together must start going to a resource more than 100
// times, at more than 5 of which the nearest tiles lie two or more tiles away; and the comparison
// flags made-up records with a move away from the nearest tiles, a move toward a tile farther than
// another revealed one holding some of each, and a move whose end leaves the character elsewhere
// than its target.
//
// Does NOT cover: where going can start (walk-feasibility); conditions that can fail; maps other
// than Las.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it, and the character sent: the first one a new game
// creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const T = 1760000000000;
const T_OTHER = 1760000123456;
// Further real times of a send, for more layouts in the main scenario.
const MORE = [
  1760000200000, 1760000300000, 1760000400000, 1760000500000, 1760000600000,
  1760000700000, 1760000800000, 1760000900000, 1760001000000,
];
const REAL_TIMES = [T, T_OTHER, ...MORE];
// What each program goes to: one resource, two or three (D-1230).
const WALKS = [
  ["stick"],
  ["berry"],
  ["moss"],
  ["fiber"],
  ["stick", "berry"],
  ["berry", "stick", "moss"],
];

// The six neighbours of a hexagonal tile in axial coordinates (q, r).
const NEIGHBOUR_OFFSETS = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1],
];

const ALWAYS = { kind: "always" };

function rule(condition, action) {
  return { condition, action };
}

/** The action that goes to `resources`, as the check of a program builds it. */
function goingTo([first, ...rest]) {
  const besides = rest.map((resource) => ({ resource }));
  return {
    kind: "walkTo",
    resource: first,
    ...(besides.length > 0 && { besides }),
  };
}

function program(resources) {
  return programWithRules([
    rule(ALWAYS, goingTo(resources)),
    rule(ALWAYS, { kind: "explore" }),
    rule(ALWAYS, { kind: "wander" }),
  ]);
}

// The program in force between spells of going, so that the character roams away from the
// revealed tiles holding a resource before it goes to them again.
const ROAM = programWithRules([
  rule(ALWAYS, { kind: "explore" }),
  rule(ALWAYS, { kind: "wander" }),
]);
const LONG_MINUTES = 235;
const SPELL_MINUTES = 40; // the programs alternate: going for 40 game minutes, roaming for 40

/**
 * The map run after the send and after each of `minutes` game minutes, by minute. `program` and
 * ROAM alternate every SPELL_MINUTES game minutes, starting with ROAM.
 */
function drive(going, minutes, realMs) {
  let state = withEdgeSolved(newKnowingGame());
  state = game.createCharacter(state, "Ala").state;
  state = game.setProgram(state, ROAM).state;
  state = game.send(state, SENT, realMs).state;
  const runs = [JSON.parse(JSON.stringify(state.run))];
  for (let minute = 1; minute <= minutes; minute += 1) {
    if (minute % SPELL_MINUTES === 0) {
      const goingNow = (minute / SPELL_MINUTES) % 2 === 1;
      state = game.setProgram(state, goingNow ? going : ROAM).state;
    }
    state = game.advanceMinutes(state, 1).state;
    runs.push(JSON.parse(JSON.stringify(state.run)));
  }
  assert.deepEqual(
    runs.map((run) => run.minute),
    runs.map((_, index) => index),
    "the map run did not pass one game minute per input",
  );
  return runs;
}

function key(at) {
  return `${at.q},${at.r}`;
}

function coordinates(tileKey) {
  return tileKey.split(",").map(Number);
}

/** Game minutes of walking from `start` to every tile: entering a tile costs its stepMinutes. */
function walkingMinutes(tiles, start) {
  const costOf = new Map(tiles.map((tile) => [key(tile.at), tile.stepMinutes]));
  const best = new Map([[start, 0]]);
  const queue = [[0, start]];
  while (queue.length > 0) {
    queue.sort((a, b) => a[0] - b[0]);
    const [cost, here] = queue.shift();
    if (cost > best.get(here)) continue;
    const [q, r] = coordinates(here);
    for (const [dq, dr] of NEIGHBOUR_OFFSETS) {
      const there = `${q + dq},${r + dr}`;
      if (
        costOf.has(there) &&
        cost + costOf.get(there) < (best.get(there) ?? Infinity)
      ) {
        best.set(there, cost + costOf.get(there));
        queue.push([best.get(there), there]);
      }
    }
  }
  return best;
}

function holdsSome(tile, resources) {
  return (
    tile.revealed &&
    resources.every((resource) => (tile.stock[resource] ?? 0) > 0)
  );
}

function isGoing(activity, resources) {
  return (
    activity.kind === "rule" &&
    JSON.stringify(activity.action) === JSON.stringify(goingTo(resources))
  );
}

function tileAt(run, tileKey) {
  return run.tiles.find((tile) => key(tile.at) === tileKey);
}

/** Tiles that are two or more steps from `here` in the hexagonal grid. */
function twoOrMoreAway(here, target) {
  const [hq, hr] = coordinates(here);
  const [tq, tr] = coordinates(target);
  return (
    Math.max(
      Math.abs(tq - hq),
      Math.abs(tr - hr),
      Math.abs(tq + tr - hq - hr),
    ) >= 2
  );
}

/**
 * [what breaks the sentence, counts of what was checked] for every going to `resources` the runs
 * start.
 */
function violations(runs, resources) {
  const found = [];
  const counts = { went: 0, far: 0 };
  for (const run of runs) {
    const { current, minute } = run;
    if (current.startMinute !== minute) continue;
    if (!isGoing(current.activity, resources)) continue;
    const here = key(run.character.at);
    const targets = run.tiles
      .filter((tile) => holdsSome(tile, resources))
      .map((tile) => key(tile.at));
    if (targets.length === 0) {
      found.push(
        `minute ${minute}: going to ${resources} with no revealed tile holding some to move toward`,
      );
      continue;
    }
    if (targets.includes(here)) {
      found.push(
        `minute ${minute}: going to ${resources} while the character stands on a nearest tile, so no move goes toward one`,
      );
      continue;
    }
    counts.went += 1;
    const fromHere = walkingMinutes(run.tiles, here);
    const nearest = Math.min(...targets.map((target) => fromHere.get(target)));
    const nearestTiles = targets.filter(
      (target) => fromHere.get(target) === nearest,
    );
    if (nearestTiles.some((target) => twoOrMoreAway(here, target))) {
      counts.far += 1;
    }
    if (current.stepTo === null) {
      found.push(`minute ${minute}: going to ${resources} is no move`);
      continue;
    }
    const step = key(current.stepTo);
    const [hq, hr] = coordinates(here);
    const [sq, sr] = coordinates(step);
    if (
      !NEIGHBOUR_OFFSETS.some(([dq, dr]) => dq === sq - hq && dr === sr - hr)
    ) {
      found.push(
        `minute ${minute}: the move's target ${step} is no neighbour of ${here}`,
      );
      continue;
    }
    const entering = tileAt(run, step).stepMinutes;
    const fromStep = walkingMinutes(run.tiles, step);
    if (
      !nearestTiles.some(
        (target) => entering + fromStep.get(target) === nearest,
      )
    ) {
      found.push(
        `minute ${minute}: the move from ${here} to ${step} is not toward the nearest tiles ${nearestTiles} holding ${resources}`,
      );
    }
    const end = current.endMinute;
    if (end < runs.length && key(runs[end].character.at) !== step) {
      found.push(
        `minute ${end}: the move to ${step} ends with the character elsewhere`,
      );
    }
  }
  return [found, counts];
}

test("a going to each resource takes the character one move toward the nearest revealed tiles holding it", () => {
  // invariant: walk-target
  const totals = { went: 0, far: 0, toSeveral: 0 };
  for (const resources of WALKS) {
    for (const realMs of REAL_TIMES) {
      const runs = drive(program(resources), LONG_MINUTES, realMs);
      const [found, counts] = violations(runs, resources);
      assert.deepEqual(found, [], `${resources} on the seed of ${realMs}`);
      totals.went += counts.went;
      totals.far += counts.far;
      if (resources.length > 1) totals.toSeveral += counts.went;
    }
  }
  assert.ok(
    totals.went > 100,
    `too few goings to mean much: ${JSON.stringify(totals)}`,
  );
  assert.ok(
    totals.toSeveral > 20,
    `too few goings to several resources: ${JSON.stringify(totals)}`,
  );
  assert.ok(
    totals.far > 5,
    `too few goings toward a far tile: ${JSON.stringify(totals)}`,
  );
});

/** A going whose target is no tile holding some of each of `resources`, with another neighbour of the character's tile: [index, that neighbour] or null. */
function farPick(runs, resources, picks) {
  for (const index of picks) {
    const run = runs[index];
    const here = key(run.character.at);
    const step = key(run.current.stepTo);
    if (holdsSome(tileAt(run, step), resources)) continue; // the target is itself a nearest tile
    const [hq, hr] = coordinates(here);
    for (const [dq, dr] of NEIGHBOUR_OFFSETS) {
      const there = `${hq + dq},${hr + dr}`;
      if (there !== step && tileAt(run, there) !== undefined) {
        return [index, there];
      }
    }
  }
  return null;
}

test("the comparison of goings flags a move away, a move toward a farther tile and a move that ends elsewhere", () => {
  // invariant: walk-target
  let chosen = null;
  for (const resources of WALKS) {
    for (const realMs of [T, T_OTHER]) {
      const runs = drive(program(resources), LONG_MINUTES, realMs);
      const picks = [];
      runs.forEach((run, index) => {
        if (
          run.current.startMinute === index &&
          run.current.activity.action?.kind === "walkTo" &&
          run.current.endMinute < runs.length
        ) {
          picks.push(index);
        }
      });
      const farther = farPick(runs, resources, picks);
      if (farther !== null) {
        chosen = { resources, runs, picks, farther };
        break;
      }
    }
    if (chosen !== null) break;
  }
  assert.notEqual(
    chosen,
    null,
    "no going in the runs heads for a tile two or more away",
  );
  const { resources, runs, picks, farther } = chosen;
  assert.deepEqual(violations(runs, resources)[0], []);

  // A move away: a neighbour whose walking does not lead to the nearest tiles.
  const index = picks[0];
  const run = runs[index];
  const here = key(run.character.at);
  const targets = run.tiles
    .filter((tile) => holdsSome(tile, resources))
    .map((tile) => key(tile.at));
  const fromHere = walkingMinutes(run.tiles, here);
  const nearest = Math.min(...targets.map((target) => fromHere.get(target)));
  const [hq, hr] = coordinates(here);
  let away = null;
  for (const [dq, dr] of NEIGHBOUR_OFFSETS) {
    const there = `${hq + dq},${hr + dr}`;
    if (tileAt(run, there) !== undefined) {
      const after = walkingMinutes(run.tiles, there);
      if (
        targets.every(
          (target) =>
            tileAt(run, there).stepMinutes + after.get(target) > nearest,
        )
      ) {
        away = there;
        break;
      }
    }
  }
  assert.notEqual(away, null, "no neighbour leads away from the nearest tiles");
  const moved = structuredClone(runs);
  const [aq, ar] = coordinates(away);
  moved[index].current.stepTo = { q: aq, r: ar };
  assert.ok(
    violations(moved, resources)[0].length > 0,
    "a move away goes unseen",
  );

  // A move toward a farther tile: another neighbour made a revealed tile with the resources.
  const nearer = structuredClone(runs);
  const planted = tileAt(nearer[farther[0]], farther[1]);
  planted.revealed = true;
  for (const resource of resources) planted.stock[resource] = 5;
  assert.ok(
    violations(nearer, resources)[0].length > 0,
    "a move toward a farther tile goes unseen",
  );

  // A move whose end leaves the character elsewhere.
  const elsewhere = structuredClone(runs);
  const end = elsewhere[index].current.endMinute;
  elsewhere[end].character.at = { ...elsewhere[index].character.at };
  assert.ok(
    violations(elsewhere, resources)[0].length > 0,
    "a move ending off its target goes unseen",
  );
});
