const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const sizes = [192, 512];
const inputSvg = path.resolve(__dirname, '../public/favicon.svg');
const outputDir = path.resolve(__dirname, '../public/icons');

async function main() {
  const svgBuffer = fs.readFileSync(inputSvg);

  for (const size of sizes) {
    const outputPath = path.join(outputDir, `icon-${size}x${size}.png`);
    await sharp(svgBuffer, { density: Math.max(72, (size / 48) * 72) })
      .resize(size, size)
      .png()
      .toFile(outputPath);
    console.log(`Generated ${outputPath}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
