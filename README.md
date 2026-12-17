# Uñas · publicar

Lista diaria para publicar la misma foto en varios grupos de Facebook desde el
iPhone, sin perder la cuenta de en cuáles ya publicó.

**La página:** <https://zdiegogtd.github.io/unas-publicar/>

## Qué es y qué no es

No es un bot. Facebook retiró el permiso `publish_to_groups` de su API, así que
publicar en grupos ajenos por programa no se puede, y automatizar el perfil
personal con un navegador headless es la vía rápida a que se lo bloqueen.

Lo que sí es: un atajo del iPhone la despierta a una hora fija y le abre esta
página, que le va dando los grupos uno por uno. Toca un grupo, se abre la app
de Facebook ahí, adjunta la foto y publica; al volver, el grupo queda tachado.
La lista se reinicia sola al día siguiente. El toque de «Publicar» es siempre
de ella.

## Cómo funciona

- **Sin servidor, sin cuenta, sin costo.** Es HTML estático. Todo el estado
  (grupos, hora, qué publicó hoy) vive en `localStorage` del teléfono.
- **El día no empieza a medianoche.** Empieza a la *hora de corte* que ella
  elija, para que cruzar las 00:00 a media tanda no le borre el avance. Hay
  además una gracia de 90 minutos por si cruza la hora de corte publicando.
- **Los grupos de compra-venta van en lote.** Facebook no deja publicar un post
  normal en varios grupos a la vez, pero sí un anuncio de compra-venta: al
  crearlo con «Vender algo» se marcan casillas de los demás grupos de
  compra-venta. La página junta esos grupos en una sola tarjeta y los tacha
  todos con un toque. Los demás siguen uno por uno.
- **Reparto opcional en dos días.** El balde sale de un hash del id del grupo,
  no de su posición, así que agregar o quitar grupos no deja a ninguno sin
  publicar nunca.

## Estructura

| Archivo | Qué es |
|---|---|
| `app.js` | La lógica, en funciones puras. No toca `localStorage`, `window` ni `document`. |
| `index.html` | La página: estilos y la capa de UI, que importa `app.js`. |
| `test/app.test.js` | 27 pruebas sobre `app.js`, sin dependencias. |
| `construir.mjs` | Incrusta `app.js` en la página y escribe `publicar.html`, todo en un archivo. |
| `icono.mjs` | Genera el PNG del ícono de pantalla de inicio. |
| `serve.mjs` | Servidor estático para desarrollo. No se despliega. |
| `docs/` | Diseño, guía de instalación y bitácora de decisiones. |

## Desarrollo

```
npm test          # node --test
npm run serve     # http://localhost:4321
node construir.mjs
```

Sin dependencias: solo Node (probado en 24).

## Instalación en el teléfono

Paso a paso en [`docs/INSTALACION.md`](docs/INSTALACION.md): el álbum de la
foto, el atajo de la hora, el ícono en la pantalla de inicio y cómo cargar los
grupos.
