# Cómo dejarlo andando en el iPhone

Son cuatro cosas, una sola vez. Después de eso, todos los días solo suena y
publica. Calcula veinte minutos la primera vez.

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

## 2. Poner la página en internet

La página son dos archivos: `index.html` y `app.js`. Hay que dejarlos en
internet para que el teléfono los pueda abrir. Es gratis y no caduca.

**Sube solo esos dos archivos.** El resto de la carpeta (`serve.mjs`, `test/`,
`docs/`, `package.json`) es para desarrollo y no hace falta.

### Opción A: GitHub Pages

1. Crea una cuenta en [github.com](https://github.com) si no tienes.
2. **New repository** → nombre `unas-publicar` → **Public** → Create.
3. En el repositorio vacío, **uploading an existing file** → arrastra
   `index.html` y `app.js` → **Commit changes**.
4. **Settings** → **Pages** (menú de la izquierda) → en *Branch* elige `main`
   y la carpeta `/ (root)` → **Save**.
5. Espera un minuto y recarga esa misma pantalla: arriba aparece la dirección,
   algo como `https://tuusuario.github.io/unas-publicar/`.

Esa dirección es la que usas en los pasos 3 y 4. Anótala.

### Opción B: Netlify Drop (sin git)

1. Entra a [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra una carpeta que tenga **solo** `index.html` y `app.js`.
3. Te da una dirección al instante. Crea la cuenta gratuita cuando te lo pida,
   o el sitio se borra en unas horas.

---

## 3. El Atajo que la despierta a la hora

Esto es lo que hace que no tenga que acordarse.

1. Abre la app **Atajos** (viene con el iPhone).
2. Abajo, pestaña **Automatización**.
3. **Nueva automatización** (o el **+** arriba).
4. Busca y toca **Hora del día**.
5. Elige la hora (por ejemplo 19:00) y marca **Diariamente**.
6. **Importante:** activa **Ejecutar inmediatamente**. Si lo dejas en
   "Preguntar antes de ejecutar", le va a pedir permiso cada día y la gracia
   se pierde.
7. Toca **Siguiente** → **Nuevo atajo en blanco**.
8. Busca la acción **Abrir URL** y tócala.
9. En el campo de la URL, pega la dirección del paso 2.
10. **Listo**.

Para probarlo sin esperar: cambia la hora a dos minutos en el futuro y deja el
teléfono quieto.

---

## 4. Ponerla en la pantalla de inicio

Para que la pueda abrir sin el Atajo, y para que se vea como una app.

1. Abre la dirección en **Safari** (tiene que ser Safari, no Chrome).
2. Toca el botón de **Compartir** (el cuadrado con la flecha hacia arriba).
3. Baja y toca **Añadir a pantalla de inicio**.
4. Ponle de nombre **Publicar** → **Añadir**.

El ícono va a ser una miniatura de la página. Es cosmético.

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

En esa misma pantalla puede cambiar la **hora en que empieza el día** (si
publica a las 19:00, déjala en 18) y elegir entre **todos los grupos cada día**
o **repartidos en dos días**.

---

## La rutina de todos los días

1. A la hora, el teléfono abre la página solo.
2. Toca el primer grupo de la lista: se abre Facebook en ese grupo.
3. Toca el campo de publicar, toca el ícono de foto, elige la foto (es la
   primera), **Publicar**.
4. Vuelve a la página. Ese grupo ya quedó tachado.
5. Siguiente grupo, hasta que diga **Listo por hoy**.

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
