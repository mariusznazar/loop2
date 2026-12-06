# Probe of the executor of Slice 12: a measurement with the needs of reference programs gives the same
# result on one and on three threads. Run from the root of the worktree after `npm run build`:
#   python -B .runs/task-cycles/sciany-drabiny/reports/executor-12-probe-threads.py
# It copies the instrument, the built game and the reference programs into .runs/executor-12/probe/,
# adds the made-up programs of tests/balance/progression-character.test.mjs and their needs to the
# copy's reference programs file, so that every worker thread reads them, runs the measurement and
# removes the copy.
import pathlib
import shutil
import subprocess

root = pathlib.Path(".runs/executor-12/probe")
shutil.rmtree(".runs/executor-12/probe", ignore_errors=True)
shutil.copytree("balance", root / "balance")
shutil.copytree("dist/browser/sim", root / "dist/browser/sim")
(root / "tests/sim").mkdir(parents=True)

test = pathlib.Path("tests/balance/progression-character.test.mjs").read_text(encoding="utf-8")


def cut(start, end):
    a = test.index(start)
    return test[a:test.index(end, a)]


maps = cut("const MADE_UP_MAP", "const PROGRAMS = {")
programs = cut("const PROGRAMS = {", "const PRACTICE =")
reference = pathlib.Path(".runs/executor-12/probe/tests/sim/reference-programs.mjs")
text = pathlib.Path("tests/sim/reference-programs.mjs").read_text(encoding="utf-8")
needs = """
Object.assign(REFERENCE_PROGRAMS, PROGRAMS);
Object.assign(REFERENCE_PROGRAM_NEEDS, {
  gearMaker: { branches: ["strongBinding"] },
  gearDigger: { branches: ["quickMeal"] },
  gearHolder: { branches: ["quickMeal"], gear: ["club", "furTunic"] },
  gearCollector: { gear: ["club"] },
});
"""
reference.write_text(text + "\n" + programs + needs, encoding="utf-8", newline="\n")
probe = (
    """import assert from "node:assert/strict";
import { applyOverlay } from "./probe/balance/overlay.mjs";
import { measureProgression, renderProgression } from "./probe/balance/progression.mjs";
import { withThreads } from "./probe/balance/threads.mjs";
"""
    + maps
    + """
const overlay = { MAPS: MAPS_LAID };
applyOverlay(overlay);
async function on(threads) {
  const runs = [];
  const result = await withThreads(
    { threads, overlays: [overlay], sizes: { runs: 2, loops: 2 } },
    (measure) =>
      measureProgression({
        mapIds: ["gearCellar", "gearField"],
        ladder: ["gearWorkshop", "gearCellar", "gearField"],
        seeds: [1, 2, 3, 4, 5],
        programIds: ["gearMaker", "gearDigger", "gearHolder", "gearCollector"],
        practice: { toolmaking: 5, eating: 40 },
        gear: { mainHand: "stick" },
        thingProgramId: "gearHolder",
        runProgram: async (measurement) => {
          const measured = await measure.measureProgram(measurement);
          runs.push([measurement.mapId, measurement.programId, measured.results]);
          return measured;
        },
      }),
  );
  runs.sort((a, b) => `${a[0]} ${a[1]}`.localeCompare(`${b[0]} ${b[1]}`));
  return { result, runs, text: renderProgression(result) };
}
const one = await on(1);
const three = await on(3);
assert.deepEqual(three, one);
const holder = one.runs.find(([map, id]) => map === "gearField" && id === "gearHolder")[2][0];
const row = one.result.rows.find((r) => r.mapId === "gearField" && r.programId === "gearHolder");
assert.equal(holder.gear.mainHand, "club");
assert.deepEqual(holder.gearPieces.mainHand, row.stock.chestPieces[0]);
const collector = one.result.rows.find((r) => r.mapId === "gearField" && r.programId === "gearCollector");
console.log("same on 1 and 3 threads");
console.log("holder wears", JSON.stringify(holder.gearPieces.mainHand), "stock runs", row.stock.runs);
console.log("collector stock fed", collector.stock.feederMapId !== undefined, JSON.stringify(collector.stock.chestPieces[0]));
"""
)
pathlib.Path(".runs/executor-12/threads-probe.mjs").write_text(probe, encoding="utf-8", newline="\n")

done = subprocess.run(["node", ".runs/executor-12/threads-probe.mjs"], check=False)
shutil.rmtree(".runs/executor-12/probe", ignore_errors=True)
pathlib.Path(".runs/executor-12/threads-probe.mjs").unlink()
raise SystemExit(done.returncode)
