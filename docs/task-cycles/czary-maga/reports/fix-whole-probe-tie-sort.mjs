// Probe: does Array.prototype.sort of this Node order a list in place order the same with the
// comparator of `sensed` (steps, then a.place - b.place) and with the mutant (a.place + b.place)?
// Lists of 2 to 400 items, steps 0 to 3 drawn by a fixed generator, 20000 lists.
let seed = 12345;
const next = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const real = (a, b) => a.steps - b.steps || a.place - b.place;
const mutant = (a, b) => a.steps - b.steps || a.place + b.place;
const calls = { laterFirst: 0, earlierFirst: 0 };
const watched = (a, b) => { if (a.place > b.place) calls.laterFirst++; else calls.earlierFirst++; return mutant(a, b); };
let differ = 0;
for (let n = 0; n < 20000; n++) {
  const length = 2 + Math.floor(next() * 399);
  const list = Array.from({ length }, (_, place) => ({ place, steps: Math.floor(next() * 4) }));
  const a = [...list].sort(real).map((x) => x.place).join();
  const b = [...list].sort(watched).map((x) => x.place).join();
  if (a !== b) differ++;
}
console.log(`node ${process.version}: lists ordered differently ${differ} of 20000; mutant calls with the later item first ${calls.laterFirst}, with the earlier first ${calls.earlierFirst}`);
