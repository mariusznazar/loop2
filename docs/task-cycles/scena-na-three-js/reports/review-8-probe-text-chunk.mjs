import {readFileSync} from "node:fs";
import {crc32} from "node:zlib";
import {decodePng} from "../../../../.claude/skills/loop2-scene-art/png.mjs";
const b=readFileSync("assets/sprites/forest-scene.png"),d=Buffer.from("tEXtComment\0<script>x</script>","latin1"),n=Buffer.alloc(4),c=Buffer.alloc(4);
n.writeUInt32BE(d.length-4);c.writeUInt32BE(crc32(d));
const k=Buffer.concat([b.subarray(0,33),n,d,c,b.subarray(33)]);
console.log("same pixels with a tEXt chunk:",Buffer.from(decodePng(k,"k").data).equals(Buffer.from(decodePng(b,"b").data)));
