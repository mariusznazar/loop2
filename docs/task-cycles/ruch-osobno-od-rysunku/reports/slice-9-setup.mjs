// Builds both commits' browser code and a harness page beside each: node setup.mjs <worktree>.
import { execFileSync } from "node:child_process";
import { copyFile, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const tree = process.argv[2];
const here = join(tree, ".runs", "executor-9");
const esbuild = await import(pathToFileURL(join(tree, "node_modules/esbuild/lib/main.js")));
for (const [name, root] of [["old", join(here, "old")], ["new", tree]]) {
  execFileSync(process.execPath, [join(tree, "node_modules/typescript-compiler/bin/tsc"), "-p", join(root, "tsconfig.browser.json")], { stdio: "inherit" });
  const url = pathToFileURL(root + "/");
  const files = await import(new URL("scripts/static-files.mjs", url));
  const out = pathToFileURL(join(here, "site", name) + "/");
  // The old working copy has no node_modules of its own; only the licence of three.js, copied last, needs it.
  await files.copyStaticFiles(url, out).catch((error) => {
    if (!String(error.message).includes("LICENSE")) throw error;
  });
  await files.copySpriteFiles(url, out);
  const entry = join(root, "dist/browser/harness-entry.js");
  await copyFile(join(here, "entry.js"), entry);
  await esbuild.build({ entryPoints: [entry], outfile: join(here, "site", name, "harness.js"), bundle: true, format: "iife", platform: "browser", target: "es2022", define: { "process.env.NODE_ENV": '"production"' }, nodePaths: [join(tree, "node_modules")] });
  const page = await readFile(join(root, "src/browser/index.html"), "utf8");
  const tag = '<script type="module" src="/main.js"></script>';
  if (!page.includes(tag)) throw new Error("no script tag to replace");
  await writeFile(join(here, "site", name, "index.html"), page.replace(tag, '<div id="root"></div><script src="/harness.js"></script>'));
}
