import { readFileSync } from "node:fs"; import { deflateSync, inflateSync, crc32 } from "node:zlib";
import { checkPng } from "../../scripts/png-check.mjs";
const good = readFileSync("assets/sprites/wolf-poses.png");
const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t,"latin1"),d]),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(d.length);c.writeUInt32BE(crc32(b));return Buffer.concat([l,b,c]);};
const sig=good.subarray(0,8), ihdr=good.subarray(8,33), n=good.readUInt32BE(33), idat=good.subarray(41,41+n), end=ch("IEND",Buffer.alloc(0));
const bad=Buffer.from(good); bad[60]^=1;
const cases={asCommitted:good, text:Buffer.concat([sig,ihdr,ch("tEXt",Buffer.from("a\0b")),ch("IDAT",idat),end]), trailing:Buffer.concat([good,Buffer.from("<script>")]), afterZlib:Buffer.concat([sig,ihdr,ch("IDAT",Buffer.concat([idat,Buffer.from("x")])),end]), extraRow:Buffer.concat([sig,ihdr,ch("IDAT",deflateSync(Buffer.concat([inflateSync(idat),Buffer.alloc(9)]))),end]), flipped:bad, cut:good.subarray(0,3000), svg:Buffer.from("<svg/>")};
for (const [k,v] of Object.entries(cases)) try { checkPng(v,"wolf-poses.png"); console.log(k,"accepted"); } catch(e){ console.log(k,"refused:",e.message.split(": ")[1]); }
