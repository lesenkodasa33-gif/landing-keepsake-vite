import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const input = 'src/assets/images-src';
const output = 'src/assets/images';

const sets = {
  work: [400, 800],
  journal: [150, 300],
};

mkdirSync(output, { recursive: true });

for (const file of readdirSync(input)) {
  const { name, ext } = path.parse(file);
  if (!/^\.(png|jpe?g)$/i.test(ext)) continue;

  const widths = sets[name.split('-')[0]];
  if (!widths) {
    console.warn(`Пропущено ${file}: невідомий префікс`);
    continue;
  }

  for (const w of widths) {
    const img = sharp(path.join(input, file)).resize({ width: w, withoutEnlargement: true });

    await img.clone().avif({ quality: 50 }).toFile(`${output}/${name}-${w}.avif`);
    await img.clone().webp({ quality: 75 }).toFile(`${output}/${name}-${w}.webp`);
    await img
      .clone()
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 80 })
      .toFile(`${output}/${name}-${w}.jpg`);
  }
  console.log(`Готово: ${file}`);
}
