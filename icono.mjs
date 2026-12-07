import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

const N = 180;
const FONDO = [0xb0, 0x2a, 0x5b];
const BLANCO = [0xff, 0xf7, 0xfa];

// Gota de esmalte: círculo abajo y un cono tangente hasta el ápice, así la
// unión no hace esquina.
const CX = 90, CY = 110, R = 43, APICE = 30;
const D = CY - APICE;
const YT = CY - (R * R) / D;                       // y del punto de tangencia
const XT = (R * Math.sqrt(D * D - R * R)) / D;     // medio ancho ahí
function esGota(x, y) {
  if ((x - CX) ** 2 + (y - CY) ** 2 <= R * R) return true;
  if (y < APICE || y > YT) return false;
  return Math.abs(x - CX) <= XT * ((y - APICE) / (YT - APICE));
}

const filas = [];
for (let y = 0; y < N; y++) {
  const fila = Buffer.alloc(1 + N * 3);
  for (let x = 0; x < N; x++) {
    let dentro = 0;
    for (const dy of [0.17, 0.5, 0.83]) for (const dx of [0.17, 0.5, 0.83]) if (esGota(x + dx, y + dy)) dentro++;
    const t = dentro / 9;
    for (let c = 0; c < 3; c++) fila[1 + x * 3 + c] = Math.round(FONDO[c] * (1 - t) + BLANCO[c] * t);
  }
  filas.push(fila);
}

const TABLA = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = TABLA[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function trozo(tipo, datos) {
  const largo = Buffer.alloc(4);
  largo.writeUInt32BE(datos.length);
  const cuerpo = Buffer.concat([Buffer.from(tipo, "ascii"), datos]);
  const suma = Buffer.alloc(4);
  suma.writeUInt32BE(crc(cuerpo));
  return Buffer.concat([largo, cuerpo, suma]);
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(N, 0); ihdr.writeUInt32BE(N, 4);
ihdr[8] = 8; ihdr[9] = 2;
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  trozo("IHDR", ihdr),
  trozo("IDAT", deflateSync(Buffer.concat(filas), { level: 9 })),
  trozo("IEND", Buffer.alloc(0)),
]);
writeFileSync("icono.png", png);
writeFileSync("icono.b64.txt", png.toString("base64"));
console.log("icono.png", png.length, "bytes · base64", png.toString("base64").length);
