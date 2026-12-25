import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { composeMaps, MAPS } from "../../dist/browser/sim/data/maps.js";
import { playCampaign, programsOf } from "../../balance/campaign.mjs";
import { measureRow } from "../../balance/check-map.mjs";
import { runCommand } from "../../balance/cli.mjs";
import {
  archetypeOf,
  buildSkills,
  runOnce,
  sweep,
} from "../../balance/engine.mjs";
import { loopOnce } from "../../balance/loop.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { trace } from "../../balance/trace.mjs";
import {
  always,
  craft,
  program,
  REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAMS,
} from "../sim/reference-programs.mjs";

// The archetype a map's data name for the balance instrument (`measuredBy`): the single-map modes
// build on the map the character of that archetype, and the campaign, which plays one mage, refuses
// such a map. The map laid here is solved by a club made on it, which only the craftsman's skills
// make, so the outcome of a map run tells which character the mode built.

const CHEST = { stone: 1, stick: 1, rope: 1 };
const clubMaker = program({
  take: [
    ["stone", 1],
    ["stick", 1],
    ["rope", 1],
  ],
  groups: [{ name: "Program", rules: [[always, craft("club")]] }],
});

/** The overlay of the map `clubOrder`, which names `measuredBy` where one is given. */
function clubOverlay(measuredBy) {
  return {
    MAPS: {
      clubOrder: {
        ...MAPS.forestEdge,
        name: "Zamówienie próbne",
        solving: { madeHere: { items: [{ item: "club", count: 1 }] } },
        ...(measuredBy && { measuredBy }),
      },
    },
  };
}

/** Lays the map of `clubOverlay` for the time of `work`. */
async function onClubMap(measuredBy, work) {
  const restore = applyOverlay(clubOverlay(measuredBy));
  try {
    return await work();
  } finally {
    restore();
  }
}

const once = { mapId: "clubOrder", program: clubMaker, chest: CHEST };
const CASES = [
  ["a map that names the craftsman", "craftsman", "solved"],
  ["the same map without the entry", undefined, "cap"],
];

for (const [name, measuredBy, outcome] of CASES) {
  const solved = outcome === "solved";

  test(`sweep and trace of ${name} build ${solved ? "the craftsman" : "the mage"}`, () =>
    onClubMap(measuredBy, () => {
      const run = { ...once, capMinutes: 60 };
      assert.equal(runOnce({ ...run, seed: 1 }).outcome, outcome);
      assert.equal(sweep({ ...run, seeds: [1] }).results[0].outcome, outcome);
      assert.equal(trace({ ...run, seed: 1 }).outcome, outcome);
    }));

  test(`the loop and the map check of ${name} build ${solved ? "the craftsman" : "the mage"}`, () =>
    onClubMap(measuredBy, () => {
      const looped = loopOnce({ ...once, seed: 1, checkpoints: [1] });
      assert.equal(looped.readings[0].completed > 0, solved);
      const row = measureRow({
        mapId: "clubOrder",
        programLabel: "P1",
        program: clubMaker,
        sweepSeeds: [1],
        loopSeeds: [1],
      });
      assert.equal(row.solvedShare, solved ? 100 : 0);
    }));
}

/** The options of a command of one map run with practice of a skill only the craftsman has. */
const craftsmanPractice = {
  map: "clubOrder",
  program: "forestBest",
  seeds: [1],
  cap: 5,
  hours: [1],
  practice: { weaponCrafting: 10 },
};

test("the commands sweep, trace and loop give the skills of the map's archetype, and refuse those the mage lacks on a map without the entry", async () => {
  for (const command of ["sweep", "trace", "loop"]) {
    await onClubMap("craftsman", () =>
      assert.doesNotReject(runCommand(command, craftsmanPractice), command),
    );
    await onClubMap(undefined, () =>
      assert.rejects(
        runCommand(command, craftsmanPractice),
        /weaponCrafting/,
        command,
      ),
    );
  }
});

test("the map check command gives the skills of the archetype of each map it checks", async () => {
  const directory = mkdtempSync(path.join(tmpdir(), "measured-archetype-"));
  try {
    const overlay = path.join(directory, "club.json");
    writeFileSync(overlay, JSON.stringify(clubOverlay("craftsman")), "utf8");
    // Refused before any map run: the craftsman has no spell, the mage has this one.
    await assert.rejects(
      runCommand("check-map", {
        overlays: [overlay],
        programs: ["forestBest"],
        practice: { flameSpell: 1 },
      }),
      /flameSpell/,
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("a rung takes the archetype from the map that opens it", () => {
  const { second } = composeMaps({
    first: { ...MAPS.forestEdge, measuredBy: "craftsman" },
    second: {
      opensAfter: "first",
      layout: "forestEdge1",
      time: "noon",
      weather: "clear",
      solvingText: "s",
      goalText: "g",
      completionText: "c",
    },
  });
  assert.equal(second.measuredBy, "craftsman");
});

test("the archetype of a map is the one its data name, the mage where they name none", () =>
  onClubMap("craftsman", () => {
    assert.equal(archetypeOf("clubOrder"), "craftsman");
    assert.equal(archetypeOf("forestEdge"), "elementalMage");
  }));

// Catches a program written with no archetype, or with a name the data lack, which would count for no
// character.
test("every reference program names an archetype of the data, and no name stands for no program", () => {
  assert.deepEqual(
    Object.keys(REFERENCE_PROGRAM_ARCHETYPES).sort(),
    Object.keys(REFERENCE_PROGRAMS).sort(),
  );
  for (const [id, archetype] of Object.entries(REFERENCE_PROGRAM_ARCHETYPES))
    assert.ok(Object.hasOwn(ARCHETYPES, archetype), id);
});

const player = {
  name: "probe",
  days: 0.001,
  pace: 1,
  cashIn: "never",
  firstMap: "forestEdge",
  programs: { first: "forestBest", loop: "forestBest" },
};
const PLACES = [
  ["first map", { firstMap: "clubOrder" }],
  ["map of loops", { loopMapAfter: "clubOrder" }],
  ["map of an attempt", { attempts: [{ map: "clubOrder", program: "first" }] }],
];

/** One campaign of `description` on seed 1, its programs from the reference programs. */
function play(description) {
  return playCampaign({
    player: description,
    programs: programsOf(description, REFERENCE_PROGRAMS),
    seed: 1,
  });
}

test("a campaign refuses a player that names a map the craftsman measures, with the map's name", () =>
  onClubMap("craftsman", () => {
    for (const [place, changes] of PLACES)
      assert.throws(
        () => play({ ...player, ...changes }),
        /Zamówienie próbne/,
        place,
      );
  }));

test("a campaign takes a player that names a map with no entry or one that names the mage", async () => {
  for (const measuredBy of [undefined, "elementalMage"])
    await onClubMap(measuredBy, () => {
      for (const [place, changes] of PLACES)
        assert.doesNotThrow(() => play({ ...player, ...changes }), place);
    });
});

test("skills are those of the archetype given, and a rank or practice of a skill it lacks is refused by name", () => {
  const ranks = { strongBinding: 1 };
  assert.equal(
    buildSkills({ ranks }, "craftsman").weaponCrafting.ranks.strongBinding,
    1,
  );
  assert.throws(() => buildSkills({ ranks }), /strongBinding/);
  assert.throws(
    () => buildSkills({ practice: { flameSpell: 1 } }, "craftsman"),
    /flameSpell/,
  );
});
