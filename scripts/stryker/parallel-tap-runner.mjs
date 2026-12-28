// The test runner of the mutation tests: the TAP runner of StrykerJS with an initial test run that
// takes several test files at once, as many as `concurrency` gives, because one after another they
// took most of the time of a run. How a mutant is tried stays as the package has it.
import { TapTestRunner } from "@stryker-mutator/tap-runner";

class ParallelTapTestRunner extends TapTestRunner {
  /** The outcome of each file of the initial test run. */
  #outcomes = new Map();
  #concurrency;

  constructor(options, log, globalNamespace) {
    super(options, log, globalNamespace);
    this.#concurrency = options.concurrency;
  }

  /**
   * The package's own loop still puts the result of the initial test run together: it awaits the
   * files in their order, which is the order the tests are later tried in on a mutant, and stops at
   * the first failure. No further file starts then, and the tool ends those that still run together
   * with the process of this runner.
   */
  async run(testOptions, testFilesToRun, testFilter) {
    if (!testOptions.dryRun)
      return super.run(testOptions, testFilesToRun, testFilter);
    const concurrency = this.#concurrency;
    if (!Number.isInteger(concurrency) || concurrency < 1)
      throw new Error(
        `The initial test run takes a whole number of processes from "concurrency", not ${concurrency}.`,
      );
    for (const file of testFilesToRun) {
      const outcome = Promise.withResolvers();
      // A failure after the one that stopped the loop is awaited by nobody and would end the process.
      outcome.promise.catch(() => {});
      this.#outcomes.set(file, outcome);
    }
    let stopped = false;
    const waiting = testFilesToRun.values();
    const work = async () => {
      for (const file of waiting) {
        if (stopped) return;
        const { promise, resolve } = this.#outcomes.get(file);
        resolve(super.runFile(file, testOptions));
        await promise.catch(() => {});
      }
    };
    for (let place = 0; place < concurrency; place += 1) void work();
    try {
      return await super.run(testOptions, testFilesToRun);
    } finally {
      stopped = true;
    }
  }

  runFile(testFile, testOptions) {
    return testOptions.dryRun
      ? this.#outcomes.get(testFile).promise
      : super.runFile(testFile, testOptions);
  }
}

/** Made as the package makes its own runner, with the global the instrumented code counts under. */
const createRunner = (injector) =>
  injector
    .provideValue("globalNamespace", "__stryker__")
    .injectClass(ParallelTapTestRunner);
createRunner.inject = ["$injector"];

export const strykerPlugins = [
  { kind: "TestRunner", name: "tap-parallel", factory: createRunner },
];
