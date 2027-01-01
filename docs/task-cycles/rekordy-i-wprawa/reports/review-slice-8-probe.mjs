// Run from the head worktree: node ../probe.mjs
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const load = (path) => import(pathToFileURL(resolve(path)));
const { carriedSave } = await load("dist/browser/sim/carried-save.js");
const { loadSavedGame } = await load("dist/browser/sim/saved-game.js");
const { WITH_JOURNEY } = await load("tests/sim/saved-game-fixture.mjs");
const { DOCUMENT_OF_51 } = await load("tests/sim/carried-document-51.mjs");

const NOW = 2_000_000_000_000;

function run(name, document, change) {
  const copy = structuredClone(document);
  change(copy.game);
  try {
    const answer = carriedSave(copy, NOW);
    if (answer.kind !== "carried") return console.log(name, answer.kind);
    const saved = JSON.parse(
      JSON.stringify({ version: answer.state && copy.version }),
    );
    void saved;
    console.log(
      name,
      JSON.stringify(
        answer.state.team.characters.map((c) => ({
          id: c.id,
          far: c.farthest,
          ret: c.farthestReturn,
          exp: c.skills.exploration?.practice,
          cook: c.skills.cooking?.practice,
        })),
      ),
      "lost",
      JSON.stringify(answer.report.lost),
    );
  } catch (error) {
    console.log(name, "THREW", error);
  }
}
void loadSavedGame;

run("plain", WITH_JOURNEY, () => {});
run("v51 as is", DOCUMENT_OF_51, () => {});
console.log(
  "v51 journey stands at",
  JSON.stringify(DOCUMENT_OF_51.game.journey.character.at),
);
for (const key of ["__proto__", "constructor", "toString", ""])
  run(`practice key ${JSON.stringify(key)}`, WITH_JOURNEY, (game) => {
    game.journey.practice = Object.fromEntries([ [key, 3] ]);
  });
for (const value of [Number.MAX_SAFE_INTEGER, 1e300, -0, NaN, {}, []])
  run(`farthest ${String(value)}`, WITH_JOURNEY, (game) => {
    game.journey.farthest = value;
  });
for (const id of [null, "4", 99, -1, 1.5])
  run(`journey character id ${JSON.stringify(id)}`, WITH_JOURNEY, (game) => {
    game.journey.character.id = id;
  });
run("journey character also on a loop", WITH_JOURNEY, (game) => {
  const id = game.journey.character.id;
  const [key] = Object.keys(game.loops);
  game.loops[id] = structuredClone(game.loops[key]);
  game.loops[id].run.character.id = id;
});
run("same character twice in team", WITH_JOURNEY, (game) => {
  game.team.characters.push(structuredClone(game.team.characters[3]));
});
for (const journey of [5, "x", [], {}, true])
  run(`journey ${JSON.stringify(journey)}`, WITH_JOURNEY, (game) => {
    game.journey = journey;
  });
run("journey without character", WITH_JOURNEY, (game) => {
  delete game.journey.character;
});
