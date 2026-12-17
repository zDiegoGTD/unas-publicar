# Cómo dejarlo andando en el iPhone

Son cuatro cosas, una sola vez; el hospedaje de la página (paso 2) ya está
hecho. Después de eso, todos los días solo suena y publica. Calcula quince
minutos la primera vez.

---

## 1. El álbum de la foto

La foto de precios tiene que vivir en un álbum propio. Así aparece siempre
primera en "Recientes" cuando Facebook le pide la imagen, y adjuntarla son dos
toques en vez de buscarla entre cientos de fotos.

1. Abre **Fotos**.
2. Abajo, **Álbumes** → el **+** arriba a la izquierda → **Álbum nuevo**.
3. Ponle de nombre **Uñas - publicar**.
4. Elige la foto de precios y guárdala ahí.

**Cuando suban los precios:** haces la imagen nueva, la guardas en ese mismo
álbum y borras la vieja. No hay que tocar nada más: la página no sabe ni le
importa cuál es la foto.

---

## 2. La dirección de la página

**Ya está hecho.** La página vive aquí:

### https://zdiegogtd.github.io/unas-publicar/

Esa es la dirección que se usa en los pasos 3 y 4. Es pública, gratis y no
caduca. Se sirve desde el repositorio
[zDiegoGTD/unas-publicar](https://github.com/zDiegoGTD/unas-publicar), rama
`main`, por GitHub Pages.

Nada personal vive ahí: los enlaces de los grupos, la hora y la foto quedan
guardados en el teléfono de ella, nunca en el servidor.

### Abrirla en el iPhone sin escribir la dirección

Apunta la cámara del iPhone a este código y toca el aviso que sale arriba:

![QR de la página](abrir-en-el-iphone.gif)

Lleva a `https://zdiegogtd.github.io/unas-publicar/`. Para mandárselo a ella,
basta con pasarle ese enlace por WhatsApp.

### Si algún día hay que cambiar la página

Se edita `app.js` o `index.html`, se corren las pruebas (`npm test`) y se sube
a `main`. GitHub Pages la reconstruye sola en un minuto.

```
git add -A && git commit -m "..." && git push
```

### Para moverla a otro hospedaje

`node construir.mjs` escribe `publicar.html`: la página entera en un solo
archivo, sin dependencias. Se arrastra a
[Netlify Drop](https://app.netlify.com/drop) o a donde sea, renombrado a
`index.html`, y funciona igual.

### Copia de respaldo: el artefacto de Claude

También quedó publicada como artefacto en
<https://claude.ai/artifact/YWP5gwZVs7qBedsXCJKdqU> (privada hasta que el dueño
le dé **Share → Anyone with the link**). Sirve si GitHub Pages se cae, pero no
para el día a día: se abre dentro del visor de Claude, con su barra arriba, así
que el ícono de la pantalla de inicio no queda como una app limpia.
## 3. El Atajo que la despierta y le deja la foto lista

Esto hace dos cosas: que no tenga que acordarse, y que **la foto quede copiada**
para que pegarla sean dos toques en vez de cuatro buscándola en el álbum.

1. Abre la app **Atajos** (viene con el iPhone).
2. Abajo, pestaña **Automatización**.
3. **Nueva automatización** (o el **+** arriba).
4. Busca y toca **Hora del día**.
5. Elige la hora (por ejemplo 19:00) y marca **Diariamente**.
6. **Importante:** activa **Ejecutar inmediatamente**. Si lo dejas en
   "Preguntar antes de ejecutar", le va a pedir permiso cada día y la gracia
   se pierde.
7. Toca **Siguiente** → **Nuevo atajo en blanco**.

Ahora se agregan **tres acciones, en este orden**. Búscalas por nombre en el
buscador de abajo:

| # | Acción | Cómo configurarla |
|---|---|---|
| 1 | **Buscar fotos** | Toca *Agregar filtro* → **Álbum** → **es** → `Uñas - publicar`. Abajo activa **Límite** y pon **1**. |
| 2 | **Copiar al portapapeles** | Sin tocar nada: toma sola la foto del paso anterior. |
| 3 | **Abrir URL** | Pega `https://zdiegogtd.github.io/unas-publicar/` |

8. **Listo**.

A la hora que pusiste, el teléfono copia la foto y abre la lista. Después, en
cada grupo: mantén apretado el campo de publicar y toca **Pegar**.

> **Si pegar no funciona** en tu versión de iOS o de Facebook, no pasa nada: la
> foto sigue en el álbum **Uñas - publicar** y sale primera en Recientes. Usa el
> ícono de foto como siempre. Esto es un atajo, no un requisito.

Para probarlo sin esperar: cambia la hora a dos minutos en el futuro y deja el
teléfono quieto.

---

## 3b. La otra ruta: publicar una vez y compartir en cadena

Hay una segunda forma, más rápida por grupo pero de peor calidad. Conviene
conocerla y decidir.

1. Publica la foto **una vez en tu propio perfil**, con la audiencia puesta en
   **Público** (si no es pública, Facebook no deja compartirla a grupos).
2. En esa publicación, toca **Compartir** → **Grupo** → busca el grupo →
   **Compartir**.
3. Repite el paso 2 con cada grupo, sin salir de la publicación.

**A favor:** son unos cuatro toques por grupo, no hay que elegir la foto cada
vez, y no se sale de Facebook ni una sola vez.

**En contra:** en el grupo no aparece como una foto, sino como *«fulana
compartió una publicación»* con la imagen más chica. Se ve peor, llama menos la
atención, y hay grupos que directamente no permiten publicaciones compartidas.
Además la página no puede llevarte la cuenta, porque nunca vuelves a ella.

Para promocionar, la foto directa funciona mejor. Si algún día son demasiados
grupos y lo que importa es terminar rápido, esta ruta está ahí.

---
## 4. Ponerla en la pantalla de inicio

Para que la pueda abrir sin el Atajo, y para que se vea como una app.

1. Abre `https://zdiegogtd.github.io/unas-publicar/` en **Safari** (tiene que
   ser Safari, no Chrome: desde Chrome el ícono no queda como app).
2. Toca el botón de **Compartir** (el cuadrado con la flecha hacia arriba).
3. Baja y toca **Añadir a pantalla de inicio**.
4. Ponle de nombre **Publicar** → **Añadir**.

El ícono es una gota de esmalte sobre fondo frambuesa: la página lo trae.
(Si la abre desde el artefacto de Claude en vez de la dirección de arriba, el
ícono sale distinto, porque ahí lo pone el visor y no la página.)

---

## 5. Cargar los grupos

Esto se hace una vez, desde el teléfono, y se puede cambiar cuando quiera.

1. Abre la página.
2. Entra a **Ajustes**.
3. Pega los enlaces de los grupos, **uno por línea**. Da igual si vienen con
   basura alrededor (`?ref=share`, texto de WhatsApp, `m.facebook.com`): los
   limpia sola. Si una línea no tiene un enlace de grupo, te la deja ahí para
   que la corrijas.
4. **Agregar a la lista**.

Para sacar el enlace de un grupo: entra al grupo en Facebook, toca los tres
puntos, **Compartir** → **Copiar enlace**.

En esa misma pantalla marca los grupos de **venta** (ver la sección de
arriba), y puede cambiar la **hora en que empieza el día** (si
publica a las 19:00, déjala en 18) y elegir entre **todos los grupos cada día**
o **repartidos en dos días**.

---

## Marcar los grupos de compra y venta

**Esto es lo que más tiempo ahorra.** Facebook no deja publicar un post normal
en varios grupos a la vez, pero sí deja publicar **un anuncio de compra-venta**
en varios grupos de compra-venta de una sola vez: hasta veinte, marcando
casillas.

Así que en Ajustes, al lado de cada grupo hay un botón **venta**. Márcalo en
los grupos que sean de compra y venta.

**Cómo saber cuáles son:** entra al grupo en Facebook. Si arriba, donde se
escribe, aparece **Vender algo** (o *Sell Something*) además de la caja normal,
es de compra-venta. Si solo hay la caja de «Escribe algo», no lo es.

Cuando haya **dos o más** marcados, la página los junta en una sola tarjeta
arriba de la lista: *«3 grupos de una vez»*. Un solo grupo marcado no arma
tarjeta, porque no se gana nada.

### Cómo se publica el anuncio

1. Toca la tarjeta. Se abre el primero de esos grupos.
2. Toca **Vender algo**.
3. Ponle un título (*Manicura*), un precio (el más barato, o 0), y sube la foto
   de precios desde el álbum.
4. **Antes de publicar**, baja: hay una lista de tus otros grupos de
   compra-venta con casillas. Marca los que te interesen.
5. Publica.
6. Vuelve a la página y toca **Sí, los N quedaron**. Se tachan todos juntos.

Los grupos que no son de compra-venta siguen uno por uno, como antes.

**Dos cosas que conviene saber:**

- Para **editar o borrar** el anuncio después, hay que hacerlo en cada grupo
  por separado. Facebook no los edita juntos.
- Un anuncio de compra-venta **se queda publicado**; no es como un post que se
  hunde en el muro en un día. En esos grupos puede que no haga falta repetirlo
  a diario: con renovarlo de vez en cuando basta, y molesta menos a los admins.

---

## La rutina de todos los días

1. A la hora, el teléfono abre la página solo.
2. Si arriba sale la tarjeta de **N grupos de una vez**, empieza por ahí: es un
   anuncio y cubre varios grupos de golpe. Al volver, **Sí, los N quedaron**.
3. Después los sueltos: toca uno, se abre Facebook en ese grupo, **mantén
   apretado** el campo de publicar, toca **Pegar** (el Atajo ya copió la foto)
   y **Publicar**.
4. Vuelve a la página. Ese grupo ya quedó tachado.
5. Siguiente, hasta que diga **Listo por hoy**.

Si toca un grupo y al final no publica, el botón **↺** al lado lo desmarca.

---

## Si algo no anda

**Al tocar un grupo se abre Safari en vez de la app de Facebook.**
Es porque la app no está instalada o Facebook está abierto en el navegador.
Con la app instalada y la sesión iniciada, iOS la abre sola.

**El post no aparece en el grupo.**
Varios grupos tienen aprobación de administrador: el post queda esperando y
sale cuando un admin lo aprueba. No es un problema de la página.

**La lista no se reinició al día siguiente.**
Revisa la hora en Ajustes. Si publica a las 19:00 y la hora está en 20, la
página todavía cree que es el día anterior. Cambiarla no borra lo que ya
publicó hoy.

**Un admin le borró el post o la expulsó.**
Entra a Ajustes y cambia a **repartidos en dos días**. Publicar lo mismo todos
los días en el mismo grupo es lo que hace que la expulsen.

**Dice "No pude leer tus grupos guardados".**
Cierra la página y vuelve a abrirla. Si el aviso sigue, toca **Empezar de cero**
y pega los enlaces otra vez. No borra nada hasta que toques ese botón.

**Sin internet no abre.**
La página se descarga cada vez, así que necesita conexión a la hora de
publicar. Si el Atajo salta y Safari dice que no puede abrir la página, es eso.
