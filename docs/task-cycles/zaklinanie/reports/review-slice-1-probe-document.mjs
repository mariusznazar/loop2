import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
const dir = "./wt/tests/sim/";
const base = await import(dir + "_base-fixture.mjs");
const carried = await import(dir + "carried-documents.mjs");
console.log("equal to base DOCUMENT", isDeepStrictEqual(carried.DOCUMENT_OF_29, base.DOCUMENT));
const block = (file, head) => {
  const lines = readFileSync(dir + file, "utf8").split("\n");
  const start = lines.findIndex((line) => line.startsWith(head));
  return lines.slice(start + 1, lines.indexOf("};", start));
};
const a = block("_base-fixture.mjs", "export const DOCUMENT = {");
const b = block("carried-documents.mjs", "export const DOCUMENT_OF_29");
console.log("lines", a.length, b.length, "same text", a.join("\n") === b.join("\n"));
console.log("spreads or references", b.filter((l) => /\.\.\.|:\s*[A-Z_]{3,}\b|^\s*[A-Z_]{3,},?$/.test(l)));
