#!/usr/bin/env node

/**
 * Image Optimization Script
 * Converts images to WebP format and optimizes sizes
 * 
 * Usage: node scripts/optimize-images.js
 * Requirements: ImageMagick must be installed
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const IMAGES_DIR = path.join(__dirname, '../public/images');
const OUTPUT_DIR = path.join(__dirname, '../public/images/optimized');

// Image optimization settings
const SETTINGS = {
  quality: 75,
  formats: ['webp', 'avif'],
  maxWidth: 1920,
  maxHeight: 1080
};

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function getImageFiles(dir) {
  const files = [];
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      files.push(...getImageFiles(fullPath));
    } else if (isImageFile(item)) {
      files.push(fullPath);
    }
  }
  
  return files;
}

function isImageFile(filename) {
  const ext = path.extname(filename).toLowerCase();
  return ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff'].includes(ext);
}

function optimizeImage(inputPath, outputPath, format) {
  try {
    const filename = path.basename(inputPath, path.extname(inputPath));
    const outputFile = path.join(outputPath, `${filename}.${format}`);
    
    // ImageMagick command for optimization
    const command = `magick "${inputPath}" -resize ${SETTINGS.maxWidth}x${SETTINGS.maxHeight}> -quality ${SETTINGS.quality} "${outputFile}"`;
    
    console.log(`Converting: ${path.basename(inputPath)} → ${path.basename(outputFile)}`);
    execSync(command, { stdio: 'inherit' });
    
    return outputFile;
  } catch (error) {
    console.error(`Error optimizing ${inputPath}:`, error.message);
    return null;
  }
}

function getFileSize(filePath) {
  const stats = fs.statSync(filePath);
  return (stats.size / 1024).toFixed(2); // KB
}

function main() {
  console.log('🚀 Starting image optimization...\n');
  
  // Check if ImageMagick is installed
  try {
    execSync('magick --version', { stdio: 'ignore' });
  } catch (error) {
    console.error('❌ ImageMagick is not installed. Please install it first:');
    console.error('   macOS: brew install imagemagick');
    console.error('   Ubuntu: sudo apt-get install imagemagick');
    console.error('   Windows: https://imagemagick.org/script/download.php#windows');
    process.exit(1);
  }
  
  const imageFiles = getImageFiles(IMAGES_DIR);
  
  if (imageFiles.length === 0) {
    console.log('No image files found to optimize.');
    return;
  }
  
  console.log(`Found ${imageFiles.length} image files to optimize.\n`);
  
  let totalOriginalSize = 0;
  let totalOptimizedSize = 0;
  let successCount = 0;
  
  for (const imageFile of imageFiles) {
    const originalSize = getFileSize(imageFile);
    totalOriginalSize += parseFloat(originalSize);
    
    console.log(`\n📁 Processing: ${path.relative(IMAGES_DIR, imageFile)}`);
    console.log(`   Original size: ${originalSize} KB`);
    
    let optimized = false;
    
    for (const format of SETTINGS.formats) {
      const outputFile = optimizeImage(imageFile, OUTPUT_DIR, format);
      if (outputFile) {
        const optimizedSize = getFileSize(outputFile);
        totalOptimizedSize += parseFloat(optimizedSize);
        
        console.log(`   ✅ ${format.toUpperCase()}: ${optimizedSize} KB`);
        optimized = true;
      }
    }
    
    if (optimized) {
      successCount++;
    }
  }
  
  console.log('\n🎉 Optimization complete!');
  console.log(`📊 Results:`);
  console.log(`   Files processed: ${successCount}/${imageFiles.length}`);
  console.log(`   Total original size: ${totalOriginalSize.toFixed(2)} KB`);
  console.log(`   Total optimized size: ${totalOptimizedSize.toFixed(2)} KB`);
  console.log(`   Size reduction: ${((1 - totalOptimizedSize / totalOriginalSize) * 100).toFixed(1)}%`);
  console.log(`\n📁 Optimized images saved to: ${OUTPUT_DIR}`);
  console.log('\n💡 Next steps:');
  console.log('   1. Test the optimized images');
  console.log('   2. Update image references in your code');
  console.log('   3. Deploy and test performance');
}

if (require.main === module) {
  main();
}

module.exports = { optimizeImage, getImageFiles };
