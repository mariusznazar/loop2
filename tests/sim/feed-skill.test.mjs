// „Nakarm — {jedzenie}” grows „Jedzenie” for every character (D-479), „Długi krok” shortens „Idź — podopieczni”
// as it shortens „Idź — piec”, and each portion given yields an event with the person and the food. Each case
// lays those fed on Las for its own time, as in feed.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newBackpack } from "../../dist/browser/sim/character.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { actionMinutes } from "../../dist/browser/sim/skills.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { withLaidMap } from "./laid-map.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const HERE = { at: { col: 1, row: 1 }, people: ["oldMan", "girl"] };
const feeding = (item) =>
  programFromRules({
    condition: { kind: "always" },
    action: { kind: "feed", item },
  });

/** A map run of Las at minute 0, the character carrying `berry` and the skills given. */
const sent = (program, skills) =>
  newMapRun(
    MAPS.forest,
    3,
    program,
    { mapId: "forest", characterId: 1 },
    { backpack: { ...newBackpack(), berry: 1 }, skills },
  ).run;

/** `run` with the satiety of each of those fed as given, nobody holding a dish. */
const fedWith = (run, ...satieties) => ({
  ...run,
  fed: satieties.map((satiety) => ({ satiety, dish: null })),
});

function after(run, minutes, program) {
  let current = run;
  const events = [];
  for (let i = 0; i < minutes; i += 1) {
    const stepped = stepMinute(current, MAPS.forest, program);
    current = stepped.run;
    events.push(...stepped.events);
  }
  return { run: current, events };
}

test("a portion given grows „Jedzenie” by one for every archetype and no other skill", () => {
  // decision: D-479 "Every character may feed those on a map (D-1090), and each portion given with „Nakarm” (D-1091) grows „Jedzenie” of the character that gives it, by 1."
  for (const archetypeId of Object.keys(ARCHETYPES)) {
    withLaidMap("forest", { fed: HERE }, () => {
      const { skills } = createCharacter(newKnowingGame(), "Ala", archetypeId)
        .state.team.characters[0];
      const program = feeding("berry");
      const run = fedWith(sent(program, skills), 40, 40);
      const { run: done } = after(run, 5, program);
      assert.deepEqual(done.practice, { eating: 1 }, archetypeId);
    });
  }
});

test("„Długi krok” shortens „Idź — podopieczni” as it shortens „Idź — piec”", () => {
  const withLongStep = Object.fromEntries(
    Object.keys(SKILLS).map((id) => [
      id,
      { practice: 0, ranks: id === "exploration" ? { longStep: 1 } : {} },
    ]),
  );
  const withoutBranch = Object.fromEntries(
    Object.keys(SKILLS).map((id) => [id, { practice: 0, ranks: {} }]),
  );
  // A walk of 5 minutes: each rank of „Długi krok” takes 2 minutes off both walks alike.
  assert.equal(actionMinutes(5, "walkToWanderers", withoutBranch), 5);
  assert.equal(actionMinutes(5, "walkToWanderers", withLongStep), 3);
  assert.equal(
    actionMinutes(5, "walkToWanderers", withLongStep),
    actionMinutes(5, "walkToFurnace", withLongStep),
  );
});

test("each portion given yields one event with the person and the food", () => {
  withLaidMap("forest", { fed: HERE }, () => {
    const program = feeding("berry");
    const skills = createCharacter(newKnowingGame(), "Ala").state.team
      .characters[0].skills;
    // Both of those fed stand at the same satiety, so the portion goes to the first of them.
    const run = fedWith(sent(program, skills), 40, 40);
    const { events } = after(run, 5, program);
    assert.deepEqual(
      events.filter((event) => event.kind === "fedPortion"),
      [{ kind: "fedPortion", minute: 5, person: "oldMan", item: "berry" }],
    );
  });
});

test("a berry the character eats among those fed yields no event of a portion", () => {
  withLaidMap("forest", { fed: HERE }, () => {
    const program = programFromRules({
      condition: { kind: "always" },
      action: { kind: "eat", item: "berry" },
    });
    const skills = createCharacter(newKnowingGame(), "Ala").state.team
      .characters[0].skills;
    const { run, events } = after(
      fedWith(sent(program, skills), 40, 40),
      5,
      program,
    );
    assert.equal(run.character.backpack.berry, 0, "precondition: eaten");
    assert.deepEqual(
      events.filter((event) => event.kind === "fedPortion"),
      [],
    );
  });
});
