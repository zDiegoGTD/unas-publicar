// Lógica pura del asistente de publicación. No toca localStorage, window ni
// document: todo entra por parámetros y sale como estado nuevo.

export const ESTADO_INICIAL = Object.freeze({
  grupos: [],
  horaCorte: 18,
  reparto: "todos",
  dia: null,
  hechos: [],
  ultimaActividad: null,
});

const RE_GRUPO = /facebook\.com\/groups\/([A-Za-z0-9._-]+)/gi;

// Si cruza la hora de corte con una tanda recién empezada, la tanda sigue:
// el día nuevo no le borra lo que acaba de publicar.
const GRACIA_MS = 90 * 60 * 1000;

/** Día de publicación al que pertenece `ahora`. Antes de la hora de corte
 *  seguimos en el día anterior, para que cruzar la medianoche a media tanda no
 *  reinicie la lista. Siempre en hora local. */
export function claveDelDia(ahora, horaCorte) {
  const d = new Date(ahora.getTime());
  if (d.getHours() < horaCorte) d.setDate(d.getDate() - 1);
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

/** Todos los grupos que aparecen en un texto pegado, en orden y sin repetir. */
export function gruposEnTexto(texto) {
  const vistos = new Set();
  const encontrados = [];
  for (const coincidencia of String(texto ?? "").matchAll(RE_GRUPO)) {
    const id = coincidencia[1];
    if (vistos.has(id)) continue;
    vistos.add(id);
    encontrados.push({ id, url: `https://www.facebook.com/groups/${id}/` });
  }
  return encontrados;
}

/** El primer grupo del texto, o null. */
export function normalizarGrupo(texto) {
  return gruposEnTexto(texto)[0] ?? null;
}

/** Agrega todos los grupos que haya en el texto, sin duplicar los que ya están. */
export function agregarGrupo(estado, texto, nombre) {
  let grupos = estado.grupos;
  for (const grupo of gruposEnTexto(texto)) {
    if (grupos.some((g) => g.id === grupo.id)) continue;
    grupos = [...grupos, { id: grupo.id, nombre: nombre || grupo.id, url: grupo.url }];
  }
  return grupos === estado.grupos ? estado : { ...estado, grupos };
}

export function quitarGrupo(estado, id) {
  return {
    ...estado,
    grupos: estado.grupos.filter((g) => g.id !== id),
    hechos: estado.hechos.filter((h) => h !== id),
  };
}

/** Cambia la hora de corte sin perder lo ya publicado hoy: recalcula a qué día
 *  pertenece la tanda en curso bajo la definición nueva. */
export function cambiarHoraCorte(estado, horaCorte, ahora) {
  return { ...estado, horaCorte, dia: claveDelDia(ahora, horaCorte) };
}

export function reiniciarSiCambioDia(estado, ahora) {
  const clave = claveDelDia(ahora, estado.horaCorte);
  if (estado.dia === clave) return estado;
  const ultima = estado.ultimaActividad ? Date.parse(estado.ultimaActividad) : NaN;
  const enTanda = estado.hechos.length > 0 && ahora.getTime() - ultima < GRACIA_MS;
  return enTanda ? { ...estado, dia: clave } : { ...estado, dia: clave, hechos: [] };
}

/** Reparte los grupos en dos días. El balde sale del id, no de la posición, así
 *  que agregar o quitar grupos no desplaza a los demás ni deja a ninguno fuera. */
function balde(id) {
  let suma = 0;
  for (const letra of String(id)) suma = (suma * 31 + letra.codePointAt(0)) % 2147483647;
  return suma % 2;
}

export function gruposDeHoy(estado, ahora) {
  if (estado.reparto !== "mitad") return estado.grupos;
  const dias = Math.floor(Date.parse(`${claveDelDia(ahora, estado.horaCorte)}T00:00:00Z`) / 86400000);
  const paridad = ((dias % 2) + 2) % 2;
  return estado.grupos.filter((g) => balde(g.id) === paridad);
}

export function marcar(estado, id, ahora) {
  const dia = estado.dia ?? claveDelDia(ahora, estado.horaCorte);
  const ultimaActividad = ahora.toISOString();
  if (estado.hechos.includes(id)) return { ...estado, dia, ultimaActividad };
  return { ...estado, dia, ultimaActividad, hechos: [...estado.hechos, id] };
}

export function desmarcar(estado, id, ahora) {
  const dia = estado.dia ?? claveDelDia(ahora, estado.horaCorte);
  return {
    ...estado,
    dia,
    ultimaActividad: ahora.toISOString(),
    hechos: estado.hechos.filter((h) => h !== id),
  };
}

export function avance(estado, ahora) {
  const hoy = gruposDeHoy(estado, ahora);
  const ids = new Set(hoy.map((g) => g.id));
  return { hechos: estado.hechos.filter((h) => ids.has(h)).length, total: hoy.length };
}
