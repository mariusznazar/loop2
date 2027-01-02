// Run: node <this file> <scratch root with the scripts and materials of the craftsman>
import { readFileSync, writeFileSync, readdirSync, rmSync, existsSync } from "node:fs";
import { crc32 } from "node:zlib";
import { spawnSync } from "node:child_process";
const root = process.argv[2], dir = `${root}/assets/sprite-sources/craftsman/`, out = `${root}/assets/sprites`;
const run = (name) => {
  rmSync(out, { recursive: true, force: true });
  const r = spawnSync(process.execPath, [`${root}/scripts/craftsman-sprites.mjs`], { encoding: "utf8" });
  const files = existsSync(out) ? readdirSync(out) : [];
  const leaks = files.filter((f) => readFileSync(`${out}/${f}`).includes("LOOPPROBE"));
  console.log(name, "| exit", r.status, "| files", files.length, "| leaks", leaks.length, "|", r.stderr.trim().slice(-160));
};
const withFile = (file, change, name) => {
  const kept = readFileSync(dir + file); writeFileSync(dir + file, change(kept)); run(name); writeFileSync(dir + file, kept);
};
const body = Buffer.from("tEXtComment\0LOOPPROBE<script>"), len = Buffer.alloc(4), crc = Buffer.alloc(4);
len.writeUInt32BE(body.length - 4); crc.writeUInt32BE(crc32(body));
run("control");
withFile("body.png", (b) => Buffer.concat([b.subarray(0, 33), len, body, crc, b.subarray(33)]), "text chunk");
withFile("body.png", (b) => Buffer.concat([b, Buffer.from("LOOPPROBE")]), "trailing bytes");
withFile("body.png", () => Buffer.from("LOOPPROBE no picture"), "no picture");
withFile("body.png", (b) => b.subarray(0, b.length >> 1), "truncated");
withFile("parts.json", (b) => { const p = JSON.parse(b); p.gear.worn.push("../../x"); return JSON.stringify(p); }, "path in gear.worn");
withFile("parts.json", () => "{", "broken json");
