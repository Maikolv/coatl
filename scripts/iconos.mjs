// Íconos de COATL para accesos directos (teléfono, escritorio, pestaña) desde el logotipo oficial.
// Uso: node scripts/iconos.mjs  →  assets/icono/coatl.svg, coatl-180.png (Apple), coatl-192/512.png y coatl-512-maskable.png (Android).
// El .ico de Windows (assets/icono/coatl.ico) ya existe y es el mismo logotipo.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(raiz, 'assets', 'icono');
// Mismo trazo que entregables/COATL_Logo.svg; rx = 0 da el cuadrado lleno que Apple y el ícono «maskable» recortan solos.
const svg = (rx) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 304"><title>COATL</title><rect width="304" height="304" rx="${rx}" fill="#C8102E"/><path d="M144 96H240V136H184V176H144V216H64V176H104V136H144Z" fill="#FFFFFF"/><circle cx="220" cy="116" r="14" fill="#C8102E"/></svg>`;

fs.writeFileSync(path.join(dir, 'coatl.svg'), svg(64) + '\n');
const nav = await chromium.launch({ channel: process.env.CI ? undefined : (process.env.COATL_CANAL || 'msedge') });
try {
  for (const [nombre, lado, rx] of [['coatl-180.png', 180, 0], ['coatl-192.png', 192, 64], ['coatl-512.png', 512, 64], ['coatl-512-maskable.png', 512, 0]]) {
    const p = await nav.newPage({ viewport: { width: lado, height: lado } });
    await p.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${lado}px;height:${lado}px}</style>${svg(rx)}`);
    await p.screenshot({ path: path.join(dir, nombre), omitBackground: true });
    await p.close();
    console.log(nombre);
  }
} finally { await nav.close(); }
