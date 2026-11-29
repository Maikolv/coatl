// Miniatura del video de COATL para YouTube (1280 × 720, PNG) con la identidad del sitio.
// Uso: node scripts/miniatura.mjs  →  entregables/COATL_Miniatura_YouTube.png
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { RAIZ, COL, LOGO, GRECA_URI, FUENTES_CSS, imagenURI, abrirNavegador, cerrarNavegador } from './doc/kit.mjs';
import { REF } from './doc/datos.mjs';

const SALIDA = path.join(RAIZ, 'entregables', 'COATL_Miniatura_YouTube.png');
const captura = imagenURI('docs/capturas/simulador-resultados.png', { ancho: 1200 });
if (!captura) throw new Error('Falta docs/capturas/simulador-resultados.png (node scripts/capturas.mjs)');

const html = `<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><style>${FUENTES_CSS}
*{box-sizing:border-box}html,body{margin:0;width:1280px;height:720px;overflow:hidden}
body{font-family:"Hanken Grotesk",sans-serif;background:${COL.rojo};position:relative;color:#fff}
.d{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;line-height:.95;letter-spacing:-.01em}
.greca{position:absolute;left:0;right:0;height:46px;background:${GRECA_URI('FBF6F3')} repeat-x;background-size:auto 100%}
.fondo{position:absolute;inset:0;background:radial-gradient(circle at 78% 42%,#E0233F 0,${COL.rojo} 42%,${COL.granate} 100%)}
.marca{position:absolute;left:56px;top:70px;display:flex;align-items:center;gap:16px}
.titulo{position:absolute;left:56px;top:158px;width:640px;font-size:96px;text-shadow:0 6px 0 ${COL.granate}}
.titulo em{font-style:normal;color:#FFE27A}
.chip{position:absolute;left:56px;top:556px;background:#fff;color:${COL.granate};border-radius:999px;padding:14px 28px;font-weight:800;font-size:30px;box-shadow:0 8px 0 ${COL.granate}}
.pantalla{position:absolute;right:-40px;top:96px;width:610px;height:420px;border-radius:22px;overflow:hidden;border:10px solid #fff;
  transform:rotate(-5deg);box-shadow:0 30px 60px rgba(40,0,10,.55);background:#fff}
.pantalla img{width:100%;height:100%;object-fit:cover;object-position:top left;display:block}
.logo{background:#fff;border-radius:16px;padding:6px;display:flex;box-shadow:0 5px 0 ${COL.granate}}
.sello{position:absolute;right:300px;top:420px;width:262px;height:262px;border-radius:50%;background:#FFE27A;color:${COL.granate};
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border:10px solid #fff;
  transform:rotate(8deg);box-shadow:0 20px 40px rgba(40,0,10,.5)}
.sello .n{font-size:72px;white-space:nowrap}.sello .t{font-size:21px;font-weight:800;line-height:1.15;margin-top:6px}
</style></head><body>
<div class="fondo"></div>
<div class="greca" style="top:0"></div>
<div class="marca"><span class="logo">${LOGO(60)}</span><span class="d" style="font-size:58px">COATL</span></div>
<p class="titulo d">¿Tu negocio <em>sobrevive</em> 3 años?</p>
<div class="pantalla"><img src="${captura}" alt="Simulador de COATL"></div>
<div class="sello"><span class="n d">${REF.P}</span><span class="t">cafetería en<br>Coacalco</span></div>
<div class="chip">Lo calculamos con datos del INEGI</div>
<div class="greca" style="bottom:0;transform:scaleY(-1)"></div>
</body></html>`;

const tmp = path.join(RAIZ, '.cache', 'miniatura.html');
fs.mkdirSync(path.dirname(tmp), { recursive: true });
fs.writeFileSync(tmp, html);
const nav = await abrirNavegador();
const pag = await nav.newPage({ viewport: { width: 1280, height: 720 } });
await pag.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
await pag.evaluate(() => document.fonts.ready);
await pag.screenshot({ path: SALIDA, clip: { x: 0, y: 0, width: 1280, height: 720 } });
await cerrarNavegador(nav);
fs.unlinkSync(tmp);
const kb = fs.statSync(SALIDA).size / 1024;
if (kb > 2000) throw new Error(`La miniatura pesa ${kb.toFixed(0)} KB; YouTube acepta hasta 2 MB`);
console.log('entregables/COATL_Miniatura_YouTube.png ·', kb.toFixed(0), 'KB');
