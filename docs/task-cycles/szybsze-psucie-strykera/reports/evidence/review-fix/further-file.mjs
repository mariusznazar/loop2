// Which files start when the first of eight fails, with the package's loop and a stand-in for runFile.
import { TapTestRunner } from "@stryker-mutator/tap-runner";
import { strykerPlugins } from "./scripts/stryker/parallel-tap-runner.mjs";
const started = [];
let failed = false;
TapTestRunner.prototype.runFile = async function (file) {
  started.push(file + (failed ? " after the failure" : ""));
  await new Promise((done) => setTimeout(done, file === "f0" ? 50 : 2000));
  if (file === "f0") failed = true;
  return { testResult: { status: file === "f0" ? 1 : 0 }, coverage: undefined };
};
let Runner;
const injector = { provideValue: () => injector, injectClass: (c) => (Runner = c) };
strykerPlugins[0].factory(injector);
const runner = new Runner({ concurrency: 4, tap: { testFiles: [] } }, {}, "__stryker__");
const before = Date.now();
const names = Array.from({ length: 8 }, (_, at) => `f${at}`);
const result = await runner.run({ dryRun: true, disableBail: false }, names);
console.log("ended after", Date.now() - before, "ms, files in result", result.tests.length);
await new Promise((done) => setTimeout(done, 2500));
console.log(started);
