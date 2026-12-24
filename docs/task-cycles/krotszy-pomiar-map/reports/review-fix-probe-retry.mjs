import {writeFileSync,renameSync,readFileSync} from "node:fs"; import path from "node:path";
const RENAME_TRIES = 5;
const RENAME_PAUSE = 20;

/**
 * Writes a file of the saved results whole beside its place and then renames it onto it. Windows
 * refuses the rename while another process has the file open, which lasts a moment, so it is tried
 * again.
 */
function writeSaved(directory, name, text) {
  const target = path.join(directory, name);
  const beside = `${target}.${process.pid}.tmp`;
  writeFileSync(beside, text, "utf8");
  for (let attempt = 1; ; attempt += 1) {
    try {
      renameSync(beside, target);
      return;
    } catch (error) {
      if (attempt === RENAME_TRIES) throw error;
      const never = new Int32Array(new SharedArrayBuffer(4));
      Atomics.wait(never, 0, 0, RENAME_PAUSE);
    }
  }
}
// writeSaved is the text of balance/cli.mjs; a second process reads or writes the same record.
const [,,role,dir,ms,gap]=process.argv; const end=Date.now()+Number(ms); let n=0,failed=0;
const never=new Int32Array(new SharedArrayBuffer(4)); const text="x".repeat(16000);
while(Date.now()<end){n++; try{ if(role==="read")readFileSync(path.join(dir,"a.record"),"utf8"); else writeSaved(dir,"a.record",text);}catch(e){failed++;} if(Number(gap))Atomics.wait(never,0,0,Number(gap)); }
console.log(role,"gap",gap,"calls",n,"failed for good",failed);
