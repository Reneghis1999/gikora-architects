/* Prépare toutes les tailles des photos avant la construction du site :
   public/photos/<largeur>/<chemin>.avif et .webp (dossier non versionné).

   Le site ne dépend ainsi d'aucun service d'optimisation d'images : celui de
   Vercel a un quota mensuel et refuse les images une fois ce quota atteint.
   Le travail déjà fait est gardé dans .next/cache, conservé par Vercel. */
import { createHash } from "node:crypto";
import { copyFile, mkdir, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

import sizes from "../src/lib/photos.json" with { type: "json" };

const root = path.join(import.meta.dirname, "..");
const source = path.join(root, "public");
const output = path.join(source, "photos");
const cache = path.join(root, ".next/cache/photos");

const FORMATS = {
  avif: { quality: 50, effort: 1 },
  webp: { quality: 72, alphaQuality: 80, effort: 3 },
};
const widths = [...sizes.imageSizes, ...sizes.deviceSizes];

const exists = (file) => stat(file).then(() => true, () => false);

const photos = [];
const names = new Set();
for (const folder of ["images", "team"]) {
  for (const file of await readdir(path.join(source, folder), { recursive: true })) {
    if (!/\.(webp|jpe?g|png|avif)$/i.test(file)) continue;
    const src = path.join(folder, file);
    const name = src.replace(/\.\w+$/, "");
    if (names.has(name)) throw new Error(`Deux images portent le même nom : ${name}`);
    names.add(name);
    photos.push({ src, name });
  }
}

await rm(output, { recursive: true, force: true });
await mkdir(cache, { recursive: true });
for (const width of widths) {
  for (const { name } of photos) {
    await mkdir(path.dirname(path.join(output, String(width), name)), { recursive: true });
  }
}

let created = 0;
async function prepare({ src, name }) {
  const data = await readFile(path.join(source, src));
  const natural = (await sharp(data).metadata()).autoOrient.width;

  for (const width of widths) {
    // Une photo n'est jamais agrandie
    const real = Math.min(width, natural);
    for (const [format, options] of Object.entries(FORMATS)) {
      const key = createHash("sha1")
        .update(data)
        .update(JSON.stringify([real, format, options]))
        .digest("hex");
      const ready = path.join(cache, `${key}.${format}`);
      if (!(await exists(ready))) {
        const image = await sharp(data).autoOrient().resize({ width: real })[format](options).toBuffer();
        await writeFile(`${ready}.tmp`, image);
        await rename(`${ready}.tmp`, ready);
        created += 1;
      }
      await copyFile(ready, path.join(output, String(width), `${name}.${format}`));
    }
  }
}

const start = Date.now();
const queue = [...photos];
await Promise.all(
  Array.from({ length: os.availableParallelism() }, async () => {
    while (queue.length) await prepare(queue.shift());
  })
);
console.log(
  `${photos.length} photos prêtes en ${widths.length} tailles (${created} fichiers créés, ${Math.round((Date.now() - start) / 1000)} s)`
);
