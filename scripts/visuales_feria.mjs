// Visuales digitales para la Feria Profesiográfica 2026 (sin nada impreso):
//   entregables/feria/qr/*.png           una tarjeta 1920×1080 con el QR de cada recurso y una con todos
//   entregables/feria/COATL_Bucle_Recursos.mp4      las tarjetas en bucle (para la pantalla o la laptop)
//   entregables/feria/COATL_Bucle_Presentacion.mp4  las láminas de la presentación en bucle
// Los enlaces de Drive deben estar como «Cualquier usuario con el vínculo: Lector» (solo ver, no editar).
// Uso: node scripts/visuales_feria.mjs   (requiere Edge/Chromium, ffmpeg y las láminas de `node scripts/documentos.mjs presentacion`)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { RAIZ, COL, LOGO, GRECA_SVG, FUENTES_CSS, esc, abrirNavegador, cerrarNavegador } from './doc/kit.mjs';
import { SITIO, REPO, VIDEO_YT, AUTORES } from './doc/datos.mjs';

const drive = (id) => `https://drive.google.com/file/d/${id}/view`;
const RECURSOS = [
  ['simulador', 'Simulador COATL', 'Elige un giro y una zona de Coacalco y mira su probabilidad de sobrevivir 3 años.', SITIO],
  ['video', 'Video del proyecto', 'COATL explicado en unos minutos, con las voces del equipo.', VIDEO_YT],
  ['presentacion', 'Presentación', 'Las láminas con el modelo, los datos y los resultados.', 'https://docs.google.com/presentation/d/14ytH-_QIS4lx4btNtjcGzo4Kl_-MYj2VPFf4JIlYb6o/edit?usp=sharing'],
  ['documento-tecnico', 'Documento técnico', 'Metodología completa: regresión logística, supervivencia, Monte Carlo y finanzas.', drive('1XifvyfTMXc31nBEo81E4-ASj038yMlPU')],
  ['reporte', 'Reporte', 'Resumen del proyecto y de sus resultados.', drive('17nryeqI0wb9utfLcgPN8pg0yNfIO4kWx')],
  ['libro-tecnico', 'Libro técnico', 'Todas las tablas del modelo en una hoja de cálculo.', 'https://docs.google.com/spreadsheets/d/1AaDOowAbFgWx5f7UKssHVM6eZMfbArAtJYbK0GC3i_Q/edit?usp=sharing'],
  ['diagrama', 'Diagrama del proceso', 'Cómo viaja un escenario desde el formulario hasta el resultado.', drive('1T1LABV24t25chZKHkwPkuCsxY25iocwK')],
  ['codigo', 'Código fuente', 'El proyecto completo y su historial de versiones.', REPO],
];
// Autocomprobación: enlaces https, sin repetir y sin formularios ni encuestas (nunca van en el repositorio).
const urls = RECURSOS.map((r) => r[3]);
if (urls.some((u) => !u.startsWith('https://')) || new Set(urls).size !== urls.length || urls.some((u) => /forms\.|docs\.google\.com\/forms/.test(u))) throw new Error('Enlaces inválidos');

const SAL = path.join(RAIZ, 'entregables', 'feria'), DIR_QR = path.join(SAL, 'qr'), TMP = path.join(RAIZ, '.cache', 'feria');
for (const d of [DIR_QR, TMP]) { fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); }
const corto = (u) => u.replace('https://', '').replace(/\/$/, '').replace(/\?.*$/, '').replace(/^(docs|drive)\.google\.com\/.*/, 'Google Drive · solo lectura');

const CSS = `${FUENTES_CSS}*{box-sizing:border-box;margin:0}body{background:#fff}
.t{position:relative;width:1920px;height:1080px;overflow:hidden;background:${COL.hueso};color:${COL.tinta};font-family:"Hanken Grotesk";break-after:page}
.g{position:absolute;left:0;right:0;height:30px}.g.a{top:0}.g.b{bottom:0}
.marca{display:flex;align-items:center;gap:18px;font:800 46px "Bricolage Grotesque";color:${COL.rojo}}
.k{font:400 24px "Spline Sans Mono";letter-spacing:.12em;text-transform:uppercase;color:${COL.rojo}}
.uno{position:absolute;inset:110px 130px 110px 130px;display:grid;grid-template-columns:1fr 700px;gap:110px;align-items:center}
.uno h1{font:800 112px/1 "Bricolage Grotesque";color:${COL.granate};margin:34px 0 30px}
.uno p.d{font-size:40px;line-height:1.3;max-width:900px}
.sello{display:inline-block;margin-top:44px;padding:14px 26px;border-radius:999px;background:${COL.granate};color:#fff;font:700 28px "Hanken Grotesk"}
.caja{background:#fff;border-radius:36px;padding:44px;box-shadow:0 18px 50px rgba(122,12,31,.16);text-align:center}
.caja .qr svg{width:612px;height:612px;display:block}.caja p{font:400 24px "Spline Sans Mono";color:${COL.gris};margin-top:22px;word-break:break-all}
.todos{position:absolute;inset:80px 90px 80px 90px}.todos .cab{display:flex;justify-content:space-between;align-items:flex-end}
.todos h1{font:800 60px "Bricolage Grotesque";color:${COL.granate}}
.rej{display:grid;grid-template-columns:repeat(4,1fr);gap:30px;margin-top:36px}
.rej>div{background:#fff;border-radius:24px;padding:24px;text-align:center;box-shadow:0 10px 30px rgba(122,12,31,.12)}
.rej .qr svg{width:250px;height:250px}.rej b{display:block;font:800 26px "Bricolage Grotesque";color:${COL.granate};margin-top:14px}
.portada{background:${COL.granate};color:#fff}.portada .c{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.portada .marca{color:#fff;font-size:150px;gap:40px}.portada h2{font:800 74px/1.1 "Bricolage Grotesque";margin-top:50px;max-width:1500px}
.portada p{font-size:36px;margin-top:34px;opacity:.9}`;
// Logotipo en negativo, igual que en la portada de la presentación.
const logoBlanco = (px) => LOGO(px).replace('fill="#C8102E"/><path', 'fill="#fff"/><path').replace('fill="#fff"/><circle', 'fill="#C8102E"/><circle').replace('r="1.8" fill="#C8102E"', 'r="1.8" fill="#fff"');
const QR = (u) => `<div class="qr" data-url="${esc(u)}"></div>`;
const grecas = `<div class="g a">${GRECA_SVG()}</div><div class="g b">${GRECA_SVG()}</div>`;
const tarjetas = [
  ['00-portada', `<section class="t portada"><div class="g a">${GRECA_SVG('100%', '100%', COL.hueso)}</div><div class="g b">${GRECA_SVG('100%', '100%', COL.hueso)}</div><div class="c">
    <div class="marca">${logoBlanco(170)}COATL</div>
    <h2>¿Qué probabilidad tiene tu negocio de sobrevivir 3 años en Coacalco?</h2>
    <p>Escanea los QR con tu teléfono · Feria Profesiográfica 2026 · UVM</p><p style="font-size:28px;margin-top:18px">${AUTORES.map(esc).join(' · ')}</p></div></section>`],
  ...RECURSOS.map(([id, t, d, u], i) => [`${String(i + 1).padStart(2, '0')}-${id}`, `<section class="t">${grecas}<div class="uno"><div>
    <div class="marca">${LOGO(64)}COATL</div><h1>${esc(t)}</h1><p class="d">${esc(d)}</p><span class="sello">Escanea para verlo · solo lectura</span></div>
    <div class="caja">${QR(u)}<p>${esc(corto(u))}</p></div></div></section>`]),
  ['99-todos', `<section class="t">${grecas}<div class="todos"><div class="cab"><div><span class="k">Feria Profesiográfica 2026</span><h1>Todos los recursos de COATL</h1></div><div class="marca">${LOGO(56)}COATL</div></div>
    <div class="rej">${RECURSOS.map(([, t, , u]) => `<div>${QR(u)}<b>${esc(t)}</b></div>`).join('')}</div></div></section>`],
];

const QR_JS = pathToFileURL(path.join(RAIZ, 'assets/vendor/qrcode-generator-1.4.4.js')).href;
const html = `<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${tarjetas.map((x) => x[1]).join('')}
<script src="${QR_JS}"></script><script>document.querySelectorAll('.qr').forEach(e=>{const q=qrcode(0,'Q');q.addData(e.dataset.url);q.make();e.innerHTML=q.createSvgTag({cellSize:8,margin:0,scalable:true});});</script></body></html>`;
const archivo = path.join(TMP, 'tarjetas.html'); fs.writeFileSync(archivo, html);
const pag = await (await abrirNavegador()).newPage({ viewport: { width: 1920, height: 1080 } });
await pag.goto(pathToFileURL(archivo).href, { waitUntil: 'load' }); await pag.evaluate(() => document.fonts.ready);
const vacios = await pag.evaluate(() => [...document.querySelectorAll('.qr')].filter((q) => !q.querySelector('svg')).length);
if (vacios) throw new Error(`${vacios} QR vacíos`);
const nodos = await pag.$$('section.t'), pngs = [];
for (let i = 0; i < nodos.length; i++) { const f = path.join(DIR_QR, tarjetas[i][0] + '.png'); await nodos[i].screenshot({ path: f }); pngs.push(f); }
await pag.close(); await cerrarNavegador();

// Bucle: imágenes fijas del mismo formato concatenadas (el demuxer concat no mezcla JPG y PNG); el reproductor las repite (en VLC o el reproductor de Windows, «repetir»).
const ffmpeg = (args) => execFileSync('ffmpeg', ['-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
function bucle(imagenes, seg, salida) {
  const lista = path.join(TMP, path.basename(salida) + '.txt');
  fs.writeFileSync(lista, [...imagenes.map((f) => `file '${f.replace(/\\/g, '/')}'\nduration ${seg}`), `file '${imagenes.at(-1).replace(/\\/g, '/')}'`].join('\n'));
  ffmpeg(['-f', 'concat', '-safe', '0', '-i', lista, '-vf', 'scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0xFBF6F3,format=yuv420p', '-r', '30', '-c:v', 'libx264', '-tune', 'stillimage', '-crf', '20', '-movflags', '+faststart', salida]);
}
bucle(pngs, 10, path.join(SAL, 'COATL_Bucle_Recursos.mp4'));
const LAM = path.join(RAIZ, '.cache', 'presentacion');
const laminas = fs.existsSync(LAM) ? fs.readdirSync(LAM).filter((f) => /^lamina-\d+\.jpg$/.test(f)).sort().map((f) => path.join(LAM, f)) : [];
if (laminas.length) bucle(laminas, 8, path.join(SAL, 'COATL_Bucle_Presentacion.mp4'));
else console.warn('Sin láminas en .cache/presentacion: corre `node scripts/documentos.mjs presentacion` para el bucle de la presentación.');
console.log(`Feria: ${pngs.length} tarjetas QR · bucle de recursos${laminas.length ? ` · bucle de presentación (${laminas.length} láminas)` : ''}`);
