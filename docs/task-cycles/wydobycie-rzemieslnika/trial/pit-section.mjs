// Prints the section of results.md on the working „Zbocze — odkrywka” from results.jsonl: `node <this file>` from the
// worktree's root, with the game built and the suites `pit`, `pitTold` and `pitPrices` played.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { PIT_SUITES, pitRow } from "./working-pit.mjs";
const here = (file) => fileURLToPath(new URL(file, import.meta.url));
const kept = readFileSync(here("results.jsonl"), "utf8").trim().split("\n").map((line) => JSON.parse(line))
  .filter(({ key }) => key.includes("odkrywka"));
const find = (setting, name) => {
  const one = kept.findLast((each) => each.setting === setting && each.name === name);
  if (one === undefined) throw new Error(`${setting}: ${name} was not played`);
  return one;
};
const row = (cells) => `| ${cells.join(" | ")} |`;
const out = [];
const full = (cases) => {
  out.push(row(["Case", "Solved", "Median minutes", "Deaths"]), "| --- | --- | --- | --- |");
  for (const { name } of cases) {
    const one = find("asCommitted", name);
    const deaths = Object.entries(one.deaths).map(([cause, n]) => `${cause} ${n}`).join(", ");
    out.push(row([name, `${one.share}%`, one.median ?? "none", deaths]));
  }
  out.push("");
};
const programLine = (each) => {
  const args = [here("compare.mjs"), "pit", "--only", each, "--program"];
  return JSON.parse(execFileSync(process.execPath, args, { encoding: "utf8" }).trim().split("\n")[0]);
};
out.push("### The map in full", "", "```json", JSON.stringify(await pitRow(), null, 1), "```", "");
const character = JSON.parse(readFileSync(here("character-pit.json"), "utf8"));
out.push("### The practice of the character", "", "```json", JSON.stringify(character.practiceIn), "```", "");
for (const [title, name] of [
  ["The program that walks for the stone and sharpens", "no branch, sharpens, 2 at a time, 6 berries"],
  ["The program that makes new pickaxes instead", "no branch, new pickaxes, 3 ropes, 4 stones at a time, 4 berries"],
]) {
  const { groups, tripPlan } = programLine(name);
  out.push(`### ${title}`, "", `Case „${name}”. Each line is a rule: its condition, then its action.`, "", "```");
  out.push(`tripPlan ${JSON.stringify(tripPlan)}`);
  for (const group of groups) {
    out.push(`${group.name}${group.condition ? ` when ${JSON.stringify(group.condition)}` : ""}`);
    for (const rule of group.rules) out.push(`  ${JSON.stringify(rule.condition)} -> ${JSON.stringify(rule.action)}`);
  }
  out.push("```", "");
}
out.push("### Every case of the trial", "");
full(PIT_SUITES.pit);
out.push("### Told without a condition", "");
full(PIT_SUITES.pitTold);
const settings = ["asCommitted", "w4", "w5", "w8", "m20", "m30", "m60", "p35", "p40"];
out.push("### Other prices, told", "", "w uses of the whetstone (6), m minutes of making a pickaxe (40), p uses of the pickaxe (30). Solved in 100.", "");
out.push(row(["Case", ...settings]), row(Array(settings.length + 1).fill("---")));
for (const { name } of PIT_SUITES.pitPrices) out.push(row([name, ...settings.map((each) => find(each, name).share)]));
process.stdout.write(`${out.join("\n")}\n`);
