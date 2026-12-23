import { copyFile, mkdir, readdir, readFile } from "node:fs/promises";
import { checkPng } from "./png-check.mjs";

// Copies the files the game's build and the kitchen-sink page take as they stand into the output
// directory `out` (a URL ending in "/"): the stylesheets directly in src/browser/, the Geist fonts
// with their licence into fonts/, the icons into icons/ and the licence of three.js to
// three-LICENSE.txt. `root` is the repository root, a URL ending in "/".
export async function copyStaticFiles(root, out) {
  await mkdir(out, { recursive: true });
  for (const name of await readdir(new URL("src/browser/", root))) {
    if (name.endsWith(".css"))
      await copyFile(new URL(`src/browser/${name}`, root), new URL(name, out));
  }
  const fontsOut = new URL("fonts/", out);
  await mkdir(fontsOut, { recursive: true });
  for (const name of await readdir(new URL("assets/fonts/", root))) {
    if (name.endsWith(".woff2") || name === "OFL.txt")
      await copyFile(
        new URL(`assets/fonts/${name}`, root),
        new URL(name, fontsOut),
      );
  }
  const iconsOut = new URL("icons/", out);
  await mkdir(iconsOut, { recursive: true });
  for (const name of await readdir(new URL("assets/icons/", root))) {
    if (name.endsWith(".svg"))
      await copyFile(
        new URL(`assets/icons/${name}`, root),
        new URL(name, iconsOut),
      );
  }
  await copyThreeLicence(root, out);
}

// Copies the licence of three.js to three-LICENSE.txt of `out`, an existing directory. The MIT
// licence asks for its text in every copy, and the comment the bundle keeps does not hold it. A
// package without the file stops the build.
export async function copyThreeLicence(root, out) {
  await copyFile(
    new URL("node_modules/three/LICENSE", root),
    new URL("three-LICENSE.txt", out),
  );
}

// Refuses, naming the file, a PNG of assets/sprites/ that holds anything but pixels (D-273). It
// looks at every file whose name ends in `.png` in any case of letters, so the picture the game
// imports is covered too, and it copies nothing; the build calls it before it removes or writes.
export async function checkSpriteFiles(root) {
  const entries = await readdir(new URL("assets/sprites/", root), {
    withFileTypes: true,
  });
  for (const entry of entries) {
    if (!/\.png$/i.test(entry.name)) continue;
    // A folder with a picture's name is refused by its name, not by the read that fails on it.
    if (!entry.isFile())
      throw new Error(
        `${entry.name} is no PNG image of pixels alone: it is not a file`,
      );
    checkPng(
      await readFile(new URL(`assets/sprites/${entry.name}`, root)),
      entry.name,
    );
  }
}

// Copies the pictures of the game, the PNG files directly in assets/sprites/, into sprites/ of
// `out`. The builds of the application and of the drawings page call it, each after
// checkSpriteFiles; the kitchen-sink page takes no sprite. Only `.png` files go: a sprite file
// holds pixels alone.
export async function copySpriteFiles(root, out) {
  const spritesOut = new URL("sprites/", out);
  await mkdir(spritesOut, { recursive: true });
  for (const name of await readdir(new URL("assets/sprites/", root))) {
    if (name.endsWith(".png"))
      await copyFile(
        new URL(`assets/sprites/${name}`, root),
        new URL(name, spritesOut),
      );
  }
}
