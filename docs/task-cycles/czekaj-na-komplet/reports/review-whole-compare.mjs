import { createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
const root = pathToFileURL(process.cwd() + "/");
const from = (p) => import(new URL(p, root));
const { createCharacter, setProgram, withSaveTime } = await from("dist/browser/sim/game.js");
const { catchUp, startLoop } = await from("dist/browser/sim/loop.js");
const { judgeOnSeeds } = await from("dist/browser/sim/judging.js");
const { campProgramsOf, rule } = await from("tests/sim/camp-fixture.mjs");
const { REFERENCE_PROGRAMS } = await from("tests/sim/reference-programs.mjs");
const { completedByAll, newKnowingGame } = await from("tests/sim/understanding-fixture.mjs");
const S = 1_760_000_800_000, hash = (v) => createHash("sha256").update(JSON.stringify(v, (k, x) => x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1))) : x)).digest("hex").slice(0, 12);
const names = Object.keys(REFERENCE_PROGRAMS);
let ends = 0, ran = 0; const out = [];
for (let round = 0; round < names.length; round += 1)
  for (const map of ["forest", "forestDeep"]) {
    const program = REFERENCE_PROGRAMS[names[round]];
    try {
      let state = setProgram(newKnowingGame(), program).state;
      for (const a of ["craftsman", "elementalMage", "craftsman"]) state = createCharacter(state, "Ala", a).state;
      state = completedByAll({ ...state, solvedMaps: ["forestEdge", "forest", "forestDeep"] });
      const people = [{}, {}, { rules: [rule({ kind: "craft", item: "rope" })] }];
      const c = campProgramsOf(people);
      state = { ...state, programs: [...state.programs, ...c.programs], campPrograms: c.campPrograms,
        camp: { ...state.camp, campfireMinutes: 9999 },
        team: { ...state.team, chest: { pieces: { berry: 20, stick: 20, fiber: 20, moss: 5 } } } };
      const j = judgeOnSeeds(state, { mapId: map, characterId: 1, programId: 1 }); delete j.wholeTake;
      for (const id of [1, 2]) state = startLoop(state, { mapId: map, characterId: id, programId: 1 }, S).state;
      const r = catchUp(withSaveTime(state, S), S + 4000 * 60000);
      ends += r.events.length; ran += 1;
      out.push([names[round], map, hash(r), hash(j)].join(" "));
    } catch (e) { out.push(names[round] + " " + map + " ERR " + String(e.message).slice(0, 80)); }
  }
console.log(out.join("\n")); console.log({ ran, ends });
