// The trial of a rollback: node .runs/author/old-trial.mjs seed|old <origin> <database>
import { chromium, request } from "playwright-core";
import { DatabaseSync } from "node:sqlite";
import { readdirSync, existsSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { largeSave } from "../../tests/sim/large-save-fixture.mjs";
import { createCharacter, newGame, withSaveTime } from "../../dist/browser/sim/game.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";

const [, , phase, origin, database] = process.argv;
const password = "a password for the trial";
const client = () => request.newContext({ baseURL: origin, ignoreHTTPSErrors: true, extraHTTPHeaders: { Origin: origin } });
const rows = (path) => new DatabaseSync(path).prepare("select a.email, s.revision, s.version, s.game from saved_games s join accounts a on a.id = s.account_id order by a.email").all();
const small = savedGame(withSaveTime(createCharacter(newGame(), "Ala").state, Date.now()));

if (phase === "seed") {
  const large = largeSave();
  large.game.saveTimeMs = Date.now();
  for (const [email, document] of [["large@example.test", large], ["small@example.test", small]]) {
    const own = await client();
    console.log(email, (await own.post("/api/accounts", { data: { email, password, passwordConfirmation: password } })).status());
    const put = await own.fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json", "Content-Encoding": "gzip" }, data: gzipSync(JSON.stringify({ ...document, basedOn: 0 })) });
    console.log("saved by the new server", put.status());
    await own.dispose();
  }
  const directory = readdirSync(".runs/local-start").find((name) => existsSync(`.runs/local-start/${name}/accounts.sqlite`));
  new DatabaseSync(`.runs/local-start/${directory}/accounts.sqlite`).exec(`VACUUM INTO '${database}'`);
} else {
  for (const row of rows(database)) console.log("row before", row.email, row.revision, row.game.length, row.game.slice(0, 12));
  console.log("schema", new DatabaseSync(database).prepare("PRAGMA user_version").get().user_version);
  const before = rows(database);
  const browser = await chromium.launch({ args: ["--ignore-certificate-errors"] });
  for (const email of ["large@example.test", "small@example.test"]) {
    const own = await client();
    console.log(email, "sign-in", (await own.post("/api/session", { data: { email, password } })).status(), "GET", (await own.get("/api/saved-game")).status());
    const context = await browser.newContext({ ignoreHTTPSErrors: true, storageState: await own.storageState() });
    const page = await context.newPage();
    let puts = 0;
    const lines = [];
    page.on("request", (sent) => { if (sent.method() === "PUT") puts += 1; });
    page.on("console", (m) => { if (/^(uncaught|saved-game-load) /.test(m.text())) lines.push(m.text()); });
    await page.goto(`${origin}/#/programy`);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    const copy = page.getByRole("button", { name: "Kopiuj", exact: true });
    if ((await copy.filter({ visible: true }).count()) > 0) {
      await copy.click();
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
    console.log(email, "screen:", (await page.locator("body").innerText()).replace(/\s+/g, " ").slice(0, 250), "| saves sent", puts, "| lines", JSON.stringify(lines));
    await page.close({ runBeforeUnload: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await context.close();
    await own.dispose();
  }
  await browser.close();
  const after = rows(database);
  for (const [index, row] of after.entries())
    console.log("row after", row.email, row.revision, "unchanged", row.game === before[index].game && row.revision === before[index].revision);
}
