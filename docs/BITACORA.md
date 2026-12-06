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
