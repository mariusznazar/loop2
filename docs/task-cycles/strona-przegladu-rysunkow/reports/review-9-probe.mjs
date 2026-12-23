import { pathToFileURL } from "node:url";
import { checkSpriteFiles } from "../../../../scripts/static-files.mjs";
try {
  await checkSpriteFiles(pathToFileURL(process.argv[2] + "/"));
  console.log("accepted");
} catch (error) {
  console.log(error.message);
}
