// Mete app.js dentro de index.html y escribe publicar.html: un solo archivo,
// sin imports, que se puede subir a cualquier hospedaje tal cual.
// Uso: node construir.mjs
import { readFileSync, writeFileSync } from "node:fs";

const NL = String.fromCharCode(10);
const pagina = readFileSync("index.html", "utf8");
const logica = readFileSync("app.js", "utf8");

const abre = pagina.indexOf("import {");
const cierra = pagina.indexOf('} from "./app.js";');
if (abre < 0 || cierra < 0) throw new Error("no encontré el import de ./app.js en index.html");

const sinExport = logica
  .split(NL)
  .map((l) => (l.startsWith("export ") ? l.slice("export ".length) : l))
  .join(NL);

const salida =
  pagina.slice(0, abre) +
  "// ---- app.js, incrustado por construir.mjs. No editar aquí: editar app.js. ----" + NL +
  sinExport.trim() + NL +
  "// ---- fin de app.js ----" +
  pagina.slice(cierra + '} from "./app.js";'.length);

if (salida.includes('from "./app.js"')) throw new Error("quedó un import suelto");
writeFileSync("publicar.html", salida);
console.log("publicar.html listo ·", salida.length, "bytes");
