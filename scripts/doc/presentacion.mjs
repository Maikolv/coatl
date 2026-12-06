// Presentación de COATL. Un solo guion de láminas en HTML, con los elementos del sitio (greca, logotipo, tipografías,
// cuadrícula de 100 negocios, tarjetas numeradas) y fotos reales de Coacalco con su crédito, se entrega como:
//   COATL_Presentacion.pdf         vectorial, texto seleccionable
//   COATL_Presentacion.pptx        cada lámina como imagen exacta del PDF + notas del expositor (nada se descoloca
//                                  ni se deforma en PowerPoint, Google Slides o LibreOffice)
//   COATL_Presentacion_Guion.pdf   guion para el equipo: miniatura de cada lámina con sus notas
// Todas las cifras salen del modelo (datos.mjs); los créditos de las fotos, de creditos.json y de datos.js.
import fs from 'node:fs';
import path from 'node:path';
import pptxgen from 'pptxgenjs';
import { pathToFileURL } from 'node:url';
import { RAIZ, COL, LOGO, GRECA_URI, FUENTES_CSS, esc, enLinea, textoPlano, imagenURI, abrirNavegador, generarPDF, h1, h2, p, fig } from './kit.mjs';
import * as D from './datos.mjs';

const { REF, mxn, pct } = D;
const S0 = D.M.S0;
const AUT = { m: 'Miguel', b: 'Bruno', a: 'Alonso', t: 'Todo el equipo' };

// ---------- Fotos reales con su crédito ----------
const CRED = JSON.parse(fs.readFileSync(path.join(RAIZ, 'assets/img/escenarios/creditos.json'), 'utf8'));
const FZ = JSON.parse(/const FOTOS_ZONAS = (\{[\s\S]*?\n\});/.exec(fs.readFileSync(path.join(RAIZ, 'src/datos/datos.js'), 'utf8'))[1]);
const NOMBRE_ZONA = Object.fromEntries(D.ZONAS.map((z) => [z.k, z.n]));
Object.entries(FZ).forEach(([k, f]) => { CRED['zona-' + k] = { titulo: NOMBRE_ZONA[k], ...f }; });
CRED.palacio = { titulo: 'Palacio Municipal de Coacalco', autor: 'ProtoplasmaKid', licencia: 'CC BY-SA 4.0', licenciaUrl: 'https://creativecommons.org/licenses/by-sa/4.0', pagina: 'https://commons.wikimedia.org/wiki/File:Coacalco_Estado_Mexico.JPG', src: 'assets/img/palacio-coacalco.webp' };
const usadas = new Map();
function foto(id, { clase = '', ancho = 1400, pie = true } = {}) {
  const c = CRED[id]; if (!c) throw new Error('Foto sin crédito: ' + id);
  const uri = imagenURI(c.src, { ancho }); if (!uri) throw new Error('Falta la foto ' + c.src);
  usadas.set(id, c);
  return `<figure class="foto ${clase}"><img src="${uri}" alt="${esc(c.titulo)}">${pie ? `<figcaption>Foto: ${esc(c.autor)} · ${esc(c.licencia)} · Wikimedia Commons</figcaption>` : ''}</figure>`;
}

// ---------- Componentes (los mismos del sitio) ----------
const kpi = (v, k, cl = '') => `<div class="kpi ${cl}"><b>${esc(v)}</b><span>${esc(k)}</span></div>`;
const kpis = (l, cl = '') => `<div class="kpis ${cl}">${l.map(([v, k, c]) => kpi(v, k, c)).join('')}</div>`;
const ul = (l, cl = '') => `<ul class="${cl}">${l.map((x) => `<li>${enLinea(x)}</li>`).join('')}</ul>`;
const tabla = (cab, filas, cl = '') => `<table class="${cl}"><thead><tr>${cab.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((c) => `<td${/^[−+\-$\d.,\s%]+$/.test(String(c)) ? ' class="n"' : ''}>${enLinea(String(c))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const formula = (x) => `<div class="formula">${esc(x)}</div>`;
const pasos = (l) => `<div class="pasos">${l.map(([t, d], i) => `<div class="paso"><i>${i + 1}</i><b>${esc(t)}</b><span>${enLinea(d)}</span></div>`).join('')}</div>`;
const etiqueta = (t, tipo) => `<span class="etq ${tipo}">${esc(t)}</span>`;
const waffle = (siguen, cl = '') => `<div class="waffle ${cl}">${Array.from({ length: 100 }, (_, i) => `<i class="${i < siguen ? 's' : 'c'}"></i>`).join('')}</div>`;
const captura = (ruta, recorte, cl = '') => `<div class="ventana ${cl}"><div class="barra"><i></i><i></i><i></i><span>maikolv.github.io/coatl</span></div><img src="${imagenURI(ruta, { ancho: 1300, recorte })}" alt="Captura del sitio"></div>`;
const num = (s) => parseFloat(String(s).replace('−', '-').replace(/[^\d.+-]/g, ''));
function barras(filas, { max, cl = '' } = {}) {
  const m = max || Math.max(...filas.map((f) => Math.abs(f[1])));
  return `<div class="barras ${cl}">${filas.map(([n, v, t]) => `<div class="fila"><span>${esc(n)}</span><div class="pista"><div class="pos" style="width:${(Math.abs(v) / m * 100).toFixed(1)}%"></div></div><b>${esc(t)}</b></div>`).join('')}</div>`;
}
function divergente(filas) {
  const m = Math.max(...filas.map((f) => Math.abs(num(f[1]))));
  return `<div class="div">${filas.map(([n, b]) => { const v = num(b), w = (Math.abs(v) / m * 50).toFixed(1);
    return `<div class="fila"><span>${esc(n)}</span><div class="eje">${v < 0 ? `<div class="neg" style="right:50%;width:${w}%"></div>` : `<div class="pos" style="left:50%;width:${w}%"></div>`}</div><b class="${v < 0 ? 'rojo' : 'verde'}">${esc(b)}</b></div>`; }).join('')}</div>`;
}

// ---------- Guion: 21 láminas, cada una con notas para quien expone ----------
export function laminas() {
  const L = [];
  const lam = (o) => L.push({ tipo: 'contenido', ...o });
  const giros = [...D.TABLA_BETA_GIROS].filter((r) => r[7] === 'DENUE').sort((a, b) => num(b[1]) - num(a[1]));
  const extremos = D.SENSIBILIDAD.map((s) => { const f = [...s.filas].sort((x, y) => parseFloat(y[2]) - parseFloat(x[2])); return [s.variable, f[0][0], f[0][2], f[f.length - 1][0], f[f.length - 1][2]]; });
  const planos = D.MATRIZ.flatMap((f) => f.celdas.map((c, i) => ({ giro: f.giro, zona: D.ZONAS[i].n.split(' · ')[0], P: c.P }))).sort((a, b) => b.P - a.P);
  const porPestana = ['Negocio', 'Ubicación', 'Finanzas', 'Operación'].map((t) => [t, D.VARIABLES.filter((v) => v.pestana === t).length]);
  const s3 = Math.round(S0[3] * 100);

  L.push({ tipo: 'portada', quien: 'm', titulo: 'COATL',
    notas: `Miguel abre (20 s). «Buenos días. Somos Miguel, Bruno y Alonso, y les presentamos COATL, Cálculo de Oportunidad y Análisis Territorial Local.» Explica el nombre: viene del náhuatl cóatl, «serpiente», como Coacalco, «en la casa de la serpiente»; por eso la greca escalonada. Termina con la pregunta de la portada: ¿qué probabilidad tiene tu negocio de sobrevivir en Coacalco? Reparto sugerido: Miguel, láminas 1 a 5; Bruno, 6 a 10; Alonso, 11 a 18; el cierre, los tres.` });

  lam({ quien: 'm', kicker: 'El problema', titulo: `De cada 100 negocios que nacen en México, solo ${s3} siguen a los tres años`,
    cuerpo: `<div class="g2 a46"><div>${waffle(s3)}<p class="ley"><i class="s"></i> siguen al año 3 <i class="c"></i> cerraron</p></div>
      <div>${barras([1, 2, 3, 5, 10].map((t) => [`Año ${t}`, S0[t], `${Math.round(S0[t] * 100)} de 100`]), { max: 1 })}
      <p class="dest">El primer año es el más peligroso: cierra el ${pct(1 - S0[1], 0)} de los negocios.</p>
      <p class="fuente">Fuente: INEGI, Demografía de los Negocios 1989–2019 (tabulado nacional Nal_Tot_CE2019).</p></div></div>`,
    notas: `Miguel (45 s). Señala la cuadrícula: cada cuadro es un negocio; los puntos rojos ya cerraron. «De cada 100 negocios que nacen en México, solo ${s3} siguen abiertos tres años después.» Dato fuerte para el público: en el primer año cierra casi uno de cada tres. Remata: «Pero esta cifra es un promedio de todo el país. No dice nada de una cafetería en Coacalco.» Es la misma cuadrícula de la portada del sitio.` });

  lam({ quien: 'm', kicker: 'La propuesta', titulo: '¿Qué probabilidad tiene mi negocio, aquí, con estos números?',
    cuerpo: `<div class="g2 a55"><div>${pasos([['Nombra tu negocio', 'Giro, zona y cifras propias: ' + D.VARIABLES.length + ' variables en cuatro pestañas.'], ['Ajusta las variables', 'O descríbelo con tus palabras y COATL llena el formulario.'], ['Lee el resultado', 'Probabilidad a 3 años, utilidad, riesgo y punto de equilibrio, en vivo.'], ['Mejóralo', 'Plan priorizado, diagnóstico y reporte en PDF o con QR.']])}
      <p class="dest">Gratis, sin registro y sin servidor: todo se calcula en el navegador.</p></div>${captura('docs/capturas/inicio.png', 0.62)}</div>`,
    notas: `Miguel (45 s). Plantea la pregunta que nadie le responde al emprendedor: una cafetería no es una ferretería, y una avenida comercial no es una colonia habitacional. Recorre los cuatro pasos tal como aparecen en el simulador. Insiste en que es gratis y no pide registro: los datos del negocio no salen del teléfono. Si hay internet en el stand, abre el sitio en este momento.` });

  lam({ quien: 'm', kicker: 'El territorio', titulo: 'Coacalco de Berriozábal en cifras',
    cuerpo: `<div class="g2 a42">${foto('plaza-coacalco', { clase: 'alta' })}<div class="tiles">
      ${[['293,444', 'habitantes', 'INEGI, Censo 2020'], ['11,554', 'establecimientos en 424 actividades', 'INEGI, DENUE 05/2026'], ['8,517 → 11,018', 'unidades económicas, 2013 → 2020', 'IGECEM'], ['3.7 %', 'crecimiento anual del padrón', 'Cálculo propio'], ['$17,180 M', 'valor agregado censal bruto', 'Gobierno de Coacalco, 2020'], ['71.4 %', 'población fuera de pobreza', 'CONEVAL 2020']].map(([v, k, f]) => `<div class="tile"><b>${v}</b><span>${k}</span><em>${f}</em></div>`).join('')}</div></div>`,
    notas: `Miguel (40 s). Coacalco es un municipio mediano del Estado de México, con casi 300 mil habitantes y más de 11 mil negocios. Las unidades económicas crecieron 3.7 % al año: mucha gente está abriendo negocios. Cada cifra trae su fuente oficial; en el sitio también llevan etiqueta. La foto es Plaza Coacalco, sobre el corredor de la Vía López Portillo.` });

  lam({ quien: 'm', kicker: 'Seis zonas', titulo: 'Seis zonas, seis mercados distintos',
    cuerpo: `<div class="zonas">${D.ZONAS.map((z) => `<div class="zona">${foto('zona-' + z.k, { ancho: 700, pie: false })}<div><b>${esc(z.n.split(' · ')[0].replace(' (Centro)', ''))}</b><span>Renta ${mxn(z.rm2)}/m² · afluencia ${z.afl.toFixed(2)}</span><em class="${z.z < 0 ? 'rojo' : 'verde'}">β ${z.z >= 0 ? '+' : '−'}${Math.abs(z.z).toFixed(2)}</em></div></div>`).join('')}</div>
      <p class="fuente">Límites: 70 AGEB oficiales del INEGI. β de zona: DENUE 2019 → 2024. Afluencia y renta: estimaciones del equipo. Fotos de las zonas: ArCaRa · CC BY 3.0 · Wikimedia Commons.</p>`,
    notas: `Miguel (45 s). Las 70 AGEB del INEGI se agruparon en seis zonas; el mapa del simulador las pinta con sus polígonos reales. Mensaje clave: ninguna zona es mejor en todo. El corredor López Portillo tiene más clientes, pero también la renta más cara y más cierres (β negativo). Villa de las Flores tiene menos paso, pero sus negocios duran más. Cede la palabra: «¿De dónde salen estos números? Bruno les explica.»` });

  lam({ quien: 'b', kicker: 'Datos', titulo: 'Cada cifra dice de dónde viene',
    cuerpo: `<div class="g2 a50"><div class="col-etq"><h3>${etiqueta('Dato oficial', 'of')}</h3>${ul(['Supervivencia base S₀(t): INEGI, Demografía de los Negocios', 'Población, pobreza y unidades económicas: INEGI, CONEVAL, IGECEM', 'Conteos por actividad: DENUE 05/2026', 'Contraste por giro: Censos Económicos 2019'])}
      <h3>${etiqueta('Medido por el equipo', 'me')}</h3>${ul(['β de giro y zona: DENUE 2019 → 2024 (' + D.SUP.n.toLocaleString('es-MX') + ' negocios)', 'Formalidad: panel de la ENOE (INEGI)'])}</div>
      <div class="col-etq"><h3>${etiqueta('Estimación del equipo', 'es')}</h3>${ul(['Demás coeficientes β: experiencia, reserva, marketing, deuda…', 'Ticket, costos y demanda por giro', 'Afluencia y renta por zona', 'Desviaciones del Monte Carlo'])}
      <div class="aviso">En el sitio, cada número lleva su etiqueta: dato oficial, resultado del modelo o estimación del equipo. Ninguna cifra la genera la IA.</div></div></div>`,
    notas: `Bruno (40 s). Esta lámina es la base de la honestidad del proyecto. Separa tres tipos de cifra: las oficiales del INEGI, las que el equipo midió con microdatos públicos (DENUE y ENOE) y las que siguen siendo estimaciones del equipo. Si preguntan por la IA: solo ayuda a llenar el formulario a partir de una descripción; nunca produce los números.` });

  lam({ quien: 'b', kicker: 'Lo que se midió', titulo: `${D.SUP.n.toLocaleString('es-MX')} negocios seguidos cinco años`,
    cuerpo: `<div class="g2 a50"><div>${kpis([[D.SUP.n.toLocaleString('es-MX'), 'negocios jóvenes, Edomex'], [pct(D.SUP.cohortes[0].tasa_nuevos), 'siguen 5 años después'], [D.SUP.n_coacalco.toLocaleString('es-MX'), 'en Coacalco']])}
      <h3>Giros que más y menos duran (β)</h3>${divergente([...giros.slice(0, 4), ...giros.slice(-4)].map((r) => [r[0], r[1]]))}</div>
      <div><h3>Formalidad medida con la ENOE</h3>${kpis([[pct(D.ENOE.supervivencia_1a.formal), 'formales siguen un año'], [pct(D.ENOE.supervivencia_1a.informal), 'informales siguen un año']])}
      ${ul(['Cohorte: negocios que entraron al DENUE en 2019; resultado: si siguen en la edición de 2024.', 'Regresión logística con errores estándar y contracción por Bayes empírico.', `Formal − informal a 3 años: ${D.ENOE.diferencia_3a.final} (antes, supuesto de ${D.ENOE.diferencia_3a.supuesto_equipo}).`, '**Asociación, no causa:** los negocios que ya van bien suelen formalizarse.'], 'chico')}</div></div>`,
    notas: `Bruno (60 s). El paso más fuerte del proyecto: dejamos de suponer. Descargamos tres ediciones del DENUE (unos 450 MB) y seguimos a más de 300 mil negocios que aparecieron en 2019 para ver cuáles seguían en 2024. De ahí salen los β de giro y zona. Con la ENOE, que entrevista al mismo hogar un año después, medimos la formalidad. Aclara: desaparecer del directorio no siempre es cerrar; por eso solo usamos diferencias entre giros y zonas, y el nivel lo fija el INEGI.` });

  lam({ quien: 'b', kicker: 'Los cuatro modelos', titulo: 'Cuatro modelos encadenados',
    cuerpo: `<div class="cadena">${[['1', 'Regresión logística', 'z = β₀ + Σ βᵢ\nP = 1 / (1 + e^(−z))', 'Convierte las ' + D.VARIABLES.length + ' variables en una probabilidad a 3 años.'], ['2', 'Supervivencia tipo Cox', 'θ = ln P / ln S₀(3)\nS(t) = S₀(t) ^ θ', 'Extiende P a una curva año por año con la forma nacional.'], ['3', 'Monte Carlo', D.SIMULACIONES.toLocaleString('es-MX') + ' años simulados\nsemilla ' + D.SEMILLA, 'Choques de demanda, ticket y costo: escenarios P5, mediana y P95.'], ['4', 'Finanzas', 'VPN = −I₀\n  + Σ S(t)·Uₜ/(1+r)ᵗ\nROI · recuperación', 'Pondera cada flujo por la probabilidad de seguir abierto.']].map(([n, t, f, d]) => `<div class="eslabon"><i>${n}</i><b>${t}</b><div class="formula">${esc(f)}</div><span>${d}</span></div>`).join('<em>→</em>')}</div>
      <p class="dest">Calibración: un negocio sin ventajas ni desventajas da el promedio nacional, β₀ = ln(${S0[3]} / ${(1 - S0[3]).toFixed(4)}) = ${D.BETA0.toFixed(3)}.</p>`,
    notas: `Bruno (60 s). Recorre la cadena de izquierda a derecha. 1: cada variable suma o resta un coeficiente β y la función logística lo convierte en probabilidad entre 0 y 1. 2: esa probabilidad a tres años se extiende a una curva completa con la forma de la tabla del INEGI. 3: el Monte Carlo simula dos mil años de operación con semilla fija, así cualquiera obtiene los mismos resultados. 4: las finanzas usan esa curva, porque un peso del año 3 solo cuenta si el negocio sigue abierto. Termina con la calibración: es la decisión que le da sentido estadístico al modelo.` });

  lam({ quien: 'b', kicker: 'Incertidumbre', titulo: 'Honestidad sobre lo que no se sabe',
    cuerpo: `<div class="g2 a50"><div><h3>Rango plausible de P</h3>${formula('z⁽ʲ⁾ = β₀ + 0.15·ε₀ + Σ βᵢ·(1 + 0.30·εᵢ)    j = 1…1000')}
      ${ul([`Se perturban los coeficientes 1,000 veces: referencia ${REF.P}, rango ${REF.rango}.`, '**Es un análisis de sensibilidad, no un intervalo de confianza.**', 'P se acota entre 4 % y 93 %: el modelo no afirma certezas.'], 'chico')}
      <h3 style="margin-top:14px">Las ${D.VARIABLES.length} variables</h3><div class="chips">${porPestana.map(([t, n]) => `<span><b>${n}</b> ${t}</span>`).join('')}</div></div>
      <div><h3>Supuestos del Monte Carlo</h3>${tabla(['Fuente de variación', 'Magnitud', 'Cómo entra'], D.INCERTIDUMBRE, 'compacta')}</div></div>`,
    notas: `Bruno (45 s). Dos maneras de reconocer lo que no sabemos. Primera: como muchos β son supuestos, los movemos mil veces al azar y vemos cuánto cambia P; eso es el rango plausible. Hay que decirlo con cuidado: no es un intervalo de confianza. Segunda: el Monte Carlo agrega variación mensual a clientes, ticket y costos, con magnitudes que declaramos como supuestos.` });

  lam({ quien: 'b', kicker: 'Validación', titulo: '¿Acierta el modelo? Lo probamos con negocios que no usó',
    cuerpo: `<div class="g2 a50"><div>${kpis([[D.VAL.n.toLocaleString('es-MX'), 'negocios de Coacalco'], [String(D.VAL.auc), 'AUC (0.5 = azar)'], [pct(D.VAL.predicho_promedio, 0) + ' / ' + pct(D.VAL.observado, 0), 'predicho / observado']])}
      ${ul(['Giro estimado sin Coacalco; zona con validación cruzada de cinco grupos.', `Brier ${D.VAL.brier} frente a ${D.VAL.brier_constante} de un pronóstico constante.`, `Pendiente de calibración ${D.VAL.pendiente_calibracion}: se aplicó a los coeficientes desde la versión 16.`])}</div>
      <div class="aviso grande">Giro y zona ordenan el riesgo <b>apenas mejor que el azar</b>. P orienta la decisión; no predice el destino de un negocio en particular. Lo publicamos tal cual.</div></div>`,
    notas: `Bruno (45 s). Lámina de rigor; conviene decirla con seguridad. Separamos ${D.VAL.n.toLocaleString('es-MX')} negocios de Coacalco que el modelo nunca vio y comparamos lo predicho con lo que pasó. AUC de ${D.VAL.auc}: ordena el riesgo un poco mejor que una moneda al aire. No lo escondemos, porque un modelo que exagera su precisión es peligroso para quien invierte. Con esa prueba ajustamos los coeficientes (pendiente ${D.VAL.pendiente_calibracion}). Pasa a Alonso: «Veamos qué dice todo esto de un negocio concreto.»` });

  lam({ quien: 'a', kicker: 'Resultado', titulo: 'Escenario de referencia: una cafetería en Los Héroes',
    cuerpo: `<div class="g2 a40">${foto('cafeteria', { clase: 'alta' })}<div>
      <div class="hero-p"><b>${REF.P}</b><span>probabilidad de seguir operando y rentable al año 3<br>rango plausible ${REF.rango} · promedio nacional ${pct(S0[3])}</span></div>
      ${kpis([[REF.utilidad, 'utilidad mensual'], [REF.roi, 'ROI anual'], [REF.payback, 'recuperación'], [REF.vpn, 'VPN a 3 años']])}
      ${ul([`Punto de equilibrio: ${Math.ceil(REF.e.peDia)} clientes al día; se esperan ${REF.e.mu}.`, 'Valores por defecto del simulador: ticket $95, costo variable 38 %.', 'Estas cifras se vigilan con pruebas automáticas en cada cambio.'], 'chico')}</div></div>`,
    notas: `Alonso (60 s). Este es el caso que usamos como ejemplo y como prueba: una cafetería en Los Héroes con los valores por defecto. Probabilidad: ${REF.P}, por debajo del promedio nacional de ${pct(S0[3], 0)}, porque cafeterías y Los Héroes salieron con β negativo en el DENUE. Aun así el negocio gana dinero: ${REF.utilidad} al mes, y recupera la inversión en ${REF.payback}. Mensaje: puede ser rentable y a la vez frágil; COATL muestra las dos cosas por separado.` });

  lam({ quien: 'a', kicker: 'Por qué ese número', titulo: 'Cómo se forma la probabilidad',
    cuerpo: `<div class="g2 a50"><div><h3>Contribuciones al logaritmo de los momios</h3>${divergente(REF.contribucionesActivas.map(([n, b]) => [n.replace(' · Loma Bonita · V. de las Manzanas', ''), b]))}
      <p class="fuente">β₀ = ${D.BETA0.toFixed(3)} · z = ${REF.modelo.z.toFixed(4)} · P = ${REF.P}. Solo con lo medido (sin supuestos): ${pct(REF.modelo.Pmedido)}.</p></div>
      <div><h3>Curva de supervivencia</h3>${tabla(['Año', 'Nacional', 'Cafetería en Los Héroes'], [1, 2, 3, 5, 10].map((t) => [String(t), pct(S0[t]), pct(REF.S[t])]))}
      <p class="fuente">θ = ${REF.h.toFixed(3)}: el escenario tiene algo más de riesgo que el promedio en todos los años.</p></div></div>`,
    notas: `Alonso (45 s). Aquí se ve por qué sale ${REF.P}. Las barras rojas restan (el giro y la zona, medidos con datos reales); las verdes suman (margen de seguridad, formalidad y marketing). El usuario ve exactamente esta descomposición en el simulador. Si preguntan: con solo lo medido, sin supuestos del equipo, P sería ${pct(REF.modelo.Pmedido)}.` });

  lam({ quien: 'a', kicker: 'Monte Carlo', titulo: 'Tres escenarios para el primer año',
    cuerpo: `<div class="g2 a62"><div>${kpis([[mxn(REF.mc.p05), 'pesimista · P5', 'gris'], [mxn(REF.mc.p50), 'esperado · mediana'], [mxn(REF.mc.p95), 'optimista · P95', 'gris']], 'tres')}
      ${ul([`Media ${mxn(REF.mc.media)}; desviación estándar ${mxn(REF.mc.sd)}.`, `Años simulados con utilidad positiva: ${pct(REF.mc.pPos)}. Riesgo de quedarse sin efectivo: ${pct(REF.mc.pSinEfectivo)}.`, 'Un mal año afecta a los doce meses a la vez: choque anual común de demanda.', '**El Monte Carlo describe la operación;** la probabilidad logística incorpora causas de cierre que no son contables.'])}</div>
      ${captura('docs/capturas/resultados.png', 0.95, 'vertical')}</div>`,
    notas: `Alonso (45 s). Utilidad anual en tres escenarios: en un año malo (P5) la cafetería aún gana ${mxn(REF.mc.p05)}; en uno bueno, ${mxn(REF.mc.p95)}. ¿Por qué entonces la probabilidad no es alta? Porque los negocios no solo cierran por números: el modelo logístico recoge lo demás (competencia, experiencia, problemas del local). A la derecha, la captura real del simulador con el medidor.` });

  lam({ quien: 'a', kicker: 'Sensibilidad', titulo: 'Qué mueve más la probabilidad',
    cuerpo: `<div class="g2 a55"><div><h3>Mejor y peor opción de cada variable</h3>${tabla(['Variable', 'Mejor', 'P', 'Peor', 'P'], extremos.slice(0, 7), 'compacta')}</div>
      <div><h3>Giro × zona: extremos de 210 combinaciones</h3>${barras([...planos.slice(0, 4), ...planos.slice(-4)].map((x) => [`${x.giro} · ${x.zona}`, x.P, pct(x.P)]), { max: 0.8, cl: 'anchas' })}</div></div>`,
    notas: `Alonso (40 s). Izquierda: para cada variable, la opción que más ayuda y la que más perjudica, con la probabilidad resultante. Derecha: de las 210 combinaciones de giro y zona, las cuatro mejores y las cuatro peores; la tabla completa está en el documento técnico. Conclusión práctica: qué y dónde abrir importa, pero varias palancas dependen del propio emprendedor.` });

  lam({ quien: 'a', kicker: 'De la probabilidad a la decisión', titulo: 'Un plan que acota la pérdida, no que promete éxito',
    cuerpo: `<div class="g2 a50"><div>${captura('docs/capturas/foda.png', 0, 'ancha')}
      ${ul(['**FODA cuantitativo:** cada contribución se clasifica por su signo y por si depende del negocio.', '**Nueve palancas:** reserva, deuda, margen, marketing, formalidad, experiencia, diferenciación, fidelización y zona.', 'Se vuelve a correr el modelo para cada una; cuentan la mitad de su efecto.'], 'chico')}</div>
      <div><h3>Plan por etapas (referencia)</h3>${tabla(['Etapa', 'Meta', 'Criterio de salida'], [['Prueba de demanda', Math.ceil(REF.e.peDia) + ' clientes al día', 'Sin la meta, no se abre'], ['Inversión por tramos', 'Máx. ' + mxn(REF.e.inversion * 0.4) + ' antes del mes 3', 'El resto, si el mes 3 pasa'], ['Revisiones 3, 6 y 12', 'P5 de un mes: ' + mxn(REF.mc.ventasMes.p05), 'Dos meses bajo el P5: ajustar'], ['Pérdida máxima', 'La reserva: ' + mxn(REF.mc.cajaInicial), 'Al alcanzarla, se cierra']], 'compacta')}
      <p class="fuente">Falsas alarmas de la regla de revisión: ${pct(REF.mc.ventasMes.falsaAlarma)} de los años simulados.</p></div></div>`,
    notas: `Alonso (60 s). Lo que distingue a COATL de una calculadora: convierte la probabilidad en acciones. Cada palanca se prueba moviendo el modelo y el plan se ordena por puntos ganados. Muy importante decir: el plan no garantiza que el negocio sobreviva; pone metas y reglas de salida para que, si va mal, se pierda lo menos posible. Ejemplo: si dos meses seguidos las ventas quedan bajo el P5, hay que ajustar; eso solo pasa por azar en el ${pct(REF.mc.ventasMes.falsaAlarma, 0)} de los años.` });

  lam({ quien: 'a', kicker: 'Para llevar', titulo: 'Mejora tu negocio y llévate el resultado',
    cuerpo: `<div class="tarjetas">
      <div class="tarjeta"><i>${D.PUNTOS.length}</i><b>Diagnóstico de 5 niveles</b><span>${D.NIVELES.map((n) => n.t).join(' · ')}. Un borrador a la medida en cada punto; no modifica P.</span></div>
      <div class="tarjeta"><i>ISR</i><b>Estimación fiscal</b><span>RESICO: ${mxn(REF.fiscal.isrMes)} al mes en la referencia; utilidad después de ISR ${mxn(REF.fiscal.utilDespues)}. Orientativa: se confirma con un contador.</span></div>
      <div class="tarjeta"><i>QR</i><b>Reporte en el teléfono</b><span>PDF del negocio, del plan y completo. El QR abre el reporte: el resultado viaja en el enlace y no se sube a ningún servidor.</span></div></div>
      ${foto('la-btk', { clase: 'banda' })}`,
    notas: `Alonso (40 s). Tres herramientas que el usuario se lleva. El diagnóstico tiene ${D.PUNTOS.length} puntos en cinco niveles y no cambia la probabilidad: es una lista de verificación. La estimación fiscal usa las tasas del RESICO y se aclara que no es asesoría. El reporte se abre en el teléfono con un QR y el teléfono recalcula todo con el mismo motor. En el stand, invita al público a escanear los códigos de la lámina de cierre.` });

  lam({ quien: 'a', kicker: 'Software', titulo: 'Cómo sabemos que el programa hace lo que dice',
    cuerpo: `<div class="g2 a45"><div class="diagrama"><img src="${imagenURI('entregables/diagrama-proceso.png', { ancho: 1200 })}" alt="Diagrama del proceso"></div><div>
      ${kpis([[String(D.PRUEBAS_UNITARIAS.length), 'pruebas unitarias'], ['1', 'validador en Python'], [String(D.PRUEBAS_E2E.reduce((s, x) => s + x[1], 0)) + ' × 2', 'pruebas de navegador']])}
      ${ul([`Un solo motor (${D.MODULOS.length} módulos): el sitio, los reportes y estos documentos llaman a las mismas funciones.`, 'Sin servidor; Monte Carlo en segundo plano con respaldo síncrono.', 'WCAG 2.1 AA verificado: 0 violaciones. Sin registro, sin cookies propias, sin analítica.', 'GitHub prueba cada cambio y solo publica si todo pasa.'], 'chico')}</div></div>`,
    notas: `Alonso (40 s). El diagrama muestra el proceso completo, del dato al resultado. Las pruebas comparan el escenario de referencia en cada cambio: si un número se mueve sin explicación, el sitio no se publica. Hay una segunda implementación en Python que debe dar lo mismo. Menciona accesibilidad y privacidad: los archivos de empresas nunca salen del navegador.` });

  lam({ quien: 'a', kicker: 'Historial', titulo: `${D.VERSIONES.length} versiones con las cifras vigiladas`,
    cuerpo: `<div class="linea">${D.VERSIONES.map((v, i, l) => { const cambio = i === 0 || v.referencia.P !== l[i - 1].referencia.P; return `<div class="hito${cambio ? ' cambio' : ''}"><b>${esc(v.id)}</b><span>${esc(v.titulo)}</span>${cambio ? `<em>${esc(v.referencia.P)}</em>` : ''}</div>`; }).join('')}</div>
      <p class="dest">La probabilidad de referencia solo cambió cuando entraron datos reales: 55.0 % (supuestos) → 51.6 % (β del equipo con S₀ oficial) → 38.0 % (β del DENUE) → ${REF.P} (calibrados con la validación).</p>`,
    notas: `Alonso (40 s). No hace falta leer cada versión. Señala las marcadas en rojo: son las únicas en que cambió la probabilidad, y siempre porque entraron datos reales. En las demás versiones las cifras no se movieron, porque las pruebas lo impiden. El detalle de cada versión está en el documento técnico y en docs/VERSIONES.md del repositorio.` });

  lam({ quien: 't', kicker: 'Cierre', titulo: 'Limitaciones y lo que sigue',
    cuerpo: `<div class="g2 a50"><div><h3>Limitaciones declaradas</h3>${ul([`Ordena el riesgo apenas mejor que el azar (AUC ${D.VAL.auc}).`, 'Experiencia, reserva, marketing y deuda siguen siendo supuestos: la ENAMIN acabó en 2012.', 'En el DENUE, desaparecer no siempre es cerrar.', 'S₀(t) es nacional y de todos los sectores.', 'Ticket, costos, demanda, afluencia y renta: estimaciones editables.', 'Finanzas antes de impuestos y sin valor terminal.'])}</div>
      <div><h3>Trabajo futuro</h3>${ul(['Estimar los β restantes con una encuesta local.', 'Repetir la estimación con la cohorte censal de 2024.', 'Tablas de supervivencia por sector y tamaño.', 'Poisson para giros de poco flujo.', 'Replicar el modelo en otros municipios.'])}</div></div>`,
    notas: `Miguel retoma (40 s). Decir las limitaciones antes de que las pregunten da confianza. Las tres más importantes: la validación modesta, los coeficientes que siguen siendo supuestos y que la curva base es nacional. Lo que sigue: la encuesta que ya diseñamos sirve para estimar esos coeficientes con datos de Coacalco.` });

  lam({ quien: 't', kicker: 'Conclusiones', titulo: 'De una decisión a ciegas a una decisión informada', fondo: 'valle',
    cuerpo: `<div class="conclusiones">${[[REF.P, `estima COATL para la cafetería de referencia, frente a ${pct(S0[3])} del promedio nacional`], ['INEGI', 'anclar el modelo a la tabla oficial le da un punto de partida verificable'], ['Etiquetas', 'declarar qué es dato y qué es supuesto lo hace honesto'], ['Pruebas', `vigilarlo en cada cambio le permitió crecer ${D.VERSIONES.length} versiones sin que sus cifras se movieran solas`]].map(([v, t]) => `<div><b>${esc(v)}</b><span>${esc(t)}</span></div>`).join('')}</div>`,
    notas: `Alonso concluye (30 s) con las cuatro ideas de la lámina. Frase de cierre sugerida: «COATL no le dice a nadie si va a triunfar; le dice con qué probabilidad, por qué y qué puede hacer para mejorarla.» Nunca prometan éxito ni porcentajes de acierto que no podamos demostrar.` });

  L.push({ tipo: 'cierre', quien: 't', titulo: 'Gracias',
    notas: `Los tres (20 s). Agradezcan y señalen los QR: sitio, video de cinco minutos y código. Abran preguntas. Preguntas probables: ¿es confiable? (lámina 10, validación); ¿de dónde salen los datos? (lámina 6); ¿se guardan mis datos? (no: todo se calcula en el navegador); ¿sirve para otro municipio? (sí, es trabajo futuro).` });

  lam({ quien: 't', kicker: 'Anexo', titulo: 'Referencias y créditos de las fotografías', creditos: true,
    notas: 'Lámina de consulta; no se expone. Reúne las fuentes principales y el crédito completo de cada fotografía de la presentación (autor, licencia y página original en Wikimedia Commons).' });
  return L;
}

// ---------- Estilos (paleta, greca y tipografías del sitio) ----------
const CSS = `${FUENTES_CSS}
@page{size:1280px 720px;margin:0}
*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:400 20px/1.4 "Hanken Grotesk",sans-serif;color:${COL.tinta}}
.lam{width:1280px;height:720px;position:relative;overflow:hidden;background:${COL.hueso};break-after:page;padding:124px 56px 50px}
.lam::before,.lam::after{content:"";position:absolute;left:0;right:0;height:12px;background:${GRECA_URI()} repeat-x;background-size:auto 12px;z-index:2}.lam::before{top:0}.lam::after{bottom:0}.oscura::before,.oscura::after{display:none}
.cab{position:absolute;left:56px;right:56px;top:30px;display:flex;align-items:flex-end;gap:18px}
.cab .k{position:absolute;top:0;font:400 12px "Spline Sans Mono";letter-spacing:.16em;text-transform:uppercase;color:${COL.rojo}}
.cab h1{font:800 31px/1.08 "Bricolage Grotesque";color:${COL.tinta};margin:20px 0 0;flex:1;letter-spacing:-.01em}
.cab .marca{display:flex;align-items:center;gap:8px;font:800 17px "Bricolage Grotesque";color:${COL.rojo};flex:none}
.pie{position:absolute;left:56px;right:56px;bottom:16px;display:flex;align-items:center;gap:14px;font:400 11px "Spline Sans Mono";color:${COL.gris}}
.pie .quien{background:${COL.rojo};color:#fff;border-radius:99px;padding:3px 11px;letter-spacing:.06em}
.pie span:last-child{margin-left:auto}
h3{font:800 17px "Bricolage Grotesque";color:${COL.granate};margin:0 0 10px}
.cuerpo{height:100%}
.g2{display:grid;gap:34px;height:100%;align-items:center}.g2>*{min-width:0}
.a40{grid-template-columns:40fr 60fr}.a42{grid-template-columns:42fr 58fr}.a45{grid-template-columns:45fr 55fr}.a46{grid-template-columns:46fr 54fr}.a50{grid-template-columns:1fr 1fr}.a55{grid-template-columns:55fr 45fr}.a62{grid-template-columns:62fr 38fr}
ul{margin:0;padding-left:20px}li{margin-bottom:9px}li::marker{color:${COL.rojo}}
ul.chico{font-size:17.5px}ul.chico li{margin-bottom:7px}td.n{white-space:nowrap}
.dest{font:700 21px/1.35 "Hanken Grotesk";color:${COL.granate};border-left:5px solid ${COL.rojo};padding:4px 0 4px 14px;margin:18px 0 0}
.fuente{font:400 13px/1.4 "Spline Sans Mono";color:${COL.gris};margin:12px 0 0}
.formula{font:400 16px/1.5 "Spline Sans Mono";background:#fff;border-left:4px solid ${COL.rojo};border-radius:0 6px 6px 0;padding:8px 12px;margin:0 0 12px;white-space:pre-wrap}
.kpis{display:flex;gap:14px;margin-bottom:16px}
.kpi{flex:1;background:#fff;border-radius:12px;padding:12px 14px;box-shadow:0 1px 0 ${COL.niebla},0 6px 18px -10px rgba(56,7,15,.35);border-left:5px solid ${COL.rojo}}
.kpi b{display:block;font:800 30px/1.05 "Bricolage Grotesque";color:${COL.rojo};white-space:nowrap}
.kpi span{display:block;margin-top:5px;font:400 12.5px/1.3 "Spline Sans Mono";color:${COL.gris};text-transform:uppercase;letter-spacing:.05em}
.kpi.gris{border-left-color:${COL.granate}}.kpi.gris b{color:${COL.granate}}
.kpis.tres .kpi b{font-size:34px}
table{width:100%;border-collapse:separate;border-spacing:0;font-size:17px;line-height:1.3;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1px ${COL.niebla}}
th{background:${COL.granate};color:#fff;font:800 16px "Bricolage Grotesque";text-align:left;padding:9px 12px}
td{padding:8px 12px;border-top:1px solid ${COL.niebla};vertical-align:top}
tbody tr:nth-child(even) td{background:${COL.rosa}}
table.compacta{font-size:15px}table.compacta td{padding:6px 10px}table.compacta th{font-size:14.5px;padding:7px 10px}
.foto{margin:0;position:relative;border-radius:14px;overflow:hidden;background:${COL.niebla}}
.foto img{width:100%;height:100%;object-fit:cover;display:block}
.foto figcaption{position:absolute;right:8px;bottom:8px;background:rgba(56,7,15,.74);color:#fff;font:400 11px "Spline Sans Mono";padding:3px 8px;border-radius:5px}
.foto.alta{height:530px}.foto.banda{height:200px;margin-top:22px}
.ventana{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px ${COL.niebla},0 14px 34px -16px rgba(56,7,15,.5)}
.ventana .barra{height:28px;background:${COL.granate};display:flex;align-items:center;gap:6px;padding:0 10px}
.ventana .barra i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.45)}
.ventana .barra span{margin-left:10px;font:400 10.5px "Spline Sans Mono";color:#fff;opacity:.85}
.ventana img{display:block;width:100%}
.ventana.vertical{width:290px;justify-self:center}.ventana.ancha{margin-bottom:16px}
.ventana.banda{margin-top:22px}.ventana.banda img{height:170px;object-fit:cover;object-position:top}
.waffle{display:grid;grid-template-columns:repeat(10,1fr);gap:7px;width:430px}
.waffle i{aspect-ratio:1;border-radius:4px}.waffle i.s{background:#fff;box-shadow:inset 0 0 0 2px ${COL.granate}}.waffle i.c{background:${COL.rojo};border-radius:50%;transform:scale(.62)}
.ley{font:400 12px "Spline Sans Mono";color:${COL.gris};display:flex;align-items:center;gap:8px;margin:14px 0 0}
.ley i{display:inline-block;width:13px;height:13px;border-radius:3px}.ley i.s{box-shadow:inset 0 0 0 2px ${COL.granate};background:#fff}.ley i.c{background:${COL.rojo};border-radius:50%;margin-left:12px}
.barras .fila{display:grid;grid-template-columns:minmax(120px,max-content) 1fr 100px;gap:14px;align-items:center;margin-bottom:13px;font-size:17px}
.barras.anchas .fila{grid-template-columns:minmax(0,1fr) 140px 78px;font-size:16px}.barras .pista{height:22px;background:${COL.rosa};border-radius:99px;overflow:hidden}
.barras .pos{height:100%;background:linear-gradient(90deg,${COL.granate},${COL.rojo});border-radius:99px}
.barras b{font:800 19px "Bricolage Grotesque";color:${COL.rojo};text-align:right}
.div .fila{display:grid;grid-template-columns:250px 1fr 64px;gap:10px;align-items:center;margin-bottom:9px;font-size:16px}
.div .eje{height:18px;position:relative;background:linear-gradient(${COL.gris},${COL.gris}) 50% 0/1.5px 100% no-repeat}
.div .eje div{position:absolute;top:2px;bottom:2px;border-radius:4px}.div .pos{background:#2E7D4F}.div .neg{background:${COL.rojo}}
.div b{font:800 16px "Bricolage Grotesque";text-align:right}.verde{color:#2E7D4F}.rojo{color:${COL.rojo}}
.pasos{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.paso{background:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 0 0 1px ${COL.niebla}}
.paso i{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:${COL.rojo};color:#fff;font:800 15px "Bricolage Grotesque";font-style:normal;margin-right:8px}
.paso b{font:800 19px "Bricolage Grotesque"}.paso span{display:block;font-size:16px;margin-top:7px;color:${COL.gris}}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.tile{background:#fff;border-radius:12px;padding:14px 16px;border-top:4px solid ${COL.rojo};box-shadow:0 0 0 1px ${COL.niebla}}
.tile b{display:block;font:800 27px/1.05 "Bricolage Grotesque";color:${COL.rojo}}.tile span{display:block;font-size:17px;margin-top:4px}
.tile em{display:block;font:400 11.5px "Spline Sans Mono";color:${COL.gris};font-style:normal;margin-top:6px;text-transform:uppercase;letter-spacing:.05em}
.zonas{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.zona{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1px ${COL.niebla}}
.zona .foto{height:150px;border-radius:0}.zona>div{padding:9px 13px 11px;position:relative}
.zona b{font:800 17px "Bricolage Grotesque";display:block;padding-right:72px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.zona span{font:400 12px "Spline Sans Mono";color:${COL.gris}}
.zona em{position:absolute;right:12px;top:9px;font:800 15px "Bricolage Grotesque";font-style:normal}
.etq{display:inline-block;font:400 12px "Spline Sans Mono";letter-spacing:.08em;text-transform:uppercase;padding:5px 12px;border-radius:99px;color:#fff}
.etq.of{background:${COL.granate}}.etq.me{background:#2E7D4F}.etq.es{background:#9A5B00}
.col-etq ul{margin-bottom:22px;font-size:19px}
.aviso{background:${COL.granate};color:#fff;border-radius:12px;padding:18px 22px;font-size:19px;line-height:1.45}
.aviso.grande{font-size:28px;line-height:1.35;padding:30px 34px}.aviso b{color:#FFD3D9}
.cadena{display:flex;align-items:stretch;gap:10px}.cadena em{align-self:center;font:800 30px "Bricolage Grotesque";color:${COL.rojo};font-style:normal}
.eslabon{flex:1;background:#fff;border-radius:14px;padding:16px;box-shadow:0 0 0 1px ${COL.niebla};border-top:5px solid ${COL.rojo}}
.eslabon i{display:inline-grid;place-items:center;width:32px;height:32px;border-radius:50%;background:${COL.granate};color:#fff;font:800 17px "Bricolage Grotesque";font-style:normal}
.eslabon b{display:block;font:800 21px "Bricolage Grotesque";margin:10px 0}.eslabon .formula{font-size:13.5px}.eslabon span{font-size:16.5px;color:${COL.gris}}
.chips{display:flex;gap:8px;flex-wrap:wrap}.chips span{background:#fff;border-radius:99px;padding:7px 15px;box-shadow:0 0 0 1px ${COL.niebla};font-size:16px}.chips b{color:${COL.rojo}}
.hero-p{display:flex;align-items:center;gap:20px;margin-bottom:18px}.hero-p b{font:800 82px/1 "Bricolage Grotesque";color:${COL.rojo};letter-spacing:-.02em;white-space:nowrap}
.hero-p span{flex:1;font-size:16.5px;color:${COL.gris}}
.tarjetas{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.tarjeta{background:#fff;border-radius:14px;padding:18px 20px;box-shadow:0 0 0 1px ${COL.niebla}}
.tarjeta i{display:inline-block;font:800 30px "Bricolage Grotesque";color:${COL.rojo};font-style:normal}.tarjeta b{display:block;font:800 21px "Bricolage Grotesque";margin:4px 0 8px}.tarjeta span{font-size:16.5px;color:${COL.gris}}
.diagrama{background:#fff;border-radius:12px;padding:10px;box-shadow:0 0 0 1px ${COL.niebla}}.diagrama img{width:100%;display:block}
.linea{display:grid;grid-template-columns:repeat(7,1fr);gap:10px}
.hito{background:#fff;border-radius:10px;padding:9px 11px;box-shadow:0 0 0 1px ${COL.niebla};font-size:13px;line-height:1.25;min-height:80px}
.hito b{display:block;font:800 17px "Bricolage Grotesque";color:${COL.granate}}.hito span{color:${COL.gris}}
.hito.cambio{box-shadow:0 0 0 2px ${COL.rojo}}.hito em{display:block;font:800 16px "Bricolage Grotesque";color:${COL.rojo};font-style:normal;margin-top:4px}
.conclusiones{display:grid;grid-template-columns:1fr 1fr;gap:18px;height:100%;align-content:center}
.conclusiones div{background:rgba(255,255,255,.95);border-radius:14px;padding:20px 24px;border-left:6px solid ${COL.rojo}}
.conclusiones b{display:block;font:800 34px "Bricolage Grotesque";color:${COL.rojo}}.conclusiones span{font-size:19px}
.fondo{position:absolute;inset:0;z-index:0}.fondo .foto{height:100%;border-radius:0}
.fondo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(56,7,15,.82) 0%,rgba(56,7,15,.35) 40%,rgba(56,7,15,.55) 100%)}
.fondo .foto figcaption{z-index:2;bottom:40px}
.fotofondo .cab,.fotofondo .cuerpo,.fotofondo .pie{position:absolute;z-index:1}.fotofondo .cuerpo{position:relative}
.fotofondo .cab h1,.fotofondo .cab .marca,.fotofondo .pie{color:#fff}.fotofondo .cab .k{color:#FFD3D9}
.ref{columns:2;column-gap:34px;font-size:12.5px;line-height:1.35}.ref p{margin:0 0 7px;break-inside:avoid}.ref a{color:${COL.rojo};word-break:break-all}
.oscura{background:${COL.granate};color:#fff;padding:0}
.oscura .ph{position:absolute;inset:0}.oscura .ph .foto{height:100%;border-radius:0}
.oscura .velo{position:absolute;inset:0;background:linear-gradient(100deg,rgba(56,7,15,.96) 0%,rgba(122,12,31,.88) 50%,rgba(122,12,31,.3) 100%)}
.oscura .gb{position:absolute;left:0;right:0;height:16px;background:${GRECA_URI('FFFFFF')} repeat-x;background-size:auto 16px;opacity:.9}
.oscura .dentro{position:absolute;left:80px;right:80px;top:64px;bottom:56px;display:flex;flex-direction:column;justify-content:center}
.oscura .kick{font:400 13px "Spline Sans Mono";letter-spacing:.16em;text-transform:uppercase;border:1px solid rgba(255,255,255,.5);border-radius:99px;padding:6px 14px;align-self:flex-start}
.oscura .marca{display:flex;align-items:center;gap:22px;margin-top:26px}.oscura .marca b{font:800 120px/1 "Bricolage Grotesque";letter-spacing:-.02em}
.oscura .lema{font:800 25px "Bricolage Grotesque";margin:8px 0 0;opacity:.95}
.oscura .preg{font:800 36px/1.15 "Bricolage Grotesque";margin:34px 0 0;max-width:720px}.oscura .preg u{text-decoration-color:#FF8FA0;text-underline-offset:6px}
.oscura .autores{font:400 14px/1.6 "Spline Sans Mono";margin:auto 0 0;opacity:.95}
.oscura figcaption{right:14px;bottom:26px}
.qrs{display:flex;gap:44px;margin-top:30px}.qrs>div{text-align:center}.qrs .qr{width:180px;height:180px;background:#fff;padding:12px;border-radius:12px}
.qrs p{font:400 13px "Spline Sans Mono";margin:10px 0 0}.qrs p b{display:block;font:800 20px "Bricolage Grotesque"}`;

const logoBlanco = (px) => LOGO(px).replace('fill="#C8102E"/><path', 'fill="#fff"/><path').replace('fill="#fff"/><circle', 'fill="#C8102E"/><circle').replace('r="1.8" fill="#C8102E"', 'r="1.8" fill="#fff"');

function htmlLamina(l, i, n) {
  if (l.tipo === 'portada') return `<section class="lam oscura"><div class="ph">${foto('palacio', { ancho: 1600 })}</div><div class="velo"></div><div class="gb" style="top:0"></div><div class="gb" style="bottom:0"></div>
    <div class="dentro"><span class="kick">Feria Profesiográfica 2026 · Probabilidad y Estadística · UVM</span><div class="marca">${logoBlanco(118)}<b>COATL</b></div><p class="lema">Cálculo de Oportunidad y Análisis Territorial Local</p>
    <p class="preg">¿Qué probabilidad tiene tu negocio de <u>sobrevivir</u> en Coacalco?</p>
    <p class="autores">${D.AUTORES.map(esc).join(' · ')}<br>Docente: ${esc(D.DOCENTE)} · versión ${D.VERSION.id.replace('v', '')}</p></div></section>`;
  if (l.tipo === 'cierre') return `<section class="lam oscura"><div class="ph">${foto('atardecer', { ancho: 1600 })}</div><div class="velo"></div><div class="gb" style="top:0"></div><div class="gb" style="bottom:0"></div>
    <div class="dentro"><div class="marca" style="margin:0">${logoBlanco(80)}<b style="font-size:96px">Gracias</b></div><p class="lema">Pruébalo en tu teléfono y mira el video</p>
    <div class="qrs">${[['Sitio', D.SITIO], ['Video', D.VIDEO_YT], ['Código', D.REPO]].map(([t, u]) => `<div><div class="qr" data-url="${u}"></div><p><b>${t}</b>${esc(u.replace('https://', '').replace(/\/$/, ''))}</p></div>`).join('')}</div>
    <p class="autores">${D.AUTORES.map(esc).join(' · ')}</p></div></section>`;
  const cuerpo = l.creditos ? `<div class="ref">${D.FUENTES.filter((_, k) => [0, 1, 2, 3, 5, 9, 11, 12, 13, 14].includes(k)).map(([t, u]) => `<p>${esc(t)}${u ? ` <a>${esc(u)}</a>` : ''}</p>`).join('')}
    <p><b>Fotografías</b> (Wikimedia Commons, licencias Creative Commons):</p>${[...usadas.values()].map((c) => `<p>${esc(c.titulo)}. ${esc(c.autor)}, ${esc(c.licencia)}. <a>${esc(c.pagina)}</a></p>`).join('')}</div>` : l.cuerpo;
  const fondo = l.fondo ? `<div class="fondo">${foto(l.fondo, { ancho: 1600 })}</div>` : '';
  return `<section class="lam${fondo ? ' fotofondo' : ''}">${fondo}<div class="cab"><span class="k">${esc(l.kicker)}</span><h1>${esc(l.titulo)}</h1><span class="marca">${LOGO(30)}COATL</span></div>
    <div class="cuerpo">${cuerpo}</div><div class="pie"><span class="quien">${esc(AUT[l.quien])}</span><span>${D.AUTORES.map(esc).join(' · ')}</span><span>${i + 1} / ${n}</span></div></section>`;
}

const QR_JS = pathToFileURL(path.join(RAIZ, 'assets/vendor/qrcode-generator-1.4.4.js')).href;

export async function generarPresentacion(base) {
  usadas.clear();
  const L = laminas();
  const secciones = L.map((l, i) => htmlLamina(l, i, L.length));
  // La lámina de créditos se compone al final, cuando ya se conocen todas las fotos usadas.
  const iC = L.findIndex((l) => l.creditos); secciones[iC] = htmlLamina(L[iC], iC, L.length);
  const html = `<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><title>COATL · Presentación</title><style>${CSS}</style></head><body>${secciones.join('')}
<script src="${QR_JS}"></script><script>document.querySelectorAll('.qr').forEach(e=>{const q=qrcode(0,'M');q.addData(e.dataset.url);q.make();e.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});});</script></body></html>`;
  const dir = path.join(RAIZ, '.cache', 'presentacion');
  fs.mkdirSync(dir, { recursive: true }); fs.readdirSync(dir).filter((x) => /^(lamina|hoja)-/.test(x)).forEach((x) => fs.rmSync(path.join(dir, x)));
  const archivoHTML = path.join(dir, 'presentacion.html'); fs.writeFileSync(archivoHTML, html);
  const pag = await (await abrirNavegador()).newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
  await pag.goto(pathToFileURL(archivoHTML).href, { waitUntil: 'load' }); await pag.evaluate(() => document.fonts.ready);
  // Ninguna imagen puede quedar rota ni ningún bloque desbordado: si pasa, el script falla en vez de entregar una lámina mala.
  const fallas = await pag.evaluate(() => {
    const f = [];
    document.querySelectorAll('img').forEach((im) => { if (!im.complete || !im.naturalWidth) f.push('imagen rota: ' + im.alt); });
    document.querySelectorAll('.qr').forEach((q) => { if (!q.querySelector('svg')) f.push('QR vacío: ' + q.dataset.url); });
    document.querySelectorAll('section.lam').forEach((s, i) => { const c = s.querySelector('.cuerpo'); if (c && c.scrollHeight > c.clientHeight + 2) f.push(`lámina ${i + 1}: el contenido se desborda ${c.scrollHeight - c.clientHeight}px`); });
    return f;
  });
  if (fallas.length) throw new Error('Presentación con problemas:\n' + fallas.join('\n'));
  await pag.pdf({ path: base + '.pdf', width: '1280px', height: '720px', printBackground: true, margin: { top: 0, bottom: 0, left: 0, right: 0 } });
  // Imagen exacta de cada lámina para el PowerPoint y el guion.
  const jpgs = [], nodos = await pag.$$('section.lam');
  for (let i = 0; i < nodos.length; i++) { const f = path.join(dir, `lamina-${String(i + 1).padStart(2, '0')}.jpg`); await nodos[i].screenshot({ path: f, type: 'jpeg', quality: 90 }); jpgs.push(f); }
  await pag.close();

  const P = new pptxgen(); P.layout = 'LAYOUT_WIDE'; P.author = D.AUTORES.join(', '); P.title = 'COATL · Presentación'; P.company = 'COATL'; P.subject = 'Feria Profesiográfica 2026';
  L.forEach((l, i) => { const s = P.addSlide(); s.background = { color: 'FBF6F3' };
    s.addImage({ path: jpgs[i], x: 0, y: 0, w: 13.333, h: 7.5, altText: textoPlano(l.titulo) });
    s.addNotes(`Expone: ${AUT[l.quien]}\n\n${l.notas}`); });
  await P.writeFile({ fileName: base + '.pptx' });

  // Guion para el equipo: miniatura + notas de cada lámina, agrupadas por quien expone.
  const B = [h1('Cómo usar este guion'), p(`La presentación tiene ${L.length} láminas, unos 15 minutos. Cada lámina indica abajo a la izquierda quién la expone; el reparto es una sugerencia. Las mismas notas vienen en el PowerPoint (vista del moderador) y en Google Slides (notas del orador). Sitio: [${D.SITIO.replace('https://', '')}](${D.SITIO}). Video: [${D.VIDEO_YT.replace('https://', '')}](${D.VIDEO_YT}). Código: [${D.REPO.replace('https://', '')}](${D.REPO}).`)];
  let actual = null;
  L.forEach((l, i) => {
    if (l.quien !== actual) { actual = l.quien; B.push(h1(`Expone: ${AUT[l.quien]}`)); }
    B.push(h2(`Lámina ${i + 1} · ${textoPlano(l.titulo)}`), fig(path.relative(RAIZ, jpgs[i]).replace(/\\/g, '/'), `Lámina ${i + 1}.`, { ancho: 1100 }), p(l.notas));
  });
  await generarPDF({ tipo: 'Guion del expositor', foto: 'valle', titulo: 'Presentación de COATL: notas para exponer', bajada: 'Miniatura de cada lámina con lo que conviene decir, cuánto tiempo dedicarle y las preguntas probables del público.', bloques: B }, base + '_Guion.pdf');
  return `COATL_Presentacion.pdf, .pptx y _Guion.pdf · ${L.length} láminas · ${usadas.size} fotos con crédito`;
}
