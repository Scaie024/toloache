#!/usr/bin/env node
/**
 * Generador dinámico de sitemap.xml
 * Ejecutar: node scripts/generate-sitemap.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const pages = [
  { url: '', priority: '1.0', changefreq: 'weekly' },
  { url: '/escalados', priority: '0.9', changefreq: 'monthly' },
  { url: '/agente-plus', priority: '0.9', changefreq: 'monthly' },
  { url: '/workshop', priority: '0.8', changefreq: 'monthly' },
  { url: '/casos-uso', priority: '0.8', changefreq: 'monthly' },
];

const domain = 'https://scaie.com.mx';
const lastmod = new Date().toISOString().split('T')[0];

let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0">\n';

pages.forEach((page) => {
  sitemap += `  <url>\n`;
  sitemap += `    <loc>${domain}${page.url}</loc>\n`;
  sitemap += `    <lastmod>${lastmod}</lastmod>\n`;
  sitemap += `    <changefreq>${page.changefreq}</changefreq>\n`;
  sitemap += `    <priority>${page.priority}</priority>\n`;
  sitemap += `    <mobile:mobile/>\n`;
  sitemap += `  </url>\n`;
});

sitemap += '</urlset>\n';

const sitemapPath = path.join(__dirname, '../public/sitemap.xml');
fs.writeFileSync(sitemapPath, sitemap);

console.log(`✅ Sitemap generado: ${sitemapPath}`);
