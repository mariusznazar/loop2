// Invariant content-identifiers: No TypeScript file under `src/browser/` outside
// `src/browser/sim/data/` names a game map, a resource, an item, a creature or an archetype, outside
// its comments, by the identifier or the name that the files of `src/browser/sim/data/` give it, or
// an archetype by the word the data gives it for the game's sentences, lower case or with a
// capital first letter.
//
// The identifiers and names are written out below in ENTRIES, transcribed from the files of
// `src/browser/sim/data/`: the keys of `MAPS` (`maps.ts`), `RESOURCES` (`resources.ts`), `ITEMS`
// (`items.ts`), `CREATURES` (`creatures.ts`) and `ARCHETYPES` (`archetypes.ts`), and the `name` each
// entry gives. The check does not read the data for its expected values (WAY-228), so a map, a
// resource, an item, a creature or an archetype added to the data is scanned for only once it is
// written out here; a tripwire reads
// the built data's entries only to fail when one of them is not written out here, telling the
// maintainer to add it. The files scanned are the TypeScript files (`.ts`, `.tsx`, `.mts`,
// `.cts`) found by walking `src/browser/`, less those under `src/browser/sim/data/`; the walk,
// not git, lists them, so that the test runs in the sandbox of the mutation tool, which git does
// not track.
//
// Reading of the sentence:
// - names ... outside its comments: the identifier or the name stands in the file's text with its
//   `//` and `/* */` comments removed - in code, in a string or in a template alike;
// - names it by the identifier or the name: the identifier or name stands as a whole token, case
//   as the data gives it, not preceded or followed by a letter, a digit, `_`, `$` or `-`; so
//   `stick` in `'stick'`, `stick:`, `/icons/stick.svg` or `RESOURCES.stick` names the resource,
//   while `wood-stick` and `stickCount` do not.
//
// Covers:
// - the scan of every such file against every identifier and name written out;
// - the tripwire: every map, resource, item, creature and archetype the data gives, with its name,
//   stands among ENTRIES; a control shows it fails on made-up data holding a resource, an item or a
//   creature that is not written out;
// - control of the scan: made-up text naming each identifier and each name written out, in code,
//   in a string and in a template, is flagged; the same names in comments only, in
//   `wood-stick`-like compounds or inside longer identifiers are not; a file under
//   `src/browser/sim/data/` and a file that is no TypeScript are not scanned.
//
// Does NOT cover: a map, a resource, an item, a creature or an archetype named otherwise (by an index,
// in another case of its name, as „wilka”, or built from pieces at run time, or written with escape
// sequences); files outside `src/browser/`.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { splitSource } from "./source-text.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const BROWSER_DIRECTORY = "src/browser/";
const DATA_DIRECTORY = "src/browser/sim/data/";
const TYPESCRIPT_EXTENSIONS = [".ts", ".tsx", ".mts", ".cts"];
// The game maps, resources, items, creatures and archetypes, with the identifier and the name the data
// gives each.
const ENTRIES = [
  { kind: "map", id: "forestEdge", name: "Skraj lasu" },
  { kind: "map", id: "forest", name: "Las" },
  { kind: "map", id: "forestDeep", name: "Las — głębiej" },
  { kind: "map", id: "forestPack", name: "Las — wataha" },
  { kind: "map", id: "forestDeep2", name: "Las — głębiej II" },
  { kind: "map", id: "forestDeep3", name: "Las — głębiej III" },
  { kind: "map", id: "forestDeep4", name: "Las — głębiej IV" },
  { kind: "map", id: "forestClearcut", name: "Las — wyręb" },
  { kind: "map", id: "forestClearcut2", name: "Las — wyręb II" },
  { kind: "map", id: "wasteland", name: "Pustkowie" },
  { kind: "map", id: "wastelandDen", name: "Pustkowie — legowisko" },
  { kind: "map", id: "wastelandDen2", name: "Pustkowie — legowisko II" },
  { kind: "map", id: "wasteland2", name: "Pustkowie II" },
  { kind: "map", id: "wasteland3", name: "Pustkowie III" },
  { kind: "map", id: "slope", name: "Zbocze" },
  { kind: "map", id: "slopeRidge", name: "Zbocze — grań" },
  { kind: "map", id: "slopeRidge2", name: "Zbocze — grań II" },
  { kind: "map", id: "slopeRidge3", name: "Zbocze — grań III" },
  { kind: "map", id: "slope2", name: "Zbocze II" },
  { kind: "map", id: "slope3", name: "Zbocze III" },
  { kind: "map", id: "forestCrossroads", name: "Las — rozstaje" },
  { kind: "map", id: "slopeHut", name: "Zbocze — chata" },
  { kind: "map", id: "wastelandWreck", name: "Pustkowie — rozbity wóz" },
  { kind: "map", id: "forestGlade", name: "Las — polana" },
  { kind: "map", id: "forestGlade2", name: "Las — polana II" },
  { kind: "map", id: "forestSaplings", name: "Las — młodnik" },
  { kind: "map", id: "slopeScree", name: "Zbocze — rumowisko" },
  { kind: "map", id: "slopeScree2", name: "Zbocze — rumowisko II" },
  { kind: "map", id: "slopePass", name: "Zbocze — przełęcz" },
  { kind: "map", id: "slopePass2", name: "Zbocze — przełęcz II" },
  { kind: "map", id: "forestWolfTrail", name: "Las — wilczy trop" },
  { kind: "map", id: "forestWolfTrail2", name: "Las — wilczy trop II" },
  { kind: "map", id: "slopeGully", name: "Zbocze — żleb" },
  { kind: "map", id: "slopeGully2", name: "Zbocze — żleb II" },
  { kind: "map", id: "slopeAlp", name: "Zbocze — hala" },
  { kind: "map", id: "slopeFurnace", name: "Zbocze — stary piec" },
  { kind: "map", id: "slopeLong", name: "Zbocze — długi stok" },
  { kind: "map", id: "slopeForge", name: "Zbocze — kuźnia pod granią" },
  { kind: "map", id: "forestLair", name: "Las — matecznik" },
  { kind: "map", id: "forestRavine", name: "Las — jar" },
  { kind: "map", id: "deadZone", name: "Martwa strefa" },
  { kind: "map", id: "deadZone2", name: "Martwa strefa II" },
  { kind: "map", id: "deadZone3", name: "Martwa strefa III" },
  { kind: "map", id: "forestRavine2", name: "Las — jar II" },
  { kind: "map", id: "forestRavine3", name: "Las — jar III" },
  { kind: "map", id: "forestPack2", name: "Las — wataha II" },
  { kind: "map", id: "forestPack3", name: "Las — wataha III" },
  { kind: "map", id: "forestUprooted", name: "Las — wykrot" },
  { kind: "map", id: "forestHunt", name: "Las — naganka" },
  { kind: "map", id: "forestThreeBears", name: "Las — trzy niedźwiedzie" },
  { kind: "map", id: "wastelandHush", name: "Pustkowie — głusza" },
  { kind: "map", id: "forestHides", name: "Las — łowisko" },
  { kind: "map", id: "slopeBlizzard", name: "Zbocze — zamieć" },
  { kind: "resource", id: "stick", name: "patyk" },
  { kind: "resource", id: "berry", name: "jagoda" },
  { kind: "resource", id: "moss", name: "mech" },
  { kind: "resource", id: "fiber", name: "włókno" },
  { kind: "resource", id: "stone", name: "kamień" },
  { kind: "resource", id: "mushroom", name: "grzyb" },
  { kind: "resource", id: "herb", name: "zioło" },
  { kind: "resource", id: "ore", name: "ruda" },
  { kind: "item", id: "stick", name: "patyk" },
  { kind: "item", id: "berry", name: "jagoda" },
  { kind: "item", id: "moss", name: "mech" },
  { kind: "item", id: "fiber", name: "włókno" },
  { kind: "item", id: "stone", name: "kamień" },
  { kind: "item", id: "rope", name: "sznur" },
  { kind: "item", id: "club", name: "tłuk" },
  { kind: "item", id: "bandage", name: "opatrunek" },
  { kind: "item", id: "driedBerry", name: "suszona jagoda" },
  { kind: "item", id: "mushroom", name: "grzyb" },
  { kind: "item", id: "berrySoup", name: "zupa jagodowa" },
  { kind: "item", id: "mossBrew", name: "gorący wywar z mchu" },
  { kind: "item", id: "mushroomsWithBerries", name: "grzyby z jagodami" },
  { kind: "item", id: "stew", name: "gulasz" },
  { kind: "item", id: "pemmican", name: "pemikan" },
  { kind: "item", id: "herbBroth", name: "polewka ziołowa" },
  { kind: "item", id: "firewood", name: "szczapa" },
  { kind: "item", id: "torch", name: "pochodnia" },
  { kind: "item", id: "herb", name: "zioło" },
  { kind: "item", id: "poultice", name: "okład z ziół" },
  { kind: "item", id: "wolfHide", name: "skóra wilka" },
  { kind: "item", id: "wolfFang", name: "kieł wilka" },
  { kind: "item", id: "bearFur", name: "futro niedźwiedzia" },
  { kind: "item", id: "wolfCarcass", name: "tusza wilka" },
  { kind: "item", id: "bearCarcass", name: "tusza niedźwiedzia" },
  { kind: "item", id: "meat", name: "mięso" },
  { kind: "item", id: "driedMeat", name: "suszone mięso" },
  { kind: "item", id: "stoneKnife", name: "kamienny nóż" },
  { kind: "item", id: "spear", name: "włócznia" },
  { kind: "item", id: "fangKnife", name: "nóż z kła" },
  { kind: "item", id: "sword", name: "miecz" },
  { kind: "item", id: "fiberCap", name: "czapka z włókna" },
  { kind: "item", id: "fiberTunic", name: "kaftan z włókna" },
  { kind: "item", id: "fiberLeggings", name: "nogawice z włókna" },
  { kind: "item", id: "leatherTunic", name: "kaftan ze skóry" },
  { kind: "item", id: "furTunic", name: "kaftan z futra" },
  { kind: "item", id: "hideShield", name: "tarcza ze skóry" },
  { kind: "item", id: "breastplate", name: "napierśnik" },
  { kind: "item", id: "stoneHatchet", name: "toporek" },
  { kind: "item", id: "flint", name: "krzesiwo" },
  { kind: "item", id: "hideCarrier", name: "nosidło ze skóry" },
  { kind: "item", id: "ore", name: "ruda" },
  { kind: "item", id: "pickaxe", name: "kilof" },
  { kind: "item", id: "ironPickaxe", name: "żelazny kilof" },
  { kind: "item", id: "whetstone", name: "osełka" },
  { kind: "item", id: "lantern", name: "latarenka" },
  { kind: "creature", id: "wolf", name: "wilk" },
  { kind: "creature", id: "bear", name: "niedźwiedź" },
  { kind: "creature", id: "fox", name: "lis" },
  { kind: "archetype", id: "elementalMage", name: "Mag żywiołów", word: "mag" },
  {
    kind: "archetype",
    id: "cook",
    name: "Kucharz",
    word: "kucharz",
  },
  {
    kind: "archetype",
    id: "craftsman",
    name: "Rzemieślnik",
    word: "rzemieślnik",
  },
];

/** The entries the data gives, read only for the tripwire, never as an expected value. */
function dataEntries() {
  const collections = [
    ["map", MAPS],
    ["resource", RESOURCES],
    ["item", ITEMS],
    ["creature", CREATURES],
    ["archetype", ARCHETYPES],
  ];
  return collections.flatMap(([kind, collection]) =>
    Object.entries(collection).map(([id, entry]) => ({
      kind,
      id,
      name: entry && typeof entry.name === "string" ? entry.name : null,
      word: entry && typeof entry.word === "string" ? entry.word : null,
    })),
  );
}

/** The key of an entry: its kind, identifier, name and, for an archetype, its word in the sentences. */
function keyOf(e) {
  return JSON.stringify([e.kind, e.id, e.name, e.word ?? null]);
}

/** The entries of `read` that `written` lacks, as messages for the maintainer. */
function notWrittenOut(read, written) {
  const known = new Set(written.map(keyOf));
  return read
    .filter((e) => !known.has(keyOf(e)))
    .map(
      (e) =>
        `the data gives the ${e.kind} ${JSON.stringify(e.id)} named ${JSON.stringify(e.name)}, which ` +
        "ENTRIES in tests/sim/content-identifiers.test.mjs does not hold; add it there so that " +
        "the check scans for it",
    );
}

/** The word with a capital first letter, as it starts a sentence of the game. */
function capitalizedWord(word) {
  return `${word.charAt(0).toUpperCase()}${word.slice(1)}`;
}

function tokenPattern(word) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(
    `(?<![\\p{L}\\p{N}_$-])${escaped}(?![\\p{L}\\p{N}_$-])`,
    "u",
  );
}

function scanned(relative) {
  return (
    relative.startsWith(BROWSER_DIRECTORY) &&
    !relative.startsWith(DATA_DIRECTORY) &&
    TYPESCRIPT_EXTENSIONS.some((extension) => relative.endsWith(extension))
  );
}

/** Every file below `src/browser/`, as paths relative to the root with `/`, sorted. */
function browserFiles() {
  const directory = join(ROOT, BROWSER_DIRECTORY);
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { recursive: true })
    .map((name) => BROWSER_DIRECTORY + String(name).replaceAll("\\", "/"))
    .filter((path) => statSync(join(ROOT, path)).isFile())
    .sort();
}

function findings(relative, text, entries) {
  if (!scanned(relative)) return [];
  const code = splitSource(text).plain;
  const found = [];
  for (const entry of entries) {
    const checked = [
      ["identifier", entry.id],
      ["name", entry.name],
    ];
    if (entry.word) {
      checked.push(
        ["word", entry.word],
        ["capitalized word", capitalizedWord(entry.word)],
      );
    }
    for (const [label, word] of checked) {
      if (word && tokenPattern(word).test(code)) {
        found.push(
          `${relative} names the ${entry.kind} ${entry.id} by its ${label} ${JSON.stringify(word)}`,
        );
      }
    }
  }
  return found;
}

test("the TypeScript files of src/browser outside the data name no content", () => {
  // invariant: content-identifiers
  const files = browserFiles().filter(scanned);
  assert.ok(
    files.length > 0,
    "no TypeScript file under src/browser/ outside the data",
  );
  const found = files.flatMap((relative) =>
    findings(relative, readFileSync(join(ROOT, relative), "utf8"), ENTRIES),
  );
  assert.deepEqual(
    found,
    [],
    "a file outside the data names content by its identifier or name",
  );
});

test("tripwire: every data entry is written out", () => {
  // invariant: content-identifiers
  const read = dataEntries();
  assert.ok(read.length > 0, "the tripwire read no entry of the data");
  assert.deepEqual(notWrittenOut(read, ENTRIES), []);
});

test("control: the tripwire fails on an entry not written out", () => {
  // invariant: content-identifiers
  assert.deepEqual(notWrittenOut([...ENTRIES], ENTRIES), []);
  const pebble = { kind: "resource", id: "pebble", name: "otoczak" };
  assert.ok(
    notWrittenOut([...ENTRIES, pebble], ENTRIES).length > 0,
    "a resource added to the data goes unseen",
  );
  const bandage = { kind: "item", id: "bandage", name: "bandaż" };
  assert.ok(
    notWrittenOut([...ENTRIES, bandage], ENTRIES).length > 0,
    "an item added to the data goes unseen",
  );
  const boar = { kind: "creature", id: "boar", name: "dzik" };
  assert.ok(
    notWrittenOut([...ENTRIES, boar], ENTRIES).length > 0,
    "a creature added to the data goes unseen",
  );
  const renamed = ENTRIES.map((e) =>
    e.kind === "map" ? { ...e, name: "Puszcza" } : e,
  );
  assert.ok(
    notWrittenOut(renamed, ENTRIES).length > 0,
    "a renamed map goes unseen",
  );
  const renamedItem = ENTRIES.map((e) =>
    e.kind === "item" ? { ...e, name: "witka" } : e,
  );
  assert.ok(
    notWrittenOut(renamedItem, ENTRIES).length > 0,
    "a renamed item goes unseen",
  );
});

test("control: the scan flags a view file naming an item", () => {
  // invariant: content-identifiers
  const probe = "src/browser/view/probe.ts";
  for (const word of [
    "stick",
    "patyk",
    "berry",
    "jagoda",
    "moss",
    "mech",
    "fiber",
    "włókno",
  ]) {
    const text = `const x = ${JSON.stringify(word)};\n`;
    assert.ok(
      findings(probe, text, ENTRIES).some((line) =>
        line.includes(" names the item "),
      ),
      `the scan does not flag the item ${JSON.stringify(word)} in a view file`,
    );
  }
  const itemOnly = [{ kind: "item", id: "bandage", name: "bandaż" }];
  for (const text of ["const x = 'bandage';\n", "const x = `${n} bandaż`;\n"]) {
    assert.ok(
      findings(probe, text, itemOnly).length > 0,
      `the scan does not flag an item no resource is, in ${JSON.stringify(text)}`,
    );
  }
});

test("control: the scan flags a view file naming a creature, not an icon named after one", () => {
  // invariant: content-identifiers
  const probe = "src/browser/view/probe.ts";
  for (const word of ["wolf", "wilk", "bear", "niedźwiedź", "fox", "lis"])
    assert.ok(
      findings(probe, `const x = ${JSON.stringify(word)};\n`, ENTRIES).some(
        (line) => line.includes(" names the creature "),
      ),
      `the scan does not flag the creature ${JSON.stringify(word)}`,
    );
  assert.deepEqual(findings(probe, 'const x = "wolf-head";\n', ENTRIES), []);
});

test("control: the scan flags an archetype's word in a view file, lower case or with a capital first letter", () => {
  // invariant: content-identifiers
  const probe = "src/browser/view/probe.ts";
  const mage = ENTRIES.find((e) => e.id === "elementalMage");
  for (const text of [
    "const x = 'robi to mag';\n",
    "const x = 'Mag zamarzł';\n",
    "const x = `${n} Mag zginął w walce`;\n",
  ]) {
    assert.ok(
      findings(probe, text, [mage]).length > 0,
      `the scan does not flag the archetype's word in ${JSON.stringify(text)}`,
    );
  }
  assert.deepEqual(
    findings(probe, "// Mag zamarzł, the word of a comment\nconst y = 1;\n", [
      mage,
    ]),
    [],
    "the scan flags the archetype's word standing in a comment",
  );
});

test("control: the scan flags named content, not comments, compounds or other files", () => {
  // invariant: content-identifiers
  const probe = "src/browser/view/probe.ts";
  for (const entry of ENTRIES) {
    for (const word of [entry.id, entry.name]) {
      const quoted = JSON.stringify(word);
      for (const text of [
        `const x = ${quoted};\n`,
        `const x = \`<b>\${n} ${word}</b>\`;\n`,
        `const p = '/icons/${word}.svg';\n`,
        `const s = { ${quoted}: 1 };\n`,
      ]) {
        assert.ok(
          findings(probe, text, ENTRIES).length > 0,
          `the scan does not flag ${JSON.stringify(text)}`,
        );
      }
      assert.deepEqual(
        findings(probe, `// ${word}\n/* ${word} */\nconst y = 1;\n`, ENTRIES),
        [],
        `the scan flags ${quoted} standing in comments only`,
      );
      assert.deepEqual(
        findings(
          probe,
          `const z = 'wood-${word}-bush'; const w${word}Count = 2;\n`,
          ENTRIES,
        ),
        [],
        `the scan flags ${quoted} inside a compound token`,
      );
    }
    assert.ok(findings(probe, `RESOURCES.${entry.id};\n`, ENTRIES).length > 0);
  }
  const named = `export const a = ${JSON.stringify(ENTRIES[0].id)};\n`;
  assert.deepEqual(
    findings("src/browser/sim/data/probe.ts", named, ENTRIES),
    [],
  );
  assert.deepEqual(findings("src/browser/index.html", named, ENTRIES), []);
});
