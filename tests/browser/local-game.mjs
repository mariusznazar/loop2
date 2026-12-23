// What every test in the browser stands on: the built game behind the HTTPS proxy of
// `npm run local`, with a database made for the file, and one Chromium, which belongs to the pinned
// playwright-core. A file calls `withLocalGame` once; both go when its tests end, also after a
// failure. The runner of the tests runs one file at a time, so one browser stands at a time.
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { after, before } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium, request } from "playwright-core";
import { withSaveTime } from "../../dist/browser/sim/game.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";
import { screenAddress } from "../../dist/browser/view/screen-address.js";

const root = fileURLToPath(new URL("../../", import.meta.url));
const STARTS = join(root, ".runs", "local-start");
const START_MS = 60_000;
const STOP_MS = 15_000;
/** The longest a test waits for one state of the page. */
export const WAIT_MS = 15_000;
export const PASSWORD = "a password for the tests";

/** The two layouts of D-396, each at its smallest page area. */
export const LAYOUTS = {
  computer: { viewport: { width: 1280, height: 720 } },
  phone: {
    viewport: { width: 360, height: 740 },
    hasTouch: true,
    isMobile: true,
  },
};

/** The lines the game writes of an error nothing handled and of a load that failed. */
const FAILURE_LINE = /^(uncaught|saved-game-load) kind=/;

/** Starts the local game; gives its address, its database and the way to end it. */
async function startLocalGame() {
  const child = spawn(
    process.execPath,
    [join(root, "scripts", "local-start.mjs")],
    { cwd: root, stdio: ["ignore", "pipe", "pipe"] },
  );
  const killed = () => child.kill();
  // A test process that ends without its `after` leaves no server behind.
  process.once("exit", killed);
  const ended = new Promise((resolve) => child.once("exit", resolve));
  const output = [];
  // A start that ended early may have made no directory, nor the one all starts share.
  const directory = () =>
    existsSync(STARTS)
      ? readdirSync(STARTS).find((name) => name.startsWith(`${child.pid}-`))
      : undefined;

  async function stop() {
    child.kill();
    await within(STOP_MS, ended, "the local game did not end");
    process.off("exit", killed);
    const name = directory();
    if (name !== undefined)
      rmSync(join(STARTS, name), {
        recursive: true,
        force: true,
        maxRetries: 10,
      });
  }

  const ready = new Promise((resolve, reject) => {
    for (const stream of [child.stdout, child.stderr])
      createInterface({ input: stream }).on("line", (line) => {
        output.push(line);
        const address = /^Local game: (https:\S+)/.exec(line);
        if (address) resolve(address[1]);
      });
    void ended.then(() => reject(new Error("the local game ended")));
  });
  try {
    const origin = await within(START_MS, ready, "the local game is not ready");
    return {
      origin,
      stop,
      database: join(STARTS, directory(), "accounts.sqlite"),
    };
  } catch (error) {
    await stop();
    throw new Error(`${error.message}:\n${output.join("\n")}`, {
      cause: error,
    });
  }
}

/** The value of `promise`, or an error with `sentence` once `ms` have passed. */
async function within(ms, promise, sentence) {
  let timer;
  const late = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(sentence)), ms);
  });
  try {
    return await Promise.race([promise, late]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Registers the start and the end of the game and the browser for the file, and gives what its tests
 * open the game with. `prepare` runs once both stand, before the first test, for what the tests of
 * the file share; a `before` of the file would not wait for the game.
 */
export function withLocalGame(prepare = async () => {}) {
  let game;
  let browser;
  let accounts = 0;
  const clients = [];
  before(async () => {
    game = await startLocalGame();
    browser = await chromium.launch();
    await prepare();
  });
  after(async () => {
    try {
      for (const client of clients) await client.dispose();
      await browser?.close();
    } finally {
      await game?.stop();
    }
  });

  /** Runs a command of the operator on the database of this start. */
  function operate(command, ...words) {
    execFileSync(
      process.execPath,
      [join(root, "dist", "server", `${command}.js`), ...words],
      {
        env: { ...process.env, LOOP2_DATABASE_PATH: game.database },
        timeout: START_MS,
      },
    );
  }

  /** A client of the server with cookies of its own, as another browser; ends with the file. */
  async function newClient() {
    const client = await request.newContext({
      baseURL: game.origin,
      ignoreHTTPSErrors: true,
      extraHTTPHeaders: { Origin: game.origin },
    });
    clients.push(client);
    return {
      cookies: () => client.storageState(),
      async ask(method, path, data, status = 200) {
        const options = data === undefined ? { method } : { method, data };
        const reply = await client.fetch(path, options);
        assert.equal(reply.status(), status, await reply.text());
        return status === 204 ? null : reply.json();
      },
    };
  }

  /**
   * A new account, of which the server takes five from one address in an hour. It has two sessions:
   * the one its pages open with, which a test may end, and one that reads and puts its saved game
   * state (D-255) whatever became of the first.
   */
  async function newPlayer() {
    accounts += 1;
    const email = `player${accounts}@example.test`;
    const own = await newClient();
    const secret = { password: PASSWORD, passwordConfirmation: PASSWORD };
    await own.ask("POST", "/api/accounts", { email, ...secret }, 201);
    let pages = null;
    const readSave = async () => (await own.ask("GET", "/api/saved-game")).save;

    return {
      email,
      readSave,
      async cookies() {
        if (pages === null) {
          pages = await newClient();
          await pages.ask("POST", "/api/session", {
            email,
            password: PASSWORD,
          });
        }
        return pages.cookies();
      },
      /** Ends the session of the pages on the server, as its expiry does. */
      async endSession() {
        await pages.ask("POST", "/api/logout", {}, 204);
        pages = null;
      },
      async putState(state, more = {}) {
        const held = await readSave();
        await own.ask("PUT", "/api/saved-game", {
          ...savedGame(withSaveTime(state, Date.now())),
          basedOn: held?.revision ?? 0,
          ...more,
        });
      },
    };
  }

  /**
   * Runs `body` on a page of its own in `layout`, signed in as `player` where one is given, and
   * closes it. An error the page did not handle fails the test. The game catches such an error and
   * leaves one line in the console, so the line is what tells of it.
   */
  async function onPage({ layout, player }, body) {
    const context = await browser.newContext({
      ...LAYOUTS[layout],
      ignoreHTTPSErrors: true,
      reducedMotion: "reduce",
      ...(player === undefined ? {} : { storageState: await player.cookies() }),
    });
    try {
      context.setDefaultTimeout(WAIT_MS);
      const page = await context.newPage();
      const failures = [];
      page.on("console", (message) => {
        if (FAILURE_LINE.test(message.text())) failures.push(message.text());
      });
      page.on("pageerror", (error) => failures.push(String(error)));
      let value;
      try {
        value = await body({ page, context });
      } catch (error) {
        if (failures.length === 0) throw error;
        throw new Error(`${error.message}\nand ${failures.join("\n")}`, {
          cause: error,
        });
      }
      assert.deepEqual(failures, [], "errors the page did not handle");
      return value;
    } finally {
      await context.close();
    }
  }

  return { origin: () => game.origin, operate, newPlayer, onPage };
}

/** Waits until two frames were drawn with the fonts loaded, so the layout read next is the settled one. */
export async function settled(page) {
  await page.evaluate(async () => {
    const { document, requestAnimationFrame } = globalThis;
    await document.fonts.ready;
    await new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });
  });
}

/** Opens the game at the address of `screen` in a page that has none open yet. */
export async function openGame(page, origin, screen) {
  await page.goto(`${origin}/${screenAddress(screen)}`);
  await page.locator(OPEN_SCREEN).first().waitFor();
  await settled(page);
}

/** The screen the player sees; the others that were visited stay in the document, hidden. */
export const OPEN_SCREEN = ".game-view > :not([hidden])";

/** Changes the address of the open page to that of `screen`, which another screen holds till then. */
export async function goTo(page, screen) {
  const address = screenAddress(screen);
  const from = await page.locator(OPEN_SCREEN).first().elementHandle();
  await page.evaluate((hash) => {
    globalThis.location.hash = hash;
  }, address);
  await page.waitForFunction((left) => !left.checkVisibility(), from);
  await page.locator(OPEN_SCREEN).first().waitFor();
  await settled(page);
  assert.equal(
    await addressOf(page),
    address,
    "the address leads to its screen",
  );
}

export const addressOf = (page) =>
  page.evaluate(() => globalThis.location.hash);
