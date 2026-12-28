// The tables, sentences and lines of the result of the mode `progression` of the balance instrument,
// which `renderProgression` (`balance/progression.mjs`) puts together, and the lines the command adds
// to them or writes beside them. Nothing here writes a file or reads the clock.

import { itemName } from "../dist/browser/sim/character.js";
import {
  LOOP_COLUMN_COUNT,
  lineOf,
  plain,
  renderTable,
  share,
} from "./check-map.mjs";

/** The seeds as the table's header names them: a range where they run on, else the list. */
export function seedsText(seeds) {
  const runsOn = seeds.every(
    (seed, index) => index === 0 || seed === seeds[index - 1] + 1,
  );
  return runsOn && seeds.length > 1
    ? `${seeds[0]}-${seeds.at(-1)}`
    : seeds.join(",");
}

/**
 * The two lines with the fingerprints of the game and of the instrument, each `{ digest }` or
 * `{ reason }` as `takeFingerprint` gives them. A line with no fingerprint says why, and that its
 * file is no "before" to compare a rebuild with: two such lines agree on nothing.
 */
export function fingerprintLines({ game, instrument }) {
  const line = (what, { digest, reason }) =>
    digest === undefined
      ? `No fingerprint of ${what}: ${reason}; this file cannot serve as the "before" of a rebuild.`
      : `Fingerprint of ${what}: ${digest}`;
  return `${line("the game", game)}\n${line("the instrument", instrument)}\n`;
}

/** The line of what the quick measurement took from the saved results and what it counted. */
export function savedLine({ runs, attempts }) {
  const numbers = ({ taken, counted, unsaved }) =>
    `${taken} taken, ${counted} counted, ${unsaved} of those not saved`;
  return `balance: saved results: map runs ${numbers(runs)}; stock attempts ${numbers(attempts)}\n`;
}

/** The map check's Markdown table with its last columns, those of the earning loop, cut off. */
function withoutLoopColumns(markdown) {
  return markdown
    .split("\n")
    .map((line) =>
      line.startsWith("| ")
        ? `| ${line.slice(2, -2).split(" | ").slice(0, -LOOP_COLUMN_COUNT).join(" | ")} |`
        : line,
    )
    .join("\n");
}

/**
 * The maps of both parts of a stock whose materials taken by extraction were brought out apart, and how
 * many of the runs went into the supplies the runs for those started with (D-956), else nothing.
 */
function partsText(parts) {
  if (parts === undefined) return "";
  const from = ({ mapName, feederName }) => {
    if (mapName === null) return "from no map";
    const fed =
      feederName === null ? "" : ` fed by manual runs of ${feederName}`;
    return `from ${mapName}${fed}`;
  };
  const { supplyRuns } = parts.extracted;
  const supplies =
    supplyRuns === undefined
      ? ""
      : `, ${supplyRuns} of the runs for the supplies its runs started with,`;
  return `, the materials taken by extraction ${from(parts.extracted)}${supplies} and the rest ${from(parts.rest)}`;
}

/** What a map's stock took, in words that name no item; `where` says, where given, on which maps the runs were made. */
export function stockText(map, where = partsText(map.stockParts)) {
  const count =
    map.manualRuns === 0
      ? "no manual run"
      : `${map.manualRuns} manual run${map.manualRuns === 1 ? "" : "s"}`;
  const runs = `${count}${where}`;
  return map.stockComplete ? runs : `${runs}, the stock not gathered in full`;
}

/**
 * What the stock of a row of a wall's comparison took; where it came from a fed attempt, with the
 * names of the attempt's map and of its supplier, both among the candidates of the comparison, and where
 * its ore was brought out apart, with the maps of both parts (D-956).
 */
function rowStockText({ stock }, { candidates, candidateNames }) {
  const nameOf = (mapId) => candidateNames[candidates.indexOf(mapId)];
  const map = {
    manualRuns: stock.runs,
    stockComplete: stock.complete,
    stockParts: stock.parts,
  };
  return stock.parts !== undefined || stock.feederMapId === undefined
    ? stockText(map)
    : stockText(
        map,
        ` on ${nameOf(stock.mapId)} fed by manual runs of ${nameOf(stock.feederMapId)}`,
      );
}

/** A yes or no as the table shows it, or a dash where the answer does not apply. */
function yesOrNo(value) {
  if (value === null) return "—";
  return value ? "yes" : "no";
}

/**
 * The table of the maps' comparison with their openers: a row per requested map, its best share, whether
 * it can be solved, its opener, the opener's best share, the map's best share with the opener's
 * character, and whether it is harder than its opener. A map that no map opens has dashes in the four
 * cells of the opener.
 */
export function openerTable(maps, basis) {
  const header = [
    "Map",
    `Best share (${basis.sweep})`,
    "Can be solved",
    "Opener",
    "Opener's best share",
    "Best share with the opener's character",
    "Harder than the opener",
  ];
  const lines = [
    header,
    header.map(() => "---"),
    ...maps.map((map) => [
      map.mapName,
      share(map.bestShare),
      yesOrNo(map.solvable),
      plain(map.openerName),
      share(map.openerBestShare),
      share(map.withOpenerShare),
      yesOrNo(map.harder),
    ]),
  ];
  return `${lines.map(lineOf).join("\n")}\n`;
}

/**
 * The one line of the check that each map's best program can use every rule with the character built
 * for the map (D-488): how many maps of the second table were checked and how many failed, and the
 * names of those that failed. It names no branch and no skill.
 */
export function rulesLine(maps) {
  const failed = maps.filter((map) => !map.usesEveryRule);
  const checked = `${maps.length} map${maps.length === 1 ? "" : "s"} checked`;
  const verdict =
    failed.length === 0
      ? "none failed"
      : `${failed.length} failed: ${failed.map((map) => map.mapName).join(", ")}`;
  return `Every rule of the best program usable by the character built for its map: ${checked}, ${verdict}.\n`;
}

/** The rows the first and the third table show, those of the comparisons after `rows` where they are not among them. */
function shownRows(rows, comparisons) {
  const others = comparisons
    .flatMap((comparison) => comparison.rows)
    .filter(
      (row) =>
        !rows.some(
          ({ mapId, programId }) =>
            mapId === row.mapId && programId === row.programId,
        ),
    );
  return [...rows, ...others];
}

/**
 * The one line that names, for each row of the first and the third table whose runs wore an enchanted
 * thing, the map, the label of the program, the thing and its power, a row that stands in both tables
 * once; empty where no row has one (D-794).
 */
export function enchantedLine(rows, comparisons) {
  const parts = shownRows(rows, comparisons)
    .filter((row) => row.enchanted !== undefined)
    .map((row) => {
      const things = Object.entries(row.enchanted)
        .map(([item, power]) => `${itemName(item)} (${power})`)
        .join(", ");
      return `${row.mapName}, ${row.programLabel}: ${things}`;
    });
  return parts.length === 0 ? "" : `\nWorn enchanted: ${parts.join("; ")}.\n`;
}

/**
 * The one line that names, for each row of the first and the third table whose program names a thing
 * that cannot be made for the row's map, the map, the label of the program and the thing, a row that
 * stands in both tables once; empty where no row has one (D-1001).
 */
export function outOfReachLine(rows, comparisons) {
  const parts = shownRows(rows, comparisons)
    .filter((row) => row.outOfReach !== undefined)
    .map(
      (row) =>
        `${row.mapName}, ${row.programLabel}: ${row.outOfReach.map(itemName).join(", ")}`,
    );
  return parts.length === 0
    ? ""
    : `\nCannot be made, the map not standing after the first one with the place of work: ${parts.join("; ")}.\n`;
}

/**
 * The line that names, for each archetype other than the mage, the maps of the tables it measured, a
 * map that the mage measures too with that archetype's best share, which the tables show of the mage;
 * empty where the mage alone measured them.
 */
export function charactersLine(others) {
  const lines = [...new Set(others.map(({ archetype }) => archetype))].map(
    (archetype) => {
      const names = others
        .filter((map) => map.archetype === archetype)
        .map(({ mapName, bestShare, beside }) =>
          beside
            ? `${mapName} (beside the character of the tables, best share ${share(bestShare)})`
            : mapName,
        );
      return `Measured with the ${archetype}: ${names.join(", ")}.\n`;
    },
  );
  return lines.length === 0 ? "" : `\n${lines.join("")}`;
}

/** The rows as the map check's table without its earning loop columns. */
export function rowsTable(rows, basis) {
  return withoutLoopColumns(
    renderTable(
      rows.map((row) => ({
        ...row,
        takenPerMapRun: null,
        putPerMapRun: null,
        deathShare: null,
      })),
      basis,
    ),
  );
}

/**
 * The table of the comparisons of walls (D-468), two rows per wall, the best program other than the
 * thing program and the ones named as holding the thing too, and then the thing program, each by its
 * label alone, and one sentence under it that says which programs the first row is the best of, what
 * both rows were measured with, the maps their stock came from and the manual runs it took.
 */
export function comparisonText(comparisons, basis) {
  const table = rowsTable(
    comparisons.flatMap(({ rows }) => rows),
    basis,
  );
  const thingLabel = comparisons[0].rows[1].programLabel;
  const { holderLabels } = comparisons[0];
  const others =
    holderLabels.length === 0
      ? thingLabel
      : `${thingLabel} and the programs named with it (${holderLabels.join(", ")})`;
  const parts = comparisons.map((comparison) => {
    const { mapName, candidateNames, rows } = comparison;
    const from = candidateNames.join(", ") || "no map";
    const runs = rows
      .map((row) => `${row.programLabel} ${rowStockText(row, comparison)}`)
      .join(", ");
    return `${mapName}, the stock from ${from}: ${runs}`;
  });
  const sentence = `Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than ${others} and then with ${thingLabel}, both with the stock their program takes, brought out by manual runs of the maps before it, each with the best program of the character that ran it, a map that cannot be solved left out, and for the mage a map measured only with another archetype too (${parts.join("; ")}).\n`;
  return `${table}\n${sentence}`;
}
