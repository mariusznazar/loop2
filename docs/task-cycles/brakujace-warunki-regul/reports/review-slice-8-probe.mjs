// usage: npm run build, then node <this file>; reads the built simulation in dist/ of the worktree
import { isDeepStrictEqual } from "node:util";
import { carriedSave } from "../../../../dist/browser/sim/carried-save.js";
import { loadSavedGame, savedGame } from "../../../../dist/browser/sim/saved-game.js";
import { DOCUMENT } from "../../../../tests/sim/saved-game-fixture.mjs";
import { DOCUMENT_OF_33 } from "../../../../tests/sim/carried-document-33.mjs";
let bad = 0;
const say = (n, ok, x = "") => { if (!ok) bad++; console.log(ok ? "ok " : "BAD", n, x); };
const thrower = { toString() { throw new Error("t"); } };
const values = { true: true, false: false, null: null, one: 1, str: "true", obj: {}, arr: [true], thrower, sym: Symbol("s"), big: 10n, undef: undefined };
const conds = [
  { kind: "always" }, { kind: "itemAtLeast", item: "stick", value: 1 }, { kind: "healthBelow", value: 40 },
  { kind: "noSuchKind", value: 1 }, { kind: "__proto__" }, { kind: "constructor" }, { kind: "emptyPlace", place: "head" },
];
const put = (doc, c) => { const d = structuredClone(doc); d.game.programs[0].program.groups[0].rules[0].condition = c; return d; };
for (const [dn, doc] of [["34", DOCUMENT], ["33", DOCUMENT_OF_33]])
  for (const c of conds) for (const [vn, v] of Object.entries(values)) for (const wrap of [0, 1]) {
    const one = { ...c, opposite: v };
    const cond = wrap ? { connective: "all", parts: [one, { kind: "always" }], } : one;
    const d = put(doc, cond); const n = `${dn} ${c.kind} opposite=${vn} wrap=${wrap}`;
    try {
      const l = loadSavedGame(d);
      const valid = dn === "34" && v === true && ["healthBelow", "emptyPlace"].includes(c.kind);
      if (l.ok !== valid) say(n + " load", false, JSON.stringify(l.reason));
      const a = carriedSave(d, 1_800_000_000_000);
      if (a.kind !== "carried") { say(n + " carry", false, a.kind); continue; }
      const again = loadSavedGame(JSON.parse(JSON.stringify(savedGame(a.state))));
      if (!again.ok) say(n + " reload", false, again.reason);
      const got = a.state.programs[0].program.groups[0].rules[0].condition;
      if (valid || (v === true && ["healthBelow", "emptyPlace"].includes(c.kind)))
        if (!isDeepStrictEqual(got, cond)) say(n + " kept", false, JSON.stringify(got));
    } catch (e) { say(n + " threw", false, e.message); }
  }
// the key on a list and on an action
for (const v of [true, false]) {
  const list = put(DOCUMENT, { connective: "all", parts: [{ kind: "always" }, { kind: "always" }], opposite: v });
  say("list opposite refused by the load", !loadSavedGame(list).ok);
  const act = structuredClone(DOCUMENT); act.game.programs[0].program.groups[0].rules[0].action.opposite = v;
  say("action opposite refused by the load", !loadSavedGame(act).ok);
  const a = carriedSave(act, 1_800_000_000_000);
  say("action carried without it", a.kind === "carried" && isDeepStrictEqual(a.state.programs[0].program.groups[0].rules[0].action, DOCUMENT.game.programs[0].program.groups[0].rules[0].action));
}
// inherited key
const inh = Object.create({ opposite: true }); Object.assign(inh, { kind: "healthBelow", value: 40 });
say("inherited key not admitted as a direction", (() => { const l = loadSavedGame(put(DOCUMENT, { kind: "always" })); return l.ok; })());
const w = structuredClone(DOCUMENT); w.game.programs[0].program.groups[0].rules[0].condition = inh;
const li = loadSavedGame(w); console.log("inherited:", li.ok, li.reason);
// a wrong direction's gone name
const g = carriedSave(put(DOCUMENT, { kind: "itemBelow", item: "noItem", value: 3, opposite: true }), 1_800_000_000_000);
console.log(Buffer.from(JSON.stringify(g.state.programs[0].program.groups[0].rules[0].condition)).toString("latin1"));
// loop copy and manual run of the current document keep directions
say("current document loads whole", isDeepStrictEqual(loadSavedGame(structuredClone(DOCUMENT)), { ok: true, state: DOCUMENT.game }));
console.log("bad", bad);
