import { bestShareOf } from "../../../../balance/best-share.mjs";
let s = 12345;
const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
let wrong = 0, counted = 0, full = 0;
for (let n = 0; n < 4000; n += 1) {
  const total = 1 + Math.floor(rnd() * 120), k = 1 + Math.floor(rnd() * 8);
  const table = Array.from({ length: k }, () => { const p = rnd() < 0.2 ? Math.round(rnd()) : rnd(); return Array.from({ length: total }, () => rnd() < p); });
  const share = await bestShareOf({
    programIds: table.map((_, i) => i), seeds: Array.from({ length: total }, (_, i) => i),
    atOnce: 1 + Math.floor(rnd() * 9), step: 1 + Math.floor(rnd() * 15),
    countSolved: async (i, seeds) => { for (let w = Math.floor(rnd() * 4); w > 0; w -= 1) await null; counted += seeds.length; return seeds.filter((x) => table[i][x]).length; },
  });
  full += k * total;
  const expected = Math.round((Math.max(...table.map((r) => r.filter(Boolean).length)) / total) * 1000) / 10;
  if (share !== expected) wrong += 1;
}
console.log({ wrong, countedShare: counted / full });
