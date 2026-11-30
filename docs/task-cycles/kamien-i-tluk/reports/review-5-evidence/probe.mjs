// Probe of the reader of a previous save's programs at its new step (the translation of former kinds).
// Writes ASCII results to stdout; run from the worktree root after the build.
import { readPreviousPrograms } from "../../dist/browser/sim/previous-programs.js";

const results = [];
function record(label, fn) {
  try {
    const value = fn();
    results.push(`${label}: ${value}`);
  } catch (error) {
    results.push(`${label}: THREW ${error && error.name}`);
  }
}

const rule = (action, id = 1) =>
  `{"id":${id},"condition":{"kind":"always"},"action":${action}}`;
const programJson = (rules, extra = "") =>
  `{"groups":[{"id":1,"name":"G","condition":{"kind":"always"},"rules":[${rules}]}],"nextGroupId":2,"nextRuleId":9,"tripPlan":{"take":[],"bring":[]}${extra}}`;
const docJson = (version, program) =>
  `{"version":${version},"game":{"programs":[{"id":1,"name":"P","program":${program}${version >= 9 ? ',"contentRevision":0' : ""}}]}}`;
const summary = (read) =>
  !read.ok
    ? "unreadable"
    : read.items
        .map((item) =>
          item.kind === "read"
            ? `read ${JSON.stringify(item.program.groups.map((g) => g.rules.map((r) => r.action)))}`
            : `skipped`,
        )
        .join(" | ");

for (const version of [12, 8]) {
  const cases = {
    "former with own __proto__ holding item": programJson(
      rule('{"kind":"strikeWithStick","__proto__":{"item":"bandage"}}'),
    ),
    "former whose kind stands only in __proto__": programJson(
      rule('{"__proto__":{"kind":"strikeWithStick"}}'),
    ),
    "rule whose action stands only in __proto__": programJson(
      '{"id":1,"condition":{"kind":"always"},"__proto__":{"action":{"kind":"strikeWithStick"}}}',
    ),
    "rule with own action and __proto__ action": programJson(
      '{"id":1,"condition":{"kind":"always"},"action":{"kind":"strikeWithStick"},"__proto__":{"action":{"kind":"fly"}}}',
    ),
    "program with own __proto__ key": programJson(
      rule('{"kind":"strikeWithStick"}'),
      ',"__proto__":{"groups":[]}',
    ),
    "program whose groups stand only in __proto__":
      '{"__proto__":{"groups":[]},"nextGroupId":2,"nextRuleId":2,"tripPlan":{"take":[],"bring":[]}}',
    "action that is a number": programJson(rule("5")),
    "action that is a list holding the former": programJson(
      rule('[{"kind":"strikeWithStick"}]'),
    ),
    "rule that is a string": programJson('"strikeWithStick"'),
    "rules that is an object": `{"groups":[{"id":1,"name":"G","condition":{"kind":"always"},"rules":{"0":${rule('{"kind":"strikeWithStick"}')}}}],"nextGroupId":2,"nextRuleId":9,"tripPlan":{"take":[],"bring":[]}}`,
    "former with kind duplicated (last wins in JSON)": programJson(
      rule('{"kind":"kick","kind":"strikeWithStick"}'),
    ),
    "former strike in a group condition": `{"groups":[{"id":1,"name":"G","condition":{"kind":"strikeWithStick"},"rules":[]}],"nextGroupId":2,"nextRuleId":2,"tripPlan":{"take":[],"bring":[]}}`,
    "new strike with stick in an old document": programJson(
      rule('{"kind":"strike","item":"stick"}'),
    ),
  };
  for (const [label, program] of Object.entries(cases)) {
    record(`v${version} ${label}`, () => {
      const text = docJson(version, program);
      const document = JSON.parse(text);
      const read = readPreviousPrograms(document);
      const unchanged = JSON.stringify(document) === JSON.stringify(JSON.parse(text));
      return `${summary(read)} [document unchanged: ${unchanged}]`;
    });
  }
}

record("v13 document with the former strike", () =>
  summary(readPreviousPrograms(JSON.parse(docJson(13, programJson(rule('{"kind":"strikeWithStick"}')))))),
);

// Cyclic value (structuredClone can make it; JSON cannot): an action that is its own rule.
record("cyclic rule as its own action", () => {
  const document = JSON.parse(docJson(12, programJson(rule('{"kind":"strikeWithStick"}'))));
  const r = document.game.programs[0].program.groups[0].rules[0];
  r.action = r;
  return summary(readPreviousPrograms(document));
});

// Huge: 200000 rules of the former strike in one group.
record("200000 rules of the former strike", () => {
  const rules = [];
  for (let i = 1; i <= 200000; i += 1)
    rules.push({ id: i, condition: { kind: "always" }, action: { kind: "strikeWithStick" } });
  const document = {
    version: 12,
    game: {
      programs: [
        {
          id: 1,
          name: "P",
          contentRevision: 0,
          program: {
            groups: [{ id: 1, name: "G", condition: { kind: "always" }, rules }],
            nextGroupId: 2,
            nextRuleId: 200001,
            tripPlan: { take: [], bring: [] },
          },
        },
      ],
    },
  };
  const start = performance.now();
  const read = readPreviousPrograms(document);
  const ms = Math.round(performance.now() - start);
  const item = read.items[0];
  return `${item.kind} ${item.kind === "read" ? JSON.stringify(item.program.groups[0].rules[199999].action) : ""} in ${ms} ms; document action still ${document.game.programs[0].program.groups[0].rules[0].action.kind}`;
});

// Non-JSON: a getter on an extra key of a program (no document fetched as JSON holds one).
record("getter that throws on an extra key of the program (non-JSON)", () => {
  const document = JSON.parse(docJson(12, programJson(rule('{"kind":"kick"}'))));
  Object.defineProperty(document.game.programs[0].program, "extra", {
    enumerable: true,
    get() {
      throw new TypeError("getter");
    },
  });
  return summary(readPreviousPrograms(document));
});

// Sharing: the translated action of two reads and the table are distinct objects.
record("two reads share no translated action", () => {
  const document = JSON.parse(docJson(12, programJson(rule('{"kind":"strikeWithStick"}') + "," + rule('{"kind":"strikeWithStick"}', 2))));
  const first = readPreviousPrograms(document).items[0].program;
  const second = readPreviousPrograms(document).items[0].program;
  const a = first.groups[0].rules[0].action;
  const b = first.groups[0].rules[1].action;
  const c = second.groups[0].rules[0].action;
  return `same within read: ${a === b}, same across reads: ${a === c}`;
});

console.log(results.join("\n"));
