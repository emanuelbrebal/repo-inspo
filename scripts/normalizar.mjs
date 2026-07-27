import sharp from "sharp";

const MAX_WIDTH = 1600;
const QUALITY = 82;

export async function normalizar(inputPath, outputPath, recorte) {
  let image = sharp(inputPath);
  if (recorte) image = image.extract(recorte);

  const metadata = await image.metadata();
  const width = metadata.width && metadata.width > MAX_WIDTH ? MAX_WIDTH : undefined;

  await image
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(outputPath);
}
