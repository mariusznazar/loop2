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
