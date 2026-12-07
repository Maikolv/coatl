// PDF del guion interactivo de la feria, con la misma identidad que los demás documentos.
// Fuente única: entregables/feria/Guion_interactivo_feria.md (edita ese archivo y vuelve a correr esto).
// Uso: node scripts/guion_feria.mjs   →  entregables/feria/COATL_Guion_Interactivo_Feria.pdf
import fs from 'node:fs';
import path from 'node:path';
import { RAIZ, generarPDF, cerrarNavegador, esc, h1, p, nota, formula, lista, tabla } from './doc/kit.mjs';

const md = fs.readFileSync(path.join(RAIZ, 'entregables', 'feria', 'Guion_interactivo_feria.md'), 'utf8').split(/\r?\n/);
const bloques = [];
let intro = [], i = 0, enCuerpo = false;
const celdas = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

while (i < md.length) {
  const l = md[i];
  if (l.startsWith('# ')) { i++; continue; }
  if (l.startsWith('## ')) {
    // Tres capítulos (antes, la ronda y apoyo); cada paso es un subtítulo sin numeración extra.
    const t = l.slice(3).replace(/\s*★$/, '');
    if (!enCuerpo) bloques.push(h1('Antes de empezar'));
    else if (/^1\. /.test(t)) bloques.push(h1('La ronda con cada grupo (6 a 7 minutos)'));
    else if (/^Preguntas/.test(t)) bloques.push(h1('Preguntas y plan B'));
    if (enCuerpo) bloques.push({ t: 'html', x: `<h2>${esc(t)}</h2>` });
    enCuerpo = true; i++; continue;
  }
  if (!l.trim() || l.trim() === '---') { i++; continue; }
  if (l.startsWith('```')) { const c = []; i++; while (i < md.length && !md[i].startsWith('```')) c.push(md[i++]); i++; bloques.push(formula(c.join('\n'))); continue; }
  if (l.startsWith('>')) { const c = []; while (i < md.length && md[i].startsWith('>')) c.push(md[i++].replace(/^>\s?/, '')); bloques.push(nota(c.join(' '))); continue; }
  if (/^- /.test(l)) { const c = []; while (i < md.length && /^(- |  )/.test(md[i])) { if (md[i].startsWith('- ')) c.push(md[i].slice(2)); else c[c.length - 1] += ' ' + md[i].trim(); i++; } bloques.push(lista(c)); continue; }
  if (l.startsWith('|')) { const cab = celdas(l); i += 2; const filas = []; while (i < md.length && md[i].startsWith('|')) filas.push(celdas(md[i++])); bloques.push(tabla(cab, filas, { pie: 'Respuestas cortas para el público.', anchos: [32, 68] })); continue; }
  const c = [l]; i++; while (i < md.length && md[i].trim() && !/^(#|>|- |```|\||---)/.test(md[i])) c.push(md[i++]);
  (enCuerpo ? bloques : intro).push(enCuerpo ? p(c.join(' ')) : c.join(' '));
}

const salida = path.join(RAIZ, 'entregables', 'feria', 'COATL_Guion_Interactivo_Feria.pdf');
await generarPDF({ tipo: 'Guion de la feria', foto: 'plaza', titulo: 'Guion interactivo para grupos de prepa', bajada: intro.join(' '), bloques }, salida);
await cerrarNavegador();
console.log('COATL_Guion_Interactivo_Feria.pdf ·', (fs.statSync(salida).size / 1024).toFixed(0), 'KB');
