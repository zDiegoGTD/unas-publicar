# Asistente de publicación diaria en Facebook — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Una página de checklist en el iPhone que, disparada por un Atajo a la hora fija, la lleve grupo por grupo a publicar su imagen de precios sin perder la cuenta.

**Architecture:** Dos archivos estáticos. `app.js` tiene toda la lógica como funciones puras (qué día es, qué grupos tocan hoy, qué falta) y se prueba con el runner de Node sin instalar nada. `index.html` es la interfaz y lo único que toca `localStorage`. Se hospeda como sitio estático; el Atajo de iOS solo abre la URL.

**Tech Stack:** HTML + CSS + JavaScript con módulos ES nativos. Cero dependencias, cero build. Tests con `node:test` (Node 24, ya instalado).

**Spec:** `docs/DISENO.md`

## Global Constraints

- Sin dependencias, sin build, sin framework. Módulos ES nativos.
- Toda la interfaz en español.
- Estado en `localStorage` bajo la única clave `unasFb.v1`.
- `app.js` no toca `localStorage`, `window` ni `document`: funciones puras, para que sea probable con Node.
- ~~Funciona sin conexión después de la primera carga.~~ Retirada en la revisión final: requeriría un service worker, y una página cacheada que no se actualiza es peor falla para ella que una que no abre sin señal. La página necesita conexión.
- Hora de corte por defecto: **18** (decisión mía; no nos dieron la hora todavía, y es ajustable en la propia página).
- Enlaces de grupo canónicos: `https://www.facebook.com/groups/<id>/`.
- Objetivos táctiles de 44px mínimo; la página se usa con el pulgar y de un vistazo.
- Desviación del diseño, mi decisión: el diseño decía "un solo archivo HTML autocontenido". Separo `app.js` para poder probar la lógica. Siguen siendo dos archivos estáticos, así que el hospedaje no cambia en nada.

## Review Focus

1. **Enlace pegado con basura alrededor** (`?ref=share`, texto de WhatsApp antes y después): debe extraer el grupo igual. → Task 1, Step 1.
2. **Cruce de medianoche a media tanda:** publica a las 23:50 y sigue a las 00:10; la lista no debe reiniciarse y perder lo hecho. → Task 1, Step 1.
3. **Cambiar la hora de corte con publicaciones ya marcadas hoy:** no debe borrar lo marcado. → Task 1, Step 1.
4. **Mismo grupo pegado dos veces:** no debe aparecer duplicado en la lista. → Task 1, Step 1.
5. **Lista de grupos vacía en el primer uso:** la página debe mandarla a Ajustes, no mostrar "0 de 0, todo listo". → Task 2, Step 3.

---

### Task 1: Lógica del día y de los grupos

**Files:**
- Create: `app.js`
- Test: `test/app.test.js`

**Interfaces:**
- Consumes: nada.
- Produces, todo exportado desde `app.js`:
  - `ESTADO_INICIAL = { grupos: [], horaCorte: 18, reparto: "todos", dia: null, hechos: [] }` — `grupos` son `{ id: string, nombre: string, url: string }`, `hechos` son ids.
  - `claveDelDia(ahora: Date, horaCorte: number) -> string` — `"AAAA-MM-DD"` del día de publicación.
  - `normalizarGrupo(texto: string) -> { id: string, url: string } | null`
  - `agregarGrupo(estado, texto: string, nombre?: string) -> estado`
  - `quitarGrupo(estado, id: string) -> estado`
  - `reiniciarSiCambioDia(estado, ahora: Date) -> estado`
  - `gruposDeHoy(estado, ahora: Date) -> grupo[]`
  - `marcar(estado, id: string, ahora: Date) -> estado`
  - `desmarcar(estado, id: string, ahora: Date) -> estado`
  - `avance(estado, ahora: Date) -> { hechos: number, total: number }`
  - Todas devuelven estado nuevo; ninguna muta el que recibe.

- [x] **Step 1: Escribir los tests que fallan**

```js
// test/app.test.js  — node:test + node:assert/strict
// claveDelDia
"antes de la hora de corte cuenta como el día anterior"
  claveDelDia(new Date("2026-12-06T02:00"), 18) === "2026-12-05"
"a la hora de corte en punto empieza el día nuevo"
  claveDelDia(new Date("2026-12-06T18:00"), 18) === "2026-12-06"

// normalizarGrupo
"extrae el grupo de un enlace con basura alrededor"            // Review Focus 1
  normalizarGrupo("miralo aqui https://www.facebook.com/groups/123456789/?ref=share bye")
    -> { id: "123456789", url: "https://www.facebook.com/groups/123456789/" }
"acepta m.facebook.com y devuelve el enlace canónico"
  normalizarGrupo("https://m.facebook.com/groups/unas.valpo")
    -> { id: "unas.valpo", url: "https://www.facebook.com/groups/unas.valpo/" }
"devuelve null cuando el texto no tiene un grupo"
  normalizarGrupo("hola como estas") === null

// agregarGrupo
"no duplica un grupo ya agregado"                              // Review Focus 4
  agregar dos veces el mismo enlace -> estado.grupos.length === 1
"usa el id como nombre cuando no se da uno"

// reiniciarSiCambioDia
"cruzar la medianoche no borra lo publicado"                   // Review Focus 2
  estado con dia "2026-12-05" y hechos ["a"], ahora 2026-12-06T00:10, corte 18
    -> hechos sigue ["a"]
"pasada la hora de corte del día siguiente se limpia"
  mismo estado, ahora 2026-12-06T18:30 -> hechos === []

// marcar / desmarcar
"marcar es idempotente"
"desmarcar devuelve el grupo a pendientes"
"cambiar la hora de corte no borra lo marcado hoy"             // Review Focus 3
  marcar con corte 18, luego avance con corte 20 el mismo día -> hechos 1

// gruposDeHoy / avance
"reparto todos devuelve la lista completa"
"reparto mitad alterna entre días y cubre todos los grupos en dos días"
  union de gruposDeHoy en dos días consecutivos === todos los grupos
"avance cuenta sobre los grupos de hoy, no sobre todos"
  4 grupos, reparto mitad, uno marcado -> { hechos: 1, total: 2 }
```

- [x] **Step 2: Correr los tests y verificar que fallan**

Ejecutar: `node --test`
Esperado: FAIL, "Cannot find module './app.js'" o similar.

- [x] **Step 3: Implementar `app.js`**

Las firmas y los tests fijan casi todo. Dos decisiones que no fijan:
- `claveDelDia`: restar un día cuando `ahora.getHours() < horaCorte`, y formatear en hora local, nunca en UTC.
- `gruposDeHoy` con `reparto: "mitad"`: partir por paridad del índice del grupo contra la paridad de los días transcurridos desde la época, derivada de `claveDelDia`, para que sea determinista y alterne.

- [x] **Step 4: Correr los tests y verificar que pasan**

Ejecutar: `node --test`
Esperado: PASS, todos.

- [x] **Step 5: Confirmar**

```bash
git init && git add app.js test/app.test.js docs/
git commit -m "feat: logica del dia y de los grupos"
```

---

### Task 2: La página

**Files:**
- Create: `index.html`

**Interfaces:**
- Consumes: todo lo que exporta `app.js` (ver Task 1).
- Produces: nada que consuma otra tarea.

- [x] **Step 1: Construir `index.html`**

Una sola pantalla con dos vistas, Hoy y Ajustes.

**Hoy:** el avance arriba en grande ("Publicaste en 5 de 9"). Debajo, un botón por grupo de hoy, alto, con el nombre del grupo. Tocarlo abre `grupo.url` en la app de Facebook y lo marca. Un grupo ya hecho se ve tachado y tiene un "deshacer" chico al lado, para cuando lo abre y no publica. Cuando no falta ninguno, un mensaje de cerrado del día.

**Ajustes:** un campo de pegar donde cada línea es un enlace de grupo (pasa por `normalizarGrupo`, ignora líneas que den `null` y avisa cuántas ignoró), la lista de grupos con un botón de quitar en cada uno, la hora de corte, y el interruptor de reparto (todos / mitad).

Mecánica: al cargar, leer `localStorage["unasFb.v1"]` o `ESTADO_INICIAL`, pasarlo por `reiniciarSiCambioDia` y guardar. Guardar después de cada cambio. Un `visibilitychange` vuelve a pasar por `reiniciarSiCambioDia` y repinta, para cuando vuelve de Facebook.

Para la pantalla de inicio: `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style`, `theme-color`, y respeto de `env(safe-area-inset-bottom)` para que el último grupo no quede bajo la barra del iPhone.

- [x] **Step 2: Verificar en el navegador a tamaño de teléfono**

Abrir `index.html` servido, viewport móvil 375x812. Comprobar: pegar tres enlaces los deja como tres botones; tocar uno lo marca y mueve el avance; deshacer lo devuelve; recargar conserva el estado.

- [x] **Step 3: Verificar el primer uso con la lista vacía** (Review Focus 5)

Con `localStorage` limpio, la página debe abrir en Ajustes con una línea que diga qué hacer, no en un "0 de 0" que parezca el día terminado.

- [x] **Step 4: Confirmar**

```bash
git add index.html && git commit -m "feat: pagina de checklist de grupos"
```

---

### Task 3: Instrucciones para su teléfono

**Files:**
- Create: `docs/INSTALACION.md`

**Interfaces:**
- Consumes: la URL donde quede hospedada la página.
- Produces: nada.

- [x] **Step 1: Escribir `docs/INSTALACION.md`**

Para alguien que no sabe qué es un Atajo. Cuatro partes, en orden, con los nombres exactos de los menús de iOS:
1. **El álbum:** crear "Uñas - publicar" en Fotos y meter la imagen de precios. Qué hacer cuando cambien los precios.
2. **Hospedar la página:** GitHub Pages paso a paso, y Netlify Drop como alternativa sin git. Termina en una URL.
3. **El Atajo:** Atajos -> Automatización -> Hora del día -> la hora -> Diariamente -> **Ejecutar inmediatamente** activado -> una acción, "Abrir URL", con la URL.
4. **La pantalla de inicio:** abrir la URL en Safari, Compartir, "Añadir a pantalla de inicio".
Y al final, la rutina diaria en cinco líneas: suena, abre, toca grupo, publica, vuelve, siguiente.

- [x] **Step 2: Confirmar**

```bash
git add docs/INSTALACION.md && git commit -m "docs: instalacion en el iPhone"
```
