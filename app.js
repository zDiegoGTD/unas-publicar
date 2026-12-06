// Lógica pura del asistente de publicación. No toca localStorage, window ni
// document: todo entra por parámetros y sale como estado nuevo.

export const ESTADO_INICIAL = Object.freeze({
  grupos: [],
  horaCorte: 18,
  reparto: "todos",
  dia: null,
  hechos: [],
});

const RE_GRUPO = /facebook\.com\/groups\/([A-Za-z0-9._-]+)/i;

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

/** Saca el grupo de un texto pegado y devuelve el enlace canónico. */
export function normalizarGrupo(texto) {
  const encontrado = RE_GRUPO.exec(String(texto ?? ""));
  if (!encontrado) return null;
  const id = encontrado[1];
  return { id, url: `https://www.facebook.com/groups/${id}/` };
}

export function agregarGrupo(estado, texto, nombre) {
  const grupo = normalizarGrupo(texto);
  if (!grupo) return estado;
  if (estado.grupos.some((g) => g.id === grupo.id)) return estado;
  const nuevo = { id: grupo.id, nombre: nombre || grupo.id, url: grupo.url };
  return { ...estado, grupos: [...estado.grupos, nuevo] };
}

export function quitarGrupo(estado, id) {
  return {
    ...estado,
    grupos: estado.grupos.filter((g) => g.id !== id),
    hechos: estado.hechos.filter((h) => h !== id),
  };
}

export function reiniciarSiCambioDia(estado, ahora) {
  const clave = claveDelDia(ahora, estado.horaCorte);
  if (estado.dia === clave) return estado;
  return { ...estado, dia: clave, hechos: [] };
}

export function gruposDeHoy(estado, ahora) {
  if (estado.reparto !== "mitad") return estado.grupos;
  const clave = claveDelDia(ahora, estado.horaCorte);
  const dias = Math.floor(Date.parse(`${clave}T00:00:00Z`) / 86400000);
  const paridad = ((dias % 2) + 2) % 2;
  return estado.grupos.filter((_, i) => i % 2 === paridad);
}

export function marcar(estado, id, ahora) {
  const dia = estado.dia ?? claveDelDia(ahora, estado.horaCorte);
  if (estado.hechos.includes(id)) return { ...estado, dia };
  return { ...estado, dia, hechos: [...estado.hechos, id] };
}

export function desmarcar(estado, id, ahora) {
  const dia = estado.dia ?? claveDelDia(ahora, estado.horaCorte);
  return { ...estado, dia, hechos: estado.hechos.filter((h) => h !== id) };
}

export function avance(estado, ahora) {
  const hoy = gruposDeHoy(estado, ahora);
  const ids = new Set(hoy.map((g) => g.id));
  return { hechos: estado.hechos.filter((h) => ids.has(h)).length, total: hoy.length };
}
