# COATL · Guion interactivo para la feria (prepa)

Versión alternativa al guion de la presentación. Pensada para grupos de prepa que llegan por turnos a nuestro espacio:
**ronda de 6 a 7 minutos**, que se repite con cada grupo. La terminal es la protagonista: los visitantes ven
el modelo trabajar «por dentro».

Expositores: Miguel Antonio Cruz García, Bruno Alejandro López Bautista y Alonso Arroyo Cortés.

## Montaje antes de empezar (una sola vez)

- **Pantalla 1 (laptop):** el sitio abierto en el Simulador (https://maikolv.github.io/coatl/; sin internet:
  `npm run servir` → http://127.0.0.1:8000).
- **Pantalla 2 (o ventana al lado):** la terminal en la carpeta del proyecto, con letra grande
  (Ctrl + rueda del ratón) y fondo oscuro.
- **Mientras no hay grupo:** `COATL_Bucle_Recursos.mp4` en repetición (los QR de todos los recursos).
- Prueba los dos comandos antes de que llegue el primer grupo (los dos funcionan sin internet):

```powershell
npm test
```
```powershell
uv run --no-project python scripts/validar_modelo.py
```

---

## 1. El gancho (Miguel · 45 s)

> «Pregunta rápida: levanten la mano los que alguna vez han pensado en poner un negocio.
> Ahora, ¿cuántos negocios creen que siguen abiertos tres años después, de cada 100?»

- Deja que griten números. Anota en voz alta el más alto y el más bajo.
- Muestra la cuadrícula de Inicio: **solo 43 de cada 100** (INEGI).
- «El que dijo el número más cercano gana… el derecho a escoger el negocio que vamos a simular.»

## 2. Ustedes eligen el negocio (Miguel · 1 min)

> «Ustedes mandan: ¿qué negocio ponemos y dónde?»

- El ganador escoge **giro** (hay 35: taquería, cafetería, papelería, gimnasio, estética…) y una de las
  **6 zonas** de Coacalco en el mapa.
- Antes de calcular, **votación a mano alzada**: «¿Más o menos de 50 % de sobrevivir?»
- Calcula en el Simulador. Deja que el contador animado haga el suspenso.
- Si no se ponen de acuerdo, usa el caso de siempre: **cafetería en Los Héroes → 40.9 %**
  (rango plausible 33.4 a 48.9 %), aunque gana unos **$60 mil al mes** y recupera la inversión en
  **4 meses**. «Puede ganar dinero y aun así ser frágil.»

## 3. Muevan una palanca (Bruno · 1 min)

> «¿Qué le cambiamos para que sobreviva más?»

- Que el público proponga **una** cosa: más clientes, bajar la renta, formalizarse, más experiencia.
- Cambia ese valor y que vean cómo se mueve la probabilidad.
- Mensaje: **ninguna palanca garantiza nada**; COATL dice cuánto ayuda cada una y nunca promete éxito.

## 4. La terminal: el modelo por dentro (Bruno y Alonso · 2 min) ★

> «Hasta aquí vieron la página bonita. Ahora les enseñamos el motor.»

**4a. Las pruebas automáticas (Bruno, 30 s)** — escribe y ejecuta:

```powershell
npm test
```

- Que el público cuente en voz alta las palomitas verdes ✔ mientras salen.
- «Cada palomita es una revisión que hace la computadora sola. Si un número del modelo cambia sin
  explicación, la prueba falla y el sitio **no se publica**.»

**4b. El detector de mentiras (Alonso, 1 min)** — escribe y ejecuta:

```powershell
uv run --no-project python scripts/validar_modelo.py
```

- «Programamos el mismo modelo **dos veces**, en JavaScript y en Python, como dos personas que
  resuelven el mismo examen por separado. Si las dos respuestas coinciden, aparece **OK**.»
- Señala las cinco líneas OK: probabilidad 0.4091, utilidad, ROI, recuperación y VPN.
- Reto: «¿Alguien adivina por qué sale igual cada vez? → la **semilla fija** del Monte Carlo: 2,000 años
  simulados al azar, pero el mismo azar siempre, para que cualquiera pueda comprobarlo.»
- Córrelo otra vez para que vean que los números no cambian.

**4c. (Opcional) Pregúntale a la terminal (Alonso, 30 s)** — solo si el equipo ya configuró la credencial
de Anthropic en la laptop:

```powershell
npm run asistente -- "¿Qué probabilidad tiene una papelería en Villa de las Flores?"
```

- Que un alumno dicte la pregunta. El asistente usa **el mismo motor** del sitio para responder.
- Aviso: este comando usa la API de Claude y **genera costo**; los comandos 4a y 4b son gratis y no
  necesitan internet. Si no hay credencial, sáltalo sin decir nada.

## 5. ¿Le creemos al modelo? (Alonso · 45 s)

> «Pregunta de examen: si un modelo dice 40 %, ¿es seguro que el negocio cierre?»

- Respuesta: no. Es una probabilidad, no una sentencia.
- Lo probamos con **2,562 negocios de Coacalco** que el modelo nunca vio: acierta **un poco mejor que
  una moneda al aire** (AUC 0.58). «Lo decimos tal cual, porque un modelo que exagera es peligroso.»
- Los datos: seguimos a **más de 300 mil negocios** del DENUE (INEGI) que nacieron en 2019 para ver
  cuáles seguían en 2024.

## 6. Cierre y QR (los tres · 30 s)

> «COATL no les dice si van a triunfar: les dice con qué probabilidad, por qué y qué pueden hacer para
> mejorarla.»

- Pon la tarjeta `99-todos.png` o el bucle de recursos: «Escanéenlo y simulen su propio negocio
  desde el celular; no pide registro y sus datos no salen del teléfono.»
- Regresa a la pantalla de espera para el siguiente grupo.

---

## Preguntas que seguro hacen (respuesta corta)

| Pregunta | Respuesta |
|---|---|
| ¿Es inteligencia artificial? | El cálculo es estadística (regresión logística, supervivencia y Monte Carlo). La IA solo ayuda a llenar el formulario o a contestar preguntas; nunca produce los números. |
| ¿De dónde salen los datos? | INEGI: DENUE, Censos Económicos y ENOE. |
| ¿Se guarda lo que escribo? | No. Todo se calcula en el navegador. |
| ¿Por qué no da 99 %? | Porque nadie puede garantizar que un negocio sobreviva; el plan reduce la pérdida, no la elimina. |
| ¿Qué estudio para hacer esto? | Probabilidad y estadística, programación y datos: lo usamos todo en COATL. |

## Si algo falla

- **Sin internet:** `npm run servir` y el sitio funciona en http://127.0.0.1:8000. Las pruebas 4a y 4b también funcionan sin internet.
- **La terminal tarda o marca error:** sigue con el sitio y la lámina de validación del bucle de la presentación.
- **Grupo muy grande:** salta el paso 3 y deja la terminal (paso 4) completa: es lo que más llama la atención.
