// Markdown of the two tables from the JSON of fights.mjs: node tables.mjs out.md in.json...
import { readFileSync, writeFileSync } from "node:fs";

const [out, ...inputs] = process.argv.slice(2);
const rows = inputs.flatMap((file) => JSON.parse(readFileSync(file, "utf8")));
const NAME = { wolf: "wilk", fox: "lis", bear: "niedźwiedź" };
const SETS = { neither: "bez obu", noEmber: "bez Żaru", noFrost: "bez Szronu", all: "cały zbiór" };
const BRANCH = { none: "żadna", parry: "Parowanie", sweep: "Podcięcie", counter: "Kontra", all: "wszystkie trzy" };
const casts = (b) => Object.entries(b.casts).map(([k, n]) => `${k} ${n}`).join(", ");
const lines = [];
const first = rows.filter((r) => r.table === 1);
if (first.length) {
  lines.push("| Stworzenie | Stan | Zbiór | Strata zdrowia | Energia | Najlepszy program | Tury | Czynności |", "|---|---|---|---|---|---|---|---|");
  for (const r of first)
    for (const [k, b] of Object.entries(r.sets))
      lines.push(`| ${NAME[r.creature]} | ${r.state} | ${SETS[k]} | ${b ? `${b.lost} | ${b.spent} | ${b.program} | ${b.turns} | ${casts(b)}` : "— | — | żaden nie pokonuje | — | —"} |`);
  lines.push("", `Programów na parę: ${first[0].count}`);
}
const second = rows.filter((r) => r.table === 2);
if (second.length) {
  lines.push("", "| Stworzenie | Broń | Zestaw | Gałęzie | Strata zdrowia | Energia | Najlepszy program |", "|---|---|---|---|---|---|---|");
  for (const r of second) {
    const b = r.sets.all;
    const set = ["bez czarów", "", "Iskra, Zawierucha", "", "cztery czary"][r.spells.length];
    lines.push(`| ${NAME[r.creature]} | ${r.weapon === "stick" ? "patyk" : "włócznia"} | ${set} | ${BRANCH[r.branches]} | ${b ? `${b.lost} | ${b.spent} | ${b.program}` : "— | — | przegrana"} |`);
  }
}
writeFileSync(out, lines.join("\n") + "\n");
