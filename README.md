<p align="center">
  <a href="https://maikolv.github.io/coatl/"><img src="assets/banner.svg" alt="COATL: ¿tu negocio sobrevive tres años en Coacalco? Probabilidad y rentabilidad con datos del INEGI" width="100%"></a>
</p>

<h1 align="center">COATL · Cálculo de Oportunidad y Análisis Territorial Local</h1>

<p align="center">
  <b>Simulador estadístico de supervivencia y rentabilidad de negocios en Coacalco de Berriozábal, Estado de México.</b><br>
  Estima la probabilidad de que un negocio siga abierto a tres años y lo que puede ganar, con datos del INEGI, y declara sus supuestos y su incertidumbre en lugar de prometer certeza.
</p>

<p align="center">
  <a href="https://maikolv.github.io/coatl/"><img src="https://img.shields.io/badge/ABRIR%20EL%20SIMULADOR-%E2%86%92-C8102E?style=for-the-badge&labelColor=7A0C1F" alt="Abrir el simulador"></a>
  <a href="https://youtu.be/2q4P1wBq6hE"><img src="https://img.shields.io/badge/VER%20EL%20VIDEO-YouTube-C8102E?style=for-the-badge&logo=youtube&logoColor=FBF6F3&labelColor=7A0C1F" alt="Ver el video en YouTube"></a>
</p>

<p align="center">
  <a href="https://github.com/Maikolv/coatl/actions/workflows/pages.yml"><img src="https://github.com/Maikolv/coatl/actions/workflows/pages.yml/badge.svg" alt="Pruebas y deploy"></a>
  <a href="https://github.com/Maikolv/coatl/actions/workflows/denue.yml"><img src="https://github.com/Maikolv/coatl/actions/workflows/denue.yml/badge.svg" alt="Sincronizar DENUE"></a>
  <a href="https://github.com/Maikolv/coatl/actions/workflows/entregables.yml"><img src="https://github.com/Maikolv/coatl/actions/workflows/entregables.yml/badge.svg" alt="Entregables"></a>
  <br>
  <img src="https://img.shields.io/badge/datos-INEGI%20%C2%B7%20DENUE%20%C2%B7%20ENOE-C8102E?labelColor=7A0C1F" alt="Datos: INEGI, DENUE y ENOE">
  <img src="https://img.shields.io/badge/validaci%C3%B3n-AUC%200.58%20fuera%20de%20muestra-C8102E?labelColor=7A0C1F" alt="Validación fuera de muestra: AUC 0.58">
  <img src="https://img.shields.io/badge/giros-35-C8102E?labelColor=7A0C1F" alt="35 giros">
  <img src="https://img.shields.io/badge/zonas-6%20%C2%B7%2070%20AGEB-C8102E?labelColor=7A0C1F" alt="6 zonas y 70 AGEB">
  <img src="https://img.shields.io/badge/accesibilidad-WCAG%202.1%20AA-C8102E?labelColor=7A0C1F" alt="Accesibilidad WCAG 2.1 AA">
  <img src="https://img.shields.io/badge/instalable-tel%C3%A9fono%20y%20PC-C8102E?labelColor=7A0C1F" alt="Instalable en teléfono y PC">
  <img src="https://img.shields.io/badge/sin%20servidor-HTML%20%C2%B7%20JS-C8102E?labelColor=7A0C1F" alt="Sin servidor: HTML y JavaScript">
  <img src="https://img.shields.io/badge/idioma-espa%C3%B1ol-C8102E?labelColor=7A0C1F" alt="Idioma: español">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencia-todos%20los%20derechos%20reservados-FBF6F3?labelColor=7A0C1F" alt="Licencia: todos los derechos reservados"></a>
</p>

<p align="center">
  <a href="#qué-hace">Qué hace</a> ·
  <a href="#capturas-del-proyecto">Capturas</a> ·
  <a href="#cómo-correr">Cómo correr</a> ·
  <a href="#metodología">Metodología</a> ·
  <a href="#entregables">Entregables</a> ·
  <a href="docs/METODOLOGIA.md">Fórmulas</a> ·
  <a href="#licencia">Licencia</a>
</p>

<p align="center">
  <a href="https://maikolv.github.io/coatl/"><img src="docs/capturas/portada.png" alt="Portada del sitio de COATL" width="100%"></a>
</p>

> [!NOTE]
> Es una sola página estática, sin cuentas ni servidor propio: todo se calcula en el navegador y no se recopilan datos personales. Los resultados son estimaciones estadísticas, no asesoría financiera, y ninguno promete que un negocio vaya a sobrevivir.

<table>
<tr>
<td width="33%" valign="top"><h3>Medir</h3>Probabilidad de seguir abierto a tres años con regresión logística, coeficientes de giro y zona estimados con el DENUE del INEGI y validados fuera de muestra con negocios reales de Coacalco.</td>
<td width="33%" valign="top"><h3>Simular</h3>Curva de supervivencia con la tabla oficial del INEGI y 2,000 años de operación en Monte Carlo con semilla fija: años malos, típicos y buenos, utilidad, ROI, recuperación y VPN.</td>
<td width="33%" valign="top"><h3>Planear</h3>Palancas ordenadas por los puntos de probabilidad que ganan, FODA dinámico, plan por etapas con reglas de salida y un reporte en PDF con QR para llevar en el teléfono.</td>
</tr>
</table>

**Escenario de referencia** (cafetería en Los Héroes, valores por defecto): **40.9 %** de probabilidad de seguir abierta a tres años (rango plausible de 33.4 a 48.9 %), utilidad de $60,371 al mes, ROI de 302.9 %, recuperación en 4 meses y VPN de $736,085.

**Autores:** Miguel Antonio Cruz García · Bruno Alejandro López Bautista · Alonso Arroyo Cortés
**Materia:** Probabilidad y Estadística · Mtra. Noemí Daniela Palacios Fermín · Feria Profesiográfica 2026 · UVM

## Qué hace

| Bloque | Resultado |
|---|---|
| Modelo logístico | P(éxito a 3 años) con su **rango plausible P5–P95** y un tornado de β por variable |
| Supervivencia tipo Cox | Curva S(t) a 10 años con banda, comparada con la nacional del INEGI |
| Monte Carlo (2,000 años, semilla fija) | Histograma con P5 · mediana · P95 y P(utilidad > 0) |
| Finanzas | Utilidad, punto de equilibrio, ROI, payback y VPN a 3 años (antes de impuestos) |
| Mapa | Mapa real (Leaflet) con las 70 AGEB oficiales del INEGI agrupadas en seis zonas, ranking y comparador |
| FODA dinámico | Nueve estrategias con ΔP real y plan de acción |
| Recorrido exploratorio | Widget de inicio, mapa real por zona, supervivencia por año, meta de Monte Carlo, superficie de sensibilidad y trazabilidad a la fuente ([docs/WIDGETS.md](docs/WIDGETS.md)) |
| DENUE nacional | 6.1 millones de establecimientos de las 32 entidades, sincronizados cada semana con la descarga oficial del INEGI ([docs/DENUE.md](docs/DENUE.md)) |
| Para empresas | Carga confidencial de CSV/Excel: el análisis corre solo en el navegador, con bootstrap de los meses propios |
| Herramientas | Comparar 3 escenarios, compartir por URL, exportar PNG/PDF, restablecer referencia |

## Capturas del proyecto

Cada captura es la página completa del sitio publicado, sin cortes (`node scripts/capturas.mjs --sitio`).

<details open><summary><b>Inicio</b></summary>

![Inicio](docs/capturas/inicio.png)

</details>

<details><summary><b>Territorio</b></summary>

![Territorio](docs/capturas/territorio.png)

</details>

<details><summary><b>Simulador</b></summary>

![Simulador](docs/capturas/simulador.png)

</details>

<details><summary><b>Mapa real de zonas</b></summary>

![Mapa real de zonas](docs/capturas/mapa.png)

</details>

<details><summary><b>Asistente con IA</b></summary>

![Asistente con IA](docs/capturas/asistente.png)

</details>

<details><summary><b>DENUE</b></summary>

![DENUE](docs/capturas/denue.png)

</details>

<details><summary><b>Empresas</b></summary>

![Empresas](docs/capturas/empresas.png)

</details>

<details><summary><b>Estrategia</b></summary>

![Estrategia](docs/capturas/estrategia.png)

</details>

<details><summary><b>Metodología</b></summary>

![Metodología](docs/capturas/metodologia.png)

</details>

<details><summary><b>Diagrama de proceso (UML)</b></summary>

![Diagrama de proceso (UML)](docs/diagrama-proceso.png)

</details>

## Funciones principales (v13)

- **β de giro y zona con datos reales**: estimados con 305 mil negocios jóvenes del DENUE seguidos de 2019 a 2024 ([método](docs/METODOLOGIA.md)).
- **Tus negocios, solo para ti**: perfil con usuario y clave; se guardan cifrados y nadie más en el mismo equipo puede verlos.
- **Carga más rápida**: tipografías propias, sin peticiones externas que bloqueen, y la probabilidad aparece antes de terminar la simulación.
- **Llévate todo tu resultado**: un código QR abre en el teléfono el reporte completo (simulador y estrategia), listo para guardarse en PDF; el resultado viaja dentro del enlace.
- **PDF propio del plan** en Estrategia y video del proyecto en Inicio.
- **Documentos extensos** (documento técnico, reporte, presentación y libro de Excel) con el [historial completo de versiones](docs/VERSIONES.md), generados con `npm run entregables`.
- **Voces del equipo en el video**: pauta de grabación en [docs/GUION_VOCES.md](docs/GUION_VOCES.md).

- **Tu negocio con nombre**: escribe el nombre, guárdalo en «Mis negocios» (solo en tu navegador) y vuelve a él cuando quieras.
- **Mejora tu negocio**: alternativas con su efecto real en la probabilidad y botón para probarlas; diagnóstico de 5 niveles y 30 puntos con un borrador a tu medida en cada uno; estimación fiscal (RESICO o régimen general) y lista de obligaciones.
- **Modelo 2.5D del negocio**: dibujo isométrico generado con tus datos, «como está hoy» y «lo que puede llegar a ser» (SVG, sin WebGL).
- **Reporte propio en PDF e imagen**: solo lo relevante del negocio, con la identidad de COATL; la imagen sale a 3,200 px de ancho.
- **Plantilla de Excel con guía** para el apartado de empresas (`node scripts/plantilla_excel.mjs`).
- **Identidad en movimiento**: grecas que avanzan y carruseles de fotos en Inicio y Territorio, con botón para pausar el movimiento.
- **Stand físico**: tres propuestas austeras y acumulativas ($410 a $1,660) en [docs/STAND.md](docs/STAND.md), con cotización por partida, visualizaciones generadas con Codex e imprimibles a tamaño real (`node scripts/stand.mjs`).
- **Contacto y opinión**: correo del equipo [A660136406@my.uvm.edu.mx](mailto:A660136406@my.uvm.edu.mx); sección «Tu opinión» en Inicio (arma un correo, no guarda ni envía nada) y formulario de Google de retroalimentación (`node scripts/retroalimentacion.mjs`).

- **IA de COATL sin clave para el visitante**: el asistente y «Describe tu negocio» usan Gemini con la clave del proyecto, guardada en un intermediario de Vercel ([docs/GEMINI.md](docs/GEMINI.md)); sin red, responde el motor local.
- **Mapa real en Inicio y en el Simulador**: el esquema del equipo se retiró; ambos usan las AGEB oficiales del INEGI.
- **Fotos reales de Coacalco por escenario**: once fotos nuevas de Wikimedia Commons con su licencia, ninguna repetida (el build lo impide).
- **Pestañas reordenables**: arrastra el asa ⠿ o usa ← → para ordenar los apartados abiertos.
- **Simulador sin huecos**: el formulario acompaña a los resultados al desplazarte y los paneles se acomodan en rejilla.
- **Ruta hacia mayor precisión**: métodos con datos reales y referencias verificadas en [docs/METODOS_PRECISION.md](docs/METODOS_PRECISION.md).

- **Contraste con el censo**: cada giro se compara con los negocios reales de Coacalco (INEGI, Censos Económicos 2019) y se puede aplicar esa referencia.
- **Mapa con límites oficiales**: las 70 AGEB urbanas del INEGI agrupadas en las seis zonas.
- **Accesibilidad verificada**: axe-core WCAG 2.1 AA sin violaciones en todos los apartados ([docs/ACCESIBILIDAD.md](docs/ACCESIBILIDAD.md)).

- **Asistente siempre disponible** (botón con globo y greca en la esquina inferior derecha de todas las páginas): dice cómo vas, qué zona conviene y qué palancas suben tu probabilidad con el mismo motor; ajusta el simulador por texto o voz y te lleva a cualquier apartado. Responde preguntas libres con la **IA de COATL** (Gemini, con la clave del proyecto guardada en un intermediario de Vercel; el visitante no pone ninguna clave). Detalles en [docs/GEMINI.md](docs/GEMINI.md).
- **Giros sin límite**: los 35 calibrados, las 989 actividades del SCIAN o cualquier nombre que escribas (giro propio con la plantilla más parecida, rotulada «estimación del equipo»).

- **Páginas por apartado**: Inicio, Territorio, DENUE, Simulador, Empresas, Estrategia, Metodología y Legal. Cada uno tiene su propia dirección (`#simulador`, `#denue`…), y `?vista=todo` muestra el sitio completo en una sola página.
- **Describe tu situación**: escribe o dicta tu negocio y el simulador ajusta los parámetros. El intérprete local funciona sin conexión; con internet lo apoya la IA de COATL, sin clave para el visitante.
- **989 actividades del SCIAN** como giros, cada una con su competencia real del DENUE, más costos fijos propios sin límite.
- **Pestañas de apartados**: cada apartado que abres queda como pestaña dentro de COATL (cambiar y cerrar, como en un navegador).
- Fotos reales de cada zona y de escenarios de Coacalco ([docs/RECURSOS.md](docs/RECURSOS.md)).
- **Asistente de IA del repositorio**: `npm run asistente` (requiere `ANTHROPIC_API_KEY` o `ant auth login`).
- **Acceso directo con el logotipo**: en el teléfono, «Agregar a la pantalla de inicio» (Android) o «Agregar a inicio» (iPhone) usa el logotipo de COATL (manifiesto e íconos en `assets/icono/`, generados con `node scripts/iconos.mjs`). En Windows, `crear_acceso_directo.bat` pone en el Escritorio un acceso «COATL» con el logotipo que abre `iniciar.bat` (`http://127.0.0.1:8000`); la carpeta del repositorio también muestra el logotipo (`desktop.ini`).

## Cómo correr

Requisito: Node 18+ (Python 3 es opcional, para la validación cruzada).

```bash
npm install          # solo para pruebas e2e (Playwright)
npm run build        # src/ → index.html y dist/index.html autocontenidos
npm run servir       # http://127.0.0.1:8000
```

`index.html` también funciona abierto directamente o con `python -m http.server 8000`.

## Cómo probar

```bash
npm test                                  # 12 pruebas unitarias del modelo (node:test)
python scripts/validar_modelo.py          # reimplementación independiente en Python
npx playwright install chromium && npm run test:e2e   # 19 pruebas e2e × escritorio y móvil
```

En Windows, las e2e usan Microsoft Edge (`COATL_CANAL=msedge`) porque el Chromium descargado puede estar bloqueado por el sistema. En CI usan Chromium.

### Escenario de referencia (Cafetería · Los Héroes, valores por defecto)

| P (3 años) | Rango plausible | Utilidad/mes | ROI | Payback | VPN 3 años |
|---|---|---|---|---|---|
| 40.9 % | 33.4 %–48.9 % | $60,371 | 302.9 % | 4 meses | $736,085 |

Los cambios frente a las versiones anteriores están en [docs/METODOLOGIA.md](docs/METODOLOGIA.md#escenario-de-referencia). Las fuentes de cada dato se verificaron en [docs/VERIFICACION_DATOS.md](docs/VERIFICACION_DATOS.md).

## Capturas de la terminal

Salida real de los comandos de verificación, como texto (sin imágenes). La actualiza `node scripts/capturas_terminal.mjs` al ejecutar cada comando.

<!-- terminal:inicio -->
_Generado el 2026-11-17._

<!-- t:build -->
**Construcción del sitio** · `npm run build` · código de salida 0 · 2.5 s

```text
$ npm run build

> coatl@2.0.0 build
> node scripts/build.mjs

index.html y dist/index.html generados (595,865 bytes)
```
<!-- /t:build -->

<!-- t:unitarias -->
**Pruebas unitarias del modelo y del intermediario de IA** · `npm test` · código de salida 0 · 3.3 s

```text
$ npm test
… (se muestran las últimas 12 líneas)
✔ cobro de piso y variables emocionales: neutras por defecto, con efecto al usarlas (1.6617ms)
✔ v11 fiscal: tabla del RESICO (art. 113-E LISR), tope de 3.5 millones y régimen general (0.8928ms)
✔ v11 diagnóstico: 30 puntos en 5 niveles, pesos que suman 1 e índice de 0 a 100 (1.7936ms)
✔ referencia: rango plausible de P = 33.4–48.9 % (vigente desde v16) (66.1337ms)
ℹ tests 19
ℹ suites 0
ℹ pass 19
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1597.3938
```
<!-- /t:unitarias -->

<!-- t:validador -->
**Validación cruzada del modelo en Python** · `uv run --no-project python scripts/validar_modelo.py` · código de salida 0 · 0.9 s

```text
$ uv run --no-project python scripts/validar_modelo.py
z=-0.4878  margen de seguridad=0.6910  fijos=27000.00
Monte Carlo: {'media': 757349.85, 'sd': 179398.86, 'p025': 449283.73, 'p05': 489097.41, 'p50': 744276.67, 'p95': 1072698.1, 'p975': 1149212.79, 'pPos': 1.0}
S(t): [1, 0.6577, 0.4366, 0.3804, 0.3412, 0.3111, 0.2867, 0.2664, 0.2489, 0.2335, 0.2199]
OK  P        obtenido=0.4091  referencia=0.4091
OK  util     obtenido=60,370.7400  referencia=60,371
OK  roi      obtenido=3.0294  referencia=3.029
OK  payback  obtenido=4.1411  referencia=4
OK  vpn      obtenido=736,084.7540  referencia=736,085
```
<!-- /t:validador -->

<!-- t:auditoria -->
**Auditoría de dependencias** · `npm audit` · código de salida 1 · 5.6 s

```text
$ npm audit
# npm audit report

uuid  <11.1.1
Severity: moderate
uuid: Missing buffer bounds check in v3/v5/v6 when buf is provided - https://github.com/advisories/GHSA-w5hq-g745-h8pq
fix available via `npm audit fix --force`
Will install exceljs@3.4.0, which is a breaking change
node_modules/uuid
  exceljs  >=3.5.0
  Depends on vulnerable versions of uuid
  node_modules/exceljs

2 moderate severity vulnerabilities

To address all issues (including breaking changes), run:
  npm audit fix --force
```
<!-- /t:auditoria -->

<!-- t:e2e -->
**Pruebas en navegador (computadora, teléfono y accesibilidad)** · `npx playwright test --reporter=line` · código de salida 0 · 312.7 s

```text
$ npx playwright test --reporter=line
… (se muestran las últimas 14 líneas)
[167/178] [movil] › tests\e2e\paginas.spec.js:318:1 › v12: el aviso legal no deja huecos entre sus dos columnas
[168/178] [movil] › tests\e2e\recorrido.spec.js:40:1 › escenario vigente y restablecer referencia
[169/178] [movil] › tests\e2e\paginas.spec.js:331:1 › v12: el código QR lleva el resultado y abre el reporte completo
[170/178] [movil] › tests\e2e\recorrido.spec.js:51:1 › el Worker y el respaldo síncrono reproducen la misma simulación
[171/178] [movil] › tests\e2e\recorrido.spec.js:74:1 › supervivencia por año y meta de Monte Carlo responden
[172/178] [movil] › tests\e2e\paginas.spec.js:359:1 › v10: aviso legal con uso aceptable, licencias (ODbL) y revisión profesional
[173/178] [movil] › tests\e2e\recorrido.spec.js:83:1 › superficie: lectura exacta, teclado y vista plana
[174/178] [movil] › tests\e2e\paginas.spec.js:368:1 › v11: nombre del negocio, guardado local, alternativas, diagnóstico, fiscal y modelo 2.5D
[175/178] [movil] › tests\e2e\recorrido.spec.js:95:1 › trazabilidad: de un resultado a su fuente
[176/178] [movil] › tests\e2e\recorrido.spec.js:106:3 › movimiento reducido › la superficie arranca en vista plana con la misma información
[177/178] [movil] › tests\e2e\paginas.spec.js:396:1 › v13: los negocios guardados quedan aislados por usuario y cifrados
[178/178] [movil] › tests\e2e\paginas.spec.js:426:1 › v13: indicador «cálculo listo» en la página
  26 skipped
  152 passed (5.2m)
```
<!-- /t:e2e -->
<!-- terminal:fin -->

## Estructura

```
src/
  datos/datos.js        giros, zonas, S₀(t), estacionalidad, supuestos de incertidumbre
  modelo/modelo.js      logístico, rango de P, Cox, Monte Carlo (sin DOM, probado)
  modelo/finanzas.js    ROI, payback, VPN
  ui/                   formulario, resultados, widgets, estilos
  mapa/mapa.js          mapa SVG + Leaflet
  index.html            plantilla
scripts/                build, servidor, validador Python, diagrama UML, capturas
tests/                  unitarias (node:test) y e2e (Playwright)
docs/                   AUDITORIA, METODOLOGIA, diagrama de proceso, capturas
entregables/            documento técnico y reporte (PDF), presentación (PDF y PPTX), libro de Excel, video y diagrama
```

## Entregables

- [Documento técnico (PDF)](entregables/COATL_Documento_Tecnico.pdf): fundamento, datos, modelo, resultados, verificación, limitaciones e historial completo de versiones.
- [Reporte técnico (PDF)](entregables/COATL_Reporte.pdf).
- [Presentación (PDF)](entregables/COATL_Presentacion.pdf) y [PowerPoint con notas del expositor](entregables/COATL_Presentacion.pptx): 22 láminas con fotos reales de Coacalco (créditos en la última lámina).
- [Guion del expositor (PDF)](entregables/COATL_Presentacion_Guion.pdf): cada lámina con lo que conviene decir, quién la expone y el tiempo.
- [Libro técnico (Excel)](entregables/COATL_Libro_Tecnico.xlsx): todas las tablas del proyecto.
- Video de presentación: [en YouTube](https://youtu.be/2q4P1wBq6hE) (miniatura: [COATL_Miniatura_YouTube.png](entregables/COATL_Miniatura_YouTube.png), `node scripts/miniatura.mjs`) y [archivo MP4](entregables/COATL_Video.mp4), con narración y subtítulos ([.srt](entregables/COATL_Video.srt)); copia ligera para Teams o correo: [COATL_Video_Teams.mp4](entregables/COATL_Video_Teams.mp4).
- [Cotización del stand (PDF)](entregables/COATL_Stand_Cotizacion.pdf) e imprimibles en [entregables/stand/](entregables/stand/).
- Formulario de retroalimentación: [entregables/retroalimentacion/](entregables/retroalimentacion/) (Apps Script y encabezados).

Todo se regenera con `npm run entregables` (el video, con `npm run entregables -- --video`).

## Metodología

Fichas con fórmulas en [docs/METODOLOGIA.md](docs/METODOLOGIA.md) y diagrama de actividad UML en [docs/diagrama-proceso.svg](docs/diagrama-proceso.svg).


**Limitaciones:**
- Los β de giro y zona se estimaron con el DENUE y la formalidad con la ENOE; experiencia, reserva, marketing y deuda siguen siendo supuestos del equipo.
- La validación fuera de muestra es modesta (AUC 0.58) y se publica tal cual.
- S₀(t) es la tabla nacional.
- Las cifras financieras son antes de impuestos.

Ningún resultado constituye asesoría financiera.

## Despliegue

En cada push a `main`, GitHub Actions corre el build, las pruebas unitarias, el validador Python y las e2e. Solo si todo pasa, publica `dist/` en GitHub Pages.

## Licencia

Todos los derechos reservados. Ver [LICENSE](LICENSE). Aviso legal conforme a la LFDA (arts. 11–13) y a la LFPDPPP: el sitio no recopila datos personales, no usa cookies ni analítica, y el escenario compartido viaja solo en el fragmento `#` de la URL.
