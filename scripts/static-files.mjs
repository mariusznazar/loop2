import { copyFile, mkdir, readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { checkPng } from "./png-check.mjs";

// Copies the files the game's build and the kitchen-sink page take as they stand into the output
// directory `out` (a URL ending in "/"): the stylesheets directly in src/browser/, the Geist fonts
// with their licence into fonts/, the icons into icons/ and the licence of three.js to
// three-LICENSE.txt. `root` is the repository root, a URL ending in "/".
export async function copyStaticFiles(root, out) {
  // Names are joined as paths, not resolved as addresses, in which a "#", a "?" or a "%" of a name
  // would cut it short or decode it: the file copied is the one listed, as copySpriteFiles does.
  const target = fileURLToPath(out);
  await mkdir(target, { recursive: true });
  const styles = fileURLToPath(new URL("src/browser/", root));
  for (const name of await readdir(styles)) {
    if (name.endsWith(".css"))
      await copyFile(join(styles, name), join(target, name));
  }
  const fonts = fileURLToPath(new URL("assets/fonts/", root));
  const fontsOut = join(target, "fonts");
  await mkdir(fontsOut, { recursive: true });
  for (const name of await readdir(fonts)) {
    if (name.endsWith(".woff2") || name === "OFL.txt")
      await copyFile(join(fonts, name), join(fontsOut, name));
  }
  const icons = fileURLToPath(new URL("assets/icons/", root));
  const iconsOut = join(target, "icons");
  await mkdir(iconsOut, { recursive: true });
  for (const name of await readdir(icons)) {
    if (name.endsWith(".svg"))
      await copyFile(join(icons, name), join(iconsOut, name));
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

// Refuses, naming it, a file of the directory, a URL ending in "/", whose name ends in `.png` in
// any case of letters and that holds anything but pixels (D-273). It returns the names of the files
// it took, each relative to the directory with "/"; with `recursive` it looks below it too.
export async function checkPictureFiles(directory, { recursive = false } = {}) {
  const entries = await readdir(directory, {
    recursive,
    withFileTypes: true,
  });
  const pictures = [];
  for (const entry of entries) {
    if (!/\.png$/i.test(entry.name)) continue;
    const path = relative(
      fileURLToPath(directory),
      join(entry.parentPath, entry.name),
    ).replaceAll("\\", "/");
    // A folder with a picture's name is refused by its name, not by the read that fails on it.
    if (!entry.isFile())
      throw new Error(
        `${path} is no PNG image of pixels alone: it is not a file`,
      );
    pictures.push(path);
  }
  // The path is joined and not resolved as an address, in which a "#" of a name would cut it off.
  for (const name of pictures)
    checkPng(await readFile(join(fileURLToPath(directory), name)), name);
  return pictures;
}

// Checks the PNG files of assets/sprites/, so the picture the game imports is covered too. It
// copies nothing; the build calls it before it removes or writes.
export async function checkSpriteFiles(root) {
  await checkPictureFiles(new URL("assets/sprites/", root));
}

// Copies the pictures of the game, the PNG files directly in assets/sprites/, into sprites/ of
// `out`. The builds of the application and of the drawings page call it, each after
// checkSpriteFiles; the kitchen-sink page takes no sprite. Only `.png` files go: a sprite file
// holds pixels alone. The paths are joined as the check joins them, so the file copied is the very
// one it read.
export async function copySpriteFiles(root, out) {
  const source = fileURLToPath(new URL("assets/sprites/", root));
  const target = fileURLToPath(new URL("sprites/", out));
  await mkdir(target, { recursive: true });
  for (const name of await readdir(source)) {
    if (name.endsWith(".png"))
      await copyFile(join(source, name), join(target, name));
  }
}
