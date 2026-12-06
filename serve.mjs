// Servidor estático solo para probar la página en local. No se sube al hospedaje.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative, isAbsolute } from "node:path";

const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8" };
const RAIZ = import.meta.dirname;

createServer(async (pedido, respuesta) => {
  const ruta = pedido.url === "/" ? "/index.html" : pedido.url.split("?")[0];
  const archivo = join(RAIZ, normalize(decodeURIComponent(ruta)));
  const dentro = relative(RAIZ, archivo);
  if (dentro.startsWith("..") || isAbsolute(dentro)) {
    respuesta.writeHead(403).end("fuera de la raiz");
    return;
  }
  try {
    const cuerpo = await readFile(archivo);
    respuesta.writeHead(200, { "content-type": TIPOS[extname(archivo)] ?? "application/octet-stream" });
    respuesta.end(cuerpo);
  } catch {
    respuesta.writeHead(404).end("no existe");
  }
}).listen(4321, () => console.log("escuchando en http://localhost:4321"));
