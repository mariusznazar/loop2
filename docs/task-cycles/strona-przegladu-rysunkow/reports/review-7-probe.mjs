import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { crc32, deflateSync } from "node:zlib";
import { pathToFileURL } from "node:url";

// Run from the worktree root: node .runs/review-7/probe.mjs
const { readDrawingVariants } = await import(
  pathToFileURL(join(process.cwd(), "scripts/drawing-variants.mjs")).href
);
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const sum = Buffer.alloc(4);
  sum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, sum]);
};
const png = (w, h, rows = Buffer.alloc(h * (1 + 4 * w))) => {
  const head = Buffer.alloc(13);
  head.writeUInt32BE(w, 0);
  head.writeUInt32BE(h, 4);
  head.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", head),
    chunk("IDAT", deflateSync(rows)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
};
const known = {
  characters: { elementalMage: ["idle"] },
  creatures: { bear: ["idle"] },
  things: { campfire: ["full", "low"], dust: ["picture"] },
  props: ["chest"],
  landscapes: { forest: ["oakRound"] },
};
const run = (name, files, k = known) => {
  const root = join(process.cwd(), ".runs/review-7/tree");
  rmSync(root, { recursive: true, force: true });
  mkdirSync(root, { recursive: true });
  for (const [f, c] of Object.entries(files)) {
    mkdirSync(dirname(join(root, f)), { recursive: true });
    writeFileSync(join(root, f), c);
  }
  try {
    console.log(name, "-> ACCEPTED", JSON.stringify(readDrawingVariants(root, k)).slice(0, 200));
  } catch (e) {
    console.log(name, "-> REFUSED", e.message.replace(root, "<root>"));
  }
  rmSync(root, { recursive: true, force: true });
};
const bear = (desc, p = png(64, 64)) => ({
  "creatures/bear/a/idle.png": p,
  "creatures/bear/a/variant.json": desc,
});
const OK = '{"frames":{"idle":1}}';
run("prop key dust, empty place", {}, { ...known, props: ["dust"] });
run("prop key campfire, a variant of another prop", { "things/chest/a/picture.png": png(2, 2) }, { ...known, props: ["chest", "campfire"] });
run("prop key dust, folder things/dust", { "things/dust/a/picture.png": png(2, 2) }, { ...known, props: ["dust"] });
run("creature sink null", bear('{"frames":{"idle":1},"sink":null}'));
run("frames null", bear('{"frames":null}'));
run("desc __proto__ key", bear('{"__proto__":{"a":1},"frames":{"idle":1}}'));
run("identifier constructor", { "creatures/constructor/a/idle.png": png(2, 2) });
run("label obecny", { "creatures/bear/obecny/idle.png": png(4, 4), "creatures/bear/obecny/variant.json": OK });
run("huge header", bear(OK, png(0x7fffffff, 0x7fffffff, Buffer.alloc(8))));
run("BOM description", bear("\ufeff" + OK));
