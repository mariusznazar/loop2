// Brings out the stock of one reference program in both contexts of the screening and writes it as
// JSON. The stocks do not depend on the numbers of Martwa strefa, so each is brought out once.
// usage: node stock.mjs <chain.json> <programId> <out.json>
import { writeFileSync } from "node:fs";
import { contexts, load, REFERENCE_PROGRAMS } from "./screen-lib.mjs";

const { stockFor } = await load("balance/progression.mjs");
const [chainFile, programId, out] = process.argv.slice(2);
const context = contexts(chainFile);
const stocks = {};
for (const side of ["own", "opener"])
  stocks[side] = stockFor({
    take: REFERENCE_PROGRAMS[programId].tripPlan.take,
    candidates: context[side].candidates,
    practice: context[side].practice,
  });
writeFileSync(out, JSON.stringify(stocks));
console.log(programId, stocks.own.runs, stocks.own.complete, stocks.opener.runs, stocks.opener.complete);
