import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const repository = pathToFileURL(resolve(process.argv[2]) + "/");
const probe = new URL(".runs/executor-4/probe/", repository);
const { copyStaticFiles } = await import(
  new URL("scripts/static-files.mjs", repository)
);
await copyStaticFiles(probe, new URL("out/", probe)).then(
  () => console.log("resolved"),
  (error) => console.log("rejected", error.code, error.path),
);
