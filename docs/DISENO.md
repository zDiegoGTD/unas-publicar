# Diseño: asistente de publicación diaria en Facebook (negocio de uñas)

Fecha: 2026-12-05
Tamaño: cambio pequeño (una página de checklist + un Atajo de iOS)

## Intención y el por qué

La manicurista tiene **una sola imagen** que ya trae los precios adentro. No
escribe texto. Lo único que quiere es que esa imagen se suba todos los días, a
la misma hora, a **todos** sus grupos de Facebook, desde su propio perfil.

El trabajo que le quitamos no es el toque de "Publicar": es acordarse, abrir
Facebook, buscar cada grupo uno por uno y no perder la cuenta de en cuál ya
publicó.

## Metas

- A la hora fija, el teléfono la lleva de la mano por todos los grupos.
- Que nunca se pregunte "¿en cuál ya publiqué?": la lista se marca sola.
- La publicación cae **dentro del grupo**, no en su muro ni en su historia.
- Todo desde el iPhone. Sin computadora.
- Que ella pueda agregar o quitar grupos sola, sin tocar código.

## No-metas

- No automatizar el botón "Publicar" — iOS no lo permite y no lo forzamos.
- Sin Página de Facebook, sin API de Meta, sin servidor, sin costo mensual.
- Sin textos: la imagen es el contenido completo.
- No publicar en muro ni historias.

## Anti-metas (fracaso aunque funcione técnicamente)

- Que los admins la expulsen de los grupos.
- Que Facebook limite o bloquee su perfil personal.
- Que la abandone en una semana por fricción.

## Restricciones

- **iPhone.** iOS no permite que una app toque botones de otra app.
- **Grupos ajenos:** no es admin de ninguno. Sin API ni programación nativa.
  Varios tienen aprobación de admin, así que el momento de aparición nunca es
  del todo controlable.
- **Una sola imagen, sin texto.**
- Hora fija, todos los grupos, todos los días.

## Riesgo aceptado

La misma imagen, en todos los grupos, todos los días, es el patrón que los
admins castigan con expulsión. Se advirtió; se construye como se pidió. La
página deja la frecuencia y el reparto de grupos como ajustes, así que pasar a
"la mitad de los grupos hoy, la otra mitad mañana" es tocar un botón, no
reescribir nada.

## Aproximaciones consideradas

1. **Automatización total del perfil** (un bot da el "Publicar"): descartada.
   Imposible en iOS, y en cualquier plataforma arriesga el bloqueo del perfil,
   que es por donde le escriben las clientas.
2. **Recordatorios de iOS** con los grupos como subtareas: cero código y
   nativo, pero sin avance visible ni control del reparto, y las subtareas de
   recordatorios repetidos son frágiles. Queda como plan B.
3. **Página de checklist + Atajo** — ELEGIDA. Diez minutos de construcción,
   ninguna dependencia, y resuelve justo lo que duele: el orden y la cuenta.

## El cómo

**1. El reloj: Atajos de iOS.**
Automatización "Hora del día" a la hora acordada, con "Ejecutar inmediatamente"
activado y una sola acción: abrir la URL de la página. Tres toques de
configuración en su teléfono, verificable al instante.

**2. La página: un checklist de grupos**, agregada a su pantalla de inicio.
- La lista de grupos como botones grandes. Un toque abre ese grupo en la app de
  Facebook y lo marca como hecho.
- Avance visible: "publicaste en 5 de 9".
- Se reinicia sola cada día a la hora de corte.
- Pantalla de ajustes donde se pegan los enlaces de los grupos, se cambia la
  hora de corte y se elige si van todos los grupos por día o repartidos.
- Recuerda el estado entre días en el propio teléfono.

**3. La imagen: un álbum del carrete** llamado "Uñas - publicar", con la
imagen de precios adentro. Al estar en el álbum aparece primera en "Recientes"
del editor de Facebook, así que adjuntarla son dos toques. Cuando cambien los
precios, se reemplaza la imagen del álbum y listo: no hay nada que actualizar
en la página.

**Toques por grupo:** abrir el grupo desde la página, tocar el campo de
publicación, tocar el icono de foto, tocar la imagen, tocar Publicar. Son unos
cuatro o cinco toques, sin leer ni decidir nada.

## Dónde vive la página

Un solo archivo HTML autocontenido, con el estado guardado en el navegador del
teléfono. Hospedaje gratuito con URL propia: GitHub Pages por defecto, Netlify
Drop si no se quiere usar git. Un archivo local no sirve: hace falta una URL
para que el Atajo la abra y para agregarla a la pantalla de inicio.

## Lo que queda al constructor

- El aspecto: botones grandes, legible de un vistazo, pensado para el pulgar y
  para usarse en veinte segundos.
- Cómo se guarda el estado y cuándo se reinicia el día.
- Qué pasa si toca un grupo y no publica (poder desmarcarlo).

## Lo que falta que nos den

- La **hora** de publicación.
- Los **enlaces de los grupos** — aunque no bloquean: se pegan en la página.
