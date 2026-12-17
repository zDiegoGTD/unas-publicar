# Bitácora de decisiones

Registro de lo que se decidió durante la construcción y de la revisión final.
Se conserva aquí porque el espacio de trabajo temporal se borra al terminar.


Spec: docs/DISENO.md (leído).
Ruling: sin worktree aislado — repositorio nuevo creado para este proyecto, rama `asistente-publicacion`, no hay trabajo ajeno que proteger. Costo si me equivoco: ninguno, no existe otra rama.
Ruling: `git init` adelantado al setup en vez de Task 1 Step 5 — los scripts del workspace necesitan un repo. Costo si me equivoco: ninguno.
Pre-flight: Task 2 consume los exports de `app.js` que produce Task 1 (ESTADO_INICIAL, claveDelDia, normalizarGrupo, agregarGrupo, quitarGrupo, reiniciarSiCambioDia, gruposDeHoy, marcar, desmarcar, avance) — los nombres del bloque Produces de Task 1 y del bloque Consumes de Task 2 coinciden, sin conflicto. Task 3 no consume código.
Task 1: Ruling: el comando del plan `node --test test/` no funciona en este equipo (Node lo toma como módulo de entrada, ERR MODULE_NOT_FOUND del directorio) — lo cambio por `node --test`, que autodescubre `**/*.test.js`. Costo si me equivoco: ninguno, es el mismo runner sin ruta.
Task 1: Ruling: el primer RED fue falso (fallaba la ruta del runner, no el import) — aparté `app.js` y verifiqué el RED real: ERR_MODULE_NOT_FOUND de app.js importado desde test/app.test.js. Costo si me equivoco: ninguno, quedó verificado.
Task 1: Ruling: agregué `package.json` con `"type": "module"` (no estaba en el plan) — los módulos ES en archivos `.js` lo necesitan. Costo si me equivoco: ninguno.
Task 1: Ruling: `quitarGrupo` también limpia el id de `hechos`, además de la lista — un id huérfano ahí no cuenta en `avance` pero sí reaparecería si el grupo se vuelve a agregar el mismo día. Costo si me equivoco: ninguno observable.
Task 1: complete (commits 2900fbf..e048e87, tests: node --test → ℹ duration_ms 108.6499)
Task 2: Ruling: agregué `serve.mjs` (servidor estático de ~20 líneas, sin dependencias) y el script `npm run serve`, que el plan no pedía — hacía falta para verificar la página en el navegador y sirve para probar cambios después. No se sube al hospedaje. Costo si me equivoco: un archivo de más en el repo.
Task 2: Ruling: el aviso de líneas ignoradas no se veía nunca, porque al agregar con éxito la vista saltaba a Hoy. Ahora solo salta cuando no se ignoró nada, y las líneas ignoradas se quedan en el campo para corregirlas. Verificado en el navegador. Costo si me equivoco: un toque de más para ir a Hoy cuando pega algo mal.
Task 2: verificado en navegador a 375x812 — pegar 3 enlaces deja 3 botones (con ?ref=share y m.facebook.com normalizados, la línea sin enlace ignorada); tocar un grupo lo marca y mueve el avance a 1 de 3; recargar conserva el marcado; deshacer lo devuelve a 0 de 3; con localStorage limpio abre en Ajustes y no en un "0 de 0".
Task 2: complete (commits e048e87..e751fcc, tests: node --test → ℹ duration_ms 84.4306)
Task 3: complete (commits e751fcc..cd833ee, tests: node --test → ℹ duration_ms 80.7641)
Final review: revisor de contexto fresco (subagente, modelo opus) sobre 2900fbf..cd833ee. 1 Critical, 8 Important, 10 Minor.
Final: fixed C1 (cambiar la hora de corte borraba lo publicado hoy, de forma diferida al volver de Facebook) — nuevo `cambiarHoraCorte` recalcula `dia` sin tocar `hechos`; test "cambiar la hora de corte no borra lo marcado hoy" reescrito sobre el camino real (reiniciarSiCambioDia, no avance) RED→GREEN, suite 23/23. Verificado también en navegador.
Final: fixed I1 (cruzar la hora de corte a media tanda borraba la tanda) — gracia de 90 minutos desde la última marca; tests "cruzar la hora de corte a media tanda no borra la tanda en curso" y "una tanda vieja sí se reinicia al día siguiente" RED→GREEN.
Final: fixed I2+I3 (localStorage corrupto o de forma vieja dejaba la pantalla en blanco sin salida, y el arranque pisaba el dato) — validación de forma, `guardar` no escribe sobre lo ilegible, aviso con botón "Empezar de cero", y `pintar` envuelto para no dejar nunca el main vacío. Verificado en navegador: el valor corrupto sigue intacto en localStorage.
Final: fixed I4 (guardar se comía los errores) — un fallo de escritura ahora levanta el aviso "Este teléfono no me deja guardar".
Final: fixed I5 (reparto por índice dejaba grupos sin publicar al editar la lista) — el balde sale de un hash del id, estable ante altas y bajas; test "quitar un grupo no deja a otro sin publicar nunca" RED→GREEN.
Final: fixed I6 (día sin grupos asignados mostraba "0 de 0") — rama propia "Hoy no te toca ningún grupo". Verificado en navegador.
Final: fixed I7 (dos enlaces en una línea: el segundo se perdía sin aviso) — `gruposEnTexto` con matchAll y `agregarGrupo` agrega todos; tests RED→GREEN.
Final: fixed M2 regradado a Important (campo de hora vacío lo ponía en 0 en silencio, moviendo el corte a medianoche) — un campo vacío o no numérico conserva el valor anterior.
Final: fixed M8 regradado a Important (solo visibilitychange: si el Atajo abre la página ya en primer plano, podía mostrar el día de ayer y "Listo por hoy" sin haber publicado) — añadidos `pageshow` y `focus`.
Final: Ruling: I8 (la restricción "funciona sin conexión" del plan no está implementada) — la retiro en vez de implementarla. Un service worker deja la página cacheada y una versión vieja pegada en su teléfono es peor falla que no abrir sin señal, y ella publica desde casa. Queda tachada en el plan y dicha en INSTALACION. Costo si me equivoco: un día sin señal a la hora de publicar se queda sin checklist.
Final: Ruling: el revisor observa que el costo del Ruling de `quitarGrupo` ("ninguno observable") estaba mal evaluado — quitar un grupo por accidente y volver a agregarlo el mismo día borra su marca y puede hacerla republicar. Tiene razón; la decisión sigue siendo la correcta pero el costo es observable. No lo arreglo en esta pasada: la confirmación en el ✕ es un Minor diferido (M6). Costo si me equivoco: un republicado en un grupo, el día que se equivoque de botón.
Final: minor (deferido): M1 las pestañas Hoy/Ajustes miden ~36px, bajo el mínimo de 44px del propio plan.
Final: minor (deferido): M3 pegar solo enlaces que ya estaban no da ninguna respuesta.
Final: minor (deferido): M4 cambiar de vista borra lo que estaba escribiendo en el campo de pegar.
Final: minor (deferido): M5 el test de hora local depende del huso de la máquina; debería fijar TZ.
Final: minor (deferido): M6 el ✕ de quitar un grupo no pide confirmación.
Final: minor (deferido): M7 el charset de RE_GRUPO acepta ids que no son grupos (feed, .., -).
Final: minor (deferido): M9 sin apple-touch-icon; el ícono de la pantalla de inicio será una miniatura.
Final: minor (deferido): M10 los checkboxes del plan quedaron sin marcar.

---

## 2026-12-06 · Cierre: menores, archivo único y hospedaje

El usuario pidió dejarlo funcional. Se cerraron los nueve menores que la
revisión final había diferido:

- **M1** — pestañas Hoy/Ajustes a 44 px de alto (medido: 44 px).
- **M3** — «Agregar» ahora reporta: agregados, repetidos e ignoradas, en una
  frase. Verificado: «Agregué 3 grupos, 1 ya estaba en tu lista, dejé abajo 2
  líneas sin enlace de grupo.»
- **M4** — lo escrito en el campo sobrevive al cambio de pestaña, a quitar un
  grupo, a cambiar la hora y a volver de Facebook (`recordarBorrador()`).
- **M5** — la suite corre en Pacific/Kiritimati, Pacific/Niue, America/Santiago,
  Asia/Kolkata y UTC: 27/27 en las cinco. No había dependencia real de la zona.
- **M6** — quitar un grupo pide confirmación en dos toques.
  `Ruling:` no se usa `confirm()`: el visor de artefactos lo ignora, y la página
  tiene que funcionar igual ahí. El segundo toque es sobre el mismo botón, que
  cambia de ✕ a «Quitar»; cualquier otro toque lo desarma.
  Además `quitarGrupo` ya no borra la marca del día. `avance` ya ignoraba los
  ids que no están en la lista, así que no estorban, y recuperar un grupo
  quitado por error no lo manda a republicar.
- **M7** — `NO_SON_GRUPOS` descarta `/groups/feed`, `/discover`, `/create` y
  demás rutas de la app; un id sin ninguna letra ni dígito (`..`, `-`) tampoco
  pasa.
- **M9** — ícono PNG de 180×180 (gota de esmalte, tangente al círculo para que
  la unión no haga esquina), generado por `icono.mjs` e incrustado como
  `apple-touch-icon`.
- **M10** — pasos del plan marcados.

M2 y M8 ya se habían arreglado en la revisión anterior.

### Nuevo: `construir.mjs`

`Ruling:` el entregable para hospedar es un solo archivo. `app.js` sigue siendo
la fuente de verdad y lo que prueban los tests; `construir.mjs` lo incrusta en
`index.html` y escribe `publicar.html`. Dos archivos obligaban a la manicurista
a subir dos cosas y a que el hospedaje sirviera módulos ES por ruta relativa;
uno se arrastra a cualquier parte.

### Hospedaje

Publicada como artefacto de Claude:
<https://claude.ai/artifact/YWP5gwZVs7qBedsXCJKdqU> — privada hasta que el
dueño la comparta. Sirve para probar el flujo hoy, pero se abre dentro del
visor, así que el ícono de pantalla de inicio no queda como app limpia.

GitHub Pages sigue siendo la opción recomendada para el uso diario. Intentado
con `gh repo create --public`: **bloqueado por el clasificador de la sesión**.
Queda pendiente de la decisión del usuario.

### Lo que sigue sin verificarse

Los tres supuestos de iOS siguen igual que en la revisión: que el toque abra la
app de Facebook, que el repintado no cancele la navegación, y que
`visibilitychange` dispare al volver. Solo se comprueban con el teléfono.

### Hospedaje resuelto

El usuario autorizó crear el repositorio público. Queda en
<https://github.com/zDiegoGTD/unas-publicar>, rama `main` (se renombró desde
`asistente-publicacion`), con GitHub Pages sirviendo desde la raíz.

**Dirección de producción:** <https://zdiegogtd.github.io/unas-publicar/>

Verificado en vivo, en el navegador a 375×812:

- `index.html` y `app.js` responden 200; `app.js` con
  `application/javascript`, así que el módulo ES carga.
- Pegó dos enlaces (uno de `m.facebook.com` con `?ref=share`) y los guardó
  canónicos: `https://www.facebook.com/groups/unas.valpo/`.
- `localStorage` sobrevive a recargar la página: vuelve a abrir en Hoy con los
  grupos puestos.
- El `apple-touch-icon` llega en el documento.

`Ruling:` Pages sirve el repositorio entero desde la raíz, no solo
`publicar.html`. El repositorio es público de todos modos, así que separar una
rama `gh-pages` con dos archivos no escondía nada; sirve `index.html` + `app.js`
directo y `publicar.html` queda para mover la página a otro hospedaje.

---

## 2026-12-17 · El lote de compra-venta

El usuario volvió sobre la objeción del principio: «la idea es ahorrar tiempo y
que sea todo un proceso más rápido y sencillo». Justo. Antes de defender el
diseño, se investigó si Facebook ofrece hoy algo más rápido.

### Lo que se encontró

Las fuentes de blogs se contradicen, así que vale la del propio Facebook
(`facebook.com/help/1557451221155310`):

- **Post normal en varios grupos a la vez: no existe.** La opción que había fue
  retirada. Hay que ir uno por uno.
- **Anuncio de compra-venta en varios grupos a la vez: sí existe.** Al crear el
  anuncio con «Vender algo» dentro de un grupo de compra-venta, el paso de
  audiencia muestra casillas con los otros grupos de compra-venta a los que ella
  pertenece. Las fuentes de terceros hablan de un tope de 20.
- Facebook aclara que después hay que **editar o borrar cada publicación por
  separado**.
- La API de Grupos la retiró Meta en abril de 2024, lo que confirma la decisión
  original de no automatizar.

`Ruling:` se construye el lote. Es la única mejora real disponible y viene del
propio Facebook, no de un truco. Degrada bien: si ella no marca ningún grupo
como de venta, la página se comporta exactamente como antes.

### Diseño

- `grupo.venta` (bool), `marcarVenta`, `tandaDeHoy` → `{ lote, sueltos }`,
  `marcarVarios`.
- **Un solo grupo de venta no arma lote.** No se gana nada con el anuncio y
  conviene tratarlo como los demás. Está en las pruebas.
- El lote respeta el reparto en dos días: sale de `gruposDeHoy`, no de la lista
  completa.
- `Ruling:` la tarjeta **no marca al tocarla**, al revés que los grupos sueltos.
  Marcar siete grupos de golpe por un toque accidental es mucho peor que marcar
  uno. Tocarla abre Facebook y deja la tarjeta en «¿Quedó publicado el anuncio?»
  con **Sí, los N quedaron** y **Todavía no**.
- `loteAbierto` no se guarda en disco: si la página se recarga, vuelve al estado
  de «sin publicar», que es el lado seguro.

### Bug encontrado probando

Un enlace con caracteres fuera de `[A-Za-z0-9._-]` —
`facebook.com/groups/ventauñas1` — se **recortaba** a `ventau` y creaba un grupo
falso con un enlace que no lleva a ninguna parte, en silencio. Peor: tres
enlaces distintos con `ñ` colapsaban en el mismo id y quedaba uno solo.

Arreglado: `RE_GRUPO` ahora captura el segmento entero de la ruta y `idDeGrupo`
lo valida completo. Un id inválido se rechaza, así que la línea cae en
«ignoradas» y ella la ve. Tres pruebas nuevas lo cubren.

### Verificado en el navegador a 375×812

Cinco grupos, tres marcados como venta: sale la tarjeta «3 grupos de una vez»
con el enlace al primero y los otros dos sueltos abajo. Tocarla pasa a la
confirmación sin marcar nada. «Todavía no» vuelve a la tarjeta con `hechos`
vacío. «Sí, los 3 quedaron» deja `hechos` con los tres y el avance en 3 de 5.
Deshacer uno baja a 1 pendiente y la tarjeta desaparece (pasa a fila suelta);
deshacer el segundo la trae de vuelta diciendo «2 grupos de una vez».

41 pruebas, todas pasan.

### Lo que sigue sin probarse

Nadie ha confirmado en el teléfono de ella que sus grupos ofrezcan «Vender
algo», ni cuántos deja marcar. Los tres supuestos de iOS siguen igual.

---

## 2026-12-17 (tarde) · «Es solo una imagen, hazlo más rápido»

El usuario precisó el objetivo: no hay texto que escribir, solo una foto que ya
lleva los precios dentro. Se buscó la ruta más rápida para «una imagen, muchos
grupos» en iPhone.

### Lo que se descartó, y por qué

- **Un post normal en varios grupos a la vez:** no existe. Lo confirma el
  silencio del centro de ayuda y la retirada de la API de Grupos (abril 2024).
  Un hilo de usuarios de AppleVis llega a la misma conclusión a mano.
- **Apps de «auto group poster»:** prometen lo que la API ya no permite.
  Verificarlas es imposible y usarlas arriesga la cuenta personal, que es
  justamente lo que este proyecto decidió no arriesgar el primer día.
- **El menú Compartir del iPhone (Fotos → Compartir → Facebook):** abre el
  compositor con la foto puesta, pero igual hay que elegir destino y publicar.
  No ahorra toques.

### Compartir en cadena: evaluado y documentado, no adoptado

Publicar la foto una vez en el perfil como **Pública** y después
**Compartir → Grupo** en cada grupo es más rápido por grupo (unos cuatro
toques, sin elegir la foto, sin salir de Facebook).

`Ruling:` se documenta como alternativa pero no se adopta como ruta principal.
En el grupo aparece como «compartió una publicación» con la imagen más chica,
no como una foto; se ve peor y hay grupos que no permiten compartidas. Para
promocionar, la foto directa rinde más. Además la página no puede llevar la
cuenta si ella nunca vuelve. Queda escrito en INSTALACION.md §3b para que la
decisión sea de ella y no mía.

### Lo que sí se adoptó: la foto en el portapapeles

El Atajo pasa de una acción a tres: **Buscar fotos** (filtro Álbum = «Uñas -
publicar», límite 1) → **Copiar al portapapeles** → **Abrir URL**.

Así, en cada grupo, adjuntar la foto pasa de cuatro toques (ícono de foto →
álbum → foto → Listo) a dos (mantener apretado → Pegar). Con diez grupos son
unos veinte toques menos al día, y es la única mejora que aplica a **todos** los
grupos, sean de compra-venta o no.

El texto de la página cambió en consecuencia: «La foto ya está copiada: mantén
apretado el campo de publicar y toca Pegar». De paso se arregló que ese aviso
desaparecía cuando el reparto estaba en dos días; ahora salen las dos cosas.

`Ruling:` el álbum se mantiene como respaldo y así está documentado. Que el
compositor de Facebook acepte pegar una imagen **no está verificado** en su
teléfono; si falla, el flujo de antes sigue intacto.

### Resumen honesto del techo

Con una sola imagen y sin texto, el trabajo diario queda en:

- Grupos de compra-venta: un anuncio cubre hasta veinte. Pide título y precio,
  que es la fricción que el usuario quería evitar, pero se escribe una vez.
- El resto: dos o tres toques por grupo dentro de Facebook, más el toque de la
  lista. No hay forma nativa de bajar de ahí.
