// Probe of finding I-1 (review of the whole change). Run from the root of a built tree:
//   node <this file> [path of dist/server/account-policy.js, as a file URL or relative to the cwd]
// On the reviewed code it prints 5. With the mutant below in dist/server/account-policy.js it
// prints 4, while tests/http.test.mjs stays green (101 of 101).
//   if (byAddress && byAddress.messageRequests.length >= messageRequestLimit) {
//       byAddress.messageRequests.push(now);   // the added line: a refused request takes a place
//       return false;
//   }
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const file = resolve(process.argv[2] ?? "dist/server/account-policy.js");
const { AccountPolicy } = await import(pathToFileURL(file).href);
const minute = 60_000;
let time = 1_000_000;
const policy = new AccountPolicy({ now: () => time });
const address = "192.0.2.1";
for (let index = 0; index < 5; index += 1) policy.admitMessageRequest(address);
time += 30 * minute;
policy.admitMessageRequest(address); // refused
time += 30 * minute;
let admitted = 0;
while (admitted < 10 && policy.admitMessageRequest(address)) admitted += 1;
console.log(`admitted after the first five left the window: ${admitted}`);
