// usage: node break.mjs <root> <file> <marker-old> <new> -- replaced once in the working copy
import {readFileSync,writeFileSync} from "node:fs";
const [f,a,b]=process.argv.slice(2);const t=readFileSync(f,"utf8");if(!t.includes(a))throw new Error("no match");writeFileSync(f,t.replace(a,b));
