import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { drawingPath, sketches } from "../data/sketches.ts";

const root = "public/art";
const [folder, input, ...extra] = process.argv.slice(2);
const validId = /^[a-z0-9]+(-[a-z0-9]+)*$/;

async function checkGallery() {
  const files = new Set(
    (await readdir(root, { recursive: true, withFileTypes: true }))
      .filter((entry) => entry.isFile())
      .map((entry) => join(entry.parentPath, entry.name)),
  );
  let total = 0;
  const problems = [];
  for (const group of sketches) {
    if (!validId.test(group.id))
      problems.push("Invalid collection ID " + group.id);
    if (!group.works.length) problems.push("Empty collection " + group.id);
    for (const { src, alt } of group.works) {
      const file = join("public", src);
      if (!alt.trim()) problems.push("Missing description for " + src);
      if (!files.delete(file)) {
        problems.push("Missing or repeated file " + src);
        continue;
      }
      total += (await stat(file)).size;
    }
    console.log(group.title, group.works.length);
  }
  for (const file of files) problems.push("Unlisted file " + file);
  console.log("Listed artwork", (total / 1024 ** 2).toFixed(2), "MiB");
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exitCode = 1;
  }
}

async function prepareDrawing() {
  const count =
    sketches.find((group) => group.id === folder)?.works.length ?? 0;
  const directory = join(root, folder);
  const file = join("public", drawingPath(folder, count + 1));
  const photo = sharp(input).autoOrient().resize({
    width: 1710,
    height: 1710,
    fit: "inside",
    withoutEnlargement: true,
  });
  const buffer = await photo.webp({ quality: 82 }).toBuffer();
  await mkdir(directory, { recursive: true });
  await writeFile(file, buffer, { flag: "wx" });
  console.log(file, Math.round(buffer.length / 1024), "KiB");
  console.log(
    "Add description",
    count + 1,
    "for",
    folder,
    "in data/sketches.ts, then run pnpm art.",
  );
}

try {
  if (folder === undefined) await checkGallery();
  else if (input && !extra.length && validId.test(folder))
    await prepareDrawing();
  else throw new Error('Usage: pnpm art [collection "path-to-image"]');
} catch (error) {
  console.error(
    error.code === "EEXIST"
      ? "Already exists. Check the descriptions in data/sketches.ts before adding another file. " +
          error.path
      : error.message,
  );
  process.exitCode = 1;
}
