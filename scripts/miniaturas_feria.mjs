// Miniaturas de YouTube (1280 × 720) para los dos videos en bucle de la feria, con la identidad de COATL.
// Uso: node scripts/miniaturas_feria.mjs  →  entregables/feria/miniaturas/{recursos,presentacion}.png
// Requiere las láminas de `node scripts/documentos.mjs presentacion` en .cache/presentacion.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { RAIZ, COL, LOGO, GRECA_URI, FUENTES_CSS, imagenURI, abrirNavegador, cerrarNavegador } from './doc/kit.mjs';
import { SITIO } from './doc/datos.mjs';

const SAL = path.join(RAIZ, 'entregables', 'feria', 'miniaturas');
fs.mkdirSync(SAL, { recursive: true });
const lamina = (n) => {
  const uri = imagenURI(`.cache/presentacion/lamina-${String(n).padStart(2, '0')}.jpg`, { ancho: 900 });
  if (!uri) throw new Error(`Falta la lámina ${n} (node scripts/documentos.mjs presentacion)`);
  return uri;
};

const BASE = `${FUENTES_CSS}
*{box-sizing:border-box}html,body{margin:0;width:1280px;height:720px;overflow:hidden}
body{font-family:"Hanken Grotesk",sans-serif;position:relative;color:#fff;background:${COL.rojo}}
.d{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;line-height:.95;letter-spacing:-.01em}
.fondo{position:absolute;inset:0;background:radial-gradient(circle at 76% 45%,#E0233F 0,${COL.rojo} 40%,${COL.granate} 100%)}
.greca{position:absolute;left:0;right:0;height:46px;background:${GRECA_URI('FBF6F3')} repeat-x;background-size:auto 100%}
.marca{position:absolute;left:56px;top:72px;display:flex;align-items:center;gap:16px}
.logo{background:#fff;border-radius:16px;padding:6px;display:flex;box-shadow:0 5px 0 ${COL.granate}}
.titulo{position:absolute;left:56px;top:160px;width:640px;font-size:92px;text-shadow:0 6px 0 ${COL.granate};margin:0}
.titulo em{font-style:normal;color:#FFE27A}
.chip{position:absolute;left:56px;top:560px;background:#fff;color:${COL.granate};border-radius:999px;padding:14px 28px;font-weight:800;font-size:29px;box-shadow:0 8px 0 ${COL.granate}}
.sello{position:absolute;width:236px;height:236px;border-radius:50%;background:#FFE27A;color:${COL.granate};display:flex;flex-direction:column;
  align-items:center;justify-content:center;text-align:center;border:10px solid #fff;box-shadow:0 20px 40px rgba(40,0,10,.5)}
.sello .n{font-size:84px}.sello .t{font-size:22px;font-weight:800;line-height:1.1;margin-top:4px}`;

const comun = (cuerpo) => `<div class="fondo"></div><div class="greca" style="top:0"></div>
<div class="marca"><span class="logo">${LOGO(60)}</span><span class="d" style="font-size:58px">COATL</span></div>${cuerpo}<div class="greca" style="bottom:0"></div>`;

const QR_JS = pathToFileURL(path.join(RAIZ, 'assets/vendor/qrcode-generator-1.4.4.js')).href;
const MINIATURAS = {
  // Recursos: un teléfono que escanea el QR del simulador, rodeado de tarjetas de recursos.
  recursos: `<style>${BASE}
.tel{position:absolute;right:120px;top:84px;width:330px;height:600px;border-radius:46px;background:#1b0408;padding:16px;transform:rotate(7deg);
  box-shadow:0 34px 70px rgba(40,0,10,.6)}
.tel .pant{width:100%;height:100%;border-radius:32px;background:${COL.hueso};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;color:${COL.granate}}
.tel .qr svg{width:236px;height:236px;display:block}.tel b{font:800 30px "Bricolage Grotesque";}.tel span{font-size:19px;font-weight:700;color:${COL.rojo}}
.mini{position:absolute;width:150px;height:150px;background:#fff;border-radius:22px;padding:14px;box-shadow:0 16px 30px rgba(40,0,10,.45)}
.mini svg{width:100%;height:100%;display:block}
.sello{right:420px;top:420px;transform:rotate(-9deg)}
</style>${comun(`<p class="titulo d">Escanea y <em>simula</em> tu negocio</p>
<div class="mini" style="right:36px;top:430px;transform:rotate(12deg)"><div class="qr" data-u="https://youtu.be/2q4P1wBq6hE"></div></div>
<div class="mini" style="right:500px;top:96px;transform:rotate(-6deg)"><div class="qr" data-u="https://github.com/Maikolv/coatl"></div></div>
<div class="tel"><div class="pant"><div class="qr" data-u="${SITIO}"></div><b>Simulador</b><span>gratis · sin registro</span></div></div>
<div class="sello"><span class="n d">8</span><span class="t">recursos<br>con QR</span></div>
<div class="chip">Todo COATL en tu celular</div>`)}`,
  // Presentación: abanico de láminas reales y el dato que engancha.
  presentacion: `<style>${BASE}
.lam{position:absolute;width:560px;height:315px;border-radius:16px;overflow:hidden;border:8px solid #fff;box-shadow:0 26px 54px rgba(40,0,10,.55);background:#fff}
.lam img{width:100%;height:100%;object-fit:cover;display:block}
.sello{right:430px;top:430px;transform:rotate(8deg)}
.play{position:absolute;right:236px;top:276px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:0 14px 30px rgba(40,0,10,.5);display:flex;align-items:center;justify-content:center}
.play i{width:0;height:0;border-left:42px solid ${COL.rojo};border-top:26px solid transparent;border-bottom:26px solid transparent;margin-left:10px}
</style>${comun(`<p class="titulo d" style="width:540px;font-size:80px">¿Cuántos negocios <em>sobreviven?</em></p>
<div class="lam" style="right:-30px;top:70px;transform:rotate(9deg)"><img src="${lamina(12)}" alt=""></div>
<div class="lam" style="right:60px;top:200px;transform:rotate(-4deg)"><img src="${lamina(8)}" alt=""></div>
<div class="lam" style="right:150px;top:340px;transform:rotate(3deg)"><img src="${lamina(2)}" alt=""></div>
<div class="play"><i></i></div>
<div class="sello"><span class="n d">3</span><span class="t">minutos<br>22 láminas</span></div>
<div class="chip">Estadística real con datos del INEGI</div>`)}`,
};

const nav = await abrirNavegador();
for (const [id, cuerpo] of Object.entries(MINIATURAS)) {
  const tmp = path.join(RAIZ, '.cache', `miniatura-${id}.html`);
  fs.writeFileSync(tmp, `<!doctype html><html lang="es-MX"><head><meta charset="utf-8"></head><body>${cuerpo}
<script src="${QR_JS}"></script><script>document.querySelectorAll('.qr').forEach(e=>{const q=qrcode(0,'M');q.addData(e.dataset.u);q.make();e.innerHTML=q.createSvgTag({cellSize:6,margin:0,scalable:true});});</script></body></html>`);
  const pag = await nav.newPage({ viewport: { width: 1280, height: 720 } });
  await pag.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await pag.evaluate(() => document.fonts.ready);
  const salida = path.join(SAL, `${id}.png`);
  await pag.screenshot({ path: salida, clip: { x: 0, y: 0, width: 1280, height: 720 } });
  await pag.close(); fs.unlinkSync(tmp);
  const kb = fs.statSync(salida).size / 1024;
  if (kb > 2000) throw new Error(`${id}: ${kb.toFixed(0)} KB; YouTube acepta hasta 2 MB`);
  console.log(`entregables/feria/miniaturas/${id}.png ·`, kb.toFixed(0), 'KB');
}
await cerrarNavegador();
