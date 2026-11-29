const sharp = require('sharp');
const fs = require('fs');

async function createJpeg() {
  const svgBuffer = fs.readFileSync('./assets/profile.svg');
  
  // Render high-resolution JPEG from SVG vector with 95% quality and smoothing
  const jpegBuffer = await sharp(svgBuffer)
    .resize(1000, 1000, { fit: 'cover' })
    .jpeg({ quality: 95, progressive: true })
    .toBuffer();

  fs.writeFileSync('./assets/profile.jpg', jpegBuffer);
  fs.writeFileSync('./public/assets/profile.jpg', jpegBuffer);
  fs.writeFileSync('./portfolio/assets/profile.jpg', jpegBuffer);
  console.log('Successfully generated high-definition profile.jpg (size:', jpegBuffer.length, 'bytes)');
}

createJpeg().catch(console.error);
