import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ESTADO_INICIAL,
  claveDelDia,
  normalizarGrupo,
  agregarGrupo,
  quitarGrupo,
  reiniciarSiCambioDia,
  gruposDeHoy,
  marcar,
  desmarcar,
  avance,
  cambiarHoraCorte,
  gruposEnTexto,
} from "../app.js";

const G1 = "https://www.facebook.com/groups/111/";
const G2 = "https://www.facebook.com/groups/222/";
const G3 = "https://www.facebook.com/groups/333/";
const G4 = "https://www.facebook.com/groups/444/";

function conGrupos(...enlaces) {
  return enlaces.reduce((e, url) => agregarGrupo(e, url), ESTADO_INICIAL);
}

test("claveDelDia: antes de la hora de corte cuenta como el día anterior", () => {
  assert.equal(claveDelDia(new Date("2026-12-06T02:00"), 18), "2026-12-05");
});

test("claveDelDia: a la hora de corte en punto empieza el día nuevo", () => {
  assert.equal(claveDelDia(new Date("2026-12-06T18:00"), 18), "2026-12-06");
});

test("claveDelDia: usa la hora local, no UTC", () => {
  assert.equal(claveDelDia(new Date("2026-01-31T23:30"), 18), "2026-01-31");
});

test("normalizarGrupo: extrae el grupo de un enlace con basura alrededor", () => {
  assert.deepEqual(
    normalizarGrupo("miralo aqui https://www.facebook.com/groups/123456789/?ref=share bye"),
    { id: "123456789", url: "https://www.facebook.com/groups/123456789/" },
  );
});

test("normalizarGrupo: acepta m.facebook.com y devuelve el enlace canónico", () => {
  assert.deepEqual(normalizarGrupo("https://m.facebook.com/groups/unas.valpo"), {
    id: "unas.valpo",
    url: "https://www.facebook.com/groups/unas.valpo/",
  });
});

test("normalizarGrupo: devuelve null cuando el texto no tiene un grupo", () => {
  assert.equal(normalizarGrupo("hola como estas"), null);
});

test("agregarGrupo: no duplica un grupo ya agregado", () => {
  const estado = agregarGrupo(agregarGrupo(ESTADO_INICIAL, G1), G1);
  assert.equal(estado.grupos.length, 1);
});

test("agregarGrupo: usa el id como nombre cuando no se da uno", () => {
  assert.equal(agregarGrupo(ESTADO_INICIAL, G1).grupos[0].nombre, "111");
});

test("agregarGrupo: no muta el estado que recibe", () => {
  agregarGrupo(ESTADO_INICIAL, G1);
  assert.equal(ESTADO_INICIAL.grupos.length, 0);
});

test("quitarGrupo: saca el grupo de la lista", () => {
  const estado = quitarGrupo(conGrupos(G1, G2), "111");
  assert.deepEqual(estado.grupos.map((g) => g.id), ["222"]);
});

test("reiniciarSiCambioDia: cruzar la medianoche no borra lo publicado", () => {
  const estado = { ...conGrupos(G1), dia: "2026-12-05", hechos: ["111"] };
  const despues = reiniciarSiCambioDia(estado, new Date("2026-12-06T00:10"));
  assert.deepEqual(despues.hechos, ["111"]);
});

test("reiniciarSiCambioDia: pasada la hora de corte del día siguiente se limpia", () => {
  const estado = { ...conGrupos(G1), dia: "2026-12-05", hechos: ["111"] };
  const despues = reiniciarSiCambioDia(estado, new Date("2026-12-06T18:30"));
  assert.deepEqual(despues.hechos, []);
  assert.equal(despues.dia, "2026-12-06");
});

test("marcar: es idempotente", () => {
  const ahora = new Date("2026-12-05T19:00");
  let estado = marcar(conGrupos(G1), "111", ahora);
  estado = marcar(estado, "111", ahora);
  assert.deepEqual(estado.hechos, ["111"]);
});

test("desmarcar: devuelve el grupo a pendientes", () => {
  const ahora = new Date("2026-12-05T19:00");
  const estado = desmarcar(marcar(conGrupos(G1), "111", ahora), "111", ahora);
  assert.deepEqual(estado.hechos, []);
});

test("cambiar la hora de corte no borra lo marcado hoy", () => {
  const ahora = new Date("2026-12-05T19:00");
  let estado = marcar(conGrupos(G1, G2), "111", ahora);
  estado = cambiarHoraCorte(estado, 20, ahora);
  estado = reiniciarSiCambioDia(estado, ahora);
  assert.deepEqual(estado.hechos, ["111"]);
  assert.equal(estado.horaCorte, 20);
});

test("cruzar la hora de corte a media tanda no borra la tanda en curso", () => {
  const empieza = new Date("2026-12-06T17:55");
  const estado = marcar({ ...conGrupos(G1, G2), dia: claveDelDia(empieza, 18) }, "111", empieza);
  const despues = reiniciarSiCambioDia(estado, new Date("2026-12-06T18:02"));
  assert.deepEqual(despues.hechos, ["111"]);
  assert.equal(despues.dia, "2026-12-06");
});

test("una tanda vieja sí se reinicia al día siguiente", () => {
  const ayer = new Date("2026-12-05T19:00");
  const estado = marcar({ ...conGrupos(G1, G2), dia: claveDelDia(ayer, 18) }, "111", ayer);
  const despues = reiniciarSiCambioDia(estado, new Date("2026-12-06T19:00"));
  assert.deepEqual(despues.hechos, []);
});

test("gruposEnTexto: saca los dos enlaces de una misma línea", () => {
  const encontrados = gruposEnTexto("mira estos dos: https://www.facebook.com/groups/111/ y https://www.facebook.com/groups/222/");
  assert.deepEqual(encontrados.map((g) => g.id), ["111", "222"]);
});

test("agregarGrupo: agrega los dos grupos de una línea con dos enlaces", () => {
  const estado = agregarGrupo(ESTADO_INICIAL, "uno https://www.facebook.com/groups/111/ dos https://www.facebook.com/groups/222/");
  assert.deepEqual(estado.grupos.map((g) => g.id), ["111", "222"]);
});

test("gruposDeHoy: reparto todos devuelve la lista completa", () => {
  const estado = conGrupos(G1, G2, G3, G4);
  assert.equal(gruposDeHoy(estado, new Date("2026-12-05T19:00")).length, 4);
});

test("gruposDeHoy: reparto mitad cubre todos los grupos en dos días", () => {
  const estado = { ...conGrupos(G1, G2, G3, G4), reparto: "mitad" };
  const hoy = gruposDeHoy(estado, new Date("2026-12-05T19:00")).map((g) => g.id);
  const manana = gruposDeHoy(estado, new Date("2026-12-06T19:00")).map((g) => g.id);
  assert.deepEqual(new Set([...hoy, ...manana]), new Set(["111", "222", "333", "444"]));
  assert.equal(hoy.length + manana.length, 4, "cada grupo exactamente una vez en dos días");
});

test("gruposDeHoy: quitar un grupo no deja a otro sin publicar nunca", () => {
  let estado = { ...conGrupos(G1, G2, G3, G4), reparto: "mitad" };
  estado = quitarGrupo(estado, "111");
  const hoy = gruposDeHoy(estado, new Date("2026-12-05T19:00")).map((g) => g.id);
  const manana = gruposDeHoy(estado, new Date("2026-12-06T19:00")).map((g) => g.id);
  assert.deepEqual(new Set([...hoy, ...manana]), new Set(["222", "333", "444"]));
});

test("avance: cuenta sobre los grupos de hoy, no sobre todos", () => {
  const ahora = new Date("2026-12-05T19:00");
  const estado = { ...conGrupos(G1, G2, G3, G4), reparto: "mitad" };
  const deHoy = gruposDeHoy(estado, ahora);
  const marcado = marcar(estado, deHoy[0].id, ahora);
  assert.deepEqual(avance(marcado, ahora), { hechos: 1, total: 2 });
});

test("gruposEnTexto: ignora rutas de Facebook que no son un grupo", () => {
  assert.equal(normalizarGrupo("https://www.facebook.com/groups/feed/"), null);
  assert.equal(normalizarGrupo("https://www.facebook.com/groups/discover/"), null);
  assert.equal(normalizarGrupo("https://www.facebook.com/groups/../algo"), null);
});

test("gruposEnTexto: saca el grupo real aunque venga después de /groups/feed", () => {
  const encontrados = gruposEnTexto(
    "estaba en https://www.facebook.com/groups/feed/ y es https://www.facebook.com/groups/111/",
  );
  assert.deepEqual(encontrados.map((g) => g.id), ["111"]);
});

test("quitar un grupo y volver a agregarlo el mismo día no lo manda a republicar", () => {
  const ahora = new Date("2026-12-05T19:00");
  let estado = marcar(conGrupos(G1, G2), "111", ahora);
  estado = quitarGrupo(estado, "111");
  estado = agregarGrupo(estado, G1);
  assert.ok(estado.hechos.includes("111"), "sigue marcado");
  assert.deepEqual(avance(estado, ahora), { hechos: 1, total: 2 });
});

test("quitar un grupo no cuenta su marca vieja en el avance", () => {
  const ahora = new Date("2026-12-05T19:00");
  let estado = marcar(conGrupos(G1, G2), "111", ahora);
  estado = quitarGrupo(estado, "111");
  assert.deepEqual(avance(estado, ahora), { hechos: 0, total: 1 });
});
