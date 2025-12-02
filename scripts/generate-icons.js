// Script para generar iconos PNG desde SVG
// Requiere: npm install --save-dev sharp

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const svgPath = path.join(__dirname, '../public/icon.svg');
const output192 = path.join(__dirname, '../public/icon-192.png');
const output512 = path.join(__dirname, '../public/icon-512.png');

if (!fs.existsSync(svgPath)) {
  console.error('Error: No se encuentra el archivo icon.svg en public/');
  process.exit(1);
}

console.log('Generando iconos PWA...');

Promise.all([
  sharp(svgPath)
    .resize(192, 192)
    .png()
    .toFile(output192)
    .then(() => console.log('✓ Generado icon-192.png')),
  
  sharp(svgPath)
    .resize(512, 512)
    .png()
    .toFile(output512)
    .then(() => console.log('✓ Generado icon-512.png'))
])
.then(() => {
  console.log('✅ Iconos generados correctamente');
})
.catch((error) => {
  console.error('Error al generar iconos:', error);
  process.exit(1);
});

