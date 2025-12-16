import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsDir = path.join(__dirname, '../public/assets');

// Function to convert image to WebP
async function convertToWebP(inputPath, outputPath, quality = 80) {
  try {
    await sharp(inputPath)
      .webp({ quality })
      .toFile(outputPath);
    console.log(`✓ Converted: ${path.basename(inputPath)} -> ${path.basename(outputPath)}`);
    return true;
  } catch (error) {
    console.error(`✗ Error converting ${inputPath}:`, error.message);
    return false;
  }
}

// Function to process directory
async function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      await processDirectory(filePath);
    } else if (file.match(/\.(jpg|jpeg|png)$/i)) {
      const ext = path.extname(file);
      const nameWithoutExt = path.basename(file, ext);
      const webpPath = path.join(dir, `${nameWithoutExt}.webp`);
      
      // Only convert if WebP doesn't exist
      if (!fs.existsSync(webpPath)) {
        await convertToWebP(filePath, webpPath);
      } else {
        console.log(`⊘ Skipped (exists): ${path.basename(webpPath)}`);
      }
    }
  }
}

// Main execution
async function main() {
  console.log('Starting WebP conversion...\n');
  
  // Process gallery images
  console.log('Processing gallery images...');
  await processDirectory(path.join(assetsDir, 'gallery'));
  
  // Process team images
  console.log('\nProcessing team images...');
  await processDirectory(path.join(assetsDir, 'team'));
  
  // Process logo
  console.log('\nProcessing logo...');
  const logoPath = path.join(assetsDir, 'logo.png');
  const logoWebpPath = path.join(assetsDir, 'logo.webp');
  if (fs.existsSync(logoPath) && !fs.existsSync(logoWebpPath)) {
    await convertToWebP(logoPath, logoWebpPath, 90); // Higher quality for logo
  }
  
  console.log('\n✓ WebP conversion complete!');
}

main().catch(console.error);

