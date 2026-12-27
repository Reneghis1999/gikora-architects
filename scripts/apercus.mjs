/* Aperçus flous des photos, affichés pendant leur chargement.
   À relancer après l'ajout ou le remplacement d'une image : npm run apercus */
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.join(import.meta.dirname, "..");
const folders = ["images/projets", "images/services", "images/accueil", "team"];

const entries = [];
for (const folder of folders) {
  const files = await readdir(path.join(root, "public", folder), { recursive: true });
  for (const file of files) {
    if (/\.(webp|jpe?g|png|avif)$/i.test(file)) entries.push(path.posix.join("/", folder, file));
  }
}

const previews = await Promise.all(
  entries.sort().map(async (src) => {
    const data = await sharp(path.join(root, "public", src))
      .resize(8, 8, { fit: "inside" })
      .flatten({ background: "#eceae6" })
      .webp({ quality: 40, effort: 6 })
      .toBuffer();
    return [src, data.toString("base64")];
  })
);

await writeFile(
  path.join(root, "src/lib/apercus.json"),
  `${JSON.stringify(Object.fromEntries(previews), null, 2)}\n`
);
console.log(`${previews.length} aperçus`);
