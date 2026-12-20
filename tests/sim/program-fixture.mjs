export function programFromRules(...rules) {
  return programWithRules(rules);
}

export function programWithRules(rules) {
  const identified = Array.isArray(rules)
    ? rules.map((rule, index) =>
        rule !== null && typeof rule === "object" && !Array.isArray(rule)
          ? { ...rule, id: index + 1 }
          : rule,
      )
    : rules;
  return {
    groups: [
      {
        id: 1,
        name: "Program",
        condition: { kind: "always" },
        rules: identified,
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: Array.isArray(rules) ? rules.length + 1 : 1,
  };
}

export function programRules(program) {
  return program.groups[0].rules;
}

export function ruleActivity(action) {
  return { kind: "rule", ruleId: 1, action };
}

/**
 * The program a game state edits and carries out (D-164): the copy of the map run during a map
 * run, else the program of the list the team goes with (the one last entered with while it is on
 * the list, else the first).
 */
export function heldProgram(state) {
  if (state.run) return state.run.copy.program;
  const saved =
    state.programs.find((entry) => entry.id === state.lastEnteredProgram) ??
    state.programs[0];
  return saved.program;
}

/** Every program a game state holds: the programs of the list and, during a map run, the copy. */
export function heldPrograms(state) {
  const programs = state.programs.map((entry) => entry.program);
  return state.run ? [...programs, state.run.copy.program] : programs;
}

/** A condition that holds when fewer than `value` sticks lie on the tile; with 0 it never holds. */
export function fewerSticksThan(value) {
  return { kind: "hereBelow", resource: "stick", value };
}

/** A deep copy of `program` with `change(copy)` applied. */
export function editedProgram(program, change) {
  const copy = structuredClone(program);
  change(copy);
  return copy;
}

/** An edit: a rule that always holds and wanders is added at the end. */
export function addRule(program) {
  programRules(program).push({
    id: program.nextRuleId,
    condition: { kind: "always" },
    action: { kind: "wander" },
  });
  program.nextRuleId += 1;
}

/** An edit: the first rule is deleted. */
export function deleteFirstRule(program) {
  programRules(program).shift();
}

/** An edit: the first two rules change places. */
export function swapFirstTwoRules(program) {
  const rules = programRules(program);
  [rules[0], rules[1]] = [rules[1], rules[0]];
}

/** An edit: the condition of the first rule becomes "fewer than 1 sticks here". */
export function changeFirstRuleCondition(program) {
  programRules(program)[0].condition = fewerSticksThan(1);
}

/** An edit: the action of the second rule becomes wandering. */
export function changeSecondRuleAction(program) {
  programRules(program)[1].action = { kind: "wander" };
}

/** An edit: the first group is renamed "Renamed". */
export function renameFirstGroup(program) {
  program.groups[0].name = "Renamed";
}

/** An edit: the condition of the first group becomes "fewer than 5 sticks here". */
export function changeFirstGroupCondition(program) {
  program.groups[0].condition = fewerSticksThan(5);
}
