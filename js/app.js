/* Guía de estudio – Concurso ANDE 2026
   Página estática: funciona abierta como archivo, con servidor.py (guarda en
   progreso.json) y publicada en GitHub Pages. Con la sincronización activada
   guarda el avance en el Google Drive del usuario (Google Apps Script). */
(function () {
"use strict";

const CLAVE = "guia-ande-2026";          // mismo formato que la versión anterior
const CLAVE_PREFS = "guia-ande-prefs";
let S = { items: {}, simulacros: [], teoria: {}, vistos: {}, actualizado: null };
let modo = "navegador", fallo = false, tGuardar = null;
let prefs = {};
try { prefs = JSON.parse(localStorage.getItem(CLAVE_PREFS) || "{}"); } catch (e) {}

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const LETRAS = "ABCDE";
const TIPOS = { p: "Pregunta", r: "Problema resuelto", o: "Opción múltiple" };
const enGithub = /github\.io$/i.test(location.hostname);

/* ---------- íconos (trazo de línea, estilo de la guía) ---------- */
const ICON = {
  inicio: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  libro: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  lapiz: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  barras: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  impr: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
  izq: '<path d="M15 18l-6-6 6-6"/>', der: '<path d="M9 18l6-6-6-6"/>',
  lista: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  play: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  nota: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  bajar: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', subir: '<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>',
  buscar: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  ok: '<path d="M20 6L9 17l-5-5"/>',
  cal: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M3 9h18M8 2v4M16 2v4"/>'
};
const svg = (n) => '<svg viewBox="0 0 24 24">' + ICON[n] + "</svg>";

/* ---------- índices de datos ---------- */
const ITEM = {}, SEC_DE = {};
GUIA.forEach((s) => s.items.forEach((i) => { ITEM[i.id] = i; SEC_DE[i.id] = s; }));
/* mezcla el orden de las opciones en cada sesión, para no memorizar la letra */
Object.values(ITEM).forEach((i) => {
  if (i.t !== "o") return;
  const idx = i.ops.map((_, k) => k);
  for (let k = idx.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [idx[k], idx[j]] = [idx[j], idx[k]]; }
  i.ops = idx.map((k) => i.ops[k]); i.ok = idx.indexOf(i.ok);
});
const materia = (id) => TEORIA.find((t) => t.id === id);
const C = window.CONCURSO || null;
const FUERA = new Set((C && C.fuera) || []);
const oficial = (i) => !FUERA.has(i.id) && !!SEC_DE[i.id].puntos;
const chipFuera = '<span class="estado e-gris" title="Fuera del temario oficial">Complementario</span>';
function diasPrueba() {
  if (!C) return null;
  const f = new Date(C.prueba.fecha), hoy = new Date();
  const d0 = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()), d1 = Date.UTC(f.getFullYear(), f.getMonth(), f.getDate());
  return Math.round((d1 - d0) / 86400000);
}
function textoDias(d) { return d > 1 ? "Faltan " + d + " días" : d === 1 ? "Es mañana" : d === 0 ? "Es hoy" : "Ya se rindió"; }
const seccion = (id) => GUIA.find((s) => s.id === id);

/* ---------- guardado ----------
   Tres modos:
   · "nube": sincroniza con un Google Apps Script en el Drive del usuario (todos los equipos)
   · "archivo": servidor.py en la computadora (progreso.json)
   · "navegador": solo localStorage
   Siempre queda además una copia en el navegador. */
const CLAVE_NUBE = "guia-ande-nube", CLAVE_PEND = "guia-ande-nube-pendiente";
let nube = null, verNube = 0, estadoNube = "", subiendo = false, cambios = 0, tSubir = null, ultimaSync = null;
try { nube = JSON.parse(localStorage.getItem(CLAVE_NUBE) || "null"); } catch (e) {}
const pendienteLocal = () => { try { return localStorage.getItem(CLAVE_PEND) === "1"; } catch (e) { return false; } };
function marcarPendiente(v) { try { if (v) localStorage.setItem(CLAVE_PEND, "1"); else localStorage.removeItem(CLAVE_PEND); } catch (e) {} }

function normalizar(d) {
  if (!d || typeof d !== "object") return null;
  return {
    items: d.items && typeof d.items === "object" ? d.items : {},
    simulacros: Array.isArray(d.simulacros) ? d.simulacros : [],
    teoria: d.teoria && typeof d.teoria === "object" ? d.teoria : {},
    vistos: d.vistos && typeof d.vistos === "object" ? d.vistos : {},
    actualizado: d.actualizado || null
  };
}
function vacio(d) { return !d || (!Object.keys(d.items).length && !d.simulacros.length && !Object.keys(d.teoria).length && !Object.keys(d.vistos).length); }
function leerLocal() { try { return normalizar(JSON.parse(localStorage.getItem(CLAVE) || "null")); } catch (e) { return null; } }
function guardarLocal() { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch (e) {} }

/* Une dos estados: en cada ejercicio gana el cambio más reciente; temas leídos, videos vistos y simulacros se suman. */
function fusionar(a, b) {
  if (!a) return b; if (!b) return a;
  const r = { items: {}, simulacros: [], teoria: Object.assign({}, b.teoria, a.teoria), vistos: Object.assign({}, b.vistos, a.vistos),
    actualizado: (a.actualizado || "") > (b.actualizado || "") ? a.actualizado : b.actualizado };
  new Set(Object.keys(a.items).concat(Object.keys(b.items))).forEach((id) => {
    const x = a.items[id], y = b.items[id];
    if (!x || !y) { r.items[id] = x || y; return; }
    const gana = (x.t || "") >= (y.t || "") ? x : y, otro = gana === x ? y : x;
    r.items[id] = Object.assign({}, gana);
    if (!("n" in gana) && otro.n) r.items[id].n = otro.n;
  });
  const sims = {}; a.simulacros.concat(b.simulacros).forEach((x) => { sims[x.fecha] = x; });
  r.simulacros = Object.values(sims).sort((p, q) => (p.fecha < q.fecha ? -1 : 1));
  return r;
}

/* --- Google Apps Script --- */
async function nubeLeer(cfg) {
  cfg = cfg || nube;
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000);
  try {
    const r = await fetch(cfg.url + (cfg.url.indexOf("?") < 0 ? "?" : "&") + "codigo=" + encodeURIComponent(cfg.codigo), { cache: "no-store", signal: ctl.signal });
    const j = await r.json();
    if (j.error) throw new Error(j.error === "codigo" ? "codigo" : "servidor");
    return { version: j.version || 0, datos: normalizar(j.datos) };
  } finally { clearTimeout(t); }
}
async function nubeEnviar() {
  const r = await fetch(nube.url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ codigo: nube.codigo, base: verNube, datos: S }) });
  const j = await r.json();
  if (j.error) throw new Error(j.error === "codigo" ? "codigo" : "servidor");
  return j;
}
function errorNube(e) {
  estadoNube = e && e.message === "codigo" ? "error-codigo" : (navigator.onLine === false ? "sin-conexion" : "error");
}
async function subir() {
  if (!nube || subiendo) return;
  subiendo = true; estadoNube = "subiendo"; pintarGuardado();
  const marca = cambios;
  try {
    for (let intento = 0; intento < 4; intento++) {
      const j = await nubeEnviar();
      if (j.ok) {
        verNube = j.version; ultimaSync = new Date();
        if (marca === cambios) marcarPendiente(false);
        estadoNube = "ok"; break;
      }
      if (j.conflicto) { // otro equipo guardó antes: se unen los dos y se reintenta
        const antes = JSON.stringify(S);
        S = fusionar(S, normalizar(j.datos)); verNube = j.version; guardarLocal();
        if (JSON.stringify(S) !== antes) repintar();
      }
    }
  } catch (e) { errorNube(e); }
  subiendo = false; pintarGuardado();
  if (pendienteLocal() && estadoNube === "ok" && marca !== cambios) programarSubida(400);
}
function programarSubida(ms) { clearTimeout(tSubir); tSubir = setTimeout(subir, ms); }
/* Trae lo que se cargó desde otro equipo (al abrir la guía o al volver a la pestaña). */
async function traerNube() {
  if (!nube || subiendo) return;
  try {
    const r = await nubeLeer();
    if (r.version !== verNube || !r.datos) {
      const antes = JSON.stringify(S);
      if (!r.datos) { verNube = r.version; marcarPendiente(true); programarSubida(100); }
      else if (pendienteLocal()) { S = fusionar(S, r.datos); verNube = r.version; programarSubida(100); }
      else { S = r.datos; verNube = r.version; }
      guardarLocal();
      if (JSON.stringify(S) !== antes) repintar();
    }
    ultimaSync = new Date();
    if (!pendienteLocal()) estadoNube = "ok";
  } catch (e) { errorNube(e); }
  pintarGuardado();
}
function repintar() { const y = window.scrollY; if (typeof render === "function") { render(); window.scrollTo(0, y); } }

async function conectarNube(url, codigo) {
  url = (url || "").trim(); codigo = (codigo || "").trim();
  if (!/^https:\/\/script\.google(usercontent)?\.com\//.test(url) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(url)) throw new Error("url");
  if (!codigo) throw new Error("codigo");
  const cfg = { url, codigo };
  const r = await nubeLeer(cfg);           // valida URL y código
  nube = cfg; modo = "nube"; verNube = r.version;
  try { localStorage.setItem(CLAVE_NUBE, JSON.stringify(cfg)); } catch (e) {}
  S = fusionar(S, r.datos);                // la primera vez se juntan el avance de este equipo y el de la nube
  guardarLocal(); marcarPendiente(true); cambios++;
  await subir();
}
function desconectarNube() {
  nube = null; verNube = 0; estadoNube = "";
  try { localStorage.removeItem(CLAVE_NUBE); } catch (e) {}
  marcarPendiente(false);
  modo = "navegador";
}

async function cargar() {
  const local = leerLocal();
  if (nube) {
    modo = "nube";
    S = local || S;
    try {
      const r = await nubeLeer(); verNube = r.version; ultimaSync = new Date();
      if (!r.datos) { marcarPendiente(true); }
      else if (pendienteLocal() && local) { S = fusionar(local, r.datos); }
      else { S = r.datos; }
      guardarLocal(); estadoNube = "ok";
      if (pendienteLocal()) programarSubida(200);
    } catch (e) { errorNube(e); }
  } else if (location.protocol.indexOf("http") === 0 && !enGithub) {
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 1500);
      const r = await fetch("api/progreso", { cache: "no-store", signal: ctl.signal });
      clearTimeout(t);
      if (r.ok) {
        const arch = normalizar(await r.json());
        modo = "archivo";
        if (vacio(arch) && local) { S = local; guardar(); }
        else if (arch) {
          S = (local && local.actualizado && arch.actualizado && local.actualizado > arch.actualizado) ? local : arch;
          if (S === local) guardar();
        }
      }
    } catch (e) { /* sin servidor: queda en el navegador */ }
  }
  if (modo === "navegador" && local) S = local;
  Object.values(S.items).forEach((d) => { delete d.r; }); // las opciones se mezclan en cada sesión
}
function guardar() {
  S.actualizado = new Date().toISOString();
  guardarLocal();
  if (modo === "nube") { cambios++; marcarPendiente(true); programarSubida(900); }
  else if (modo === "archivo") {
    clearTimeout(tGuardar);
    tGuardar = setTimeout(() => {
      fetch("api/progreso", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(S) })
        .then((r) => { fallo = !r.ok; pintarGuardado(); })
        .catch(() => { fallo = true; pintarGuardado(); });
    }, 300);
  }
  pintarGuardado();
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && nube) { if (pendienteLocal()) subir(); else traerNube(); }
});
window.addEventListener("online", () => { if (nube) { if (pendienteLocal()) subir(); else traerNube(); } });
window.addEventListener("pagehide", () => {   // al cerrar la pestaña con cambios sin subir, intenta enviarlos
  if (nube && pendienteLocal() && navigator.sendBeacon) {
    try { navigator.sendBeacon(nube.url, new Blob([JSON.stringify({ codigo: nube.codigo, base: verNube, datos: S })], { type: "text/plain;charset=utf-8" })); } catch (e) {}
  }
});
function guardarPrefs() {
  try { localStorage.setItem(CLAVE_PREFS, JSON.stringify(prefs)); } catch (e) {}
  const h = document.documentElement;
  h.classList.toggle("oscuro", !!prefs.oscuro);
  h.classList.remove("letra-1", "letra-2");
  if (prefs.letra) h.classList.add("letra-" + prefs.letra);
  pintarGuardado();
}
function pintarGuardado() {
  let t;
  if (modo === "nube") {
    if (estadoNube === "ok") t = '<span class="punto ok"></span><b>Sincronizado con Google Drive</b><br>Tu avance es el mismo en todos tus equipos.';
    else if (estadoNube === "subiendo") t = '<span class="punto ok"></span><b>Guardando en Google Drive…</b><br>Tu avance es el mismo en todos tus equipos.';
    else if (estadoNube === "sin-conexion") t = '<span class="punto"></span><b>Sin conexión</b><br>Se guarda en este equipo y se sube solo cuando vuelva internet.';
    else if (estadoNube === "error-codigo") t = '<span class="punto mal"></span><b>El código de sincronización no es válido.</b><br>Revisalo en «Mi progreso».';
    else t = '<span class="punto"></span><b>No se pudo sincronizar ahora.</b><br>Queda guardado en este equipo; se reintenta solo.';
  }
  else if (modo === "archivo" && !fallo) t = '<span class="punto ok"></span><b>Guardado en progreso.json</b><br>en la carpeta de la guía.';
  else if (modo === "archivo") t = '<span class="punto"></span><b>No se pudo guardar el archivo.</b><br>¿Se cerró la ventana del servidor? Queda una copia en este navegador.';
  else t = '<span class="punto"></span><b>Guardado solo en este equipo.</b><br>Para tener el mismo avance en todos tus equipos, activá la sincronización en «Mi progreso».';
  t += '<div class="prefs"><button data-a="letra-" title="Letra más chica">A−</button><button data-a="letra+" title="Letra más grande">A+</button>' +
       '<button data-a="tema">' + (prefs.oscuro ? "Claro" : "Oscuro") + "</button></div>";
  $("guardado").innerHTML = t;
}

/* ---------- cálculos de avance ---------- */
const est = (id) => (S.items[id] && S.items[id].e) || "";
function avSec(s) { let ok = 0, rep = 0; s.items.forEach((i) => { const e = est(i.id); if (e === "ok") ok++; else if (e === "rep") rep++; }); return { n: s.items.length, ok, rep }; }
function avMat(t) { let ok = 0; t.temas.forEach((x) => { if (S.teoria[x.id]) ok++; }); return { n: t.temas.length, ok, rep: 0 }; }
function total(lista, fn) { return lista.reduce((a, x) => { const r = fn(x); a.n += r.n; a.ok += r.ok; a.rep += r.rep; return a; }, { n: 0, ok: 0, rep: 0 }); }
const pct = (r) => (r.n ? Math.round((100 * r.ok) / r.n) : 0);
const pista = (r, cls) => '<div class="pista"><i class="' + (cls || "p-ok") + '" style="width:' + (r.n ? (100 * r.ok) / r.n : 0) + '%"></i>' +
  (r.rep ? '<i class="p-rep" style="width:' + (100 * r.rep) / r.n + '%"></i>' : "") + "</div>";
function siguienteTema() {
  for (const t of TEORIA) for (const x of t.temas) if (!S.teoria[x.id]) return { t, x };
  return null;
}

/* ---------- avisos ---------- */
let tAviso = null, deshacer = null;
function aviso(txt, fnDeshacer) {
  $("avisoTxt").textContent = txt; deshacer = fnDeshacer || null;
  $("avisoBtn").classList.toggle("oculto", !deshacer);
  $("aviso").classList.add("ver");
  clearTimeout(tAviso); tAviso = setTimeout(() => $("aviso").classList.remove("ver"), 3500);
}

/* ---------- menú y cabecera ---------- */
function pintarMenu(p) {
  const k = p[0] || "inicio", id = p[1];
  const a = (href, act, ico, txt, extra) => '<a href="' + href + '" class="' + (act ? "activo" : "") + '">' + ico + "<span>" + esc(txt) + "</span>" + (extra || "") + "</a>";
  let h = a("#/", k === "inicio", svg("inicio"), "Inicio");
  if (C) h += a("#/concurso", k === "concurso", svg("cal"), "El concurso", '<span class="pct">' + Math.max(0, diasPrueba()) + " d</span>");
  h += '<div class="nav-tit">Teoría</div>';
  TEORIA.forEach((t) => { h += a("#/teoria/" + t.id, k === "teoria" && id === t.id, svg("libro"), t.titulo, '<span class="pct">' + pct(avMat(t)) + "%</span>"); });
  if (V) h += a("#/videos", k === "videos", svg("play"), "Videos de estadística", '<span class="pct">' + videosVistos().ok + "/" + videosVistos().n + "</span>");
  h += '<div class="nav-tit">Ejercicios</div>';
  GUIA.forEach((s) => { h += a("#/ejercicios/" + s.id, k === "ejercicios" && id === s.id, svg("lapiz"), s.titulo, '<span class="pct">' + pct(avSec(s)) + "%</span>"); });
  h += '<div class="nav-tit">Práctica</div>';
  h += a("#/simulacro", k === "simulacro", svg("reloj"), "Simulacro");
  h += a("#/progreso", k === "progreso", svg("barras"), "Mi progreso");
  $("menu").innerHTML = h;
}
function cabecera(tit, sub, der) {
  $("titulo").textContent = tit; $("subtitulo").innerHTML = sub || ""; $("cabDer").innerHTML = der || "";
  document.title = tit + " · Guía ANDE";
}

/* ---------- router ---------- */
let vistaActual = "";
function ruta() { return (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent); }
function render() {
  const p = ruta(), k = p[0] || "inicio";
  const clave = p.slice(0, 3).join("/");
  pintarMenu(p);
  if (k === "teoria" && p[2]) vTema(p[1], p[2]);
  else if (k === "teoria") vTeoria(p[1]);
  else if (k === "ejercicios") vEjercicios(p[1], p[2]);
  else if (k === "simulacro") vSimulacro();
  else if (k === "concurso" && C) vConcurso();
  else if (k === "videos" && V) vVideos();
  else if (k === "conectar") vConectar(p[1]);
  else if (k === "progreso") vProgreso();
  else vInicio();
  if (clave !== vistaActual && !(k === "ejercicios" && p[2])) window.scrollTo(0, 0);
  vistaActual = clave;
}
function ir(hash) { if (location.hash === hash) render(); else location.hash = hash; }

/* ---------- INICIO ---------- */
function vInicio() {
  const teo = total(TEORIA, avMat), ej = total(GUIA, avSec), sig = siguienteTema();
  const ult = S.simulacros[S.simulacros.length - 1];
  cabecera("Hola, ¡a estudiar!", "Concurso 1055 CPIEP · ANDE · Gerencia Técnica · Sede Alto Paraná");
  const paso = (cls, n, tit, sub) => '<div class="paso ' + cls + '"><div class="bola">' + (cls === "hecho" ? "✓" : n) + "</div><span>" + tit + "</span><small>" + sub + "</small></div>";
  const p1 = teo.ok === teo.n ? "hecho" : "actual";
  const p2 = ej.ok === ej.n ? "hecho" : (p1 === "hecho" || ej.ok ? "actual" : "");
  const p3 = S.simulacros.length ? "hecho" : (p2 === "hecho" ? "actual" : "");
  const accion = sig
    ? '<a class="btn btn-azul" href="#/teoria/' + sig.t.id + "/" + sig.x.id + '">' + svg("libro") + "Seguir leyendo</a>"
    : '<a class="btn btn-azul" href="#/ejercicios/' + GUIA[0].id + '">' + svg("lapiz") + "Practicar ejercicios</a>";
  let h = "";
  if (C) {
    const d = diasPrueba();
    h += '<div class="tarjeta vidrio semana prueba-cab"><div><h2>' + svg("cal") + " Prueba de conocimientos: " + C.prueba.texto + '</h2><div class="ayuda">' + C.prueba.lugar +
      '. Llevá la cédula, una calculadora permitida y tu cuenta de Gmail para el examen de Excel.</div></div>' +
      '<div class="cuenta-reg"><b>' + (d > 0 ? d : "—") + '</b><span>' + textoDias(d) + '</span><a class="btn btn-blanco btn-chico" href="#/concurso">Ver todo sobre la prueba</a></div></div>';
  }
  h += '<div class="tarjeta vidrio semana"><div><h2>Tu recorrido</h2><div class="ayuda">' +
    (sig ? "Próximo tema: <b>" + esc(sig.t.titulo) + " · " + esc(sig.x.titulo) + "</b>" : "Terminaste la teoría. Ahora practicá con los ejercicios y los simulacros.") +
    '</div><div class="pasos">' + paso(p1, 1, "Leer la teoría", teo.ok + " de " + teo.n + " temas") + '<div class="linea ' + (p1 === "hecho" ? "hecho" : "") + '"></div>' +
    paso(p2, 2, "Ejercicios", ej.ok + " de " + ej.n + " dominados") + '<div class="linea ' + (p2 === "hecho" ? "hecho" : "") + '"></div>' +
    paso(p3, 3, "Simulacro", S.simulacros.length ? S.simulacros.length + " hechos" : "Todavía ninguno") +
    '</div></div><div style="display:flex;flex-direction:column;gap:10px">' + accion +
    '<a class="btn btn-blanco" href="#/simulacro">' + svg("reloj") + "Hacer un simulacro</a></div></div>";
  h += '<div class="kpis">' +
    kpi("var(--azul)", "Temas de teoría leídos", teo.ok + " / " + teo.n, pct(teo) + " % de la teoría") +
    kpi("var(--verde)", "Ejercicios dominados", ej.ok + " / " + ej.n, pct(ej) + " % de los ejercicios") +
    kpi("var(--ambar)", "Para repasar", ej.rep, ej.rep ? '<a href="#/progreso">Ver la lista</a>' : "Nada pendiente") +
    kpi("var(--rojo)", "Último simulacro", ult ? Math.round((100 * ult.ok) / ult.total) + " %" : "—", ult ? ult.ok + " de " + ult.total + " correctas" : "Probá uno cuando termines la teoría") +
    "</div>";
  h += '<div class="grilla-2"><div class="tarjeta vidrio"><h2>Avance por materia</h2><div class="ayuda">Verde: leído o dominado. Ámbar: para repasar.</div>';
  TEORIA.forEach((t) => { const r = avMat(t); h += avanceFila("#/teoria/" + t.id, "Teoría · " + t.titulo, r); });
  GUIA.forEach((s) => { const r = avSec(s); h += avanceFila("#/ejercicios/" + s.id, "Ejercicios · " + s.titulo, r); });
  h += '</div><div class="tarjeta vidrio"><h2>Qué se evalúa</h2><div class="ayuda">Prueba de conocimientos: 30 de 100 puntos. Se aprueba con 60 % al final de todas las etapas.</div>' +
    '<table class="tabla-simple"><tr><th>Prueba</th><th class="n">Puntos</th></tr>' +
    "<tr><td>Estadística básica</td><td class=\"n\">10</td></tr><tr><td>Planilla electrónica</td><td class=\"n\">10</td></tr>" +
    "<tr><td>Legislación y función pública</td><td class=\"n\">5</td></tr><tr><td>Idioma guaraní (escrita)</td><td class=\"n\">5</td></tr></table>" +
    '<table class="tabla-simple"><tr><th>Evaluación curricular</th><th class="n">Puntos</th></tr>' +
    '<tr><td>Experiencia específica (mín. 2 años)</td><td class="n">30</td></tr><tr><td>Experiencia general</td><td class="n">20</td></tr>' +
    '<tr><td>Título de Ingeniería Eléctrica</td><td class="n">10</td></tr><tr><td>Capacitaciones</td><td class="n">10</td></tr></table>' +
    '<p class="ayuda" style="margin-top:12px">La bibliografía oficial se publica en paraguayconcursa.gov.py. Desempate: primero la prueba de conocimientos.</p></div></div>';
  $("vista").innerHTML = h;
}
function kpi(color, tit, valor, nota) {
  return '<div class="kpi vidrio"><div class="tit"><i style="background:' + color + '"></i>' + tit + '</div><div class="valor">' + valor + '</div><div class="nota">' + nota + "</div></div>";
}
function avanceFila(href, txt, r) {
  return '<div class="avance"><a href="' + href + '">' + esc(txt) + "</a>" + pista(r) + "<b>" + pct(r) + " %</b></div>";
}

/* ---------- TEORÍA: índice ---------- */
function vTeoria(id) {
  const t = materia(id); if (!t) return ir("#/");
  const r = avMat(t), sig = t.temas.find((x) => !S.teoria[x.id]);
  cabecera("Teoría · " + t.titulo, r.n + " temas · " + r.ok + " leídos",
    '<button class="btn btn-blanco" data-a="imprimir" data-id="' + t.id + '">' + svg("impr") + "Imprimir</button>" +
    (t.ejercicios ? '<a class="btn btn-blanco" href="#/ejercicios/' + t.ejercicios + '">' + svg("lapiz") + "Ejercicios</a>" : ""));
  let h = '<div class="tarjeta vidrio"><h2>Cómo estudiar esta materia</h2><p class="ayuda" style="margin:6px 0 14px;font-size:14px;line-height:1.55">' + t.intro + "</p>" +
    '<div class="barra-acciones">' +
    (sig ? '<a class="btn btn-azul" href="#/teoria/' + t.id + "/" + sig.id + '">' + svg("libro") + (r.ok ? "Seguir con: " + esc(sig.titulo) : "Empezar por el tema 1") + "</a>"
         : '<span class="estado e-ok">Leíste todos los temas</span>' + (t.ejercicios ? '<a class="btn btn-azul" href="#/ejercicios/' + t.ejercicios + '">Pasar a los ejercicios</a>' : "")) +
    '<div style="flex:1;min-width:160px">' + pista(r) + "</div><b>" + pct(r) + " %</b></div></div>";
  if (LB && t.id === "t-est") h += tablaPaginasLibro();
  h += '<div class="tarjeta vidrio"><h2>Temas</h2><div class="ayuda">Tocá un tema para leerlo. Al terminarlo, marcalo como leído.</div><div class="lista-sel" style="margin-top:14px">';
  t.temas.forEach((x, n) => {
    const l = !!S.teoria[x.id], tit = x.titulo.replace(/^\d+\.\s*/, "");
    h += '<a class="item-sel tema-it' + (l ? " leido" : "") + '" href="#/teoria/' + t.id + "/" + x.id + '"><span class="check">' + (l ? "✓" : "") +
      '</span><span class="nro">' + (n + 1) + '</span><span class="t">' + esc(tit) + (cuentaLibro(x.id) ? '<div class="d">' + cuentaLibro(x.id) + " ejercicios resueltos al final</div>" : "") + '</span><span class="der">' +
      (FUERA.has(x.id) ? chipFuera + " " : "") + (l ? '<span class="estado e-ok">Leído</span>' : '<span class="estado e-gris">Sin leer</span>') + "</span></a>";
  });
  $("vista").innerHTML = h + "</div></div>";
}

/* ---------- TEORÍA: lectura de un tema ---------- */
function vTema(mid, tid) {
  const t = materia(mid); if (!t) return ir("#/");
  const n = t.temas.findIndex((x) => x.id === tid); if (n < 0) return ir("#/teoria/" + mid);
  const x = t.temas[n], l = !!S.teoria[x.id], ant = t.temas[n - 1], sig = t.temas[n + 1];
  cabecera(x.titulo.replace(/^\d+\.\s*/, ""), "Teoría · " + esc(t.titulo) + " · Tema " + (n + 1) + " de " + t.temas.length + (FUERA.has(x.id) ? " · " + chipFuera : ""),
    '<a class="btn btn-blanco" href="#/teoria/' + t.id + '">' + svg("lista") + "Todos los temas</a>");
  const urlSig = sig ? "#/teoria/" + t.id + "/" + sig.id : (t.ejercicios ? "#/ejercicios/" + t.ejercicios : "#/teoria/" + t.id);
  const txtSig = sig ? "Siguiente tema" : (t.ejercicios ? "Ir a los ejercicios" : "Volver al índice");
  let h = '<article class="tarjeta vidrio lectura"><div class="contenido">' + x.html + "</div></article>";
  h += bloqueEjerciciosLibro(x.id);
  if (V) {
    const grupos = V.temas.filter((g) => g.tema === t.id + "/" + x.id);
    if (grupos.length) {
      const ids = []; grupos.forEach((g) => g.v.forEach((v) => ids.push(v[0])));
      h += '<div class="tarjeta vidrio lectura"><div class="titulo-sec"><h2>' + svg("play") + ' Videos de este tema</h2><a class="btn btn-blanco btn-chico" style="margin-left:auto" target="_blank" rel="noopener" href="' + urlLista(ids) + '">Ver todos seguidos</a></div>' +
        grupos.map((g) => (grupos.length > 1 ? '<p class="ayuda" style="margin:14px 0 0;font-weight:600">' + esc(g.titulo) + "</p>" : "") + '<div class="videos">' + g.v.map((v, i) => tarjetaVideo(v, i === 0)).join("") + "</div>").join("") + "</div>";
    }
  }
  h += '<div class="barra-fija vidrio"><div class="resumen">Tema <b>' + (n + 1) + "</b> de " + t.temas.length + " · " +
    (l ? '<span class="estado e-ok">Leído</span>' : '<span class="estado e-gris">Sin leer</span>') + '</div><div class="der">' +
    (ant ? '<a class="btn btn-blanco" href="#/teoria/' + t.id + "/" + ant.id + '">' + svg("izq") + "Anterior</a>" : "") +
    (l ? '<button class="btn btn-blanco" data-a="leido" data-id="' + x.id + '">Marcar como no leído</button><a class="btn btn-azul" href="' + urlSig + '">' + txtSig + svg("der") + "</a>"
       : '<button class="btn btn-azul" data-a="leido-sig" data-id="' + x.id + '" data-sig="' + urlSig + '">' + svg("ok") + "Marcar como leído y seguir</button>") +
    "</div></div>";
  $("vista").innerHTML = h;
}

/* ---------- EJERCICIOS ---------- */
let filtro = { sec: "", estado: "todas", tipo: "todas", q: "", oficial: false };
const abiertas = {}, notas = {};
function vEjercicios(id, foco) {
  const s = seccion(id); if (!s) return ir("#/");
  if (filtro.sec !== id) filtro = { sec: id, estado: "todas", tipo: "todas", q: "", oficial: filtro.oficial };
  const r = avSec(s), teo = TEORIA.find((t) => t.ejercicios === id);
  cabecera("Ejercicios · " + s.titulo, (s.puntos ? "Hasta " + s.puntos + " puntos de la prueba" : "Sin puntaje propio") + " · " + r.n + " ítems · " + r.ok + " dominados · " + r.rep + " para repasar",
    '<label class="buscar">' + svg("buscar") + '<input id="busca" type="search" placeholder="Buscar en esta sección" value="' + esc(filtro.q) + '"></label>');
  const chip = (v, txt) => '<button class="chip-f' + (filtro.estado === v ? " on" : "") + '" data-a="festado" data-v="' + v + '">' + txt + "</button>";
  const seg = (v, txt) => '<button class="' + (filtro.tipo === v ? "on" : "") + '" data-a="ftipo" data-v="' + v + '">' + txt + "</button>";
  let h = '<div class="tarjeta vidrio"><p class="ayuda" style="font-size:14px;line-height:1.55">' + s.intro + "</p>" +
    '<div class="barra-acciones" style="margin-top:14px"><div class="segmento">' + seg("todas", "Todo") + seg("p", "Preguntas") + seg("r", "Problemas") + seg("o", "Opción múltiple") + "</div>" +
    '<div class="filtros">' + chip("todas", "Todas") + chip("nuevas", "Sin ver") + chip("rep", "Para repasar") + chip("ok", "Dominadas") + (C && s.puntos ? '<button class="chip-f' + (filtro.oficial ? " on" : "") + '" data-a="foficial">✓ Solo temario oficial</button>' : "") + "</div></div>" +
    '<div class="barra-acciones" style="margin-top:12px"><span class="ayuda" id="cuenta"></span>' +
    (teo ? '<a class="btn btn-blanco btn-chico" style="margin-left:auto" href="#/teoria/' + teo.id + '">' + svg("libro") + "Repasar la teoría</a>" : "") + "</div></div>" +
    '<div id="lista" style="display:flex;flex-direction:column;gap:14px"></div>';
  $("vista").innerHTML = h;
  pintarLista();
  if (foco && ITEM[foco]) {
    abiertas[foco] = true; actualizarTarjeta(foco);
    const el = $("ej-" + foco); if (el) el.scrollIntoView({ block: "center" });
  }
}
function visibles(s) {
  const q = filtro.q.trim().toLowerCase();
  return s.items.filter((i) => {
    const e = est(i.id);
    if (filtro.estado === "nuevas" && e) return false;
    if (filtro.estado === "rep" && e !== "rep") return false;
    if (filtro.estado === "ok" && e !== "ok") return false;
    if (filtro.tipo !== "todas" && i.t !== filtro.tipo) return false;
    if (filtro.oficial && !oficial(i)) return false;
    if (q) { const txt = (i.q + " " + i.a + " " + (i.ops || []).join(" ")).replace(/<[^>]+>/g, " ").toLowerCase(); if (txt.indexOf(q) < 0) return false; }
    return true;
  });
}
function pintarLista() {
  const s = seccion(filtro.sec); if (!s || !$("lista")) return;
  const v = visibles(s);
  $("cuenta").textContent = "Mostrando " + v.length + " de " + s.items.length;
  $("lista").innerHTML = v.length ? v.map(tarjeta).join("")
    : '<div class="tarjeta vidrio vacio"><div class="ico">' + svg("buscar") + "</div><b>No hay ejercicios con ese filtro</b>Probá con «Todas» o borrá la búsqueda.</div>";
}
function tarjeta(i) {
  const e = est(i.id), d = S.items[i.id] || {}, ver = !!abiertas[i.id];
  let h = '<article class="tarjeta vidrio ejercicio' + (e === "ok" ? " e-dom" : e === "rep" ? " e-rep" : "") + '" id="ej-' + i.id + '">';
  h += '<div class="chips"><span class="estado e-gris">' + i.id.toUpperCase() + '</span><span class="estado e-azul">' + TIPOS[i.t] + "</span>" + (FUERA.has(i.id) ? chipFuera : "") +
    (e === "ok" ? '<span class="estado e-ok">Dominada</span>' : e === "rep" ? '<span class="estado e-pend">Para repasar</span>' : "") + "</div>";
  h += '<div class="preg">' + i.q + "</div>";
  if (i.t === "o") {
    h += '<div class="lista-sel">';
    i.ops.forEach((o, k) => {
      let c = "item-sel opcion";
      if (ver) { if (k === i.ok) c += " correcta"; else if (k === d.r) c += " incorrecta"; }
      h += '<button class="' + c + '" data-a="op" data-id="' + i.id + '" data-k="' + k + '"><span class="check">' + LETRAS[k] + '</span><span class="t" style="font-weight:500">' + o + "</span></button>";
    });
    h += "</div>";
  }
  if (ver) h += '<div class="respuesta contenido">' + (i.t === "o" ? "<p><b>Respuesta correcta: " + LETRAS[i.ok] + ".</b></p>" : "") + i.a + "</div>";
  h += '<div class="acciones">';
  if (i.t !== "o" || ver) h += '<button class="btn ' + (ver ? "btn-blanco" : "btn-azul") + ' btn-chico" data-a="ver" data-id="' + i.id + '">' + (ver ? "Ocultar respuesta" : i.t === "r" ? "Ver solución" : "Ver respuesta") + "</button>";
  h += '<button class="btn btn-blanco btn-chico btn-verde' + (e === "ok" ? " on" : "") + '" data-a="ok" data-id="' + i.id + '">' + svg("ok") + "La sé</button>";
  h += '<button class="btn btn-blanco btn-chico btn-ambar' + (e === "rep" ? " on" : "") + '" data-a="rep" data-id="' + i.id + '">Repasar</button>';
  h += '<button class="icono" data-a="nota" data-id="' + i.id + '" title="' + (d.n ? "Ver mi nota" : "Agregar una nota") + '">' + svg("nota") + "</button>";
  if (d.n) h += '<span class="ayuda">Tiene nota</span>';
  h += "</div>";
  if (notas[i.id] || d.n) h += '<textarea class="nota-area" data-id="' + i.id + '" placeholder="Tus apuntes sobre este ejercicio">' + esc(d.n || "") + "</textarea>";
  return h + "</article>";
}
function actualizarTarjeta(id) {
  const el = $("ej-" + id); if (!el) return;
  const tmp = document.createElement("div"); tmp.innerHTML = tarjeta(ITEM[id]); el.replaceWith(tmp.firstChild);
  const s = SEC_DE[id], r = avSec(s);
  $("subtitulo").innerHTML = (s.puntos ? "Hasta " + s.puntos + " puntos de la prueba" : "Sin puntaje propio") + " · " + r.n + " ítems · " + r.ok + " dominados · " + r.rep + " para repasar";
  pintarMenu(ruta());
}
function marcar(id, e) {
  const d = S.items[id] || (S.items[id] = {}), antes = d.e || "";
  d.e = antes === e ? "" : e; d.t = new Date().toISOString();
  guardar(); actualizarTarjeta(id);
  aviso(d.e === "ok" ? "Marcada como dominada" : d.e === "rep" ? "Marcada para repasar" : "Marca quitada", () => { d.e = antes; guardar(); actualizarTarjeta(id); });
}

/* ---------- EL CONCURSO ---------- */
function vConcurso() {
  const d = diasPrueba(), E = C.estado;
  cabecera("El concurso", esc(C.puesto) + " · " + C.convocatoria);
  const paso = (cls, n, tit, sub) => '<div class="paso ' + cls + '"><div class="bola">' + (cls === "hecho" ? "✓" : n) + "</div><span>" + tit + "</span><small>" + sub + "</small></div>";
  let h = '<div class="tarjeta vidrio semana prueba-cab"><div><h2>' + svg("cal") + " Prueba de conocimientos</h2>" +
    '<p style="font-size:17px;font-weight:600;margin:8px 0 4px">' + C.prueba.texto + '</p><div class="ayuda">' + C.prueba.modalidad + " · " + C.prueba.lugar + "</div></div>" +
    '<div class="cuenta-reg"><b>' + (d > 0 ? d : "—") + "</b><span>" + textoDias(d) + "</span></div></div>";
  h += '<div class="kpis">';
  C.partes.forEach((p) => {
    const s = seccion(p.sec), t = materia(p.teoria);
    const rt = t ? avMat(t) : { n: 0, ok: 0 }, re = s ? avSec(s) : { n: 0, ok: 0 };
    h += '<div class="kpi vidrio"><div class="tit"><i style="background:' + (s ? s.color : "var(--azul)") + '"></i>' + esc(p.nombre) + '</div><div class="valor">' + p.puntos +
      ' <small style="font-size:14px;font-weight:500;color:var(--texto-2)">puntos</small></div><div class="nota">Teoría ' + pct(rt) + " % · Ejercicios " + pct(re) + " %<br>" +
      (t ? '<a href="#/teoria/' + t.id + '">Teoría</a>' : "") + (s ? ' · <a href="#/ejercicios/' + s.id + '">Ejercicios</a>' : "") + "</div></div>";
  });
  h += "</div>";
  h += '<div class="grilla-2"><div class="tarjeta vidrio"><h2>Qué llevar el día de la prueba</h2><ul class="lista-llevar">' + C.llevar.map((x) => "<li>" + x + "</li>").join("") + "</ul>" +
    '<p class="ayuda" style="margin:14px 0 8px;font-weight:600">Calculadoras permitidas (solo estas)</p><div class="filtros" style="margin-left:0">' +
    C.calculadoras.map((x) => '<span class="chip-f" style="cursor:default">' + esc(x) + "</span>").join("") + '</div><p class="ayuda" style="margin-top:10px">Cómo usarla en modo estadístico: <a href="#/teoria/t-est/te-18">Teoría → Estadística → tema 18</a>.</p></div>';
  h += '<div class="tarjeta vidrio"><h2>Estado del concurso</h2><div class="ayuda">' + E.acta + "</div>" +
    '<div class="pasos" style="margin-top:16px">' + E.pasos.map((x, i) => paso(x[0], i + 1, x[1], x[2])).join('<div class="linea"></div>') + "</div>" +
    '<div class="kpis kpis-2" style="margin-top:8px">' + kpi("var(--azul)", "Admitidos", E.admitidos, "para " + E.vacancias + " vacancia en Alto Paraná") + kpi("var(--rojo)", "No admitidos", E.noAdmitidos, "lista modificada") + "</div>" +
    '<p class="ayuda" style="margin-top:12px;line-height:1.5">' + E.texto + "</p></div></div>";
  h += '<div class="tarjeta vidrio"><h2>Temario oficial y dónde estudiarlo</h2><div class="ayuda">Cada punto del temario de las actas, con el tema de la guía que lo cubre. El tilde verde indica que ya lo leíste.</div>';
  C.temario.forEach((p) => {
    h += '<p style="font-weight:700;margin:18px 0 8px">' + esc(p.parte) + '</p><div class="lista-sel">';
    p.items.forEach((x) => {
      const [mid, tid] = x[1].split("/"), l = !!S.teoria[tid], t = materia(mid), tema = t && t.temas.find((y) => y.id === tid);
      h += '<a class="item-sel tema-it temario-it' + (l ? " leido" : "") + '" href="#/teoria/' + x[1] + '"><span class="check">' + (l ? "✓" : "") + '</span><span class="t">' + esc(x[0]) +
        '</span><span class="der"><span class="sec">' + (tema ? esc(t.titulo) + " · tema " + (t.temas.indexOf(tema) + 1) : "") + "</span></span></a>";
    });
    h += "</div>";
  });
  h += "</div>";
  h += '<div class="tarjeta vidrio"><h2>Bibliografía oficial</h2><div class="ayuda">Material gratuito indicado por la Comisión de Selección (Actas 02/2026 y 04/2026).</div><table class="tabla-simple"><tr><th>Materia</th><th>Fuente</th></tr>' +
    C.bibliografia.map((b) => "<tr><td>" + b[0] + '</td><td><a href="' + b[2] + '" target="_blank" rel="noopener">' + b[1] + "</a></td></tr>").join("") + "</table>" +
    '<p class="ayuda" style="margin-top:14px">Consultas: ' + esc(E.contacto) + ". Toda novedad se publica en <b>paraguayconcursa.gov.py</b> (ID " + C.idPortal + ").</p></div>";
  $("vista").innerHTML = h;
}

/* ---------- VIDEOS ---------- */
const V = window.VIDEOS || null;
function urlLista(ids) { return "https://www.youtube.com/watch_videos?video_ids=" + ids.join(","); }
function videosVistos() {
  if (!V) return { n: 0, ok: 0, rep: 0 };
  const ids = new Set(); V.temas.forEach((g) => g.v.forEach((v) => ids.add(v[0])));
  let ok = 0; ids.forEach((id) => { if (S.vistos[id]) ok++; });
  return { n: ids.size, ok, rep: 0 };
}
function aSeg(d) { const p = d.split(":").map(Number); return p.length === 2 ? p[0] * 60 + p[1] : 0; }
function tarjetaVideo(v, principal) {
  const [id, tit, canal, dur, nota] = v, visto = !!S.vistos[id];
  return '<div class="video' + (visto ? " visto" : "") + '"><a class="miniatura" href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener" title="Ver en YouTube">' +
    '<img loading="lazy" src="https://i.ytimg.com/vi/' + id + '/mqdefault.jpg" alt=""><span class="dur">' + dur + "</span>" + (principal ? '<span class="rec">Empezá por este</span>' : "") + "</a>" +
    '<div class="info"><a class="tit" href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener">' + esc(tit) + '</a><div class="canal">' + esc(canal) + "</div>" +
    (nota ? '<div class="nota">' + esc(nota) + "</div>" : "") +
    '<button class="btn btn-blanco btn-chico btn-verde' + (visto ? " on" : "") + '" data-a="visto" data-id="' + id + '">' + svg("ok") + (visto ? "Visto" : "Marcar como visto") + "</button></div></div>";
}
function vVideos() {
  const r = videosVistos();
  cabecera("Videos de estadística", r.n + " videos por tema del temario oficial · " + r.ok + " vistos");
  const primeros = V.temas.map((g) => g.v[0]), total = primeros.reduce((a, v) => a + aSeg(v[3]), 0);
  let h = '<div class="tarjeta vidrio"><p class="ayuda" style="font-size:14px;line-height:1.55">' + V.intro + "</p>" +
    '<div class="barra-acciones" style="margin-top:14px"><a class="btn btn-azul" target="_blank" rel="noopener" href="' + urlLista(primeros.map((v) => v[0])) + '">' + svg("play") +
    "Recorrido completo: " + primeros.length + " videos (" + Math.round(total / 60) + " min)</a>" +
    '<div style="flex:1;min-width:160px">' + pista(r) + "</div><b>" + pct(r) + ' %</b></div><p class="ayuda" style="margin-top:8px">El recorrido completo reproduce seguido el video recomendado de cada tema, en el orden del temario.</p></div>';
  h += '<div class="tarjeta vidrio"><h2>Cursos y listas completas</h2><div class="lista-sel" style="margin-top:12px">' + V.cursos.map((c) => {
    const lista = c[3] === "lista", url = lista ? "https://www.youtube.com/playlist?list=" + c[0] : "https://www.youtube.com/watch?v=" + c[0];
    return '<a class="item-sel temario-it" target="_blank" rel="noopener" href="' + url + '"><span class="check">' + svg("play") + '</span><span class="t">' + esc(c[1]) + '<div class="d">' + esc(c[2]) + "</div></span><span class=\"der\"><span class=\"sec\">" + (lista ? "Lista de reproducción" : c[3]) + "</span></span></a>";
  }).join("") + "</div></div>";
  V.temas.forEach((g, n) => {
    const [mid, tid] = g.tema.split("/"), t = materia(mid), tema = t && t.temas.find((y) => y.id === tid);
    const vist = g.v.filter((v) => S.vistos[v[0]]).length;
    h += '<div class="tarjeta vidrio"><div class="titulo-sec"><h2>' + (n + 1) + ". " + esc(g.titulo) + '</h2><span class="estado ' + (vist === g.v.length ? "e-ok" : vist ? "e-azul" : "e-gris") + '">' + vist + "/" + g.v.length + " vistos</span></div>" +
      '<div class="barra-acciones" style="margin-top:10px">' + (g.v.length > 1 ? '<a class="btn btn-blanco btn-chico" target="_blank" rel="noopener" href="' + urlLista(g.v.map((v) => v[0])) + '">' + svg("play") + "Ver todos seguidos</a>" : "") +
      (tema ? '<a class="btn btn-blanco btn-chico" href="#/teoria/' + g.tema + '">' + svg("libro") + "Leer la teoría (tema " + (t.temas.indexOf(tema) + 1) + ")</a>" : "") + "</div>" +
      '<div class="videos">' + g.v.map((v, i) => tarjetaVideo(v, i === 0)).join("") + "</div></div>";
  });
  $("vista").innerHTML = h;
}

/* ---------- EJERCICIOS DEL LIBRO (al final de cada tema de teoría) ---------- */
const LB = window.LIBRO_EJ || null;
const ejLibro = (tid) => (LB ? LB.ejercicios.filter((e) => e.tema === tid) : []);
const cuentaLibro = (tid) => ejLibro(tid).length;
function bloqueEjerciciosLibro(tid, imprimiendo) {
  const lista = ejLibro(tid);
  if (!lista.length) return "";
  const nombre = (e) => (e.libro === "G" ? "Ejercicio de la guía" : (LB.libros[e.libro] || e.libro) + " · " + e.ref + " · p. " + e.pagina);
  const deLibro = lista.filter((e) => e.libro !== "G").length;
  let h = '<section class="tarjeta vidrio lectura ejlibro-bloque"><h2>' + svg("lapiz") + " Ejercicios resueltos</h2>" +
    '<p class="ayuda" style="margin:6px 0 4px">' + (deLibro ? "Ejercicios de los libros de la bibliografía oficial (OpenStax). <b>Respuesta del libro</b>: el libro trae la respuesta y la solución coincide con ella. <b>Resuelto en la guía</b>: el libro no trae respuesta (ejercicios pares) y lo resolvimos acá. " : "") +
    "Intentá resolverlo antes de abrir la solución.</p>";
  lista.forEach((e, i) => {
    const chip = e.libro === "G" ? '<span class="estado e-azul">Ejercicio de la guía</span>' :
      e.origen === "libro" ? '<span class="estado e-ok">Respuesta del libro</span>' : '<span class="estado e-pend">Resuelto en la guía</span>';
    h += '<div class="ejlib"><div class="chips"><span class="estado e-gris">' + (i + 1) + "</span>" +
      '<span class="ejlib-ref">' + esc(nombre(e)) + "</span>" + chip + "</div>" +
      '<div class="contenido">' + e.enunciado + "</div>" +
      (imprimiendo ? '<div class="contenido ejlib-sol"><p><b>Solución</b></p>' + e.solucion + "</div>"
                   : '<details><summary>Ver solución</summary><div class="contenido ejlib-sol">' + e.solucion + "</div></details>") + "</div>";
  });
  if (deLibro) h += '<p class="ayuda" style="margin-top:12px">Fuente de los enunciados: ' + LB.fuente + "</p>";
  return h + "</section>";
}
function tablaPaginasLibro() {
  let h = '<div class="tarjeta vidrio"><h2>Dónde está cada tema en los libros de la bibliografía</h2><div class="ayuda">' + LB.notaPaginas + '</div><table class="tabla-simple"><tr><th>Tema del temario</th><th>Libro A: teoría</th><th>Libro A: ejercicios</th><th>Libro B</th><th>En la guía</th></tr>';
  LB.paginas.forEach((r) => {
    h += "<tr><td>" + esc(r[0]) + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + '</td><td><a href="#/teoria/t-est/' + r[4] + '">Tema ' + r[4].replace("te-", "").replace(/^0/, "") + "</a></td></tr>";
  });
  return h + "</table></div>";
}

/* ---------- SIMULACRO ---------- */
let sim = null;
let simCfg = { secs: GUIA.filter((s) => s.puntos).map((s) => s.id), n: 15, oficial: !!C };
function vSimulacro() {
  if (!sim) return simConfig();
  if (!sim.fin) return simCorriendo();
  simResultado();
}
function simConfig() {
  cabecera("Simulacro", "Preguntas de opción múltiple al azar, como en la prueba");
  let h = '<div class="tarjeta vidrio"><h2>Armá tu simulacro</h2><div class="ayuda">Elegí las materias y la cantidad de preguntas. Al corregir, cada pregunta queda marcada como dominada o para repasar.</div>' +
    '<p class="ayuda" style="margin:18px 0 8px;font-weight:600">Materias</p><div class="filtros" style="margin-left:0">';
  GUIA.forEach((s) => {
    const n = s.items.filter((i) => i.t === "o" && (!simCfg.oficial || oficial(i))).length;
    h += '<button class="chip-f' + (simCfg.secs.includes(s.id) ? " on" : "") + '" data-a="simsec" data-id="' + s.id + '">' + esc(s.titulo) + " (" + n + ")</button>";
  });
  h += "</div>" + (C ? '<label class="interruptor' + (simCfg.oficial ? " on" : "") + '" data-a="simoficial" style="margin-top:16px"><i></i>Solo preguntas del temario oficial</label>' : "") +
    '<p class="ayuda" style="margin:18px 0 8px;font-weight:600">Cantidad de preguntas</p><div class="segmento">';
  [10, 15, 20, 30].forEach((n) => { h += '<button class="' + (simCfg.n === n ? "on" : "") + '" data-a="simn" data-v="' + n + '">' + n + "</button>"; });
  h += '</div><div style="margin-top:22px"><button class="btn btn-azul btn-grande" data-a="simstart">' + svg("reloj") + "Empezar simulacro</button></div></div>";
  if (S.simulacros.length) {
    h += '<div class="tarjeta vidrio"><h2>Tus últimos simulacros</h2>' + tablaSims(5) + "</div>";
  }
  $("vista").innerHTML = h;
}
function simCorriendo() {
  const resp = Object.keys(sim.resp).length;
  cabecera("Simulacro en curso", sim.items.length + " preguntas · respondé todas y corregí al final");
  let h = "";
  sim.items.forEach((i, n) => {
    h += '<article class="tarjeta vidrio ejercicio"><div class="chips"><span class="estado e-azul">' + (n + 1) + " / " + sim.items.length + '</span><span class="estado e-gris">' + esc(SEC_DE[i.id].titulo) + '</span></div><div class="preg">' + i.q + '</div><div class="lista-sel">';
    i.ops.forEach((o, k) => { h += '<button class="item-sel opcion' + (sim.resp[i.id] === k ? " elegida" : "") + '" data-a="simop" data-id="' + i.id + '" data-k="' + k + '"><span class="check">' + LETRAS[k] + '</span><span class="t" style="font-weight:500">' + o + "</span></button>"; });
    h += "</div></article>";
  });
  h += '<div class="barra-fija vidrio"><div class="resumen" id="simCuenta">Respondidas <b>' + resp + "</b> de " + sim.items.length + '</div><div class="der">' +
    '<button class="btn btn-blanco" data-a="simcancel">Cancelar</button><button class="btn btn-azul" data-a="simfin">' + svg("ok") + "Corregir</button></div></div>";
  $("vista").innerHTML = h;
}
function simResultado() {
  const n = sim.items.length, sinR = sim.items.filter((i) => sim.resp[i.id] === undefined).length, p = Math.round((100 * sim.ok) / n);
  cabecera("Resultado del simulacro", p >= 60 ? "Superaste el 60 % mínimo de aprobación" : "Todavía por debajo del 60 % mínimo: repasá las incorrectas");
  let h = '<div class="kpis">' + kpi(p >= 60 ? "var(--verde)" : "var(--rojo)", "Resultado", p + " %", sim.ok + " de " + n + " correctas") +
    kpi("var(--verde)", "Correctas", sim.ok, "Quedaron como dominadas") + kpi("var(--rojo)", "Incorrectas", n - sim.ok - sinR, "Quedaron para repasar") +
    kpi("var(--ambar)", "Sin responder", sinR, "También quedaron para repasar") + "</div>";
  sim.items.forEach((i, k) => {
    const r = sim.resp[i.id], bien = r === i.ok;
    h += '<article class="tarjeta vidrio ejercicio ' + (bien ? "e-dom" : "e-rep") + '"><div class="chips"><span class="estado e-gris">' + (k + 1) + "</span>" +
      (bien ? '<span class="estado e-ok">Correcta</span>' : r === undefined ? '<span class="estado e-pend">Sin responder</span>' : '<span class="estado e-no">Incorrecta</span>') +
      '</div><div class="preg">' + i.q + '</div><div class="lista-sel">';
    i.ops.forEach((o, j) => { h += '<div class="item-sel opcion' + (j === i.ok ? " correcta" : j === r ? " incorrecta" : "") + '" style="cursor:default"><span class="check">' + LETRAS[j] + '</span><span class="t" style="font-weight:500">' + o + "</span></div>"; });
    h += '</div><div class="respuesta contenido">' + i.a + "</div></article>";
  });
  h += '<div class="barra-fija vidrio"><div class="resumen">Resultado: <b>' + p + ' %</b></div><div class="der"><a class="btn btn-blanco" href="#/progreso">Ver mi progreso</a><button class="btn btn-azul" data-a="simnew">Otro simulacro</button></div></div>';
  $("vista").innerHTML = h;
}
function simEmpezar() {
  const pool = [];
  GUIA.forEach((s) => { if (simCfg.secs.includes(s.id)) s.items.forEach((i) => { if (i.t === "o" && (!simCfg.oficial || oficial(i))) pool.push(i); }); });
  if (!pool.length) return aviso("Elegí al menos una materia");
  for (let k = pool.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [pool[k], pool[j]] = [pool[j], pool[k]]; }
  sim = { items: pool.slice(0, simCfg.n), resp: {}, secs: simCfg.secs.slice(), fin: false };
  render(); window.scrollTo(0, 0);
}
function simCorregir() {
  const falta = sim.items.filter((i) => sim.resp[i.id] === undefined).length;
  if (falta && !confirm("Quedan " + falta + " preguntas sin responder. ¿Corregir igual?")) return;
  sim.ok = 0;
  sim.items.forEach((i) => {
    const bien = sim.resp[i.id] === i.ok; if (bien) sim.ok++;
    const d = S.items[i.id] || (S.items[i.id] = {}); d.e = bien ? "ok" : "rep"; d.t = new Date().toISOString();
  });
  sim.fin = true;
  S.simulacros.push({ fecha: new Date().toISOString(), secciones: sim.secs, total: sim.items.length, ok: sim.ok });
  guardar(); render(); window.scrollTo(0, 0);
}
function tablaSims(max) {
  const lista = S.simulacros.slice().reverse().slice(0, max || 999);
  let h = "<table><thead><tr><th>Fecha</th><th>Materias</th><th>Correctas</th><th>Resultado</th></tr></thead><tbody>";
  lista.forEach((x) => {
    const p = Math.round((100 * x.ok) / x.total);
    h += "<tr><td>" + fecha(x.fecha) + "</td><td class=\"sec\">" + esc((x.secciones || []).map((id) => (seccion(id) || { titulo: id }).titulo).join(", ")) +
      "</td><td>" + x.ok + " / " + x.total + '</td><td><span class="estado ' + (p >= 60 ? "e-ok" : "e-no") + '">' + p + " %</span></td></tr>";
  });
  return h + "</tbody></table>";
}
function fecha(iso) { try { return new Date(iso).toLocaleString("es-PY", { dateStyle: "medium", timeStyle: "short" }); } catch (e) { return iso; } }

/* ---------- MI PROGRESO ---------- */
function vProgreso() {
  const teo = total(TEORIA, avMat), ej = total(GUIA, avSec);
  const prom = S.simulacros.length ? Math.round(S.simulacros.reduce((a, x) => a + (100 * x.ok) / x.total, 0) / S.simulacros.length) : null;
  cabecera("Mi progreso", S.actualizado ? "Última actualización: " + fecha(S.actualizado) : "Todavía no marcaste nada");
  let h = '<div class="kpis">' + kpi("var(--azul)", "Temas leídos", teo.ok + " / " + teo.n, pct(teo) + " % de la teoría") +
    kpi("var(--verde)", "Ejercicios dominados", ej.ok + " / " + ej.n, pct(ej) + " % de los ejercicios") +
    kpi("var(--ambar)", "Para repasar", ej.rep, "Ejercicios marcados") +
    kpi("var(--rojo)", "Simulacros", S.simulacros.length, prom === null ? "Ninguno todavía" : "Promedio " + prom + " %") + "</div>";
  h += '<div class="tarjeta vidrio"><h2>Avance por materia</h2><table><thead><tr><th>Materia</th><th>Parte</th><th style="width:34%">Avance</th><th>Hecho</th><th>Estado</th></tr></thead><tbody>';
  const fila = (href, tit, parte, r, unidad) => {
    const e = r.ok === r.n ? '<span class="estado e-ok">Completo</span>' : r.ok || r.rep ? '<span class="estado e-azul">En curso</span>' : '<span class="estado e-gris">Sin empezar</span>';
    return '<tr><td><a href="' + href + '" style="color:var(--texto);font-weight:600;text-decoration:none">' + esc(tit) + '</a></td><td class="sec">' + parte + "</td><td>" + pista(r) + "</td><td>" + r.ok + " / " + r.n + " " + unidad + "</td><td>" + e + "</td></tr>";
  };
  TEORIA.forEach((t) => { h += fila("#/teoria/" + t.id, t.titulo, "Teoría", avMat(t), "leídos"); });
  GUIA.forEach((s) => { h += fila("#/ejercicios/" + s.id, s.titulo, "Ejercicios", avSec(s), "dominados"); });
  h += "</tbody></table></div>";
  const rep = Object.values(ITEM).filter((i) => est(i.id) === "rep");
  h += '<div class="tarjeta vidrio"><h2>Para repasar</h2><div class="ayuda">Tocá uno para abrirlo con la respuesta.</div>' +
    (rep.length ? '<div class="filtros" style="margin:12px 0 0">' + rep.map((i) => '<a class="chip-f" style="text-decoration:none" href="#/ejercicios/' + SEC_DE[i.id].id + "/" + i.id + '">' + i.id.toUpperCase() + "</a>").join("") + "</div>"
                : '<p class="ayuda" style="margin-top:10px">No tenés ejercicios marcados para repasar.</p>') + "</div>";
  if (S.simulacros.length) h += '<div class="tarjeta vidrio"><h2>Simulacros</h2>' + tablaSims() + "</div>";
  h += tarjetaSync();
  h += '<div class="tarjeta vidrio"><h2>Copia de seguridad</h2><div class="ayuda">' +
    (modo === "nube" ? "Tu avance se guarda en tu Google Drive y en este equipo. Igual podés descargar una copia de respaldo." :
     modo === "archivo" ? "Tu avance se guarda en <b>progreso.json</b>, en la carpeta de la guía, y también en este navegador." :
     "Tu avance se guarda en este navegador. Si estudiás en otra computadora o celular, descargá una copia acá y restaurala allá.") +
    '</div><div class="barra-acciones" style="margin-top:14px"><button class="btn btn-blanco" data-a="exportar">' + svg("bajar") + "Descargar copia</button>" +
    '<button class="btn btn-blanco" data-a="importar">' + svg("subir") + 'Restaurar desde una copia</button><button class="btn btn-rojo" data-a="borrar" style="margin-left:auto">Borrar todo el progreso</button></div></div>';
  $("vista").innerHTML = h;
}

/* ---------- SINCRONIZACIÓN (interfaz) ---------- */
function enlaceSync() {
  const datos = btoa(unescape(encodeURIComponent(JSON.stringify({ u: nube.url, c: nube.codigo })))).replace(/=+$/, "");
  return location.origin + location.pathname + "#/conectar/" + datos;
}
function tarjetaSync() {
  let h = '<div class="tarjeta vidrio" id="sync"><h2>Sincronización entre equipos</h2>';
  if (nube) {
    const est = { ok: '<span class="estado e-ok">Sincronizado</span>', subiendo: '<span class="estado e-azul">Guardando…</span>',
      "sin-conexion": '<span class="estado e-pend">Sin conexión</span>', "error-codigo": '<span class="estado e-no">Código no válido</span>' }[estadoNube] || '<span class="estado e-pend">Sin sincronizar</span>';
    h += '<div class="ayuda" style="font-size:14px;line-height:1.55">Este equipo guarda tu avance en tu <b>Google Drive</b> (archivo <i>guia-ande-progreso.json</i>). Lo que marques acá aparece en tus otros equipos al abrir la guía o al volver a la pestaña.</div>' +
      '<div class="barra-acciones" style="margin-top:12px">' + est + '<span class="ayuda">' + (ultimaSync ? "Última sincronización: " + ultimaSync.toLocaleTimeString("es-PY", { hour: "2-digit", minute: "2-digit" }) : "") + "</span></div>" +
      '<div class="barra-acciones" style="margin-top:14px"><button class="btn btn-azul" data-a="syncahora">Sincronizar ahora</button>' +
      '<button class="btn btn-blanco" data-a="synclink">Copiar enlace para otro equipo</button>' +
      '<button class="btn btn-blanco" data-a="syncoff" style="margin-left:auto">Desconectar este equipo</button></div>' +
      '<p class="ayuda" style="margin-top:12px">Para sumar otro equipo (celular, tablet): tocá <b>Copiar enlace para otro equipo</b>, mandátelo por WhatsApp o correo y abrilo en ese equipo. El enlace lleva tu código: no lo compartas con nadie.</p>';
  } else {
    h += '<div class="ayuda" style="font-size:14px;line-height:1.55">Conectá la guía a tu <b>Google Drive</b> para tener el mismo avance en el celular, la tablet y la computadora. Necesitás la <b>URL de tu aplicación web</b> de Google Apps Script y tu <b>código de sincronización</b> (están en la carpeta <i>sincronizacion</i> de tu computadora, archivo <i>LEEME.txt</i>).</div>' +
      '<div class="dos" style="margin-top:14px"><div class="campo"><label for="syncUrl">URL de la aplicación web (termina en /exec)</label><input id="syncUrl" type="url" inputmode="url" autocomplete="off" placeholder="https://script.google.com/macros/s/…/exec"></div>' +
      '<div class="campo"><label for="syncCod">Código de sincronización</label><input id="syncCod" type="password" autocomplete="off" placeholder="Código"></div></div>' +
      '<div class="barra-acciones" style="margin-top:14px"><button class="btn btn-azul" data-a="syncon">Conectar</button><span class="ayuda" id="syncMsg"></span></div>' +
      '<p class="ayuda" style="margin-top:12px">Si ya lo activaste en otro equipo, es más fácil abrir acá el <b>enlace para otro equipo</b> que se copia desde ese equipo.</p>';
  }
  return h + "</div>";
}
async function vConectar(dato) {
  cabecera("Conectar este equipo", "Sincronización con Google Drive");
  $("vista").innerHTML = '<div class="tarjeta vidrio"><h2>Conectando con tu Google Drive…</h2><div class="ayuda" id="conMsg">Un momento.</div></div>';
  let cfg = null;
  try { cfg = JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(dato || ""))))); } catch (e) {}
  if (!cfg || !cfg.u || !cfg.c) { $("conMsg").textContent = "El enlace no es válido o está incompleto. Copialo de nuevo desde el otro equipo."; return; }
  try {
    await conectarNube(cfg.u, cfg.c);
    history.replaceState(null, "", location.pathname + "#/progreso");
    aviso("Este equipo quedó sincronizado"); render();
  } catch (e) {
    $("conMsg").textContent = e.message === "codigo" ? "El código no es válido." : "No se pudo conectar. Revisá la conexión a internet y probá otra vez.";
  }
}

/* ---------- impresión de la teoría ---------- */
function imprimir(mid) {
  const t = materia(mid); if (!t) return;
  $("imprimir").innerHTML = t.temas.map((x, n) => "<section>" + (n === 0 ? "<h1>Teoría · " + esc(t.titulo) + "</h1>" : "") + "<h3>" + esc(x.titulo) + '</h3><div class="contenido">' + x.html + "</div>" + bloqueEjerciciosLibro(x.id, true) + "</section>").join("");
  window.print();
}

/* ---------- eventos ---------- */
document.addEventListener("click", (ev) => {
  const b = ev.target.closest("[data-a]"); if (!b) return;
  const a = b.dataset.a, id = b.dataset.id;
  switch (a) {
    case "leido":
      if (S.teoria[id]) delete S.teoria[id]; else S.teoria[id] = new Date().toISOString();
      guardar(); render(); break;
    case "leido-sig":
      S.teoria[id] = new Date().toISOString(); guardar();
      aviso("Tema marcado como leído", () => { delete S.teoria[id]; guardar(); render(); });
      ir(b.dataset.sig); window.scrollTo(0, 0); break;
    case "imprimir": imprimir(id); break;
    case "visto": {
      if (S.vistos[id]) delete S.vistos[id]; else S.vistos[id] = new Date().toISOString();
      guardar(); const y = window.scrollY; render(); window.scrollTo(0, y); break;
    }
    case "ver": abiertas[id] = !abiertas[id]; actualizarTarjeta(id); break;
    case "ok": case "rep": marcar(id, a); break;
    case "nota": notas[id] = true; actualizarTarjeta(id); { const t = document.querySelector('textarea.nota-area[data-id="' + id + '"]'); if (t) t.focus(); } break;
    case "op": {
      const i = ITEM[id], k = +b.dataset.k, d = S.items[id] || (S.items[id] = {});
      d.r = k; d.e = k === i.ok ? "ok" : "rep"; d.t = new Date().toISOString();
      abiertas[id] = true; guardar(); actualizarTarjeta(id);
      aviso(k === i.ok ? "¡Correcta! Quedó como dominada" : "Incorrecta: quedó para repasar"); break;
    }
    case "festado": filtro.estado = b.dataset.v; vEjercicios(filtro.sec); break;
    case "ftipo": filtro.tipo = b.dataset.v; vEjercicios(filtro.sec); break;
    case "foficial": filtro.oficial = !filtro.oficial; vEjercicios(filtro.sec); break;
    case "simoficial": simCfg.oficial = !simCfg.oficial; simConfig(); break;
    case "simsec": simCfg.secs = simCfg.secs.includes(id) ? simCfg.secs.filter((x) => x !== id) : simCfg.secs.concat(id); simConfig(); break;
    case "simn": simCfg.n = +b.dataset.v; simConfig(); break;
    case "simstart": simEmpezar(); break;
    case "simop":
      sim.resp[id] = +b.dataset.k;
      b.parentNode.querySelectorAll(".opcion").forEach((x) => x.classList.toggle("elegida", x === b));
      $("simCuenta").innerHTML = "Respondidas <b>" + Object.keys(sim.resp).length + "</b> de " + sim.items.length; break;
    case "simfin": simCorregir(); break;
    case "simcancel": if (confirm("¿Cancelar el simulacro? No se guarda nada.")) { sim = null; render(); } break;
    case "simnew": sim = null; render(); window.scrollTo(0, 0); break;
    case "exportar": {
      const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }), u = URL.createObjectURL(blob), l = document.createElement("a");
      l.href = u; l.download = "guia-ande-progreso-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(l); l.click(); l.remove(); URL.revokeObjectURL(u); aviso("Copia descargada"); break;
    }
    case "importar": $("archivoCopia").click(); break;
    case "syncon": {
      const msg = $("syncMsg"); msg.textContent = "Conectando…";
      conectarNube($("syncUrl").value, $("syncCod").value)
        .then(() => { aviso("Sincronización activada"); render(); })
        .catch((e) => { msg.textContent = e.message === "url" ? "La URL debe ser la de tu aplicación web de Google (https://script.google.com/…/exec)." :
          e.message === "codigo" ? "El código no es válido." : "No se pudo conectar. Revisá la URL y tu conexión."; });
      break;
    }
    case "syncahora": (pendienteLocal() ? subir() : traerNube()).then(() => { if (ruta()[0] === "progreso") render(); }); break;
    case "synclink": {
      const url = enlaceSync();
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => aviso("Enlace copiado: abrilo en el otro equipo"))
        .catch(() => { prompt("Copiá este enlace y abrilo en el otro equipo:", url); });
      break;
    }
    case "syncoff":
      if (confirm("Este equipo deja de sincronizar. Tu avance queda guardado acá y en Google Drive. ¿Continuar?")) { desconectarNube(); render(); aviso("Sincronización desactivada en este equipo"); }
      break;
    case "borrar":
      if (confirm("Se borran todas las marcas, notas, temas leídos y simulacros. No se puede deshacer. ¿Continuar?")) {
        S = { items: {}, simulacros: [], teoria: {}, vistos: {}, actualizado: null }; guardar(); render(); aviso("Progreso borrado");
      } break;
    case "letra+": prefs.letra = Math.min(2, (prefs.letra || 0) + 1); guardarPrefs(); break;
    case "letra-": prefs.letra = Math.max(0, (prefs.letra || 0) - 1); guardarPrefs(); break;
    case "tema": prefs.oscuro = !prefs.oscuro; guardarPrefs(); break;
  }
});
$("avisoBtn").addEventListener("click", () => { if (deshacer) { deshacer(); deshacer = null; } $("aviso").classList.remove("ver"); });
document.addEventListener("input", (ev) => {
  const t = ev.target;
  if (t.id === "busca") { filtro.q = t.value; pintarLista(); }
  else if (t.classList.contains("nota-area")) { const d = S.items[t.dataset.id] || (S.items[t.dataset.id] = {}); d.n = t.value; d.t = new Date().toISOString(); guardar(); }
});
$("archivoCopia").addEventListener("change", (ev) => {
  const f = ev.target.files[0]; if (!f) return;
  const fr = new FileReader();
  fr.onload = () => {
    try { const d = normalizar(JSON.parse(fr.result)); if (!d) throw 0; S = d; guardar(); render(); aviso("Progreso restaurado desde la copia"); }
    catch (e) { aviso("Ese archivo no es una copia válida de la guía"); }
    ev.target.value = "";
  };
  fr.readAsText(f);
});
$("menuBtn").addEventListener("click", () => {
  const ab = $("lateral").classList.toggle("abierta");
  $("menuBtn").setAttribute("aria-expanded", ab); $("menuBtn").textContent = ab ? "Cerrar" : "Menú";
});
window.addEventListener("hashchange", () => {
  $("lateral").classList.remove("abierta"); $("menuBtn").setAttribute("aria-expanded", "false"); $("menuBtn").textContent = "Menú";
  render();
});

cargar().then(() => { pintarGuardado(); render(); });
})();
