import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import {
  checkPictureFiles,
  checkSpriteFiles,
} from "../scripts/static-files.mjs";

// Runs `body` on a directory of its own, made for the test and removed after it, also after a failure.
async function inTemporaryDirectory(body) {
  const directory = await mkdtemp(join(tmpdir(), "static-files-"));
  try {
    await body(directory);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

test("a folder named like a PNG picture is refused by its name in the folder of pictures", async () => {
  // decision: D-273 "Each of them refuses, naming it, a file there whose name ends in `.png` in any case of letters and that is no PNG image of pixels alone, and a permanent test holds that refusal."
  await inTemporaryDirectory(async (directory) => {
    await mkdir(join(directory, "sprite.png"));
    await assert.rejects(
      checkPictureFiles(pathToFileURL(`${directory}/`)),
      /^Error: sprite\.png is no PNG image of pixels alone: it is not a file$/,
    );
  });
});

test("a folder named like a PNG picture is refused by its name in assets/sprites/ of a build", async () => {
  // decision: D-273 "Each of them refuses, naming it, a file there whose name ends in `.png` in any case of letters and that is no PNG image of pixels alone, and a permanent test holds that refusal."
  await inTemporaryDirectory(async (root) => {
    await mkdir(join(root, "assets", "sprites", "Tile.PNG"), {
      recursive: true,
    });
    await assert.rejects(
      checkSpriteFiles(pathToFileURL(`${root}/`)),
      /^Error: Tile\.PNG is no PNG image of pixels alone: it is not a file$/,
    );
  });
});
