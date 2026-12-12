#!/usr/bin/env node
/** Rasterise le schéma Matter architecture (PNG + WebP) depuis le SVG source. */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SVG = path.join(process.cwd(), 'public/images/seo/architecture-matter-thread-zigbee-wifi-2027.svg');
const PNG = path.join(process.cwd(), 'public/images/seo/architecture-matter-thread-zigbee-wifi-2027.png');
const WEBP = path.join(process.cwd(), 'public/images/seo/architecture-matter-thread-zigbee-wifi-2027.webp');

const svg = fs.readFileSync(SVG);
await sharp(svg, { density: 144 }).resize(920, 520).png().toFile(PNG);
await sharp(PNG).webp({ quality: 88 }).toFile(WEBP);
console.log('generated', PNG, WEBP);