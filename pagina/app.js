/* Cimiento · Análisis y Diseño I — motor de la página.
   Sin dependencias. Los datos vienen de datos/*.js (TEMAS) y datos/resumen.js (RESUMEN). */
'use strict';

/* ===== Utilidades ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sinTags = s => String(s).replace(/<[^>]+>/g, '');
const norm = s => sinTags(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = x => Math.round(100 * x);
const dos = n => String(n).padStart(2, '0');
const corto = (s, n = 70) => { s = sinTags(s); return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s; };
const plural = (n, s, p) => n + ' ' + (n === 1 ? s : (p || s + 's'));

/* ===== Datos ===== */
TEMAS.sort((a, b) => a.n - b.n);
const TI = {}, LI = {}, QI = {}, QB = [], CARDS = [], LECS = [], DES = [], DI = {}, CASOS = [], KI = {};
TEMAS.forEach(t => {
  TI[t.id] = t;
  t.lecciones.forEach((l, i) => {
    l.tema = t.id; l.i = i; LI[l.id] = l; LECS.push(l);
    (l.chk || []).forEach(q => { q.tema = t.id; q.l = l.id; q.chk = 1; QI[q.id] = q; });
  });
  t.preguntas.forEach(q => { q.tema = t.id; QI[q.id] = q; QB.push(q); });
  /* El 4.º elemento opcional es el frente anterior: conserva el progreso guardado si se cambia el frente. */
  t.tarjetas.forEach(([f, d, l, idv]) => CARDS.push({ id: t.id + ':' + norm(idv || f), f, d, l, tema: t.id }));
  t.desarrollo = t.desarrollo || []; t.casos = t.casos || [];
  t.desarrollo.forEach((d, i) => { d.tema = t.id; d.i = i; DI[d.id] = d; DES.push(d); });
  t.casos.forEach(k => {
    k.tema = t.id; KI[k.id] = k; CASOS.push(k);
    k.preguntas.forEach(q => { q.tema = t.id; q.caso = k.id; if (!q.l) q.l = k.l; QI[q.id] = q; QB.push(q); });
  });
  /* banco del tema = preguntas sueltas + preguntas de los casos */
  t.banco = t.preguntas.concat(...t.casos.map(k => k.preguntas));
});
/* Lo que entra en el repaso espaciado: el banco más los controles de lectura (esos se responden en la lección
   y después vuelven en «Para repasar hoy» como cualquier otra pregunta). QLR: preguntas de cada lección. */
const QREP = QB.concat(LECS.flatMap(l => l.chk || [])), QLR = {};
QREP.forEach(q => { if (q.l) (QLR[q.l] = QLR[q.l] || []).push(q); });
/* Pares de «¿En qué se diferencian?» (datos/diferencias.js), en el orden de los temas */
const DFI = {};
DIFS.sort((a, b) => (TI[a.tema] ? TI[a.tema].n : 99) - (TI[b.tema] ? TI[b.tema].n : 99)).forEach(p => { DFI[p.id] = p; });
const TIPO = { s: 'Opción única', vf: '¿Por qué?', caso: 'Caso práctico', m: 'Varias correctas', ord: 'Ordenar', par: 'Unir', img: 'Imagen', comp: 'Completar' };
const DIF = { 1: 'Recordar', 2: 'Comprender', 3: 'Aplicar' };
/* Unidades de la planificación 2026. UML (U4) no entra; U5 todavía no tiene material. */
const UNIDADES = [
  { n: 1, t: 'Paradigmas de desarrollo de sistemas', m: 'Abril', temas: ['tgs', 'mod', 'agi', 'oo'] },
  { n: 2, t: 'Ingeniería de requerimientos', m: 'Abril y mayo', temas: ['ir'] },
  { n: 3, t: 'Diseño estructurado', m: 'Mayo y junio', temas: ['dfd'] },
  { n: 4, t: 'Diseño orientado a objetos con UML', m: 'Agosto a octubre', temas: [], nota: 'No entra: la cátedra confirmó que UML queda afuera.' },
  { n: 5, t: 'Principios y patrones de diseño', m: 'Octubre', temas: ['pat'] },
  { n: 0, t: 'Complementario', m: 'No figura en el programa', temas: ['cal'] },
];
const unidadDe = tid => UNIDADES.find(u => u.temas.includes(tid));

/* ===== Guardado ===== */
const KEY = 'ayd1-v1';
/* cp: intentos de cada checkpoint · rk: vigencia de los rangos altos y tope después de bajar · cur: examen de checkpoint en curso
   dif: repaso de «¿En qué se diferencian?» · pensar: en Practicar, las opciones aparecen después de pensar la respuesta */
const nuevo = () => ({ v: 1, lec: {}, q: {}, card: {}, des: {}, dif: {}, exa: {}, tot: { q: 0, ok: 0 }, ult: null, tema: 'plano', reloj: true, pensar: false, cp: {}, rk: { vig: 0, tope: null }, cur: null });
function cargar() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return Object.assign(nuevo(), s); } catch (e) { } return nuevo(); }
let SAVE = cargar();
function guardar() { try { localStorage.setItem(KEY, JSON.stringify(SAVE)); } catch (e) { } }
/* Repetición espaciada: cada acierto sube una caja y aleja el próximo repaso; un error la baja a 0 (repasar ya).
   Un acierto con pista no sube de caja: la pregunta vuelve pronto. */
const DIA = 864e5, INTERV = [0, 1, 3, 7, 15], CAJA_MAX = 4;
const vence = r => (r.t || 0) + INTERV[Math.min(r.b || 0, CAJA_MAX)] * DIA;
const finDeHoy = () => { const d = new Date(); d.setHours(23, 59, 59, 999); return +d; };
const tocaHoy = r => !!r && vence(r) <= finDeHoy();
function registrar(it, ok, conPista) {
  const r = SAVE.q[it.id] || (SAVE.q[it.id] = { b: 0, n: 0, ok: 0 });
  r.n++; r.ok = ok ? 1 : 0; r.b = !ok ? 0 : conPista ? r.b : Math.min(CAJA_MAX, r.b + 1); r.t = Date.now(); delete r.ad;
  SAVE.tot.q++; if (ok) SAVE.tot.ok++;
  guardar();
}
/* «La adiviné»: el acierto fue de casualidad. Queda para repasar ya y no cuenta como dominada hasta acertarla de nuevo. */
function adivinada(it) {
  const r = SAVE.q[it.id]; if (!r || !r.ok || r.ad) return;
  r.ad = 1; r.b = 0; SAVE.tot.ok = Math.max(0, SAVE.tot.ok - 1); guardar();
}
const domina = id => { const r = SAVE.q[id]; return !!(r && r.ok && !r.ad); };
function marcarLeida(id) { if (!SAVE.lec[id]) { SAVE.lec[id] = Date.now(); guardar(); } }
const pendQ = () => QREP.filter(q => tocaHoy(SAVE.q[q.id])).sort((a, b) => vence(SAVE.q[a.id]) - vence(SAVE.q[b.id]));
const pendC = () => CARDS.filter(c => tocaHoy(SAVE.card[c.id]));
/* Desarrollo con repaso espaciado. Cada vez que la escribís de nuevo y marcás los puntos clave, si pusiste al menos
   el 60 % sube una caja (vuelve en 3, 7, 15 o 30 días); si no, queda para repasar ya. Las hechas antes de esto no tienen
   caja: se deduce de los puntos que marcaste. Nada se bloquea: cualquiera se puede escribir de nuevo cuando quieras. */
const DES_INT = [0, 3, 7, 15, 30];
const desFrac = (d, r = SAVE.des[d.id]) => r && r.v ? (r.k || []).length / d.k.length : 0;
const desCaja = (d, r = SAVE.des[d.id]) => r.b != null ? r.b : desFrac(d, r) >= 0.6 ? 1 : 0;
const desVence = d => { const r = SAVE.des[d.id]; return (r.t || 0) + DES_INT[Math.min(desCaja(d, r), 4)] * DIA; };
function desMarcar(d, r) { r.b = desFrac(d, r) >= 0.6 ? Math.min(4, (r.b0 || 0) + 1) : 0; }
const pendD = () => DES.filter(d => desHecha(d) && desVence(d) <= finDeHoy()).sort((a, b) => desVence(a) - desVence(b));
/* «¿En qué se diferencian?»: mismo esquema de cajas que las preguntas */
const pendF = () => DIFS.filter(p => tocaHoy(SAVE.dif[p.id])).sort((a, b) => vence(SAVE.dif[a.id]) - vence(SAVE.dif[b.id]));
/* Todo lo que toca hoy, en una frase: «5 preguntas, 2 tarjetas y 1 de desarrollo» */
const yJunta = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
function hoyCuenta() {
  const n = { q: pendQ().length, c: pendC().length, d: pendD().length, f: pendF().length };
  n.total = n.q + n.c + n.d + n.f;
  n.txt = yJunta([n.q ? plural(n.q, 'pregunta') : '', n.c ? plural(n.c, 'tarjeta') : '', n.d ? n.d + ' de desarrollo' : '', n.f ? plural(n.f, 'diferencia') : ''].filter(Boolean));
  return n;
}

/* ===== Progreso ===== */
/* Desarrollo: cuenta como hecha cuando viste la respuesta modelo; vale lo que marcaste de los puntos clave. */
const desHecha = d => !!(SAVE.des[d.id] && SAVE.des[d.id].v);
const desValor = d => { const r = SAVE.des[d.id]; return r && r.v ? Math.max(0.25, (r.k || []).length / d.k.length) : 0; };
function stats(tid) {
  const t = TI[tid], L = t.lecciones.length, lr = t.lecciones.filter(l => SAVE.lec[l.id]).length;
  const P = t.banco, resp = P.filter(q => SAVE.q[q.id]).length, dom = P.filter(q => domina(q.id)).length;
  const C = CARDS.filter(c => c.tema === tid), cs = C.filter(c => SAVE.card[c.id] && SAVE.card[c.id].b > 0).length;
  const D = t.desarrollo, dh = D.filter(desHecha).length, dv = D.reduce((s, d) => s + desValor(d), 0);
  const fr = (a, b) => b ? a / b : 0;
  const comp = D.length
    ? 0.35 * fr(lr, L) + 0.35 * fr(dom, P.length) + 0.15 * fr(cs, C.length) + 0.15 * fr(dv, D.length)
    : 0.4 * fr(lr, L) + 0.4 * fr(dom, P.length) + 0.2 * fr(cs, C.length);
  const dominio = resp ? dom / resp : null;
  let estado = ['En curso', ''];
  if (!lr && !resp && !cs && !dh) estado = ['Sin empezar', 'no'];
  else if (resp >= 5 && dominio < 0.6) estado = ['Repasar', 'rep'];
  else if (comp >= 0.85) estado = ['Dominado', ''];
  return { L, lr, P: P.length, resp, dom, C: C.length, cs, D: D.length, dh, comp, dominio, peso: L * 3 + P.length + C.length / 2 + D.length * 2, estado };
}
function total() {
  let s = 0, w = 0;
  TEMAS.forEach(t => { const x = stats(t.id); s += x.comp * x.peso; w += x.peso; });
  return w ? s / w : 0;
}
const errores = () => Object.keys(SAVE.q).filter(id => QI[id] && SAVE.q[id].ok === 0).map(id => QI[id]);
/* Acierto por lección (banco + control): para «Lecciones para releer» y «Practicar esta lección» */
function aciertoLec(lid) {
  const P = QLR[lid] || [], R = P.filter(q => SAVE.q[q.id]);
  return { n: P.length, resp: R.length, dom: R.filter(q => domina(q.id)).length };
}
/* Lecciones flojas de un tema: con 4 respuestas o más y menos del 60 % bien. Las peores primero, hasta 3. */
const lecFlojas = tid => TI[tid].lecciones.map(l => Object.assign({ l }, aciertoLec(l.id)))
  .filter(x => x.resp >= 4 && x.dom / x.resp < 0.6).sort((a, b) => a.dom / a.resp - b.dom / b.resp).slice(0, 3);
function flojo() {
  let peor = null;
  TEMAS.forEach(t => { const x = stats(t.id); if (x.resp >= 5 && (!peor || x.dominio < peor.d)) peor = { t, d: x.dominio }; });
  return peor && peor.d < 0.85 ? peor.t : null;
}
function seguir() {
  if (SAVE.ult && LI[SAVE.ult] && !SAVE.lec[SAVE.ult]) return LI[SAVE.ult];
  const desde = SAVE.ult && LI[SAVE.ult] ? LECS.indexOf(LI[SAVE.ult]) : 0;
  for (let k = 0; k < LECS.length; k++) { const l = LECS[(desde + k) % LECS.length]; if (!SAVE.lec[l.id]) return l; }
  return null;
}

/* ===== Ruta y rangos =====
   La materia en 8 checkpoints; aprobar el examen de cada uno da un rango. Reglas completas: 00_PLAN_ROADMAP_RANGOS.md.
   El rango no se guarda: son los checkpoints aprobados seguidos desde el CP1, con el tope si dejaste vencer uno alto. */
const CAL_ENTRA = false; // Calidad no figura en la planificación 2026: hasta que la cátedra confirme, es un extra que no da rango
const DES_MIN = 8, VIG = 14, BAJA = 21; // minutos por desarrollo; días de vigencia y de baja
const RANGOS = [
  { n: 'Sin rango', i: '–' }, { n: 'Bronce', i: 'B' }, { n: 'Plata', i: 'P' }, { n: 'Oro', i: 'O' }, { n: 'Platino', i: 'Pt' },
  { n: 'Esmeralda', i: 'E' }, { n: 'Master', i: 'M' }, { n: 'Grandmaster', i: 'GM' }, { n: 'Challenger', i: 'C' },
];
/* Reparto de los integradores y la defensa: [sin Calidad, con Calidad] */
const REPARTO = {
  i30: [{ tgs: 4, mod: 3, agi: 3, ir: 6, dfd: 4, oo: 3, pat: 7 }, { tgs: 4, mod: 3, agi: 3, ir: 5, dfd: 3, oo: 3, pat: 6, cal: 3 }],
  i40: [{ tgs: 5, mod: 4, agi: 4, ir: 8, dfd: 5, oo: 4, pat: 10 }, { tgs: 5, mod: 4, agi: 4, ir: 7, dfd: 4, oo: 4, pat: 8, cal: 4 }],
  d15: [{ tgs: 2, mod: 2, agi: 2, ir: 3, dfd: 2, oo: 1, pat: 3 }, { tgs: 2, mod: 2, agi: 2, ir: 2, dfd: 2, oo: 1, pat: 2, cal: 2 }],
};
/* temas: preguntas de cada tema · rep: de repaso (temas de los checkpoints anteriores) · mix: % recordar/comprender/aplicar
   casos: mínimo de preguntas de casos · des: preguntas de desarrollo (desDe: de qué temas) · lim: minutos para las preguntas
   ok y dmin: mínimos para aprobar. No hay esperas: si no aprobás, volvés a rendir cuando quieras, con otra selección de preguntas */
const RUTA = [
  { id: 'cp1', r: 1, t: 'La base', temas: { tgs: 20 }, mix: [30, 40, 30], ok: .6,
    d: 'Qué es un sistema y los conceptos de la TGS: la base de toda la materia.' },
  { id: 'cp2', r: 2, t: 'Cómo se organiza el desarrollo', temas: { mod: 8, agi: 7 }, rep: 5, mix: [25, 40, 35], ok: .65,
    d: 'Cómo se organiza un desarrollo: cascada, prototipos, espiral y metodologías ágiles.' },
  { id: 'cp3', r: 3, t: 'Qué pide el cliente', temas: { ir: 15 }, rep: 5, mix: [25, 40, 35], ok: .7,
    d: 'Qué es un requerimiento, cómo se obtiene y cómo se documenta en una ERS.' },
  { id: 'cp4', r: 4, t: 'Cómo se modela', temas: { dfd: 7, oo: 7 }, rep: 6, mix: [20, 40, 40], des: 1, desDe: ['dfd', 'oo'], lim: 30, ok: .7, dmin: .6,
    d: 'Cómo se modela: diagramas de flujo de datos y orientación a objetos. Es el primer examen con desarrollo escrito y tiempo límite.' },
  { id: 'cp5', r: 5, t: 'Cómo se diseña bien', temas: { pat: 14 }, rep: 6, mix: [20, 40, 40], des: 1, desDe: ['pat'], lim: 30, ok: .75, dmin: .6,
    d: 'Cómo se diseña bien: patrones de diseño. Con este checkpoint cubrís todo el programa por bloques.' },
  { id: 'cp6', r: 6, t: 'Integrador', temas: 'i30', mix: [20, 40, 40], des: 2, lim: 40, ok: .75, dmin: .7,
    d: 'Un examen de toda la materia mezclada. Si lo aprobás, estás listo para el final.' },
  { id: 'cp7', r: 7, t: 'Integrador de aplicación', temas: 'i30', mix: [10, 35, 55], casos: 4, des: 2, lim: 40, ok: .8, dmin: .7,
    d: 'Toda la materia, con más preguntas de aplicar y casos de estudio, con tiempo y por escrito.' },
  { id: 'cp8', r: 8, t: 'Simulacro de final', temas: 'i40', mix: [15, 35, 50], casos: 5, des: 3, lim: 50, ok: .85, dmin: .8,
    d: 'Un simulacro de final: largo, con tiempo y con desarrollo. Pide nota de excelencia.' },
];
const CP_CAL = { id: 'cal', r: 0, t: 'Calidad y auditoría', temas: { cal: 20 }, mix: [25, 40, 35], ok: .7, extra: true,
  d: CAL_ENTRA ? 'Gestión de calidad y auditoría. Es requisito para rendir Master.' : 'Gestión de calidad y auditoría. No figura en la planificación 2026: se puede rendir, pero no da rango.' };
const CPI = {}; RUTA.concat(CP_CAL).forEach((c, k) => { CPI[c.id] = c; c.k = k; });
/* Defensa de los rangos altos: 15 preguntas de toda la materia con la mezcla y la nota mínima de tu rango */
function cpDefensa() {
  const r = rango(); if (r < 6) return null;
  const b = RUTA[r - 1];
  return { id: 'def', r, t: 'Defensa de ' + RANGOS[r].n, temas: 'd15', mix: b.mix, ok: b.ok, lim: 20, def: true,
    d: `Un examen corto de toda la materia para sostener tu rango: si lo aprobás, la vigencia vuelve a ${VIG} días.` };
}
const specCP = id => id === 'def' ? cpDefensa() : CPI[id];
const temasDe = cp => typeof cp.temas === 'string' ? REPARTO[cp.temas][CAL_ENTRA ? 1 : 0] : cp.temas;
const temasPrevios = cp => RUTA.slice(0, cp.k).flatMap(c => typeof c.temas === 'string' ? [] : Object.keys(c.temas));
const temasPrograma = () => RUTA.slice(0, 5).flatMap(c => Object.keys(c.temas)).concat(CAL_ENTRA ? ['cal'] : []);
const nPreg = cp => Object.values(temasDe(cp)).reduce((a, b) => a + b, 0) + (cp.rep || 0);
const minimo = (cp, n = nPreg(cp)) => Math.ceil(cp.ok * n - 1e-9);
const nombreCP = cp => cp.def ? 'Defensa' : cp.extra ? 'Extra' : 'CP' + cp.r;
const nombreLargo = cp => cp.def ? 'Defensa · ' + RANGOS[cp.r].n : cp.extra ? 'Checkpoint extra · ' + cp.t : `${nombreCP(cp)} · ${RANGOS[cp.r].n}`;
const VACIO_CP = { ap: 0, mejor: 0, est: 0, int: [] };
const cpVer = id => SAVE.cp[id] || VACIO_CP;
const cpReg = id => SAVE.cp[id] || (SAVE.cp[id] = { ap: 0, mejor: 0, est: 0, int: [] });
const aprobado = id => !!cpVer(id).ap;
function baseRango() { let r = 0; for (const c of RUTA) { if (aprobado(c.id)) r = c.r; else break; } return r; }
const rango = () => SAVE.rk.tope == null ? baseRango() : Math.min(baseRango(), SAVE.rk.tope);
const cpDeTema = tid => RUTA.concat(CP_CAL).find(c => typeof c.temas !== 'string' && c.temas[tid]);

/* Vigencia de los rangos altos: se defienden cuando quieras, quedan en riesgo el día 14 y bajan uno el 21 */
function vigencia() {
  if (rango() < 6) return null;
  const v = SAVE.rk.vig || Date.now(), d = (Date.now() - v) / DIA;
  return { d, quedan: Math.max(0, Math.ceil(VIG - d)), riesgo: d >= VIG, baja: v + BAJA * DIA };
}
function decaer() {
  let r = rango(); if (r < 6) return;
  if (!SAVE.rk.vig) { SAVE.rk.vig = Date.now(); guardar(); return; }
  let v = SAVE.rk.vig; const de = r;
  while (r >= 6 && Date.now() >= v + BAJA * DIA) { v += BAJA * DIA; r--; } // cada rango nuevo arranca con su vigencia
  if (r < de) { SAVE.rk.tope = r; SAVE.rk.vig = v; SAVE.rk.baja = { de, a: r, t: Date.now() }; guardar(); }
}

/* Mayor resto: reparte total en partes enteras proporcionales a los pesos */
function mayorResto(total, pesos) {
  const s = pesos.reduce((a, b) => a + b, 0) || 1, raw = pesos.map(p => total * p / s), fl = raw.map(Math.floor);
  raw.map((x, i) => [x - fl[i], i]).sort((a, b) => b[0] - a[0]).slice(0, total - fl.reduce((a, b) => a + b, 0)).forEach(([, i]) => fl[i]++);
  return fl;
}
/* Cuántas de cada nivel por tema: el total de cada nivel sale exacto en el examen completo y cada tema suma lo suyo
   (redondear tema por tema desviaría la mezcla: con 1 pregunta de repaso por tema, todas serían de comprender) */
function niveles(filas, mix) {
  const n = filas.reduce((s, f) => s + f[1], 0), D = mayorResto(n, mix), S = mix.reduce((a, b) => a + b, 0), p = mix.map(x => x / S);
  const cel = filas.map(f => p.map(x => Math.floor(f[1] * x + 1e-9)));
  const fila = filas.map((f, i) => f[1] - cel[i].reduce((a, b) => a + b, 0)), col = D.map((d, j) => d - cel.reduce((s, c) => s + c[j], 0));
  const fr = []; filas.forEach((f, i) => p.forEach((x, j) => fr.push([f[1] * x - cel[i][j], i, j])));
  fr.sort((a, b) => b[0] - a[0]).forEach(([, i, j]) => { if (fila[i] > 0 && col[j] > 0) { cel[i][j]++; fila[i]--; col[j]--; } });
  filas.forEach((_, i) => { for (let j = 0; j < 3; j++) while (fila[i] > 0 && col[j] > 0) { cel[i][j]++; fila[i]--; col[j]--; } });
  return cel;
}
function filasCP(cp) {
  const f = Object.entries(temasDe(cp)).map(([t, n]) => [t, n, false]);
  if (cp.rep) { const prev = shuffle(temasPrevios(cp)); mayorResto(cp.rep, prev.map(() => 1)).forEach((n, i) => { if (n) f.push([prev[i], n, true]); }); }
  return f;
}
/* Arma el examen: por tema y nivel, primero las preguntas frescas (que no salieron en tus dos últimos intentos de este
   checkpoint ni respondiste en las últimas 24 h); en el repaso, primero las que te toca repasar hoy. Una sola por caso. */
function armarCP(cp) {
  const ahora = Date.now(), evitar = new Set(cpVer(cp.id).int.slice(-2).flatMap(x => x.ids || []));
  const fresca = q => !evitar.has(q.id) && !(SAVE.q[q.id] && SAVE.q[q.id].t > ahora - DIA);
  const orden = (pool, rep) => {
    const f = shuffle(pool.filter(fresca)), nf = pool.filter(q => !fresca(q)).sort((a, b) => ((SAVE.q[a.id] || {}).t || 0) - ((SAVE.q[b.id] || {}).t || 0));
    if (rep) f.sort((a, b) => tocaHoy(SAVE.q[b.id]) - tocaHoy(SAVE.q[a.id]));
    return f.concat(nf);
  };
  const filas = filasCP(cp), cel = niveles(filas, cp.mix), usadas = new Set(), casos = new Set(), items = [];
  const libre = q => !usadas.has(q.id) && !(q.caso && casos.has(q.caso));
  const tomar = q => { usadas.add(q.id); if (q.caso) casos.add(q.caso); items.push(q); };
  if (cp.casos) for (const k of shuffle(CASOS)) { // mínimo de preguntas de casos (todas son de aplicar)
    if (casos.size >= cp.casos) break;
    const i = filas.findIndex((f, x) => f[0] === k.tema && cel[x][2] > 0); if (i < 0) continue;
    const q = orden(k.preguntas, false).find(libre); if (q) { tomar(q); cel[i][2]--; }
  }
  filas.forEach(([tid, , rep], i) => [0, 1, 2].forEach(j => {
    for (const q of orden(TI[tid].banco.filter(x => x.dif === j + 1), rep)) { if (!cel[i][j]) break; if (libre(q)) { tomar(q); cel[i][j]--; } }
  }));
  filas.forEach(([tid, , rep], i) => { // si un nivel no alcanzó, completa con otro nivel del mismo tema
    let falta = cel[i].reduce((a, b) => a + b, 0);
    for (const q of orden(TI[tid].banco, rep)) { if (!falta) break; if (libre(q)) { tomar(q); falta--; } }
  });
  return shuffle(items);
}
/* Desarrollo: evita las de tus dos últimos intentos; si son varias, de unidades distintas */
function elegirDes(cp) {
  if (!cp.des) return [];
  const antes = new Set(cpVer(cp.id).int.slice(-2).flatMap(x => x.dids || [])), T = cp.desDe || Object.keys(temasDe(cp));
  const pool = shuffle(DES.filter(d => T.includes(d.tema))).sort((a, b) => antes.has(a.id) - antes.has(b.id));
  const out = [], U = new Set();
  for (const d of pool) { if (out.length >= cp.des) break; const u = (unidadDe(d.tema) || {}).n; if (U.has(u)) continue; out.push(d); U.add(u); }
  for (const d of pool) { if (out.length >= cp.des) break; if (!out.includes(d)) out.push(d); }
  return out.map(d => d.id);
}

/* Preparación recomendada (no traba el examen) */
function preparacion(cp) {
  if (cp.def) return [];
  if (typeof cp.temas !== 'string') return Object.keys(cp.temas).map(tid => {
    const x = stats(tid), dom = x.P ? x.dom / x.P : 0;
    return { t: TI[tid].t, d: `${x.lr} de ${x.L} lecciones leídas · ${pct(dom)} % de las preguntas dominadas (meta: 70 %)`, ok: x.lr === x.L && dom >= 0.7, h: '#tema/' + tid };
  });
  const T = temasPrograma(), C = CARDS.filter(c => T.includes(c.tema)), D = DES.filter(d => T.includes(d.tema));
  const cs = C.filter(c => SAVE.card[c.id] && SAVE.card[c.id].b > 0).length, dh = D.filter(desHecha).length;
  if (cp.r === 6) return [
    { t: 'Tarjetas', d: `${cs} de ${C.length} sabidas (meta: 70 %)`, ok: cs >= 0.7 * C.length, h: '#tarjetas' },
    { t: 'Desarrollo', d: `${dh} de ${D.length} preguntas hechas (meta: la mitad)`, ok: dh >= 0.5 * D.length, h: '#desarrollo' }];
  if (cp.r === 7) {
    const K = CASOS.filter(k => T.includes(k.tema)).flatMap(k => k.preguntas), kr = K.filter(q => SAVE.q[q.id]).length;
    return [
      { t: 'Casos de estudio', d: `${kr} de ${K.length} preguntas respondidas (meta: todas)`, ok: kr === K.length, h: '#practicar' },
      { t: 'Desarrollo', d: `${dh} de ${D.length} preguntas hechas (meta: 80 %)`, ok: dh >= 0.8 * D.length, h: '#desarrollo' }];
  }
  const h = hoyCuenta();
  return [{ t: 'Para repasar hoy', d: h.total ? 'Te quedan ' + h.txt : 'Al día', ok: !h.total, h: '#inicio' }];
}
/* bloq · prep · listo · ap (sin esperas: lo que está abierto se rinde cuando quieras) */
function estadoCP(cp) {
  const r = rango();
  if (cp.extra) { if (!aprobado('cp1')) return 'bloq'; if (aprobado(cp.id)) return 'ap'; }
  else {
    if (cp.r <= r) return 'ap';
    if (cp.r - 1 > r || (cp.r === 6 && CAL_ENTRA && !aprobado('cal'))) return 'bloq';
  }
  return preparacion(cp).every(p => p.ok) ? 'listo' : 'prep';
}

/* ===== Temas visuales ===== */
const TEMAS_V = ['plano', 'claro', 'noche'];
function setTema(t) {
  if (!TEMAS_V.includes(t)) t = 'plano';
  document.documentElement.dataset.tema = t; SAVE.tema = t; guardar();
  const mc = document.querySelector('meta[name=theme-color]'); // barra del navegador en el celular, del color de la barra lateral
  if (mc) mc.content = getComputedStyle(document.documentElement).getPropertyValue('--side').trim();
  $$('.selt button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t));
}

/* ===== Ruteo ===== */
let RELOJ = null;
function ruta() { const h = decodeURIComponent(location.hash.slice(1)) || 'inicio'; const k = h.indexOf('/'); return k < 0 ? { a: h, p: '' } : { a: h.slice(0, k), p: h.slice(k + 1) }; }
function ir(h) { if (location.hash === h) render(); else location.hash = h; }
const NOMBRES = { inicio: 'Inicio', ruta: 'Ruta y rangos', cp: 'Ruta y rangos', temas: 'Temas', tema: 'Temas', leccion: 'Temas', practicar: 'Practicar', sesion: 'Practicar', resultado: 'Practicar', examen: 'Examen rápido', azar: 'Practicar', errores: 'Mis errores', tarjetas: 'Tarjetas', diferencias: 'Diferencias', desarrollo: 'Desarrollo', resumen: 'Resumen', glosario: 'Glosario', guia: 'Cómo estudiar', progreso: 'Tu progreso' };
function render() {
  const { a, p } = ruta();
  decaer(); relojCP();
  if (a !== 'cp') CPR = null; // el resultado de un checkpoint se ve una vez; después queda en el historial de la ruta
  const V = { inicio: vInicio, ruta: vRuta, cp: vCP, temas: vTemas, tema: vTema, leccion: vLeccion, practicar: vPracticar, sesion: vSesion, resultado: vResultado, examen: vExamen, azar: vAzar, errores: vErrores, tarjetas: vTarjetas, diferencias: vDiferencias, desarrollo: vDesarrollo, resumen: vResumen, glosario: vGlosario, guia: vGuia, progreso: vProgreso };
  (V[a] || vInicio)(p);
}
/* Dibuja la vista. sec = sección del menú; foco = ocultar la barra lateral */
function shell(sec, html, { foco = false, ancho = false, titulo = '' } = {}) {
  clearInterval(RELOJ); RELOJ = null; // cada vista corta el reloj del examen; vExamenRun lo vuelve a poner
  document.body.classList.toggle('foco', foco);
  const m = $('#vista'); m.className = ancho ? 'ancho' : ''; m.innerHTML = html;
  $$('nav.menu a').forEach(a => a.dataset.s === sec ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = (titulo || NOMBRES[sec] || 'Inicio') + ' · Cimiento';
  window.scrollTo(0, 0);
}
function enfocar() { const h = $('#vista h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }

/* ===== Piezas ===== */
const dot = t => `<i class="t${t.n}" style="--tc:var(--t${t.n})"></i>`;
const tagFuera = it => it.fuera ? '<span class="tag fuera" title="No sale del material de la materia">Fuera del material</span>' : '';
function filaTema(t) {
  const x = stats(t.id);
  return `<li class="t${t.n}"><a href="#tema/${t.id}"><span class="n">${dos(t.n)}</span><div><b>${t.t}</b><span class="c">${t.c}</span></div>
<div><div class="pc"><span class="est ${x.estado[1]}">${x.estado[0]}</span><span>${pct(x.comp)}%</span></div><div class="barra"><i style="width:${pct(x.comp)}%"></i></div></div></a></li>`;
}
function solTexto(it) {
  if (it.t === 'm') return it.c.map(i => it.o[i]).join(' · ');
  if (it.t === 'ord') return it.o.join(' → ');
  if (it.t === 'par') return it.o.map(p => `${p[0]} → ${p[1]}`).join(' · ');
  return it.o[0];
}
function respTexto(it, r) {
  if (r == null || (Array.isArray(r) && !r.length)) return 'Sin responder';
  if (it.t === 'm') return r.map(i => it.o[i]).join(' · ');
  if (it.t === 'ord') return r.map(i => it.o[i]).join(' → ');
  if (it.t === 'par') return it.o.map((p, i) => `${p[0]} → ${r[i] == null ? '—' : it.o[r[i]][1]}`).join(' · ');
  return it.o[r];
}
function evaluarResp(it, r) {
  if (r == null) return false;
  if (it.t === 'm') { const c = new Set(it.c); return r.length === c.size && r.every(k => c.has(k)); }
  if (it.t === 'ord') return r.length === it.o.length && r.every((k, i) => k === i);
  if (it.t === 'par') return r.every((k, i) => k === i);
  return r === 0;
}

let ESC_CERRADO = false; // si el alumno plegó el escenario del caso, queda plegado en las preguntas siguientes
/* Enunciados que no se pueden responder sin leer las opciones («¿cuál de estas…?», «¿cuál no…?»): ahí no se esconden. */
const DEP_OPC = /(cu[aá]l(es)? de (estas|estos|las siguientes|los siguientes|las opciones)|cu[aá]l (opci[oó]n|afirmaci[oó]n)|qu[eé] opci[oó]n|todas las que|cu[aá]l es correcta|cu[aá]l es la correcta|no corresponde|cu[aá]l no)/i;
const sePiensa = it => ['s', 'vf', 'caso', 'img', 'comp'].includes(it.t) && !DEP_OPC.test(sinTags(it.q));
/* ===== Motor de preguntas =====
   pregunta(host, it, opciones)
   - normal: corrige al responder y muestra la explicación.
   - examen: solo registra la elección; evaluar() la corrige sin mostrar nada.
   - pensar: en las de opción única, las opciones aparecen recién al tocar «Ver las opciones» (o Espacio). */
function pregunta(host, it, { onDone, onListo, onAdiv, examen = false, pista = false, enLeccion = false, tag = true, pensar = false } = {}) {
  const T = TI[it.tema];
  let hecho = false, resp = null, conPista = false;
  host.classList.add('qh'); host.classList.remove('hecha');
  const q = it.t === 'comp' ? it.q.replace('___', '<span class="hueco">&nbsp;</span>') : it.q;
  const K = it.caso && KI[it.caso];
  host.innerHTML = `${tag ? `<span class="tag">${TIPO[it.t]}</span><span class="tag t${T.n}">${dot(T)}${T.t}</span>${it.dif ? `<span class="tag nivel n${it.dif}">${DIF[it.dif]}</span>` : ''}` : ''}${tagFuera(it)}
${K ? `<details class="escenario"${ESC_CERRADO ? '' : ' open'}><summary>Caso de estudio · ${K.t}</summary><div>${K.esc}</div></details>` : ''}
${it.img ? `<figure class="qimg"><a href="img/${esc(it.img)}" target="_blank" rel="noopener" title="Abrir la imagen en grande"><img src="img/${esc(it.img)}" alt="${esc(it.alt || '')}"></a><figcaption>Tocá la imagen para verla en grande</figcaption></figure>` : ''}
<p class="qq">${q}</p>${pista && LI[it.l] ? `<div class="pistax"><button class="pbtn" type="button">Ver una pista</button></div>` : ''}
<div class="cuerpo"></div><div class="acc"></div><div class="fbx" role="status"></div>`;
  const cuerpo = $('.cuerpo', host), acc = $('.acc', host), fbx = $('.fbx', host);
  const de = $('.escenario', host); if (de) de.ontoggle = () => { ESC_CERRADO = !de.open; };
  if (!acc.innerHTML) acc.style.display = 'none';
  const pb = $('.pbtn', host);
  /* El pp es la definición: en las de recordar y comprender daría la respuesta. Ahí la pista solo dice dónde está. */
  if (pb) pb.onclick = () => {
    const L = LI[it.l]; conPista = true;
    $('.pistax', host).innerHTML = `<div class="pista"><b>Pista</b> · Está en la lección «${L.t}».${it.dif === 3 ? ` Lo esencial: ${L.pp}` : ''}</div>`;
  };
  const listo = v => onListo && onListo(v);
  const boton = (txt, cls = 'pri comprobar') => { acc.style.display = ''; acc.innerHTML = `<button type="button" class="${cls}" disabled>${txt}</button>`; return $('button', acc); };

  function fin(ok, extra = '') {
    hecho = true; host.classList.add('hecha'); registrar(it, ok, conPista);
    let pq = '';
    if (!ok && it.n) {
      const malas = it.t === 'm' ? (resp || []).filter(k => !it.c.includes(k)) : (typeof resp === 'number' && resp !== 0 ? [resp] : []);
      pq = malas.filter(k => it.n[k]).map(k => `<p><b>Por qué no «${sinTags(it.o[k])}»:</b> ${it.n[k]}</p>`).join('');
    }
    const lec = !enLeccion && LI[it.l] ? `<p><a href="#leccion/${it.l}">Repasar la lección: ${LI[it.l].t}</a></p>` : '';
    /* «La adiviné»: un acierto de casualidad no debería alejar la pregunta ni contar como dominada */
    const adiv = ok ? '<p class="adiv"><button type="button" class="adivine">La adiviné</button><small>Si acertaste de casualidad, marcala: queda para repasar y no cuenta como dominada.</small></p>' : '';
    fbx.innerHTML = `<div class="fb ${ok ? '' : 'mal'}"><b>${ok ? '¡Bien!' : 'No es eso.'}</b>${ok || it.t === 'par' ? '' : `<p><b>La correcta:</b> ${solTexto(it)}</p>`}${pq}<p><b>${ok ? 'Por qué' : 'Explicación'}:</b> ${it.w}</p>${extra}${lec}${adiv}</div>`;
    const ad = $('.adivine', fbx);
    if (ad) ad.onclick = () => {
      adivinada(it); const mas = onAdiv ? onAdiv() : '';
      ad.parentNode.innerHTML = `<small>Anotada: queda en «Para repasar hoy» y no cuenta como dominada hasta que la aciertes de nuevo.${mas || ''}</small>`;
      const s = $('#sig'); if (s) s.focus({ preventScroll: true });
    };
    acc.innerHTML = ''; acc.style.display = 'none';
    onDone && onDone(ok, resp);
  }

  if (['s', 'vf', 'caso', 'img', 'comp'].includes(it.t)) {
    const opciones = () => {
      const perm = shuffle(it.o.map((_, k) => k));
      cuerpo.innerHTML = `<div class="ops">${perm.map((k, i) => `<button type="button" data-k="${k}"><span class="k">${i + 1}</span><span>${it.o[k]}</span></button>`).join('')}</div>`;
      $$('button', cuerpo).forEach(b => b.onclick = () => {
        if (hecho) return;
        const k = +b.dataset.k; resp = k;
        if (examen) { $$('button', cuerpo).forEach(x => x.setAttribute('aria-pressed', x === b)); listo(true); return; }
        $$('button', cuerpo).forEach(x => { x.disabled = true; if (+x.dataset.k === 0) x.classList.add('ok'); });
        if (k !== 0) b.classList.add('err');
        if (it.t === 'comp') { const h = $('.hueco', host); h.textContent = sinTags(it.o[k]); h.className = 'hueco ' + (k === 0 ? 'ok' : 'err'); if (k !== 0) h.insertAdjacentHTML('afterend', ` <span class="hueco ok">${it.o[0]}</span>`); }
        fin(k === 0);
      });
    };
    if (pensar && !examen && sePiensa(it)) {
      const pide = it.t === 'vf' ? '¿Es verdadero o falso, y por qué?' : it.t === 'comp' ? '¿Qué va en el hueco?' : 'Respondé con tus palabras, en voz alta o en una línea.';
      cuerpo.innerHTML = `<div class="pensar"><p><b>Pensá la respuesta antes de ver las opciones.</b> ${pide}</p><button type="button" class="verops">Ver las opciones <kbd>Espacio</kbd></button></div>`;
      $('.verops', cuerpo).onclick = () => { opciones(); const f = $('.ops button', cuerpo); if (f) f.focus({ preventScroll: true }); };
    } else opciones();
  } else if (it.t === 'm') {
    const perm = shuffle(it.o.map((_, k) => k)), sel = new Set();
    cuerpo.innerHTML = `<p class="consigna">Marcá todas las que correspondan.</p><div class="ops">${perm.map((k, i) => `<button type="button" data-k="${k}" aria-pressed="false"><span class="k">${i + 1}</span><span>${it.o[k]}</span></button>`).join('')}</div>`;
    const btn = examen ? null : boton('Comprobar');
    $$('button', cuerpo).forEach(b => b.onclick = () => {
      if (hecho) return;
      const k = +b.dataset.k; sel.has(k) ? sel.delete(k) : sel.add(k); b.setAttribute('aria-pressed', sel.has(k));
      resp = [...sel]; if (btn) btn.disabled = !sel.size; listo(sel.size > 0);
    });
    if (btn) btn.onclick = () => {
      const c = new Set(it.c);
      $$('button', cuerpo).forEach(x => { const k = +x.dataset.k; x.disabled = true; x.setAttribute('aria-pressed', 'false'); if (c.has(k)) x.classList.add('ok'); else if (sel.has(k)) x.classList.add('err'); });
      fin(evaluarResp(it, resp));
    };
  } else if (it.t === 'ord') {
    let seq = [], pool = shuffle(it.o.map((_, k) => k));
    if (pool.every((k, i) => k === i)) pool.reverse();
    cuerpo.innerHTML = `<p class="consigna">Tocá los elementos en orden. Para sacar uno, tocalo de nuevo arriba.</p><div class="orden" aria-label="Tu orden"></div><div class="pool"></div>`;
    const O = $('.orden', cuerpo), Pl = $('.pool', cuerpo);
    acc.style.display = '';
    acc.innerHTML = `${examen ? '' : '<button type="button" class="pri comprobar" disabled>Comprobar</button>'}<button type="button" class="reset">Volver a empezar</button>`;
    const btn = $('.comprobar', acc);
    const pinta = () => {
      O.innerHTML = seq.map(k => `<button type="button" data-k="${k}" aria-label="Quitar: ${esc(sinTags(it.o[k]))}"><span>${it.o[k]}</span></button>`).join('');
      Pl.innerHTML = pool.filter(k => !seq.includes(k)).map(k => `<button type="button" data-k="${k}">${it.o[k]}</button>`).join('');
      $$('button', O).forEach(b => b.onclick = () => { if (hecho) return; seq = seq.filter(k => k !== +b.dataset.k); pinta(); });
      $$('button', Pl).forEach(b => b.onclick = () => { if (hecho) return; seq.push(+b.dataset.k); pinta(); const f = $('button', Pl) || btn; if (f) f.focus(); });
      resp = seq.slice(); const comp = seq.length === it.o.length;
      if (btn) btn.disabled = !comp; listo(comp);
    };
    pinta();
    $('.reset', acc).onclick = () => { if (hecho) return; seq = []; pinta(); };
    if (btn) btn.onclick = () => {
      $$('button', O).forEach((b, i) => { b.disabled = true; b.classList.add(+b.dataset.k === i ? 'ok' : 'err'); });
      fin(evaluarResp(it, resp));
    };
  } else if (it.t === 'par') {
    const der = shuffle(it.o.map((_, k) => k)), uid = it.id.replace(/\W/g, '');
    cuerpo.innerHTML = `<p class="consigna">Elegí la pareja de cada uno.</p><div class="pares">${it.o.map(([a], i) => `<b id="pa-${uid}-${i}">${a}</b><select aria-labelledby="pa-${uid}-${i}" data-i="${i}"><option value="">Elegí…</option>${der.map(k => `<option value="${k}">${sinTags(it.o[k][1])}</option>`).join('')}</select>`).join('')}</div>`;
    const S = $$('select', cuerpo), btn = examen ? null : boton('Comprobar');
    S.forEach(s => s.onchange = () => {
      resp = S.map(x => x.value === '' ? null : +x.value);
      const comp = S.every(x => x.value !== ''); if (btn) btn.disabled = !comp; listo(comp);
    });
    if (btn) btn.onclick = () => {
      S.forEach(s => { const ok = +s.value === +s.dataset.i; s.disabled = true; s.classList.add(ok ? 'ok' : 'err'); if (!ok) s.insertAdjacentHTML('afterend', `<span class="sol">Era: ${it.o[+s.dataset.i][1]}</span>`); });
      fin(evaluarResp(it, resp));
    };
  }
  return { listo: () => hecho, resp: () => resp, evaluar: () => evaluarResp(it, resp) };
}

/* ===== Inicio ===== */
function vInicio() {
  if (!TEMAS.length) { shell('inicio', '<h1>Sin contenido</h1><p class="sub">No se encontraron los archivos de <code>datos/</code>.</p>'); return; }
  const tot = total(), sg = seguir(), fl = flojo(), ne = errores().length, H = hoyCuenta();
  const nuevoAlumno = !SAVE.tot.q && !Object.keys(SAVE.lec).length;
  let msg;
  if (nuevoAlumno) msg = `${SAVE.ult ? 'Seguí con la lección que abriste' : 'Empezá por la primera lección'}: son cortas, de 5 a 8 minutos, y cada una termina con tres preguntas de control. Si es tu primera vez, leé <a href="#guia">cómo estudiar con la página</a>.`;
  else if (fl) msg = `Tu tema más flojo es <b>${fl.t}</b>: conviene repasarlo antes de seguir sumando.`;
  else if (tot >= 0.85) msg = 'Muy bien: tenés la materia casi completa. Hacé exámenes rápidos para sostenerlo.';
  else if (tot < 0.15) msg = 'Recién arrancás: seguí con la próxima lección y respondé su control.';
  else if (tot < 0.5) msg = 'Vas avanzando. Alterná lecciones nuevas con práctica de lo que ya leíste.';
  else msg = 'Vas bien: ya pasaste la mitad. Practicá lo que leíste y sumá algún examen rápido.';
  const T = sg ? TI[sg.tema] : null;
  shell('inicio', `<p class="saludo">Tu avance en la materia</p>
<div class="avance"><div class="num">${pct(tot)}<small>%</small></div><p>${msg}</p></div>
${tarjetaRango()}
${sg ?`<button class="seguir" id="seguir"><small>${SAVE.ult ? 'Seguí donde quedaste' : 'Empezá por acá'} · Tema ${T.n} · ${sg.min} min</small><b>${sg.t}</b></button>`
      : `<button class="seguir" id="seguir"><small>Leíste todas las lecciones</small><b>${fl ? 'Practicá ' + fl.t : 'Hacé un examen rápido'}</b></button>`}
${H.total ? `<div class="hoy"><div><small>Repaso espaciado</small><b>Para repasar hoy: ${H.txt}</b><span>Lo que respondiste antes vuelve cuando estás por olvidarlo: mañana, en 3 días, en una semana…</span></div><div class="acc">${[H.q ? 'id="hoyq">Repasar preguntas' : '', H.c ? 'id="hoyc">Repasar tarjetas' : '', H.d ? 'id="hoyd">Repasar desarrollo' : '', H.f ? 'id="hoyf">Repasar diferencias' : ''].filter(Boolean).map((b, i) => `<button${i ? '' : ' class="ficha"'} ${b}</button>`).join('')}</div></div>` : ''}
<div class="acciones"><button class="pri" id="azar">Una pregunta al azar</button><button id="ex">Examen rápido (15)</button><button id="tj">Repasar tarjetas</button><button id="des">Practicar desarrollo</button></div>
<h2 class="sec">Temas</h2>
<ul class="temas">${TEMAS.map(filaTema).join('')}</ul>
<div class="discreto"><span>Mis errores: ${ne ? `<a href="#" id="errs">${plural(ne, 'pregunta')} para repasar</a> · <a href="#errores">verlos o imprimirlos</a>` : 'ninguno por ahora'}</span>${fl ? `<span>Tema más flojo: <a href="#tema/${fl.id}">${fl.t}</a></span>` : ''}<span>${SAVE.tot.q ? `${SAVE.tot.q} respuestas, ${pct(SAVE.tot.ok / SAVE.tot.q)}% bien` : ''}</span></div>
<p class="atajos noprint">Atajos: <kbd>R</kbd> pregunta al azar · en una pregunta, <kbd>1</kbd>–<kbd>7</kbd> elige y <kbd>Enter</kbd> sigue</p>`);
  $('#seguir').onclick = () => sg ? ir('#leccion/' + sg.id) : (fl ? empezar('tema', fl.id) : ir('#examen'));
  $('#rk').onclick = () => ir($('#rk').dataset.h);
  $('#azar').onclick = () => ir('#azar');
  $('#ex').onclick = () => { if (EXA && EXA.fin) EXA = null; ir('#examen'); };
  $('#tj').onclick = () => ir('#tarjetas');
  $('#des').onclick = () => ir('#desarrollo');
  if ($('#hoyq')) $('#hoyq').onclick = () => empezar('hoy');
  if ($('#hoyc')) $('#hoyc').onclick = () => { TFILT = null; DECK = { cs: shuffle(pendC()).slice(0, 30), i: 0, vuelta: false, sab: new Set(), rep: new Set(), veces: {}, fin: false }; ir('#tarjetas'); };
  if ($('#hoyd')) $('#hoyd').onclick = () => { const d = pendD()[0]; if (d) ir('#desarrollo/' + d.id); };
  if ($('#hoyf')) $('#hoyf').onclick = () => { FFILT = null; mazoDif(pendF().slice(0, 20)); };
  if ($('#errs')) $('#errs').onclick = e => { e.preventDefault(); empezar('errores', '*'); };
}

/* ===== Temas ===== */
function vTemas() {
  shell('temas', `<div class="cab"><h1>Temas</h1><span>${plural(LECS.length, 'lección', 'lecciones')} · ${QB.length} preguntas · ${DES.length} de desarrollo · ${CARDS.length} tarjetas</span></div>
<p class="sub">Ordenados por las unidades de la planificación 2026. El porcentaje combina lecciones leídas (35%), preguntas dominadas (35%), tarjetas sabidas (15%) y preguntas de desarrollo (15%).</p>
${UNIDADES.map(u => `<section class="unidad"><p class="u-cab"><span class="u-n">${u.n ? 'Unidad ' + u.n : 'Extra'}</span><b>${u.t}</b><span class="u-m">${u.m}</span></p>
${u.temas.length ? `<ul class="temas">${u.temas.map(id => TI[id]).filter(Boolean).map(filaTema).join('')}</ul>` : ''}${u.nota ? `<p class="u-nota">${u.nota}</p>` : ''}</section>`).join('')}`);
  enfocar();
}
/* Camino de estudio de un tema: cada paso con su estado; el primero sin cumplir es el recomendado. */
function pasos(tid) {
  const t = TI[tid], x = stats(tid), ex = SAVE.exa[tid];
  const sinLeer = t.lecciones.find(l => !SAVE.lec[l.id]) || t.lecciones[0];
  const desPend = t.desarrollo.find(d => !desHecha(d)) || t.desarrollo[0];
  const kq = t.casos.flatMap(k => k.preguntas), kr = kq.filter(q => SAVE.q[q.id]).length;
  const kPend = t.casos.find(k => k.preguntas.some(q => !SAVE.q[q.id])) || t.casos[0];
  const L = [
    { t: 'Leer las lecciones', d: `${x.lr} de ${x.L} leídas`, ok: x.lr === x.L, go: () => ir('#leccion/' + sinLeer.id), b: 'Leer' },
    { t: 'Practicar con explicación', d: `${x.dom} de ${x.P} dominadas · meta 70 %`, ok: x.P > 0 && x.dom / x.P >= 0.7, go: () => empezar('tema', tid), b: 'Practicar 10' },
    { t: 'Repasar las tarjetas', d: `${x.cs} de ${x.C} sabidas`, ok: !x.C || x.cs / x.C >= 0.7, go: () => { TFILT = new Set([tid]); DECK = null; ir('#tarjetas'); }, b: 'Tarjetas' },
  ];
  if (t.desarrollo.length) L.push({ t: 'Responder con tus palabras', d: `${x.dh} de ${x.D} preguntas de desarrollo`, ok: x.dh === x.D, go: () => ir('#desarrollo/' + desPend.id), b: 'Desarrollo' });
  if (t.casos.length) L.push({ t: 'Resolver los casos', d: `${kr} de ${kq.length} preguntas de ${plural(t.casos.length, 'caso')}`, ok: kr === kq.length, go: () => empezar('caso', kPend.id), b: 'Casos' });
  /* Último paso: el checkpoint del bloque. Un 7 o más en el examen del tema (de antes de la ruta) también lo cumple. */
  const cp = cpDeTema(tid), reg = cp ? cpVer(cp.id) : null;
  if (cp) L.push({ t: `Aprobar el ${nombreCP(cp)}${cp.r ? ' · ' + RANGOS[cp.r].n : ''}`, d: reg.ap ? `Aprobado · mejor nota ${pct(reg.mejor)} %` : `El examen del bloque en la ruta${ex != null ? ` · examen del tema: ${ex}/10` : ''}`, ok: !!reg.ap || ex >= 7, go: () => ir('#ruta/' + cp.id), b: 'Checkpoint' });
  else L.push({ t: 'Rendir el examen del tema', d: ex != null ? `Mejor nota: ${ex}/10 · meta 7` : '15 preguntas sin ayuda · meta 7', ok: ex >= 7, go: () => examenTema(tid), b: 'Examen' });
  return L;
}
function vTema(id) {
  const t = TI[id]; if (!t) return ir('#temas');
  const x = stats(id), ne = errores().filter(q => q.tema === id).length, u = unidadDe(id);
  const P = pasos(id), sig = P.findIndex(p => !p.ok), F = lecFlojas(id), DF = DIFS.filter(p => p.tema === id);
  shell('temas', `<p class="miga"><a href="#temas">Temas</a> /${u ? ` ${u.n ? 'Unidad ' + u.n : 'Complementario'}: ${u.t} /` : ''}</p>
<div class="tema-cab t${t.n}"><span class="n">Tema ${dos(t.n)}</span><h1 style="font-size:2.1rem">${t.t}</h1></div>
<p class="sub">${t.pp}</p>
<div class="cifras"><span><b>${pct(x.comp)}%</b>completado</span><span><b>${x.lr}/${x.L}</b>lecciones leídas</span><span><b>${x.dom}/${x.P}</b>preguntas dominadas</span><span><b>${x.cs}/${x.C}</b>tarjetas sabidas</span>${x.D ? `<span><b>${x.dh}/${x.D}</b>desarrollo</span>` : ''}</div>
<h2 class="sec">Tu camino en este tema</h2>
<ol class="camino">${P.map((p, i) => `<li class="${p.ok ? 'ok' : i === sig ? 'sig' : ''}"><span class="paso">${p.ok ? '✓' : i + 1}</span><div><b>${p.t}</b><small>${p.d}</small></div><button type="button" data-i="${i}" class="${i === sig ? 'ficha' : ''}">${i === sig ? 'Seguir acá' : p.b}</button></li>`).join('')}</ol>
${sig < 0 ? '<p class="leida-ok">◆ Completaste el camino. Volvé cada tanto con «Para repasar hoy» para no olvidarlo.</p>' : ''}
${ne ? `<div class="acciones"><button id="err">Mis errores del tema (${ne})</button></div>` : ''}
${F.length ? `<h2 class="sec">Lecciones para releer</h2><p class="sub">Acertás menos del 60 % de sus preguntas. Releé la lección y después practicá solo esas preguntas.</p>
<ul class="flojas">${F.map(f => `<li><div><b>${f.l.i + 1}. ${f.l.t}</b><small>${f.dom} de ${f.resp} bien · ${pct(f.dom / f.resp)} %</small></div><button type="button" class="ficha" data-rl="${f.l.id}">Releer</button><button type="button" data-pl="${f.l.id}">Practicar esta lección</button></li>`).join('')}</ul>` : ''}
<h2 class="sec">Lecciones</h2>
<ul class="lecs t${t.n}">${t.lecciones.map((l, i) => `<li class="${SAVE.lec[l.id] ? 'leida' : ''}"><a href="#leccion/${l.id}"><span class="chk" aria-label="${SAVE.lec[l.id] ? 'Leída' : 'Sin leer'}"></span><div><b>${i + 1}. ${l.t}</b><small>${l.pp}</small></div><span class="min">${l.min} min</span></a></li>`).join('')}</ul>
${t.desarrollo.length ? `<h2 class="sec">Preguntas de desarrollo</h2><ul class="lecs t${t.n}">${t.desarrollo.map((d, i) => `<li class="${desHecha(d) ? 'leida' : ''}"><a href="#desarrollo/${d.id}"><span class="chk" aria-label="${desHecha(d) ? 'Hecha' : 'Sin hacer'}"></span><div><b>${i + 1}. ${d.q}</b></div><span class="min">${desHecha(d) ? `${(SAVE.des[d.id].k || []).length}/${d.k.length} puntos` : ''}</span></a></li>`).join('')}</ul>` : ''}
${DF.length ? `<h2 class="sec">Diferencias que se preguntan</h2><p class="sub">Pares de conceptos que se confunden. Decí en qué se diferencian antes de ver la comparación.</p>
<ul class="lecs t${t.n}">${DF.map(p => `<li class="${difSabida(p) ? 'leida' : ''}"><a href="#diferencias/${p.id}"><span class="chk" aria-label="${difSabida(p) ? 'La tenías' : 'Sin repasar'}"></span><div><b>${p.a} <span class="vs">vs.</span> ${p.b}</b></div><span class="min">${difEstado(p)}</span></a></li>`).join('')}</ul>
<div class="acciones"><button id="difs">Repasar las ${DF.length} del tema</button></div>` : ''}
${t.casos.length ? `<h2 class="sec">Casos de estudio</h2><ul class="lecs t${t.n}">${t.casos.map(k => { const r = k.preguntas.filter(q => SAVE.q[q.id]).length; return `<li class="${r === k.preguntas.length ? 'leida' : ''}"><a href="#" data-k="${k.id}"><span class="chk"></span><div><b>${k.t}</b><small>${plural(k.preguntas.length, 'pregunta')} sobre un mismo escenario</small></div><span class="min">${r}/${k.preguntas.length}</span></a></li>`; }).join('')}</ul>` : ''}`);
  $$('.camino button').forEach(b => b.onclick = () => P[+b.dataset.i].go());
  $$('a[data-k]').forEach(a => a.onclick = e => { e.preventDefault(); empezar('caso', a.dataset.k); });
  if ($('#err')) $('#err').onclick = () => empezar('errores', id);
  $$('[data-rl]').forEach(b => b.onclick = () => ir('#leccion/' + b.dataset.rl));
  $$('[data-pl]').forEach(b => b.onclick = () => empezar('leccion', b.dataset.pl));
  if ($('#difs')) $('#difs').onclick = () => { FFILT = new Set([id]); mazoDif(DF); };
  enfocar();
}

/* ===== Lección ===== */
function vLeccion(id) {
  const l = LI[id]; if (!l) return ir('#temas');
  const t = TI[l.tema], k = LECS.indexOf(l), prev = LECS[k - 1], next = LECS[k + 1];
  SAVE.ult = id; guardar();
  const leida = !!SAVE.lec[id], A = aciertoLec(id);
  shell('temas', `<p class="miga noprint"><a href="#temas">Temas</a> / <a href="#tema/${t.id}">${t.t}</a> /</p>
<article class="hoja lec">
<span class="tag t${t.n}">${dot(t)}Tema ${t.n} · Lección ${l.i + 1} de ${t.lecciones.length}</span>
<h1>${l.t}</h1><p class="meta">${l.min} min de lectura · Fuente: ${l.src}</p>
${clave('En pocas palabras', `<p>${l.pp}</p>`)}
${l.obj && l.obj.length ? `<div class="obj"><b class="t">Al terminar vas a poder</b><ul>${l.obj.map(o => `<li>${o}</li>`).join('')}</ul></div>` : ''}
${l.html}
<div class="mem"><h3>Para memorizar</h3><ul>${l.mem.map(m => `<li>${m}</li>`).join('')}</ul></div>
</article>
<section class="hoja control"><h2>Control de lectura</h2><p class="sub">Tres preguntas para ver si quedó. Respondelas <b>sin volver a mirar el texto</b>: recordar cuesta, y ese esfuerzo es lo que fija. Al responderlas, la lección queda marcada como leída.</p>
${l.chk.map((q, i) => `<div class="q" id="chk${i}"></div>`).join('')}
<div id="estado">${leida ? '<p class="leida-ok">◆ Lección leída</p>' : '<div class="acc"><button type="button" id="marcar">Marcarla como leída sin responder</button></div>'}</div>
<div class="praclec"><button type="button" id="praclec">Practicar esta lección · ${plural(A.n, 'pregunta')}</button><span>${A.resp ? `Acertás ${A.dom} de las ${A.resp} que respondiste (${pct(A.dom / A.resp)} %).` : 'Preguntas del banco sobre esta lección, con explicación.'}</span></div></section>
<nav class="navlec" aria-label="Lecciones">${prev ? `<a href="#leccion/${prev.id}"><small>← Anterior</small>${prev.t}</a>` : '<span></span>'}${next ? `<a class="sig" href="#leccion/${next.id}"><small>Siguiente →</small>${next.t}</a>` : `<a class="sig" href="#practicar"><small>Terminaste las lecciones →</small>Practicar</a>`}</nav>`, { titulo: l.t });
  const res = [];
  l.chk.forEach((q, i) => pregunta($('#chk' + i), q, {
    enLeccion: true, tag: false, onDone: ok => {
      res[i] = ok;
      if (res.filter(x => x !== undefined).length === l.chk.length) {
        marcarLeida(id);
        const n = res.filter(Boolean).length;
        $('#estado').innerHTML = `<p class="leida-ok">◆ Lección leída · ${n} de ${l.chk.length} bien${n < l.chk.length ? ' · las que fallaste quedaron en Mis errores' : ''}</p>`;
      }
    }
  }));
  if ($('#marcar')) $('#marcar').onclick = () => { marcarLeida(id); $('#estado').innerHTML = '<p class="leida-ok">◆ Lección marcada como leída</p>'; };
  $('#praclec').onclick = () => empezar('leccion', id);
  enfocar();
}

/* ===== Practicar ===== */
let FILT = null, RUN = null;
const TIPOF = { todas: ['Todas', null], s: ['Opción única', ['s', 'img', 'comp']], vf: ['Los por qué (V/F)', ['vf']], caso: ['Situaciones', ['caso']], k: ['Casos de estudio', null], m: ['Varias correctas', ['m']], op: ['Ordenar y unir', ['ord', 'par']] };
const pasaFiltro = q => FILT.temas.has(q.tema)
  && (FILT.tipo === 'k' ? !!q.caso : (!TIPOF[FILT.tipo][1] || TIPOF[FILT.tipo][1].includes(q.t)))
  && (!FILT.dif || q.dif === FILT.dif);
const filtrados = () => QB.filter(pasaFiltro);
/* Controles de lectura que te toca repasar hoy y pasan los filtros (no están en el banco de Practicar) */
const chkHoy = () => pendQ().filter(q => q.chk && pasaFiltro(q));
const filtroNuevo = () => ({ temas: new Set(TEMAS.map(t => t.id)), tipo: 'todas', dif: 0 });
function vPracticar() {
  if (!FILT) FILT = filtroNuevo();
  const pool = filtrados(), nuevas = pool.filter(q => !SAVE.q[q.id]).length, ne = errores().filter(q => FILT.temas.has(q.tema)).length;
  const hoy = pendQ().filter(pasaFiltro).length;
  const todos = FILT.temas.size === TEMAS.length;
  shell('practicar', `<div class="cab"><h1>Practicar</h1><span>${QB.length} preguntas en total</span></div>
<p class="sub">Cada respuesta trae su explicación. Si fallás, la pregunta vuelve al final de la sesión y queda en <b>Mis errores</b> hasta que la respondas bien.</p>
${RUN && !RUN.fin ? `<button class="seguir" id="ret"><small>Tenés una sesión empezada · pregunta ${Math.min(RUN.res.length + 1, RUN.items.length)} de ${RUN.items.length}</small><b>Retomar: ${RUN.nom}</b></button>` : ''}
<p class="foco-t">Temas</p><div class="chips" id="ft"><button data-t="*" aria-pressed="${todos}">Todos</button>${TEMAS.map(t => `<button data-t="${t.id}" class="t${t.n}" aria-pressed="${!todos && FILT.temas.has(t.id)}" style="--tc:var(--t${t.n})"><i></i>${t.t}</button>`).join('')}</div>
<p class="foco-t">Tipo de pregunta</p><div class="chips" id="fp">${Object.entries(TIPOF).map(([k, v]) => `<button data-p="${k}" aria-pressed="${FILT.tipo === k}">${v[0]}</button>`).join('')}</div>
<p class="foco-t">Nivel</p><div class="chips" id="fd"><button data-d="0" aria-pressed="${!FILT.dif}">Todos</button>${[1, 2, 3].map(d => `<button data-d="${d}" aria-pressed="${FILT.dif === d}">${DIF[d]}</button>`).join('')}</div>
<p class="foco-t">Opciones</p><div class="chips" id="fo"><button data-o="0" aria-pressed="${!SAVE.pensar}">Mostrarlas de una</button><button data-o="1" aria-pressed="${!!SAVE.pensar}">Pensar la respuesta primero</button></div>
<p class="nota-f">${SAVE.pensar ? 'Las de opción única, V/F y completar' : 'Con «Pensar la respuesta primero», las de opción única, V/F y completar'} muestran las opciones recién cuando tocás «Ver las opciones» (o <kbd>Espacio</kbd>). Recordar la respuesta sin ayuda fija mucho más que reconocerla entre cuatro.</p>
<p class="cuenta" role="status">${plural(pool.length, 'pregunta')} con estos filtros · ${nuevas} sin ver todavía</p>
<div class="modos">
<button class="prim" data-m="diez" ${pool.length ? '' : 'disabled'}><b>Sesión de 10</b><span>Al azar con los filtros de arriba</span></button>
<button data-m="repaso" ${pool.length ? '' : 'disabled'}><b>Para repasar hoy</b><span>${hoy ? plural(hoy, 'pregunta') + ' te toca repasar hoy' : 'Hoy no te toca ninguna: primero lo que menos sabés'}</span></button>
<button data-m="nuevas" ${nuevas ? '' : 'disabled'}><b>Solo las nuevas</b><span>${nuevas ? plural(nuevas, 'pregunta') + ' que todavía no respondiste' : 'Ya respondiste todas'}</span></button>
<button data-m="errores" ${ne ? '' : 'disabled'}><b>Mis errores</b><span>${ne ? plural(ne, 'pregunta') + ' para repasar' : 'Todavía no tenés'}</span></button>
<button data-m="todas" ${pool.length ? '' : 'disabled'}><b>Todas las filtradas</b><span>${plural(pool.length, 'pregunta')}, en orden al azar</span></button>
<button data-m="azar"><b>Una al azar</b><span>Prioriza errores y no vistas</span></button>
</div>
<p class="sub" style="margin-top:18px">¿Querés simular una evaluación? Probá el <a href="#examen">examen rápido</a>: sin explicaciones hasta el final.${errores().length ? ' Para repasar en papel, <a href="#errores">imprimí tus errores</a> agrupados por tema.' : ''}</p>`);
  if ($('#ret')) $('#ret').onclick = () => ir('#sesion');
  $$('#fo button').forEach(b => b.onclick = () => { SAVE.pensar = b.dataset.o === '1'; guardar(); vPracticar(); $(`#fo [data-o="${b.dataset.o}"]`).focus(); });
  $$('#ft button').forEach(b => b.onclick = () => {
    const k = b.dataset.t;
    if (k === '*') FILT.temas = new Set(TEMAS.map(t => t.id));
    else if (FILT.temas.size === TEMAS.length) FILT.temas = new Set([k]);
    else { FILT.temas.has(k) ? FILT.temas.delete(k) : FILT.temas.add(k); if (!FILT.temas.size) FILT.temas = new Set(TEMAS.map(t => t.id)); }
    vPracticar(); $(`#ft [data-t="${k}"]`).focus();
  });
  $$('#fp button').forEach(b => b.onclick = () => { FILT.tipo = b.dataset.p; vPracticar(); $(`#fp [data-p="${b.dataset.p}"]`).focus(); });
  $$('#fd button').forEach(b => b.onclick = () => { FILT.dif = +b.dataset.d; vPracticar(); $(`#fd [data-d="${b.dataset.d}"]`).focus(); });
  $$('.modos button').forEach(b => b.onclick = () => b.dataset.m === 'azar' ? ir('#azar') : empezar(b.dataset.m));
  enfocar();
}
function caja(q) { const r = SAVE.q[q.id]; return r ? r.b : 0.5; }
/* Prioridad de repaso: lo vencido primero (lo más atrasado antes), después lo que menos sabés. */
function prioridad(pool) {
  const venc = pool.filter(q => tocaHoy(SAVE.q[q.id])).sort((a, b) => vence(SAVE.q[a.id]) - vence(SAVE.q[b.id]));
  const resto = shuffle(pool.filter(q => !venc.includes(q))).sort((a, b) => caja(a) - caja(b));
  return venc.concat(resto);
}
function empezar(m, arg) {
  if (!FILT) FILT = filtroNuevo();
  let items, nom;
  const pool = filtrados();
  if (m === 'diez') { items = shuffle(pool).slice(0, 10); nom = 'Sesión de 10'; }
  else if (m === 'repaso') { items = shuffle(prioridad(pool.concat(chkHoy())).slice(0, 10)); nom = 'Para repasar hoy'; }
  else if (m === 'hoy') { items = shuffle(pendQ().slice(0, 15)); nom = 'Para repasar hoy'; }
  else if (m === 'caso') { const k = KI[arg]; if (!k) return; items = k.preguntas.slice(); nom = 'Caso: ' + k.t; }
  else if (m === 'nuevas') { items = shuffle(pool.filter(q => !SAVE.q[q.id])).slice(0, 10); nom = 'Preguntas nuevas'; }
  else if (m === 'todas') { items = shuffle(pool); nom = 'Todas las filtradas'; }
  /* errores: arg = id de un tema, '*' = todos (Inicio) o nada = los temas filtrados en Practicar */
  else if (m === 'errores') { items = shuffle(errores().filter(q => arg === '*' || (arg ? q.tema === arg : FILT.temas.has(q.tema)))).slice(0, 15); nom = 'Mis errores'; }
  else if (m === 'tema') { items = shuffle(prioridad(TI[arg].preguntas).slice(0, 10)); nom = TI[arg].t; }
  /* una lección: sus preguntas del banco y de los casos más su control; primero lo vencido y lo que menos sabés */
  else if (m === 'leccion') { const L = LI[arg]; if (!L) return; items = shuffle(prioridad(QLR[arg] || []).slice(0, 10)); nom = 'Lección: ' + L.t; }
  else if (m === 'lista') { items = arg; nom = 'Repaso de la sesión'; }
  /* las que fallaste en un checkpoint, para corregirlas antes de volver a rendir */
  else if (m === 'corregir') { items = shuffle(arg.map(id => QI[id]).filter(Boolean)); nom = 'Corregir mis errores'; }
  if (!items || !items.length) return;
  RUN = { nom, items, i: 0, res: [], hist: [], vuelta: new Set(), fin: false, t0: Date.now() };
  ir('#sesion');
}
function barraSesion(nombre, i, n, extra) {
  return `<div class="barsesion"><div class="info"><small>${nombre}</small><b>Pregunta ${i + 1} de ${n}</b></div>${extra || ''}<button type="button" id="salir">Salir <kbd>Esc</kbd></button></div>`;
}
function vSesion() {
  const R = RUN; if (!R || R.fin) return ir('#practicar');
  /* Si saliste después de responder sin tocar «Siguiente», al volver se sigue con la próxima. */
  if (R.res.length > R.i) { R.i++; if (R.i >= R.items.length) { R.fin = true; return ir('#resultado'); } }
  const it = R.items[R.i];
  shell('practicar', `${barraSesion(R.nom, R.i, R.items.length, `<div class="info" style="flex:0"><small>Bien</small><b>${R.res.filter(Boolean).length}</b></div>`)}
<ol class="pips" aria-hidden="true">${R.items.map((_, k) => `<li class="${k < R.res.length ? (R.res[k] ? 'ok' : 'err') : k === R.i ? 'cur' : ''}"></li>`).join('')}</ol>
<section class="hoja" id="hq"></section><div class="sigue" id="sigue"></div>
<p class="atajos">Atajos: ${SAVE.pensar ? '<kbd>Espacio</kbd> muestra las opciones · ' : ''}<kbd>1</kbd>–<kbd>7</kbd> elige · <kbd>Enter</kbd> comprueba y sigue · <kbd>Esc</kbd> sale</p>`, { foco: true, titulo: R.nom });
  $('#salir').onclick = salirSesion;
  /* Una fallada o adivinada vuelve al final de la sesión (una vez) */
  const vuelve = () => {
    if (R.vuelta.has(it.id) || R.nom === 'Repaso de la sesión') return false;
    R.vuelta.add(it.id); R.items.push(it);
    if (R.items.length > $$('.pips li').length) $('.pips').insertAdjacentHTML('beforeend', '<li></li>');
    return true;
  };
  const ponerSig = () => {
    const ult = R.i === R.items.length - 1;
    $('#sigue').innerHTML = `<button type="button" class="ficha" id="sig">${ult ? 'Ver resultado' : 'Siguiente'} <kbd>Enter</kbd></button>`;
    $('#sig').onclick = () => { if (ult) { R.fin = true; ir('#resultado'); } else { R.i++; vSesion(); } };
    $('#sig').focus({ preventScroll: true });
  };
  pregunta($('#hq'), it, {
    pista: true, pensar: !!SAVE.pensar, onDone: ok => {
      R.res.push(ok); R.hist.push(it.id);
      if (!ok && vuelve()) $('#hq .fb').insertAdjacentHTML('beforeend', '<p class="vuelve">↻ Esta pregunta vuelve al final de la sesión.</p>');
      $$('.pips li')[R.i].className = ok ? 'ok' : 'err';
      ponerSig();
    },
    onAdiv: () => { if (!vuelve()) return ''; ponerSig(); return ' Vuelve al final de esta sesión.'; }
  });
  const f = $('#hq .verops, #hq .ops button, #hq .pool button, #hq select'); if (f) f.focus({ preventScroll: true });
}
function salirSesion() {
  if (RUN && RUN.res.length) { RUN.fin = true; ir('#resultado'); } else { RUN = null; ir('#practicar'); }
}
function notaDe(ok, n) { return n ? Math.max(1, Math.round(10 * ok / n)) : 0; }
function desglose(items, okDe) {
  const t = {};
  items.forEach(it => { const e = t[it.tema] || (t[it.tema] = { ok: 0, n: 0 }); e.n++; if (okDe(it)) e.ok++; });
  return `<ul class="desglose">${TEMAS.filter(x => t[x.id]).map(x => { const e = t[x.id]; return `<li class="t${x.n}"><span>${x.t}</span><span class="pc">${e.ok}/${e.n}</span><div class="barra"><i style="width:${pct(e.ok / e.n)}%"></i></div></li>`; }).join('')}</ul>`;
}
function listaMalas(malas, respDe) {
  return `<ul class="malas">${malas.map(it => { const T = TI[it.tema]; return `<li class="hoja"><span class="tag">${TIPO[it.t]}</span><span class="tag">${dot(T)}${T.t}</span>${tagFuera(it)}
<p class="q">${it.t === 'comp' ? it.q.replace('___', '<b>___</b>') : it.q}</p>${respDe ? `<span class="tu">Tu respuesta: ${respTexto(it, respDe(it))}</span><br>` : ''}<span class="bien">Correcta: ${solTexto(it)}</span>
<p>${it.w}</p>${LI[it.l] ? `<p><a href="#leccion/${it.l}">Repasar la lección: ${LI[it.l].t}</a></p>` : ''}</li>`; }).join('')}</ul>`;
}
function vResultado() {
  const R = RUN; if (!R) return ir('#practicar');
  const pri = {}, seg = {};
  R.hist.forEach((id, k) => { if (!(id in pri)) pri[id] = R.res[k]; else seg[id] = R.res[k]; });
  const ids = Object.keys(pri), ok = ids.filter(i => pri[i]).length, n = ids.length, nota = notaDe(ok, n);
  const malas = ids.filter(i => !pri[i]).map(i => QI[i]), rec = malas.filter(it => seg[it.id]).length;
  const min = Math.max(1, Math.round((Date.now() - R.t0) / 60000));
  shell('practicar', `<p class="saludo">${R.nom} · terminada</p>
<div class="nota"><div class="n10">${nota}<small>/10</small></div><dl><dt>Preguntas</dt><dd>${n}</dd><dt>Bien al primer intento</dt><dd>${ok}</dd><dt>Mal</dt><dd>${n - ok}${rec ? ` (recuperaste ${rec})` : ''}</dd><dt>Tiempo</dt><dd>${min} min</dd></dl></div>
<p class="sub">${nota >= 8 ? '¡Muy bien!' : nota >= 6 ? 'Bien, falta pulir.' : 'Hay que repasar.'} La nota cuenta solo el primer intento de cada pregunta.</p>
${desglose(ids.map(i => QI[i]), it => pri[it.id])}
${malas.length ? `<h2 class="sec">Las que fallaste</h2>${listaMalas(malas)}` : '<p>No fallaste ninguna.</p>'}
<div class="acciones">${malas.length ? '<button class="ficha" id="rep">Repetir las que fallé</button>' : ''}<button class="pri" id="otra">Otra sesión</button><button id="vol">Volver al inicio</button></div>`, { titulo: 'Resultado' });
  if ($('#rep')) $('#rep').onclick = () => empezar('lista', shuffle(malas));
  $('#otra').onclick = () => { RUN = null; ir('#practicar'); };
  $('#vol').onclick = () => { RUN = null; ir('#inicio'); };
  enfocar();
}

/* ===== Mis errores: todos juntos, por tema y en el orden de las lecciones, para leer o imprimir ===== */
function vErrores() {
  const E = errores(), orden = q => LI[q.l] ? LECS.indexOf(LI[q.l]) : 999;
  const por = TEMAS.map(t => [t, E.filter(q => q.tema === t.id).sort((a, b) => orden(a) - orden(b))]).filter(([, L]) => L.length);
  shell('practicar', `<div class="cab"><h1>Mis errores</h1><span>${plural(E.length, 'pregunta')}</span></div>
<p class="sub">Las preguntas que respondiste mal la última vez, con la correcta y la explicación. Cuando la respondés bien, sale de la lista. Para repasar en papel, imprimila o guardala en PDF: se ocultan los menús.</p>
${E.length ? `<div class="acciones noprint"><button class="ficha" id="prac">Practicar mis errores</button><button class="pri" id="imp">Imprimir o guardar en PDF</button></div>
${por.map(([t, L]) => `<h2 class="sec">${dos(t.n)} · ${t.t} <small>${plural(L.length, 'pregunta')}</small></h2>${listaMalas(L)}`).join('')}`
      : '<p class="vacio">No tenés errores por ahora. Los que tengas en Practicar, en los exámenes o en los controles de lectura aparecen acá.</p><div class="acciones"><button class="ficha" id="prac0">Ir a practicar</button></div>'}`, { titulo: 'Mis errores' });
  if ($('#prac')) $('#prac').onclick = () => empezar('errores', '*');
  if ($('#imp')) $('#imp').onclick = () => window.print();
  if ($('#prac0')) $('#prac0').onclick = () => ir('#practicar');
  enfocar();
}

/* ===== Una al azar ===== */
let AZ = null;
function elegirAzar() {
  /* nunca repite la pregunta anterior (salvo que el banco tenga una sola) */
  const prev = AZ && AZ.q, otra = q => q !== prev;
  const e = errores().filter(q => !q.chk && otra(q)), nv = QB.filter(q => !SAVE.q[q.id] && otra(q));
  const resto = QB.length > 1 ? QB.filter(otra) : QB;
  const pool = e.length && Math.random() < 0.6 ? e : nv.length ? nv : resto;
  return pool[Math.floor(Math.random() * pool.length)];
}
function vAzar() {
  if (!QB.length) return ir('#inicio');
  if (!AZ || AZ.usada) AZ = { q: elegirAzar(), usada: false };
  const it = AZ.q;
  shell('practicar', `<div class="barsesion"><div class="info"><small>Una al azar</small><b>Prioriza tus errores y las que no viste</b></div><button type="button" id="salir">Salir <kbd>Esc</kbd></button></div>
<section class="hoja" id="hq"></section><div class="sigue" id="sigue"></div>
<p class="atajos">Atajos: ${SAVE.pensar ? '<kbd>Espacio</kbd> muestra las opciones · ' : ''}<kbd>1</kbd>–<kbd>7</kbd> elige · <kbd>Enter</kbd> otra · <kbd>Esc</kbd> sale</p>`, { foco: true, titulo: 'Una al azar' });
  $('#salir').onclick = () => { AZ = null; ir('#inicio'); };
  pregunta($('#hq'), it, {
    pista: true, pensar: !!SAVE.pensar, onDone: () => {
      AZ.usada = true;
      $('#sigue').innerHTML = `<button type="button" class="ficha" id="sig">Otra al azar <kbd>Enter</kbd></button><button type="button" id="volver">Volver al inicio</button>`;
      $('#sig').onclick = () => vAzar();
      $('#volver').onclick = () => { AZ = null; ir('#inicio'); };
      $('#sig').focus({ preventScroll: true });
    }
  });
  const f = $('#hq .verops, #hq .ops button, #hq .pool button, #hq select'); if (f) f.focus({ preventScroll: true });
}

/* ===== Examen rápido ===== */
let EXA = null, EFILT = null;
function vExamen() {
  if (EXA && EXA.fin) return vExamenFin();
  if (EXA) return vExamenRun();
  if (!EFILT) EFILT = { temas: new Set(TEMAS.map(t => t.id)), n: 15 };
  const todos = EFILT.temas.size === TEMAS.length, disp = QB.filter(q => EFILT.temas.has(q.tema)).length;
  shell('examen', `<div class="cab"><h1>Examen rápido</h1><span>${QB.length} preguntas disponibles</span></div>
<p class="sub">Preguntas al azar de los temas que elijas, <b>sin explicaciones hasta el final</b>. Al terminar ves la nota sobre 10, cómo te fue en cada tema y la explicación de las que fallaste. Es práctica libre: no da rango (los rangos se ganan en la <a href="#ruta">ruta</a>).</p>
<p class="foco-t">Temas</p><div class="chips" id="ft"><button data-t="*" aria-pressed="${todos}">Todos</button>${TEMAS.map(t => `<button data-t="${t.id}" aria-pressed="${!todos && EFILT.temas.has(t.id)}" style="--tc:var(--t${t.n})"><i></i>${t.t}</button>`).join('')}</div>
<p class="foco-t">Largo</p><div class="chips" id="fn"><button data-n="15" aria-pressed="${EFILT.n === 15}">Rápido · 15 preguntas</button><button data-n="30" aria-pressed="${EFILT.n === 30}">Largo · 30 preguntas</button></div>
<p class="foco-t">Reloj</p><div class="chips" id="fr"><button data-r="1" aria-pressed="${!!SAVE.reloj}">Mostrar el tiempo</button><button data-r="0" aria-pressed="${!SAVE.reloj}">Sin reloj</button></div>
<p class="cuenta" role="status">${Math.min(EFILT.n, disp)} preguntas de ${disp} disponibles con estos temas</p>
<div class="acciones"><button class="ficha" id="empezar" ${disp ? '' : 'disabled'}>Empezar el examen</button></div>`);
  $$('#ft button').forEach(b => b.onclick = () => {
    const k = b.dataset.t;
    if (k === '*') EFILT.temas = new Set(TEMAS.map(t => t.id));
    else if (EFILT.temas.size === TEMAS.length) EFILT.temas = new Set([k]);
    else { EFILT.temas.has(k) ? EFILT.temas.delete(k) : EFILT.temas.add(k); if (!EFILT.temas.size) EFILT.temas = new Set(TEMAS.map(t => t.id)); }
    vExamen(); $(`#ft [data-t="${k}"]`).focus();
  });
  $$('#fn button').forEach(b => b.onclick = () => { EFILT.n = +b.dataset.n; vExamen(); $(`#fn [data-n="${b.dataset.n}"]`).focus(); });
  $$('#fr button').forEach(b => b.onclick = () => { SAVE.reloj = b.dataset.r === '1'; guardar(); vExamen(); $(`#fr [data-r="${b.dataset.r}"]`).focus(); });
  $('#empezar').onclick = () => { armarExamen(); vExamenRun(); };
  enfocar();
}
function armarExamen() {
  /* reparte las preguntas entre los temas elegidos, sin repetir; de cada caso entra a lo sumo una pregunta */
  const porTema = TEMAS.filter(t => EFILT.temas.has(t.id)).map(t => shuffle(t.banco));
  const items = [], casos = new Set(); let k = 0;
  while (items.length < EFILT.n && porTema.some(a => a.length)) {
    const a = porTema[k++ % porTema.length]; if (!a.length) continue;
    const q = a.pop(); if (q.caso) { if (casos.has(q.caso)) continue; casos.add(q.caso); }
    items.push(q);
  }
  EXA = { items: shuffle(items), i: 0, resp: [], t0: Date.now(), fin: false, temas: [...EFILT.temas] };
}
function examenTema(tid) {
  EFILT = { temas: new Set([tid]), n: 15 };
  armarExamen(); ir('#examen');
}
function tiempo(ms) { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${dos(s % 60)}`; }
function vExamenRun() {
  const E = EXA, it = E.items[E.i], ult = E.i === E.items.length - 1;
  shell('examen', `${barraSesion('Examen rápido', E.i, E.items.length, SAVE.reloj ? `<div class="info" style="flex:0"><small>Tiempo</small><b class="reloj" id="reloj">${tiempo(Date.now() - E.t0)}</b></div>` : '')}
<ol class="pips" aria-hidden="true">${E.items.map((_, k) => `<li class="${k < E.i ? 'res' : k === E.i ? 'cur' : ''}"></li>`).join('')}</ol>
<section class="hoja" id="hq"></section>
<div class="sigue"><button type="button" class="ficha" id="sig" disabled>${ult ? 'Terminar y ver la nota' : 'Siguiente'} <kbd>Enter</kbd></button><button type="button" id="saltar">${ult ? 'Terminar sin responder' : 'Saltar'}</button></div>
<p class="atajos">Sin explicaciones hasta el final. <kbd>1</kbd>–<kbd>7</kbd> elige · <kbd>Enter</kbd> sigue</p>`, { foco: true, titulo: 'Examen rápido' });
  if (SAVE.reloj) RELOJ = setInterval(() => { const r = $('#reloj'); if (r) r.textContent = tiempo(Date.now() - E.t0); }, 1000);
  const ctl = pregunta($('#hq'), it, { examen: true, onListo: v => { $('#sig').disabled = !v; } });
  const avanzar = r => { E.resp[E.i] = r; if (ult) { terminarExamen(); } else { E.i++; vExamenRun(); } };
  $('#sig').onclick = () => avanzar(ctl.resp());
  $('#saltar').onclick = () => avanzar(null);
  $('#salir').onclick = () => { if (confirm('¿Terminar el examen ahora? Las preguntas sin responder cuentan como mal.')) terminarExamen(); };
  const f = $('#hq .ops button, #hq .pool button, #hq select'); if (f) f.focus({ preventScroll: true });
}
function terminarExamen() {
  const E = EXA; E.fin = true; E.t1 = Date.now();
  E.ok = E.items.map((it, k) => { const ok = evaluarResp(it, E.resp[k] == null ? null : E.resp[k]); if (E.resp[k] != null) registrar(it, ok); return ok; });
  if (E.temas && E.temas.length === 1 && E.items.length >= 10) {
    const tid = E.temas[0], nota = notaDe(E.ok.filter(Boolean).length, E.items.length);
    SAVE.exa[tid] = Math.max(SAVE.exa[tid] || 0, nota); guardar();
  }
  ir('#examen');
}
function vExamenFin() {
  const E = EXA, n = E.items.length, ok = E.ok.filter(Boolean).length, nota = notaDe(ok, n);
  const malas = E.items.filter((_, k) => !E.ok[k]), resp = new Map(E.items.map((it, k) => [it, E.resp[k]]));
  const sin = E.items.filter((_, k) => E.resp[k] == null).length;
  shell('examen', `<p class="saludo">Examen rápido · terminado</p>
<div class="nota"><div class="n10">${nota}<small>/10</small></div><dl><dt>Preguntas</dt><dd>${n}</dd><dt>Bien</dt><dd>${ok}</dd><dt>Mal</dt><dd>${n - ok - sin}</dd>${sin ? `<dt>Sin responder</dt><dd>${sin}</dd>` : ''}<dt>Tiempo</dt><dd>${tiempo(E.t1 - E.t0)}</dd></dl></div>
<p class="sub">${nota >= 8 ? '¡Muy bien!' : nota >= 6 ? 'Aprobado, pero hay temas para pulir.' : 'Todavía no: mirá qué tema falla y repasalo.'}</p>
<h2 class="sec">Por tema</h2>${desglose(E.items, it => E.ok[E.items.indexOf(it)])}
${malas.length ? `<h2 class="sec">Las que fallaste</h2>${listaMalas(malas, it => resp.get(it))}` : '<p>No fallaste ninguna.</p>'}
<div class="acciones">${malas.length ? '<button class="ficha" id="rep">Practicar las que fallé</button>' : ''}<button class="pri" id="otro">Otro examen</button><button id="vol">Volver al inicio</button></div>`, { titulo: 'Resultado del examen' });
  if ($('#rep')) $('#rep').onclick = () => { EXA = null; empezar('lista', shuffle(malas)); };
  $('#otro').onclick = () => { EXA = null; vExamen(); };
  $('#vol').onclick = () => { const t = E.temas && E.temas.length === 1 ? E.temas[0] : null; EXA = null; ir(t ? '#tema/' + t : '#inicio'); };
  if (E.temas && E.temas.length === 1) $('#vol').textContent = 'Volver al tema';
  enfocar();
}

/* ===== Ruta y rangos: vistas ===== */
let CPR = null; // resultado del último examen de checkpoint
/* Insignias: SVG propio. El hexágono suma un adorno por rango: anillo (Plata), remaches (Oro), alas (Platino),
   gema (Esmeralda), corona (Master), corona grande y alas largas (Grandmaster) y rayos (Challenger).
   Después de Platino, la insignia de un rango ganado lleva aura (ver .aura en estilo.css). */
const AURA_DESDE = 5;
const RK_COL = [null, // claro, medio, oscuro (relleno metálico) y color de la letra
  ['#f8c89a', '#c47f42', '#6b3f1b', '#2b1405'], ['#ffffff', '#c6cfd9', '#66727f', '#1d2733'], ['#fff4b8', '#f0c542', '#93700a', '#2e2200'],
  ['#d8fffb', '#5fcac1', '#17655f', '#05302c'], ['#cdf9e0', '#2fbf71', '#0b5630', '#03210f'], ['#efe7ff', '#a184f2', '#432595', '#14082f'],
  ['#ffd8d1', '#e5594b', '#781b13', '#2a0603'], ['#fff7c9', '#f5cf5a', '#2f6fb0', '#0b1d33']];
let INSIG_N = 0;
const hexa = (rad, cy = 50) => [0, 1, 2, 3, 4, 5].map(k => `${(50 + rad * Math.cos(k * Math.PI / 3)).toFixed(1)},${(cy + rad * Math.sin(k * Math.PI / 3)).toFixed(1)}`).join(' ');
const rombo = (x, y, w, h) => `M${x} ${y - h}L${x + w} ${y}L${x} ${y + h}L${x - w} ${y}Z`;
function insignia(r, cls = '', aura = r >= AURA_DESDE) {
  const ext = /\bextra\b/.test(cls);
  cls = cls.replace(/\bextra\b/, 'mas'); // .extra ya es el bloque «Para saber más» de las lecciones
  if (!r || ext) return `<span class="insig r0 ${cls}" aria-hidden="true"><svg viewBox="0 0 100 100"><polygon class="hx-vacio" points="${hexa(32)}"/><text class="vacia" x="50" y="51">${ext ? '+' : '–'}</text></svg></span>`;
  const id = 'rk' + (++INSIG_N), [cl, md, os, tx] = RK_COL[r], G = `url(#${id})`, borde = `stroke="${os}" stroke-width="2.5" stroke-linejoin="round"`;
  let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="${cl}"/><stop offset=".5" stop-color="${md}"/><stop offset="1" stop-color="${os}"/></linearGradient>`
    + `<linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>`
    + `<linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${os}"/><stop offset="1" stop-color="${cl}"/></linearGradient></defs>`;
  if (r === 8) s += `<g fill="${cl}" stroke="${os}" stroke-width=".8" opacity=".95">${Array.from({ length: 12 }, (_, k) => { const a = (k * 30 + 15) * Math.PI / 180, b = 0.13, p = (ang, d) => `${(50 + d * Math.cos(ang)).toFixed(1)} ${(50 + d * Math.sin(ang)).toFixed(1)}`; return `<path d="M${p(a - b, 30)}L${p(a, 50)}L${p(a + b, 30)}Z"/>`; }).join('')}</g>`;
  if (r >= 4) { const ala = r >= 7 ? 'M17 50L0 34L6 50L0 66Z' : 'M17 50L3 40L8 50L3 60Z'; s += `<path d="${ala}" fill="${G}" ${borde}/><path d="${ala}" transform="matrix(-1 0 0 1 100 0)" fill="${G}" ${borde}/>`; }
  if (r >= 6) s += `<path d="${r >= 7 ? 'M28 24L27 9L35 15L40 4L45 14L50 0L55 14L60 4L65 15L73 9L72 24Z' : 'M31 24L31 8L40 15L50 2L60 15L69 8L69 24Z'}" fill="${G}" ${borde}/>`;
  s += `<polygon points="${hexa(34)}" fill="${G}" ${borde.replace('2.5', '3')}/><polygon points="${hexa(30)}" fill="url(#${id}b)"/>`;
  if (r >= 2) s += `<polygon points="${hexa(26.5)}" fill="none" stroke="url(#${id}c)" stroke-width="2.2" stroke-linejoin="round"/>`;
  if (r >= 3) s += `<path d="${r >= 5 ? '' : rombo(50, 20.6, 4.5, 4.5)}${rombo(50, 79.4, 4.5, 4.5)}" fill="${cl}" ${borde.replace('2.5', '1.5')}/>`;
  if (r === 5) s += `<path d="${rombo(50, 15, 9, 12)}" fill="${G}" ${borde}/><path d="M41 15H59M50 3V27" stroke="${cl}" stroke-width="1.2" opacity=".8"/>`;
  if (r >= 6) s += `<path d="${rombo(50, 80, 6, 8)}" fill="${G}" ${borde.replace('2.5', '2')}/>`;
  const L = RANGOS[r].i.toUpperCase(); // en la tipografía stencil, «Pt» se lee «P†»
  s += `<text class="${L.length > 1 ? 'dos' : ''}" x="50" y="51" fill="${tx}" stroke="${cl}">${L}</text>`;
  return `<span class="insig r${r}${aura ? ' aura' : ''} ${cls}" aria-hidden="true"><svg viewBox="0 0 100 100">${s}</svg></span>`;
}
const estrellas = n => `<span class="estrellas" role="img" aria-label="${n} de 3 estrellas">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>`;
const fecha = t => new Date(t).toLocaleDateString('es-AR', { day: 'numeric', month: 'short' });
const temasTxt = cp => typeof cp.temas !== 'string' ? Object.keys(cp.temas).map(t => TI[t].t).join(' y ') : cp.r === 8 ? 'Toda la materia, como en el final' : cp.casos ? 'Toda la materia, con casos de estudio' : 'Toda la materia';
function reglasHTML(cp) {
  const n = nPreg(cp), D = mayorResto(n, cp.mix);
  const tt = Object.entries(temasDe(cp)).map(([t, k]) => `${TI[t].t} ${k}`).join(' · ') + (cp.rep ? ` · ${cp.rep} de repaso de los temas anteriores` : '');
  return `<ul class="reglas">
<li><b>${n} preguntas</b>: ${tt}.</li>
<li><b>Nivel</b>: ${D[0]} de recordar, ${D[1]} de comprender y ${D[2]} de aplicar${cp.casos ? `; al menos ${cp.casos} de casos de estudio` : ''}.</li>
${cp.des ? `<li><b>Desarrollo</b>: ${plural(cp.des, 'pregunta')} para responder escribiendo${cp.des > 1 ? ', de unidades distintas' : ''}. Al final comparás con la respuesta modelo y marcás los puntos clave que pusiste.</li>` : ''}
<li><b>Tiempo</b>: ${cp.lim ? `${cp.lim} minutos para las preguntas${cp.des ? ` y ${cp.des * DES_MIN} para el desarrollo` : ''}. Si se termina, lo que falta cuenta como mal.` : 'sin límite.'}</li>
<li><b>Para aprobar</b>: ${minimo(cp)} de ${n} preguntas bien${cp.des ? ` y ${pct(cp.dmin)} % o más de los puntos clave del desarrollo` : ''}.</li>
<li>Sin pistas ni explicaciones hasta el final. Si se cierra la página, el examen sigue donde estaba${cp.lim ? ' y el reloj no se detiene' : ''}.</li>
</ul>`;
}
const prepHTML = P => `<ul class="prepa">${P.map(p => `<li class="${p.ok ? 'ok' : ''}"><span class="mk" aria-label="${p.ok ? 'Cumplido' : 'Pendiente'}"></span><div><b>${p.t}</b><small>${p.d}</small></div>${p.h ? `<a href="${p.h}">Ir</a>` : ''}</li>`).join('')}</ul>`;
const lineaInt = x => `${fecha(x.t)} · ${x.ok} de ${x.n}${x.d != null ? ` · desarrollo ${pct(x.d)} %` : ''} · ${x.ap ? 'Aprobado ' + estrellas(x.est || 1) : 'No aprobado'}`;

/* Tarjeta del rango en Inicio */
function tarjetaRango() {
  const r = rango(), c = SAVE.cur, v = vigencia(), sig = RUTA.find(x => x.r === r + 1), bj = SAVE.rk.baja;
  let linea, btn;
  if (c && specCP(c.cp)) { linea = `Tenés un examen en curso: <b>${nombreLargo(specCP(c.cp))}</b>.`; btn = ['Seguir el examen', '#cp/' + c.cp]; }
  else if (v && v.riesgo) { linea = `Tu rango está en riesgo: defendelo antes del ${fecha(v.baja)} o bajás a ${RANGOS[r - 1].n}.`; btn = ['Defender', '#cp/def']; }
  else if (sig) {
    const e = estadoCP(sig), pr = preparacion(sig);
    linea = `Próximo: <b>${nombreCP(sig)} · ${RANGOS[sig.r].n}</b> — ${sig.t}. ` + (e === 'bloq' ? 'Antes, aprobá el extra de Calidad y auditoría.'
      : e === 'listo' ? 'Listo para rendir.' : `Preparación: ${pr.filter(x => x.ok).length} de ${pr.length}.`);
    btn = e === 'listo' ? ['Rendir el ' + nombreCP(sig), '#cp/' + sig.id] : ['Ver la ruta', '#ruta'];
  } else { linea = `Llegaste a la cima. ${v ? `Defendelo cuando quieras: te ${v.quedan === 1 ? 'queda' : 'quedan'} ${plural(v.quedan, 'día')} de vigencia.` : ''}`; btn = v ? ['Defender', '#cp/def'] : ['Ver la ruta', '#ruta']; }
  if (bj && !bj.visto) { linea = `Bajaste de ${RANGOS[bj.de].n} a ${RANGOS[bj.a].n}: pasaron ${BAJA} días sin defender el rango. ` + linea; bj.visto = 1; guardar(); }
  return `<div class="rango-card">${insignia(r, 'lg')}<div><small>Tu rango</small><b>${RANGOS[r].n}</b><span>${linea}</span></div><div class="acc"><button class="ficha" id="rk" data-h="${btn[1]}">${btn[0]}</button></div></div>`;
}

/* ----- La ruta ----- */
function vRuta(p) {
  const r = rango(), v = vigencia(), c = SAVE.cur, aps = RUTA.filter(x => aprobado(x.id)).length;
  const sigR = RUTA.find(x => x.r === r + 1);
  const nodo = cp => {
    const e = estadoCP(cp), reg = cpVer(cp.id), perdido = reg.ap && !cp.extra && cp.r > r, enCurso = c && c.cp === cp.id;
    const pr = preparacion(cp), prOk = pr.filter(x => x.ok).length;
    const chip = enCurso ? 'En curso' : e === 'ap' ? 'Aprobado ' + estrellas(reg.est || 1) : e === 'bloq' ? 'Bloqueado'
      : perdido ? 'Lo perdiste: volvé a rendirlo' : e === 'listo' ? 'Listo para rendir' : `Preparando · ${prOk} de ${pr.length}`;
    let linea = '';
    if (e === 'bloq') linea = cp.extra ? 'Se abre cuando aprobás el CP1.' : cp.r === 6 && CAL_ENTRA && !aprobado('cal') && r >= 5 ? 'Antes tenés que aprobar el extra de Calidad y auditoría.' : `Se abre cuando aprobás el ${nombreCP(RUTA[cp.k - 1])}.`;
    else if (e === 'ap') linea = `Mejor nota: ${pct(reg.mejor)} % · aprobado el ${fecha(reg.ap)}`;
    const boton = enCurso ? `<button class="ficha" data-h="#cp/${cp.id}">Seguir el examen</button>`
      : e === 'bloq' ? '' : e === 'ap' ? `<button data-h="#cp/${cp.id}">Volver a rendir</button>`
        : `<button class="${cp === sigR || cp.extra ? 'ficha' : ''}" data-h="#cp/${cp.id}">Rendir</button>`;
    const lecs = typeof cp.temas !== 'string' ? Object.keys(cp.temas).map(tid => { const t = TI[tid], m = t.lecciones.reduce((s, l) => s + l.min, 0); return `<li><a href="#tema/${tid}">${t.t}</a>: ${plural(t.lecciones.length, 'lección', 'lecciones')}, ${m} min de lectura.</li>`; }).join('')
      : `<li>Toda la materia: repasá con <a href="#examen">examen rápido</a>, <a href="#tarjetas">tarjetas</a>, <a href="#desarrollo">desarrollo</a> y «Mis errores» hasta vaciarlo.</li>`;
    return `<li class="cp ${e}${cp === sigR ? ' sig' : ''}" id="${cp.id}">${insignia(cp.r, cp.extra ? 'extra' : '', e === 'ap' && !perdido && cp.r >= AURA_DESDE)}
<div class="cp-txt"><small>${nombreCP(cp)}${cp.r ? ' · ' + RANGOS[cp.r].n : ''}</small><b>${cp.t}</b><span class="cp-temas">${temasTxt(cp)}</span><span class="cp-est">${chip}</span>${linea ? `<span class="cp-linea">${linea}</span>` : ''}</div>
<div class="cp-acc">${boton}</div>
<details${p === cp.id ? ' open' : ''}><summary>Detalle del checkpoint</summary><div>
<p>${cp.d}</p>
<h3>Qué estudiar</h3><ul class="reglas">${lecs}</ul>
${pr.length ? `<h3>Preparación recomendada</h3>${prepHTML(pr)}` : ''}
<h3>Cómo es el examen</h3>${reglasHTML(cp)}
${reg.int.length ? `<h3>Tus intentos</h3><ul class="intentos">${reg.int.slice().reverse().map(x => `<li>${lineaInt(x)}</li>`).join('')}</ul>` : ''}
</div></details></li>`;
  };
  let vig = '';
  if (v) {
    vig = `<div class="hoy vig${v.riesgo ? ' riesgo' : ''}"><div><small>Vigencia de tu rango</small><b>${v.riesgo ? `En riesgo: si no lo defendés antes del ${fecha(v.baja)}, bajás a ${RANGOS[r - 1].n}` : `Te ${v.quedan === 1 ? 'queda' : 'quedan'} ${plural(v.quedan, 'día')}`}</b>
<span>Master, Grandmaster y Challenger se defienden cada ${VIG} días con un examen corto de 15 preguntas. Podés defenderlo cuando quieras, las veces que quieras: cada defensa aprobada renueva los ${VIG} días.</span></div>
<div class="acc"><button class="ficha" data-h="#cp/def">Defender</button></div></div>`;
  }
  shell('ruta', `<div class="cab"><h1>Ruta y rangos</h1><span>${aps} de ${RUTA.length} checkpoints aprobados</span></div>
<div class="rango-card">${insignia(r, 'xl')}<div><small>Tu rango</small><b>${RANGOS[r].n}</b><span>${sigR ? `Próximo: ${nombreCP(sigR)} · ${RANGOS[sigR.r].n} — ${sigR.t}.` : 'Llegaste a la cima.'}${r >= 6 ? ' Estás listo para el final.' : ''}</span></div></div>
${vig}
<p class="sub">Cada checkpoint termina con un examen. Aprobarlo te da el rango y abre el siguiente. Del 1 al 5 cubrís el programa por bloques; del 6 al 8, toda la materia mezclada. La preparación es una recomendación: podés rendir igual. Las reglas en corto están en <a href="#guia">Cómo estudiar</a>.</p>
<ol class="ruta">${RUTA.map(nodo).join('')}</ol>
<h2 class="sec">Checkpoint extra</h2>
<ol class="ruta">${nodo(CP_CAL)}</ol>`);
  $$('#vista [data-h]').forEach(b => b.onclick = () => ir(b.dataset.h));
  if (p && document.getElementById(p)) document.getElementById(p).scrollIntoView(); else enfocar();
}

/* ----- Un checkpoint: reglas, preguntas, desarrollo, corrección y resultado ----- */
function vCP(id) {
  const cp = specCP(id), c = SAVE.cur;
  if (!cp) { if (c && c.cp === id) { SAVE.cur = null; guardar(); } return ir('#ruta'); }
  if (c && c.cp === id) return c.fase === 'q' ? vCPRun() : c.fase === 'd' ? vCPDes() : vCPCorr();
  if (CPR && CPR.cp === id) return vCPFin();
  const e = cp.def ? null : estadoCP(cp), pr = preparacion(cp), falta = pr.filter(x => !x.ok);
  let bloqueo = '';
  if (c) bloqueo = `Tenés otro examen en curso: <a href="#cp/${c.cp}">${nombreLargo(specCP(c.cp))}</a>. Terminalo primero.`;
  else if (e === 'bloq') bloqueo = cp.extra ? 'Se abre cuando aprobás el CP1.' : cp.r === 6 && CAL_ENTRA && !aprobado('cal') && rango() >= 5 ? 'Antes tenés que aprobar el extra de Calidad y auditoría.' : `Se abre cuando aprobás el ${nombreCP(RUTA[cp.k - 1])}.`;
  const reg = cpVer(cp.id);
  shell('ruta', `<p class="miga"><a href="#ruta">Ruta y rangos</a> /</p>
<div class="cp-cab">${insignia(cp.r, cp.extra ? 'lg extra' : 'lg', cp.r >= AURA_DESDE && (cp.def || (aprobado(cp.id) && cp.r <= rango())))}<div><p class="saludo">${nombreLargo(cp)}</p><h1>${cp.t}</h1></div></div>
<p class="sub">${cp.d}</p>
<h2 class="sec">Cómo es el examen</h2>${reglasHTML(cp)}
${pr.length ? `<h2 class="sec">Preparación recomendada</h2>${prepHTML(pr)}` : ''}
${reg.int.length ? `<h2 class="sec">Tus intentos</h2><ul class="intentos">${reg.int.slice().reverse().map(x => `<li>${lineaInt(x)}</li>`).join('')}</ul>` : ''}
${bloqueo ? `<p class="aviso-cp">${bloqueo}</p>` : ''}
<div class="acciones"><button class="ficha" id="emp"${bloqueo ? ' disabled' : ''}>Empezar el examen</button><button id="vol">Volver a la ruta</button></div>`, { titulo: nombreLargo(cp) });
  $('#vol').onclick = () => ir('#ruta/' + (cp.def ? '' : cp.id));
  $('#emp').onclick = () => {
    if (falta.length && !confirm(`Todavía no completaste la preparación recomendada (${falta.map(x => x.t).join(', ')}). ¿Rendir igual?`)) return;
    empezarCP(cp);
  };
  enfocar();
}
function empezarCP(cp) {
  const items = armarCP(cp); if (!items.length) return;
  SAVE.cur = { cp: cp.id, ids: items.map(q => q.id), resp: [], i: 0, t0: Date.now(), lim: (cp.lim || 0) * 6e4, des: elegirDes(cp), fase: 'q', dt0: 0, di: 0, dtxt: [], dk: [] };
  CPR = null; guardar(); ir('#cp/' + cp.id);
}
/* El reloj sigue aunque cierres la página: al volver, si se terminó el tiempo, se pasa a la parte siguiente */
function relojCP() {
  const c = SAVE.cur; if (!c || !c.lim) return;
  if (c.fase === 'q' && Date.now() >= c.t0 + c.lim) { c.fase = 'd'; c.dt0 = c.t0 + c.lim; c.di = 0; guardar(); }
  if (c.fase === 'd' && c.des.length && Date.now() >= c.dt0 + c.des.length * DES_MIN * 6e4) { c.fase = 'g'; guardar(); }
}
function finPreguntas() {
  const c = SAVE.cur; clearInterval(RELOJ);
  c.fase = 'd'; c.dt0 = Date.now(); c.di = 0; guardar(); render();
}
function vCPRun() {
  const c = SAVE.cur, cp = specCP(c.cp), N = c.ids.length;
  while (c.i < N && !QI[c.ids[c.i]]) c.i++; // por si cambió el banco
  if (c.i >= N) return finPreguntas();
  const it = QI[c.ids[c.i]], ult = c.i === N - 1, resta = () => c.t0 + c.lim - Date.now();
  shell('ruta', `${barraSesion(nombreLargo(cp), c.i, N, `<div class="info" style="flex:0"><small>${c.lim ? 'Te quedan' : 'Tiempo'}</small><b class="reloj${c.lim && resta() < 6e4 ? ' poco' : ''}" id="reloj">${tiempo(c.lim ? Math.max(0, resta()) : Date.now() - c.t0)}</b></div>`)}
<ol class="pips" aria-hidden="true">${c.ids.map((_, k) => `<li class="${k < c.i ? 'res' : k === c.i ? 'cur' : ''}"></li>`).join('')}</ol>
<section class="hoja" id="hq"></section>
<div class="sigue"><button type="button" class="ficha" id="sig" disabled>${ult ? (c.des.length ? 'Seguir con el desarrollo' : 'Terminar y ver el resultado') : 'Siguiente'} <kbd>Enter</kbd></button><button type="button" id="saltar">${ult ? 'Terminar sin responder' : 'Saltar'}</button></div>
<p class="atajos">Sin pistas ni explicaciones hasta el final. <kbd>1</kbd>–<kbd>7</kbd> elige · <kbd>Enter</kbd> sigue · <kbd>Esc</kbd> termina</p>`, { foco: true, titulo: nombreLargo(cp) });
  RELOJ = setInterval(() => {
    const el = $('#reloj'); if (!el) return;
    if (!c.lim) { el.textContent = tiempo(Date.now() - c.t0); return; }
    const q = resta(); if (q <= 0) return finPreguntas();
    el.textContent = tiempo(q); el.classList.toggle('poco', q < 6e4);
  }, 1000);
  const ctl = pregunta($('#hq'), it, { examen: true, onListo: v => { $('#sig').disabled = !v; } });
  const avanzar = r => { c.resp[c.i] = r; c.i++; guardar(); if (c.i >= N) finPreguntas(); else vCPRun(); };
  $('#sig').onclick = () => avanzar(ctl.resp());
  $('#saltar').onclick = () => avanzar(null);
  $('#salir').onclick = () => {
    if (confirm(c.des.length ? '¿Terminar las preguntas ahora? Las que no respondiste cuentan como mal. Después sigue el desarrollo.' : '¿Terminar el examen ahora? Las preguntas sin responder cuentan como mal.')) finPreguntas();
  };
  const f = $('#hq .ops button, #hq .pool button, #hq select'); if (f) f.focus({ preventScroll: true });
}
/* Desarrollo: primero se escribe todo con el reloj; la corrección viene después, sin tiempo */
function vCPDes() {
  const c = SAVE.cur, cp = specCP(c.cp), N = c.des.length, fin = c.dt0 + N * DES_MIN * 6e4;
  if (!N) { cerrarCP(); return vCPFin(); }
  if (c.di >= N || Date.now() >= fin) { c.fase = 'g'; guardar(); return vCPCorr(); }
  const k = c.di, d = DI[c.des[k]];
  if (!d) { c.di++; guardar(); return vCPDes(); }
  const T = TI[d.tema], ult = k === N - 1;
  shell('ruta', `<div class="barsesion"><div class="info"><small>${nombreLargo(cp)} · Desarrollo</small><b>Pregunta ${k + 1} de ${N}</b></div><div class="info" style="flex:0"><small>Te quedan</small><b class="reloj" id="reloj">${tiempo(fin - Date.now())}</b></div><button type="button" id="salir">Terminar <kbd>Esc</kbd></button></div>
<article class="hoja des">
<span class="tag t${T.n}">${dot(T)}${T.t}</span>
<h1 class="qq">${d.q}</h1>
<label class="consigna" for="txt">Escribí sin mirar el material. Arrancá por la idea central y justificá con un ejemplo. Tenés ${plural(N * DES_MIN, 'minuto')} para ${N > 1 ? 'las ' + N + ' preguntas' : 'esta pregunta'}; la corrección viene al final, sin reloj.</label>
<textarea id="txt" class="resp" rows="10" placeholder="Escribí acá…">${esc(c.dtxt[k] || '')}</textarea>
<p class="cuenta" id="pal" aria-live="polite"></p>
</article>
<div class="sigue"><button type="button" class="ficha" id="sig">${ult ? 'Terminar y corregir' : 'Siguiente pregunta'}</button></div>`, { foco: true, titulo: 'Desarrollo · ' + nombreLargo(cp) });
  const tx = $('#txt'), cuenta = () => { const n = tx.value.trim().split(/\s+/).filter(Boolean).length; $('#pal').textContent = n ? plural(n, 'palabra') : ''; };
  cuenta();
  tx.oninput = () => { c.dtxt[k] = tx.value; cuenta(); clearTimeout(DES_T); DES_T = setTimeout(guardar, 400); };
  const sigue = () => { c.dtxt[k] = tx.value; c.di++; guardar(); vCPDes(); };
  RELOJ = setInterval(() => { const q = fin - Date.now(), el = $('#reloj'); if (q <= 0) return sigue(); if (el) { el.textContent = tiempo(q); el.classList.toggle('poco', q < 6e4); } }, 1000);
  $('#sig').onclick = sigue;
  $('#salir').onclick = () => { if (confirm('¿Terminar el desarrollo ahora y pasar a corregirlo?')) { c.dtxt[k] = tx.value; c.di = N; guardar(); vCPDes(); } };
  tx.focus({ preventScroll: true });
}
function vCPCorr() {
  const c = SAVE.cur, cp = specCP(c.cp);
  shell('ruta', `<p class="saludo">${nombreLargo(cp)} · última parte</p><div class="cab"><h1>Corregí tu desarrollo</h1></div>
<p class="sub">Compará cada respuesta con la modelo y marcá los puntos clave que pusiste, aunque sea con otras palabras. Marcá con honestidad: el rango solo te sirve si es real. Para aprobar necesitás ${pct(cp.dmin)} % o más de los puntos clave, en promedio.</p>
${c.des.map((id, k) => {
    const d = DI[id]; if (!d) return '';
    const T = TI[d.tema], tx = (c.dtxt[k] || '').trim(), kk = c.dk[k] || [];
    return `<article class="hoja des"><span class="tag t${T.n}">${dot(T)}${T.t}</span><h2 class="qq">${d.q}</h2>
<div class="tu-resp"><b>Tu respuesta</b>${tx ? `<p>${esc(tx).replace(/\n/g, '<br>')}</p>` : '<p><em>No escribiste nada: vale 0.</em></p>'}</div>
<div class="modelo"><h3>Respuesta modelo</h3>${d.a}<p class="meta">Fuente: ${d.src}</p></div>
${tx ? `<div class="puntos"><h3>¿Pusiste estos puntos clave?</h3>${d.k.map((p, i) => `<label><input type="checkbox" data-k="${k}" data-i="${i}"${kk.includes(i) ? ' checked' : ''}><span>${p}</span></label>`).join('')}<p class="pje" id="pje${k}" role="status"></p></div>` : ''}
</article>`;
  }).join('')}
<div class="acciones"><button class="ficha" id="fin">Ver el resultado</button></div>`, { foco: true, titulo: 'Corregí tu desarrollo' });
  const pinta = k => { const d = DI[c.des[k]], el = $('#pje' + k); if (el) el.innerHTML = `<b>${(c.dk[k] || []).length} de ${d.k.length} puntos.</b>`; };
  c.des.forEach((_, k) => pinta(k));
  $$('.puntos input').forEach(x => x.onchange = () => {
    const k = +x.dataset.k, i = +x.dataset.i; c.dk[k] = (c.dk[k] || []).filter(y => y !== i); if (x.checked) c.dk[k].push(i); guardar(); pinta(k);
  });
  $('#fin').onclick = () => { cerrarCP(); vCPFin(); };
  enfocar();
}
function cerrarCP() {
  const c = SAVE.cur; if (!c) return;
  const cp = specCP(c.cp), ahora = Date.now(); clearInterval(RELOJ);
  if (!cp) { SAVE.cur = null; guardar(); return; }
  const P = c.ids.map((id, k) => ({ it: QI[id], r: c.resp[k] == null ? null : c.resp[k] })).filter(x => x.it);
  P.forEach(x => { x.ok = evaluarResp(x.it, x.r); if (x.r != null) registrar(x.it, x.ok); });
  const D = c.des.map((id, k) => {
    const d = DI[id]; if (!d) return null;
    const txt = (c.dtxt[k] || '').trim(), kk = txt ? (c.dk[k] || []) : [];
    if (txt) { // cuenta como desarrollo hecho y como una vuelta del repaso espaciado
      const ant = SAVE.des[id] && SAVE.des[id].v ? SAVE.des[id] : null;
      const R = SAVE.des[id] = { txt: c.dtxt[k], k: kk.slice(), v: 1, t: ahora, b0: ant ? desCaja(d, ant) : 0 };
      if (ant) R.ant = { txt: ant.rep && ant.ant ? ant.ant.txt : ant.txt, k: ant.k || [], t: ant.t };
      desMarcar(d, R);
    }
    return { d, txt, k: kk, v: kk.length / d.k.length };
  }).filter(Boolean);
  const n = P.length, ok = P.filter(x => x.ok).length, dval = D.length ? D.reduce((s, x) => s + x.v, 0) / D.length : null;
  const pasa = n > 0 && ok >= minimo(cp, n) && (dval == null || dval >= cp.dmin - 1e-9);
  const est = !pasa ? 0 : ok === n && (dval == null || dval >= 0.9) ? 3 : ok >= 0.9 * n ? 2 : 1;
  const antes = rango(), reg = cpReg(cp.id);
  const intento = { t: ahora, n, ok, d: dval, dur: ahora - c.t0, ids: P.map(x => x.it.id), dids: D.map(x => x.d.id), mal: P.filter(x => !x.ok).map(x => x.it.id), ap: pasa ? 1 : 0, est };
  if (cp.def) intento.r = cp.r;
  reg.int.push(intento); if (reg.int.length > 10) reg.int.shift();
  if (pasa) {
    if (!reg.ap) reg.ap = ahora;
    reg.mejor = Math.max(reg.mejor, ok / n); reg.est = Math.max(reg.est, est);
    if (cp.def || cp.r >= 6) { SAVE.rk.vig = ahora; delete SAVE.rk.baja; }
    if (!cp.def && !cp.extra && SAVE.rk.tope != null && cp.r > SAVE.rk.tope) SAVE.rk.tope = cp.r >= baseRango() ? null : cp.r;
  }
  SAVE.cur = null; guardar();
  CPR = { cp: c.cp, spec: cp, P, D, n, ok, dval, pasa, est, antes, despues: rango(), intento };
}
function vCPFin() {
  const R = CPR; if (!R) return ir('#ruta');
  const cp = R.spec, sube = R.despues > R.antes, need = minimo(cp, R.n), sin = R.P.filter(x => x.r == null).length;
  const malas = R.P.filter(x => !x.ok).map(x => x.it), resp = new Map(R.P.map(x => [x.it, x.r])), okDe = new Map(R.P.map(x => [x.it, x.ok]));
  const prox = RUTA.find(x => x.r === R.despues + 1);
  let msg;
  if (!R.pasa) {
    const fp = Math.max(0, need - R.ok), fd = R.dval != null && R.dval < cp.dmin - 1e-9;
    msg = `Te ${fp === 1 ? 'faltó' : 'faltaron'} ${fp ? plural(fp, 'pregunta') : ''}${fp && fd ? ' y ' : ''}${fd ? 'puntos clave en el desarrollo' : ''}. `
      + (cp.def ? 'Repasá lo que fallaste y volvé a intentar la defensa cuando quieras.' : 'Repasá lo que fallaste y volvé a rendir cuando quieras: sale otra selección de preguntas. Fallar no te baja de rango.');
  } else if (cp.def) msg = `Defendiste tu rango: vale por ${VIG} días más.`;
  else if (sube) msg = R.despues === 8 ? `Llegaste a la cima. Defendé el rango cada ${VIG} días para sostenerlo hasta el final.`
    : R.despues === 6 ? `Estás listo para el final. ${prox ? `Se abrió el ${nombreCP(prox)} · ${RANGOS[prox.r].n}.` : ''} Desde ahora el rango se defiende cada ${VIG} días.`
      : prox ? `Se abrió el ${nombreCP(prox)} · ${RANGOS[prox.r].n}: ${prox.t}.` : '';
  else msg = cp.extra ? 'Aprobaste el checkpoint extra.' : `Ya tenías este checkpoint. Tu mejor nota es ${pct(cpVer(cp.id).mejor)} %.`;
  shell('ruta', `<p class="saludo">${nombreLargo(cp)} · terminado</p>
${sube ? `<div class="ascenso">${insignia(R.despues, 'xl')}<div><small>${R.antes ? 'Subiste de rango' : 'Tu primer rango'}</small><b>¡Llegaste a ${RANGOS[R.despues].n}!</b></div></div>` : ''}
<p class="veredicto ${R.pasa ? 'si' : 'no'}"><b>${R.pasa ? 'Aprobado' : 'Todavía no'}</b>${R.pasa ? ' ' + estrellas(R.est) : ''}</p>
<div class="nota"><div class="n10">${R.ok}<small>/${R.n}</small></div><dl><dt>Para aprobar</dt><dd>${need}</dd><dt>Bien</dt><dd>${R.ok}</dd><dt>Mal</dt><dd>${R.n - R.ok - sin}</dd>${sin ? `<dt>Sin responder</dt><dd>${sin}</dd>` : ''}${R.dval != null ? `<dt>Desarrollo</dt><dd>${pct(R.dval)} % (mín. ${pct(cp.dmin)} %)</dd>` : ''}<dt>Tiempo</dt><dd>${tiempo(R.intento.dur)}</dd></dl></div>
<p class="sub">${msg}</p>
<h2 class="sec">Por tema</h2>${desglose(R.P.map(x => x.it), it => okDe.get(it))}
${R.D.length ? `<h2 class="sec">Desarrollo</h2><ul class="desglose">${R.D.map(x => `<li class="t${TI[x.d.tema].n}"><span>${corto(x.d.q, 90)}</span><span class="pc">${x.k.length}/${x.d.k.length}</span><div class="barra"><i style="width:${pct(x.v)}%"></i></div></li>`).join('')}</ul>` : ''}
${malas.length ? `<h2 class="sec">Las que fallaste</h2>${listaMalas(malas, it => resp.get(it))}` : '<p>No fallaste ninguna.</p>'}
<div class="acciones">${malas.length ? '<button class="ficha" id="corr">Corregir mis errores</button>' : ''}${R.pasa && (cp.def || R.est === 3) ? '' : `<button${malas.length ? '' : ' class="ficha"'} id="otra">${cp.def ? 'Defender de nuevo' : 'Rendir de nuevo'}</button>`}<button class="pri" id="ruta">Ver la ruta</button><button id="vol">Volver al inicio</button></div>`, { titulo: 'Resultado · ' + nombreLargo(cp) });
  if ($('#corr')) $('#corr').onclick = () => empezar('corregir', R.intento.mal);
  if ($('#otra')) $('#otra').onclick = () => { CPR = null; ir('#cp/' + R.cp); };
  $('#ruta').onclick = () => ir('#ruta' + (cp.def ? '' : '/' + cp.id));
  $('#vol').onclick = () => ir('#inicio');
  enfocar();
}

/* ===== Tarjetas ===== */
let TFILT = null, DECK = null;
const cajaC = c => { const r = SAVE.card[c.id]; return r ? r.b : -1; };
function vTarjetas() {
  if (DECK && !DECK.fin) return vTarjeta();
  if (DECK && DECK.fin) return vTarjetasFin();
  if (!TFILT) TFILT = new Set(TEMAS.map(t => t.id));
  const todos = TFILT.size === TEMAS.length, pool = CARDS.filter(c => TFILT.has(c.tema));
  const sab = pool.filter(c => cajaC(c) > 0).length, rep = pool.filter(c => cajaC(c) === 0 || tocaHoy(SAVE.card[c.id])).length, nv = pool.filter(c => cajaC(c) < 0).length;
  shell('tarjetas', `<div class="cab"><h1>Tarjetas</h1><span>${CARDS.length} tarjetas</span></div>
<p class="sub">Leé el concepto y <b>decí la definición en voz alta antes de darla vuelta</b>. Si la sabías, vuelve a salir cada vez más espaciada (mañana, en 3 días, en una semana…); si no, sale de nuevo en este mazo y queda para repasar hoy. Primero salen las que te toca repasar hoy, pero podés pasar todas las veces que quieras.</p>
<p class="foco-t">Temas</p><div class="chips" id="ft"><button data-t="*" aria-pressed="${todos}">Todos</button>${TEMAS.map(t => `<button data-t="${t.id}" aria-pressed="${!todos && TFILT.has(t.id)}" style="--tc:var(--t${t.n})"><i></i>${t.t}</button>`).join('')}</div>
<p class="cuenta" role="status">${pool.length} tarjetas · ${sab} sabidas · ${rep} para repasar · ${nv} sin ver</p>
<div class="modos"><button class="prim" data-m="20" ${pool.length ? '' : 'disabled'}><b>Mazo de 20</b><span>Primero las que menos sabés</span></button>
<button data-m="rep" ${rep ? '' : 'disabled'}><b>Solo para repasar</b><span>${rep ? plural(rep, 'tarjeta') : 'No tenés'}</span></button>
<button data-m="todas" ${pool.length ? '' : 'disabled'}><b>Todas</b><span>${pool.length} tarjetas al azar</span></button></div>`);
  $$('#ft button').forEach(b => b.onclick = () => {
    const k = b.dataset.t;
    if (k === '*') TFILT = new Set(TEMAS.map(t => t.id));
    else if (TFILT.size === TEMAS.length) TFILT = new Set([k]);
    else { TFILT.has(k) ? TFILT.delete(k) : TFILT.add(k); if (!TFILT.size) TFILT = new Set(TEMAS.map(t => t.id)); }
    vTarjetas(); $(`#ft [data-t="${k}"]`).focus();
  });
  $$('.modos button').forEach(b => b.onclick = () => {
    let cs = shuffle(pool);
    /* primero las que toca repasar hoy, después las nuevas, después las que menos sabés */
    const prio = c => tocaHoy(SAVE.card[c.id]) ? -2 : cajaC(c) < 0 ? -1 : cajaC(c);
    if (b.dataset.m === '20') cs = cs.sort((a, c) => prio(a) - prio(c)).slice(0, 20);
    if (b.dataset.m === 'rep') cs = cs.filter(c => cajaC(c) === 0 || tocaHoy(SAVE.card[c.id]));
    DECK = { cs: shuffle(cs), i: 0, vuelta: false, sab: new Set(), rep: new Set(), veces: {}, fin: false };
    vTarjeta();
  });
  enfocar();
}
function vTarjeta() {
  const D = DECK, c = D.cs[D.i], T = TI[c.tema];
  const dorso = `<div class="dorso">${c.d}${LI[c.l] ? `<p style="margin:.6em 0 0;font-size:.85rem"><a href="#leccion/${c.l}">Lección: ${LI[c.l].t}</a></p>` : ''}</div>`;
  const botones = `<button type="button" class="sabia" id="si">La sabía <kbd>1</kbd></button><button type="button" class="repasar" id="no">Repasar <kbd>2</kbd></button>`;
  shell('tarjetas', `<div class="barsesion"><div class="info"><small>Tarjetas</small><b>${D.i + 1} de ${D.cs.length}</b></div><div class="info" style="flex:0"><small>Sabidas</small><b>${D.sab.size}</b></div><button type="button" id="salir">Terminar <kbd>Esc</kbd></button></div>
<ol class="pips" aria-hidden="true">${D.cs.map((_, k) => `<li class="${k < D.i ? 'res' : k === D.i ? 'cur' : ''}"></li>`).join('')}</ol>
<section class="hoja tarjeta"><div><span class="tag">${dot(T)}${T.t}</span></div><p class="frente">${c.f}</p>
<div id="dorso" aria-live="polite">${D.vuelta ? dorso : ''}</div>
<div class="acc" id="tacc">${D.vuelta ? botones : `<button type="button" class="pri" id="voltear">Dar vuelta <kbd>Espacio</kbd></button>`}</div></section>`, { foco: true, titulo: 'Tarjetas' });
  $('#salir').onclick = () => { D.fin = true; vTarjetasFin(); };
  /* Al dar vuelta se llena el #dorso que ya existe: así el lector de pantalla lee la definición. */
  const activar = () => { $('#si').onclick = () => res(true); $('#no').onclick = () => res(false); };
  if ($('#voltear')) {
    $('#voltear').onclick = () => { D.vuelta = true; $('#dorso').innerHTML = dorso; $('#tacc').innerHTML = botones; activar(); $('#si').focus(); };
    $('#voltear').focus({ preventScroll: true });
  }
  const res = sabia => {
    const r = SAVE.card[c.id] || (SAVE.card[c.id] = { b: 0, n: 0 });
    r.n++; r.b = sabia ? Math.min(CAJA_MAX, r.b + 1) : 0; r.t = Date.now(); guardar();
    if (sabia) { D.sab.add(c.id); D.rep.delete(c.id); }
    else { D.rep.add(c.id); D.veces[c.id] = (D.veces[c.id] || 0) + 1; if (D.veces[c.id] <= 2) D.cs.splice(Math.min(D.cs.length, D.i + 4), 0, c); }
    D.vuelta = false; D.i++;
    if (D.i >= D.cs.length) { D.fin = true; vTarjetasFin(); } else vTarjeta();
  };
  if (D.vuelta) activar();
}
function vTarjetasFin() {
  const D = DECK, unicas = new Set(D.cs.slice(0, D.i).map(c => c.id));
  shell('tarjetas', `<p class="saludo">Mazo terminado</p><h1 style="font-size:2rem;margin-bottom:10px">${D.sab.size} de ${unicas.size} sabidas</h1>
<p class="sub">${D.rep.size ? `${D.rep.size === 1 ? 'Quedó 1 tarjeta' : `Quedaron ${D.rep.size} tarjetas`} para repasar: ${D.rep.size === 1 ? 'repasala' : 'repasalas'} ahora o ${D.rep.size === 1 ? 'sale' : 'salen'} primero la próxima vez.` : 'Todas sabidas. ¡Bien!'}</p>
<div class="acciones">${D.rep.size ? '<button class="ficha" id="rep">Repasarlas ahora</button>' : ''}<button class="${D.rep.size ? 'pri' : 'ficha'}" id="otro">Otro mazo</button><button id="vol">Volver al inicio</button></div>`, { titulo: 'Tarjetas' });
  if ($('#rep')) $('#rep').onclick = () => { const cs = shuffle(D.cs.filter((c, k, a) => D.rep.has(c.id) && a.indexOf(c) === k)); DECK = { cs, i: 0, vuelta: false, sab: new Set(), rep: new Set(), veces: {}, fin: false }; vTarjeta(); };
  $('#otro').onclick = () => { DECK = null; vTarjetas(); };
  $('#vol').onclick = () => { DECK = null; ir('#inicio'); };
  enfocar();
}

/* ===== ¿En qué se diferencian? =====
   Pares de conceptos que se confunden. Primero decís la diferencia; después ves la tabla comparativa y te calificás.
   La tenía: sube una caja · A medias o No la tenía: queda para repasar hoy y sale de nuevo en este mazo (1 o hasta 2 veces). */
let FFILT = null, FDECK = null;
const difSabida = p => !!(SAVE.dif[p.id] && SAVE.dif[p.id].b > 0);
function difEstado(p) {
  const r = SAVE.dif[p.id];
  return !r ? 'Nueva' : tocaHoy(r) ? 'Toca hoy' : 'Vuelve el ' + fecha(vence(r));
}
function mazoDif(ps) {
  if (!ps.length) return;
  FDECK = { ps: shuffle(ps), i: 0, vuelta: false, ult: {}, veces: {}, fin: false };
  ir('#diferencias');
}
function vDiferencias(p) {
  if (DFI[p]) { // un par suelto (desde un tema o la lista): mazo de uno, y la dirección vuelve a #diferencias
    FDECK = { ps: [DFI[p]], i: 0, vuelta: false, ult: {}, veces: {}, fin: false };
    history.replaceState(null, '', '#diferencias');
  }
  if (FDECK && !FDECK.fin) return vDif();
  if (FDECK && FDECK.fin) return vDifFin();
  const con = TEMAS.filter(t => DIFS.some(x => x.tema === t.id));
  if (!FFILT) FFILT = new Set(con.map(t => t.id));
  const todos = con.every(t => FFILT.has(t.id)), pool = DIFS.filter(x => FFILT.has(x.tema));
  const hoy = pool.filter(x => tocaHoy(SAVE.dif[x.id])), nv = pool.filter(x => !SAVE.dif[x.id]).length, sab = pool.filter(difSabida).length;
  shell('diferencias', `<div class="cab"><h1>¿En qué se diferencian?</h1><span>${plural(DIFS.length, 'par', 'pares')} de conceptos</span></div>
<p class="sub">Los conceptos que más se confunden en los exámenes, de a dos. Antes de ver la comparación, <b>decí o escribí en qué se diferencian</b>: un criterio y cómo es cada uno («A mira…; B, en cambio…»). Después compará con la tabla y decí si la tenías. Vuelven espaciadas, como las tarjetas.</p>
${con.length ? `<p class="foco-t">Temas</p><div class="chips" id="ft"><button data-t="*" aria-pressed="${todos}">Todos</button>${con.map(t => `<button data-t="${t.id}" aria-pressed="${!todos && FFILT.has(t.id)}" style="--tc:var(--t${t.n})"><i></i>${t.t}</button>`).join('')}</div>
<p class="cuenta" role="status">${plural(pool.length, 'par', 'pares')} · ${sab} que tenías · ${hoy.length} para repasar hoy · ${nv} sin ver</p>
<div class="modos"><button class="prim" data-m="10" ${pool.length ? '' : 'disabled'}><b>Mazo de 10</b><span>Primero las que tocan hoy y las nuevas</span></button>
<button data-m="hoy" ${hoy.length ? '' : 'disabled'}><b>Las que tocan hoy</b><span>${hoy.length ? plural(hoy.length, 'par', 'pares') : 'Hoy no te toca ninguna'}</span></button>
<button data-m="todas" ${pool.length ? '' : 'disabled'}><b>Todas</b><span>${plural(pool.length, 'par', 'pares')} al azar</span></button></div>
${con.filter(t => FFILT.has(t.id)).map(t => `<h2 class="sec">${dos(t.n)} · ${t.t}</h2><ul class="lecs t${t.n}">${pool.filter(x => x.tema === t.id).map(x => `<li class="${difSabida(x) ? 'leida' : ''}${tocaHoy(SAVE.dif[x.id]) ? ' toca' : ''}"><a href="#diferencias/${x.id}"><span class="chk" aria-label="${difSabida(x) ? 'La tenías' : 'Sin repasar'}"></span><div><b>${x.a} <span class="vs">vs.</span> ${x.b}</b>${LI[x.l] ? `<small>Lección: ${LI[x.l].t}</small>` : ''}</div><span class="min">${difEstado(x)}</span></a></li>`).join('')}</ul>`).join('')}`
      : '<p class="vacio">No se encontró <code>datos/diferencias.js</code>.</p>'}`);
  $$('#ft button').forEach(b => b.onclick = () => {
    const k = b.dataset.t, ids = con.map(t => t.id);
    if (k === '*') FFILT = new Set(ids);
    else if (todos) FFILT = new Set([k]);
    else { FFILT.has(k) ? FFILT.delete(k) : FFILT.add(k); if (!FFILT.size) FFILT = new Set(ids); }
    vDiferencias(); $(`#ft [data-t="${k}"]`).focus();
  });
  $$('.modos button').forEach(b => b.onclick = () => {
    const prio = x => { const r = SAVE.dif[x.id]; return tocaHoy(r) ? -2 : !r ? -1 : r.b; };
    mazoDif(b.dataset.m === 'hoy' ? hoy : b.dataset.m === '10' ? shuffle(pool).sort((x, y) => prio(x) - prio(y)).slice(0, 10) : pool);
  });
  enfocar();
}
function vDif() {
  const D = FDECK, p = D.ps[D.i], T = TI[p.tema];
  const dorso = `<div class="cmp">${tabla(['', p.a, p.b], p.c)}${clave('La clave', `<p>${p.clave}</p>`)}<p class="meta">${tagFuera(p)}Fuente: ${p.src}${LI[p.l] ? ` · <a href="#leccion/${p.l}">Lección: ${LI[p.l].t}</a>` : ''}</p></div>`;
  const botones = `<button type="button" class="sabia" id="f1">La tenía <kbd>1</kbd></button><button type="button" id="f2">A medias <kbd>2</kbd></button><button type="button" class="repasar" id="f3">No la tenía <kbd>3</kbd></button>`;
  const ok = Object.values(D.ult).filter(n => n === 1).length;
  shell('diferencias', `<div class="barsesion"><div class="info"><small>¿En qué se diferencian?</small><b>${D.i + 1} de ${D.ps.length}</b></div><div class="info" style="flex:0"><small>Las tenías</small><b>${ok}</b></div><button type="button" id="salir">Terminar <kbd>Esc</kbd></button></div>
<ol class="pips" aria-hidden="true">${D.ps.map((_, k) => `<li class="${k < D.i ? 'res' : k === D.i ? 'cur' : ''}"></li>`).join('')}</ol>
<section class="hoja dif"><div><span class="tag t${T.n}">${dot(T)}${T.t}</span></div>
<p class="frente">¿En qué se diferencian <b>${p.a}</b> y <b>${p.b}</b>?</p>
<label class="consigna" for="dtxt">Decilo en voz alta o escribilo acá (no se guarda): un criterio y cómo es cada uno.</label>
<textarea id="dtxt" class="resp" rows="3" placeholder="Opcional. Por ejemplo: «${esc(sinTags(p.a))} …; ${esc(sinTags(p.b))}, en cambio, …»"></textarea>
<div id="dorso" aria-live="polite">${D.vuelta ? dorso : ''}</div>
<div class="acc" id="facc">${D.vuelta ? botones : '<button type="button" class="pri" id="voltear">Ver la comparación <kbd>Espacio</kbd></button>'}</div></section>
<p class="atajos">Atajos: <kbd>Espacio</kbd> muestra la comparación · <kbd>1</kbd> la tenía · <kbd>2</kbd> a medias · <kbd>3</kbd> no la tenía · <kbd>Esc</kbd> termina</p>`, { foco: true, titulo: '¿En qué se diferencian?' });
  $('#salir').onclick = () => { D.fin = true; vDifFin(); };
  const activar = () => [1, 2, 3].forEach(n => { $('#f' + n).onclick = () => res(n); });
  if ($('#voltear')) {
    $('#voltear').onclick = () => { D.vuelta = true; $('#dtxt').readOnly = true; $('#dorso').innerHTML = dorso; $('#facc').innerHTML = botones; activar(); $('#f1').focus({ preventScroll: true }); $('#dorso').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
    $('#voltear').focus({ preventScroll: true });
  } else activar();
  const res = n => {
    const r = SAVE.dif[p.id] || (SAVE.dif[p.id] = { b: 0, n: 0 });
    r.n++; r.b = n === 1 ? Math.min(CAJA_MAX, r.b + 1) : 0; r.t = Date.now(); guardar();
    D.ult[p.id] = n;
    if (n > 1) { D.veces[p.id] = (D.veces[p.id] || 0) + 1; if (D.veces[p.id] <= n - 1) D.ps.splice(Math.min(D.ps.length, D.i + 4), 0, p); }
    D.vuelta = false; D.i++;
    if (D.i >= D.ps.length) { D.fin = true; vDifFin(); } else vDif();
  };
}
function vDifFin() {
  const D = FDECK, ids = Object.keys(D.ult);
  if (!ids.length) { FDECK = null; return vDiferencias(); }
  const n = k => ids.filter(i => D.ult[i] === k).length, flojas = ids.filter(i => D.ult[i] !== 1).map(i => DFI[i]).filter(Boolean);
  shell('diferencias', `<p class="saludo">Mazo terminado</p><h1 style="font-size:2rem;margin-bottom:10px">${n(1)} de ${plural(ids.length, 'par', 'pares')}: las tenías</h1>
<p class="sub">${flojas.length ? `${[n(2) ? n(2) + ' a medias' : '', n(3) ? n(3) + ' que no tenías' : ''].filter(Boolean).join(' y ')}: ${flojas.length === 1 ? 'sigue' : 'siguen'} en «Para repasar hoy» hasta que la${flojas.length === 1 ? '' : 's'} tengas. Releé la lección y ${flojas.length === 1 ? 'repasala' : 'repasalas'} ahora o cuando quieras.` : 'Todas. ¡Bien! Vuelven cada vez más espaciadas.'}</p>
${flojas.length ? `<h2 class="sec">Para releer</h2><ul class="lecs">${flojas.map(x => `<li><a href="${LI[x.l] ? '#leccion/' + x.l : '#diferencias/' + x.id}"><span class="chk"></span><div><b>${x.a} <span class="vs">vs.</span> ${x.b}</b>${LI[x.l] ? `<small>Lección: ${LI[x.l].t}</small>` : ''}</div></a></li>`).join('')}</ul>` : ''}
<div class="acciones">${flojas.length ? '<button class="ficha" id="rep">Repasarlas ahora</button>' : ''}<button class="${flojas.length ? 'pri' : 'ficha'}" id="otro">Otro mazo</button><button id="vol">Volver al inicio</button></div>`, { titulo: '¿En qué se diferencian?' });
  if ($('#rep')) $('#rep').onclick = () => mazoDif(flojas);
  $('#otro').onclick = () => { FDECK = null; vDiferencias(); };
  $('#vol').onclick = () => { FDECK = null; ir('#inicio'); };
  enfocar();
}

/* ===== Desarrollo: responder con tus palabras ===== */
const parrafos = s => s && s.trim() ? esc(s.trim()).replace(/\n+/g, '<br>') : '<em>No quedó escrita: la respondiste en voz alta.</em>';
function vDesarrollo(p) {
  if (DI[p]) return vDesItem(DI[p]);
  const tsel = TI[p] ? p : null, con = TEMAS.filter(t => t.desarrollo.length);
  const lista = con.filter(t => !tsel || t.id === tsel), pd = pendD();
  const nota = d => {
    const r = SAVE.des[d.id];
    if (r && r.rep) return 'Repaso empezado';
    if (pd.includes(d)) return 'Toca repasarla';
    if (desHecha(d)) return 'Vuelve el ' + fecha(desVence(d));
    return r && r.txt ? 'Borrador guardado' : '';
  };
  shell('desarrollo', `<div class="cab"><h1>Desarrollo</h1><span>${DES.length} preguntas · ${DES.filter(desHecha).length} hechas</span></div>
<p class="sub">Preguntas para responder con tus palabras, como en el parcial o en la defensa oral del final. Escribí (o decí en voz alta) tu respuesta <b>antes</b> de ver la modelo; después marcá qué puntos clave pusiste. Las que hiciste <b>vuelven</b> para que las escribas de nuevo sin mirar: si te faltaron ideas quedan para repasar hoy mismo, y si las pusiste, cada vez más espaciadas. Igual podés reescribir cualquiera cuando quieras. Lo que escribís queda guardado en este navegador.</p>
${pd.length ? `<div class="hoy"><div><small>Repaso espaciado</small><b>Te toca repasar ${plural(pd.length, 'pregunta')} de desarrollo</b><span>Escribila de nuevo sin mirar tu respuesta anterior: al final las comparás.</span></div><div class="acc"><button class="ficha" id="hoyd">Empezar</button></div></div>` : ''}
${con.length ? `<div class="chips" id="ft"><button data-t="" aria-pressed="${!tsel}">Todos</button>${con.map(t => `<button data-t="${t.id}" aria-pressed="${tsel === t.id}" style="--tc:var(--t${t.n})"><i></i>${t.t}</button>`).join('')}</div>` : '<p class="vacio">Todavía no hay preguntas de desarrollo cargadas.</p>'}
${lista.map(t => `<h2 class="sec">${dos(t.n)} · ${t.t}</h2><ul class="lecs t${t.n}">${t.desarrollo.map((d, i) => { const r = SAVE.des[d.id], n = nota(d); return `<li class="${desHecha(d) ? 'leida' : ''}${pd.includes(d) ? ' toca' : ''}"><a href="#desarrollo/${d.id}"><span class="chk" aria-label="${desHecha(d) ? 'Hecha' : 'Sin hacer'}"></span><div><b>${i + 1}. ${d.q}</b>${n ? `<small>${n}</small>` : ''}</div><span class="min">${desHecha(d) ? `${(r.k || []).length}/${d.k.length} puntos` : ''}</span></a></li>`; }).join('')}</ul>`).join('')}`);
  $$('#ft button').forEach(b => b.onclick = () => ir('#desarrollo' + (b.dataset.t ? '/' + b.dataset.t : '')));
  if ($('#hoyd')) $('#hoyd').onclick = () => ir('#desarrollo/' + pd[0].id);
  enfocar();
}
/* Tres estados: sin hacer (escribir y ver la modelo) · hecha y sin vencer (tu respuesta guardada y la fecha en que vuelve)
   · ronda de repaso (vence hoy, la pediste o la empezaste): textarea vacío; la respuesta anterior se ve recién al final. */
let DES_T = null;
function vDesItem(d, forzar = false) {
  const t = TI[d.tema], L = t.desarrollo, prev = L[d.i - 1], next = L[d.i + 1], N = d.k.length;
  const reg = () => SAVE.des[d.id] || (SAVE.des[d.id] = { txt: '', k: [] });
  const r = SAVE.des[d.id] || {}, hecha = desHecha(d), toca = hecha && desVence(d) <= finDeHoy();
  const ronda = hecha && (forzar || !!r.rep || toca);
  const cab = `<p class="miga noprint"><a href="#desarrollo">Desarrollo</a> / <a href="#desarrollo/${t.id}">${t.t}</a> /</p>
<article class="hoja des">
<span class="tag t${t.n}">${dot(t)}Tema ${t.n} · Desarrollo ${d.i + 1} de ${L.length}</span>
<h1 class="qq">${d.q}</h1>`;
  const nav = `<nav class="navlec" aria-label="Preguntas de desarrollo">${prev ? `<a href="#desarrollo/${prev.id}"><small>← Anterior</small>${corto(prev.q)}</a>` : `<a href="#tema/${t.id}"><small>← Volver</small>${t.t}</a>`}${next ? `<a class="sig" href="#desarrollo/${next.id}"><small>Siguiente →</small>${corto(next.q)}</a>` : `<a class="sig" href="#tema/${t.id}"><small>Terminaste el desarrollo →</small>Volver al tema</a>`}</nav>`;
  /* La respuesta modelo con los puntos clave para marcar. ant: la respuesta de la vuelta anterior (en una ronda). */
  const modelo = (R, ant) => {
    $('#modelo').innerHTML = `${ant ? `<details class="tuya"><summary>Tu respuesta anterior · ${fecha(ant.t)} · ${(ant.k || []).length} de ${N} puntos</summary><div>${parrafos(ant.txt)}</div></details>` : ''}
<div class="modelo"><h3>Respuesta modelo</h3>${d.a}<p class="meta">Fuente: ${d.src}</p></div>
<div class="puntos"><h3>¿Pusiste estos puntos clave?</h3><p class="consigna">Marcá los que aparecen en tu respuesta, aunque los hayas dicho con otras palabras.</p>
${d.k.map((k, i) => `<label><input type="checkbox" data-i="${i}"${R.k.includes(i) ? ' checked' : ''}><span>${k}</span></label>`).join('')}
<p class="pje" id="pje" role="status"></p></div><div class="acc" id="sigrep"></div>`;
    const pinta = () => {
      const n = R.k.length;
      $('#pje').innerHTML = `<b>${n} de ${N} puntos.</b> ${n === N ? 'Completa: si la podés decir así en voz alta, está lista.' : n >= N * 0.6 ? 'Bien encaminada: sumá lo que faltó.' : 'Faltan ideas centrales: repasá la lección.'} ${R.b ? `Te la vuelvo a pedir el ${fecha(desVence(d))}, para escribirla sin mirar.` : 'Queda en «Para repasar hoy»: releé la lección y escribila de nuevo sin mirar.'}${LI[d.l] ? ` <a href="#leccion/${d.l}">Lección: ${LI[d.l].t}</a>` : ''}`;
    };
    $$('.puntos input').forEach(c => c.onchange = () => { const i = +c.dataset.i; R.k = R.k.filter(x => x !== i); if (c.checked) R.k.push(i); desMarcar(d, R); guardar(); pinta(); });
    pinta();
    const sig = pendD().find(x => x !== d);
    $('#sigrep').innerHTML = `<button type="button" class="pri" id="otrad">Escribirla de nuevo ahora</button>${sig ? `<button type="button" class="ficha" id="sigd">Siguiente para repasar: ${corto(sig.q, 60)}</button>` : ''}`;
    $('#otrad').onclick = () => { vDesItem(d, true); window.scrollTo(0, 0); };
    if (sig) $('#sigd').onclick = () => ir('#desarrollo/' + sig.id);
    $('#modelo').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (hecha && !ronda) {
    shell('desarrollo', `${cab}
<div class="desrep"><b>Hecha · ${(r.k || []).length} de ${N} puntos clave</b><span>Vuelve a «Para repasar hoy» el ${fecha(desVence(d))}. Si querés afianzarla antes, escribila de nuevo ahora: podés repasarla cuando quieras.</span></div>
<details class="tuya"><summary>Tu respuesta · ${fecha(r.t)}</summary><div>${parrafos(r.txt)}</div></details>
<div class="acc" id="accv"><button type="button" class="pri" id="otra">Volver a escribirla ahora</button><button type="button" id="ver">Ver la respuesta modelo</button></div>
<div id="modelo"></div>
</article>
${nav}`, { titulo: 'Desarrollo' });
    $('#otra').onclick = () => vDesItem(d, true);
    $('#ver').onclick = () => { const R = reg(); R.k = R.k || []; $('#accv').remove(); modelo(R, null); };
    enfocar(); return;
  }

  shell('desarrollo', `${cab}
${ronda ? `<div class="desrep toca"><b>${forzar && !toca && !r.rep ? 'Repaso' : 'Toca repasarla'}</b><span>Escribila de nuevo sin mirar el material ni tu respuesta anterior. Después la comparás con la modelo y marcás los puntos clave: si ponés al menos el 60 %, vuelve más espaciada; si no, sigue para repasar hoy.</span></div>` : ''}
<label class="consigna" for="txt">Tu respuesta: escribila sin mirar el material, como en el parcial. Arrancá por la idea central y justificá con un ejemplo. Se guarda sola.</label>
<textarea id="txt" class="resp" rows="9" placeholder="Escribí acá…">${esc(ronda ? (r.rep ? r.txt || '' : '') : r.txt || '')}</textarea>
<p class="cuenta" id="cp" aria-live="polite"></p>
<div class="acc" id="accv"><button type="button" class="pri" id="ver">Ver la respuesta modelo</button>${!hecha && r.txt ? '<button type="button" id="limpiar">Borrar y volver a intentar</button>' : ''}</div>
<div id="modelo"></div>
</article>
${nav}`, { titulo: 'Desarrollo' });
  const txt = $('#txt'), cp = $('#cp');
  const cuenta = () => { const n = txt.value.trim().split(/\s+/).filter(Boolean).length; cp.textContent = n ? plural(n, 'palabra') + ' · guardado' : ''; };
  cuenta();
  /* En una ronda, el primer cambio guarda la respuesta anterior aparte (ant) y marca la ronda como empezada (rep).
     La fecha (t) y los puntos (k) no se tocan hasta ver la modelo: si salís a mitad, sigue pendiente. */
  txt.oninput = () => {
    clearTimeout(DES_T);
    DES_T = setTimeout(() => {
      const R = reg();
      if (ronda && !R.rep) { R.ant = { txt: R.txt, k: (R.k || []).slice(), t: R.t }; R.rep = 1; }
      R.txt = txt.value; if (!ronda) R.t = Date.now(); guardar(); cuenta();
    }, 350);
  };
  if ($('#limpiar')) $('#limpiar').onclick = () => { const R = reg(); R.txt = ''; R.k = []; guardar(); vDesItem(d); };
  $('#ver').onclick = () => {
    if (!txt.value.trim() && !confirm('Todavía no escribiste nada. Si la dijiste en voz alta, seguí; si no, intentarla antes enseña mucho más. ¿Ver la respuesta modelo?')) return;
    clearTimeout(DES_T);
    const R = reg();
    if (ronda) {
      R.b0 = desCaja(d, R); // la caja de antes de esta vuelta: con los puntos nuevos sube una o vuelve a 0
      if (!R.rep) R.ant = { txt: R.txt, k: (R.k || []).slice(), t: R.t };
      R.k = []; delete R.rep;
    } else { R.b0 = 0; R.k = R.k || []; }
    R.txt = txt.value; R.v = 1; R.t = Date.now(); desMarcar(d, R); guardar();
    txt.readOnly = true; txt.oninput = null; $('#accv').remove();
    modelo(R, ronda ? R.ant : null);
  };
  enfocar();
}

/* ===== Cómo estudiar ===== */
function vGuia() {
  const u = UNIDADES.filter(x => x.temas.length).map(x => `<li><b>${x.n ? 'Unidad ' + x.n : 'Complementario'} · ${x.t}</b> (${x.m}): ${x.temas.map(id => TI[id] ? TI[id].t : id).join(', ')}.</li>`).join('');
  shell('guia', `<div class="cab"><h1>Cómo estudiar con Cimiento</h1></div>
<p class="sub">Releer y subrayar da sensación de saber, pero se olvida rápido. Lo que funciona es <b>sacar</b> la información de la cabeza, varias veces y espaciado. La página está armada para eso.</p>
<article class="hoja lec guia">
<h3>El método en tres pasos (para cada lección)</h3>
<ol class="cuatro">
<li><b>Leé lo esencial.</b> La caja <em>En pocas palabras</em>, las cajas <em>Definición</em> y las tablas. Lo que está en <em>Para ampliar</em> dejalo para el final: no es lo central.</li>
<li><b>Cerrá y explicalo.</b> Sin mirar, decí en voz alta o escribí en tres renglones cada concepto con la plantilla de abajo. Si te trabás, volvé a leer solo esa parte.</li>
<li><b>Practicá.</b> Hacé el control de la lección y después una sesión de 10 preguntas. Lo que fallás vuelve solo en <em>Para repasar hoy</em>.</li>
</ol>
${clave('La plantilla para responder cualquier pregunta', `<p>Sirve para el oral y para el escrito. Casi todas las preguntas del final son «¿qué es X?» o «¿en qué se diferencian X e Y?». Las segundas se practican en <a href="#diferencias">Diferencias</a>.</p>
<ol><li><b>Qué es:</b> «X es…» en una frase.</li><li><b>Para qué sirve</b> o por qué existe.</li><li><b>Un ejemplo</b> concreto.</li><li><b>Con qué se confunde</b> y en qué se diferencia.</li></ol>
<p>Ejemplo: «La <b>TGS</b> es una forma de estudiar la realidad mirando el todo y las relaciones entre sus partes. Surge porque estudiar cada parte aislada no explicaba el comportamiento del conjunto. Por ejemplo, conocer a cada jugador no te dice cómo juega el equipo. Se opone al enfoque analítico-reduccionista, pero lo complementa.»</p>`)}
<h3>Por qué funciona</h3>
<ol class="cuatro">
<li><b>Recordar en vez de releer.</b> Cada vez que intentás responder sin mirar, el recuerdo se fortalece, aunque te equivoques. Por eso las lecciones traen <em>Pensalo antes de seguir</em> y terminan con un control, y por eso la explicación aparece recién después de responder.</li>
<li><b>Espaciar.</b> Repasar un poco cada día rinde más que una maratón la noche anterior. Lo que respondés bien vuelve mañana, después en 3 días, en una semana y en dos; lo que fallás queda para repasar enseguida. Todo eso (preguntas, controles de lectura, tarjetas, desarrollo y diferencias) se junta en <b>Para repasar hoy</b>, en el Inicio. Es una sugerencia de orden, no un límite: <b>nada está bloqueado</b> y podés practicar todo las veces que quieras.</li>
<li><b>Mezclar.</b> En el parcial no te avisan de qué tema es cada pregunta. Cuando un tema ya lo leíste, practicá con varios temas a la vez o hacé un examen rápido mezclado.</li>
<li><b>Explicar con tus palabras.</b> Si no lo podés explicar, todavía no lo entendiste. Las preguntas de <a href="#desarrollo">Desarrollo</a> te piden escribir o decir en voz alta, y después comparar con una respuesta modelo.</li>
</ol>
<h3>Para que el repaso rinda</h3>
<ul>
<li><b>Pensar la respuesta primero.</b> En <a href="#practicar">Practicar</a> podés esconder las opciones hasta que pienses la respuesta; las ves con «Ver las opciones» o <kbd>Espacio</kbd>. Reconocer la correcta entre cuatro es más fácil que recordarla, y en el oral no hay opciones.</li>
<li><b>«La adiviné».</b> Si acertaste de casualidad, tocalo después de responder: la pregunta queda en <em>Para repasar hoy</em>, vuelve al final de la sesión y no cuenta como dominada.</li>
<li><b>¿En qué se diferencian?</b> Los pares que más se confunden (QA y QC, Proxy y Decorator, DFD lógico y físico…). Decí la diferencia antes de ver la tabla. Están en <a href="#diferencias">Diferencias</a> y al pie de cada tema.</li>
<li><b>Desarrollo que vuelve.</b> Cada pregunta de desarrollo que hiciste vuelve para que la escribas de nuevo sin mirar: si te faltaron puntos clave queda para repasar hoy mismo, y si los pusiste, cada vez más espaciada. Al final la comparás con tu respuesta anterior. También la podés reescribir cuando quieras.</li>
<li><b>Lecciones para releer.</b> En cada tema aparecen las lecciones donde acertás menos del 60 %, con un botón para practicar solo esa lección. Al final de cada lección también podés practicarla.</li>
<li><b>Mis errores en papel.</b> En <a href="#errores">Mis errores</a> están todos juntos, por tema, con la correcta y la explicación: imprimilos o guardalos en PDF.</li>
</ul>
${clave('El camino de cada tema', `<p>En la portada de cada tema hay un camino de pasos con el siguiente recomendado marcado: <b>leer</b> las lecciones → <b>practicar</b> con explicación hasta dominar el 70 % → <b>tarjetas</b> → <b>desarrollo</b> → <b>casos de estudio</b> → <b>aprobar el checkpoint</b> del bloque en la ruta. No hace falta hacerlo de un tirón.</p>`)}
<h3>La ruta y los rangos</h3>
<p>La <a href="#ruta">ruta</a> ordena la materia en 8 checkpoints. Cada uno termina con un examen, y aprobarlo te da un rango: Bronce, Plata, Oro, Platino, Esmeralda, Master, Grandmaster y Challenger.</p>
<ul>
<li><b>Del 1 al 5</b> cubrís el programa por bloques. <b>Del 6 al 8</b> son integradores de toda la materia; el 8 es un simulacro de final. <b>Desde Master estás listo para el final.</b></li>
<li>Cada examen pide un poco más: la nota mínima sube de 60 % a 85 %, hay más preguntas de aplicar y, desde Platino, desarrollo escrito y tiempo límite.</li>
<li>Los exámenes traen preguntas de los temas anteriores, para que no se te olviden. Sin pistas ni explicaciones hasta el final.</li>
<li><b>Sin esperas:</b> si desaprobás, podés volver a rendir enseguida, con otra selección de preguntas (antes conviene corregir tus errores). Fallar no te baja de rango. Los aprobados también se pueden volver a rendir para mejorar la nota.</li>
<li>Master, Grandmaster y Challenger se <b>defienden</b> con un examen corto, cuando quieras: cada defensa aprobada te da ${VIG} días de vigencia. Si pasan ${BAJA} días sin defensa, bajás un rango.</li>
<li>Calidad y auditoría es un checkpoint extra: ${CAL_ENTRA ? 'hay que aprobarlo para rendir Master' : 'no figura en la planificación 2026, así que no da rango'}.</li>
</ul>
<h3>Una semana tipo (30 a 40 minutos por día)</h3>
${tabla(['Día', 'Qué hacer'], [
    ['Lunes', 'Dos lecciones nuevas, con su control. Antes, 10 minutos de <em>Para repasar hoy</em>.'],
    ['Martes', '<em>Para repasar hoy</em> + una sesión de 10 del tema que estás viendo + un mazo de tarjetas.'],
    ['Miércoles', 'Una o dos preguntas de desarrollo, escritas a mano o dichas en voz alta, sin mirar.'],
    ['Jueves', 'Una lección nueva + preguntas de nivel <em>Aplicar</em> del tema.'],
    ['Viernes', 'Un caso de estudio y, si ya terminaste las lecciones del bloque, el checkpoint de la ruta.'],
    ['Fin de semana', 'Un examen rápido mezclando todos los temas vistos + <em>Mis errores</em> hasta vaciarlo.'],
  ])}
<h3>Antes de un parcial</h3>
<ul>
<li><b>Una semana antes:</b> examen rápido de 30 preguntas con los temas de la unidad. Mirá el desglose por tema y empezá por el más flojo.</li>
<li><b>Desarrollo:</b> escribí las respuestas con tiempo y sin mirar, como el día del parcial. Después marcá los puntos clave que te faltaron.</li>
<li><b>Mis errores:</b> repasalos hasta que la lista quede vacía. Cada error que corregís es una pregunta menos que te puede tocar mal. Si estudiás mejor en papel, <a href="#errores">imprimilos</a>.</li>
<li><b>La noche anterior:</b> tarjetas, las diferencias de los temas que entran y el resumen impreso. Nada de temas nuevos: dormir también es estudiar.</li>
</ul>
<h3>Para la defensa oral del final</h3>
<p>Según la planificación, al final te presentás con el trabajo final y lo defendés <b>argumentando desde la bibliografía</b> que se vio en el año. Eso pide más que saber definiciones:</p>
<ul>
<li>Practicá las preguntas de desarrollo <b>en voz alta</b>, en 1 o 2 minutos cada una, y si podés grabate.</li>
<li>Justificá cada decisión de tu trabajo con un concepto: por qué ese modelo de proceso, cómo relevaste los requerimientos y por qué con esa técnica, cómo armaste el diagrama de contexto y los niveles del DFD.</li>
<li>Nombrá de dónde sale cada idea: cada lección dice su fuente. La bibliografía del programa es Pressman y Kendall y Kendall, más los apuntes del aula virtual.</li>
</ul>
<h3>Qué entra</h3>
<p>La cátedra confirmó que <b>entra todo salvo UML</b>. Los temas de la página, ordenados por unidad:</p>
<ul>${u}</ul>
${ojo('<p>La Unidad 4 es UML y no entra. En la <b>Unidad 5</b>, el material del campus no desarrolla Memento, el concepto de antipatrón ni los atributos de diseño (acoplamiento, cohesión, etc.): en la página están con definiciones estándar, marcadas como <em>fuera del material</em>.</p>', 'Ojo')}
</article>
<div class="acciones"><button class="ficha" id="emp">${seguir() ? 'Ir a la próxima lección' : 'Ir a practicar'}</button><button id="tem">Ver los temas</button></div>`, { titulo: 'Cómo estudiar' });
  $('#emp').onclick = () => { const s = seguir(); ir(s ? '#leccion/' + s.id : '#practicar'); };
  $('#tem').onclick = () => ir('#temas');
  enfocar();
}

/* ===== Resumen ===== */
function vResumen() {
  const R = typeof RESUMEN !== 'undefined' ? RESUMEN : null;
  if (!R) { shell('resumen', '<h1>Resumen</h1><p class="sub">No se encontró <code>datos/resumen.js</code>.</p>'); return; }
  shell('resumen', `<div class="cab"><h1>Resumen</h1><button class="pri noprint" id="imp">Imprimir o guardar en PDF</button></div>
<p class="sub noprint">El resumen general de la materia en una sola página. Para estudiar en papel, imprimilo: se ocultan los menús.</p>
<ul class="indice noprint">${R.toc.map(([id, t]) => `<li><a href="#resumen/${id}" data-id="${id}">${t}</a></li>`).join('')}</ul>
<article class="hoja resumen-doc">${R.html}</article>`, { ancho: true });
  $('#imp').onclick = () => window.print();
  $$('.indice a').forEach(a => a.onclick = e => { e.preventDefault(); const el = document.getElementById(a.dataset.id); if (el) el.scrollIntoView(); });
  const { p } = ruta(); if (p && document.getElementById(p)) document.getElementById(p).scrollIntoView();
  else enfocar();
}

/* ===== Glosario ===== */
let GQ = '';
function vGlosario() {
  shell('glosario', `<div class="cab"><h1>Glosario</h1><span>${CARDS.filter(c => !/^\s*¿|\?\s*$/.test(sinTags(c.f))).length} términos</span></div>
<label class="sr" for="bus">Buscar en el glosario</label><input class="buscar" id="bus" type="search" placeholder="Buscá un término (sin importar tildes ni mayúsculas)…" value="${esc(GQ)}" autocomplete="off">
<div id="glist"></div>`);
  const pinta = () => {
    const q = norm(GQ.trim());
    const L = CARDS.filter(c => !/^\s*¿|\?\s*$/.test(sinTags(c.f)) && (!q || norm(c.f).includes(q) || norm(c.d).includes(q))).sort((a, b) => norm(a.f).localeCompare(norm(b.f)));
    let letra = '', h = '';
    L.forEach(c => {
      const T = TI[c.tema], l0 = norm(c.f)[0].toUpperCase();
      if (l0 !== letra) { if (letra) h += '</ul>'; letra = l0; h += `<p class="letra">${letra}</p><ul class="glos">`; }
      h += `<li class="t${T.n}" style="--tc:var(--t${T.n})"><b>${c.f}</b><p>${c.d}</p><a href="#leccion/${c.l}">Tema ${T.n} · ${LI[c.l] ? LI[c.l].t : ''}</a></li>`;
    });
    $('#glist').innerHTML = L.length ? h + '</ul>' : '<p class="vacio">No hay términos con esa búsqueda.</p>';
  };
  pinta();
  const b = $('#bus'); b.oninput = () => { GQ = b.value; pinta(); };
  b.focus();
}

/* ===== Tu progreso: exportar, importar, borrar ===== */
const codigo = () => 'AYD1.' + btoa(unescape(encodeURIComponent(JSON.stringify(SAVE))));
function vProgreso() {
  const r = rango(), rendidos = RUTA.concat(CP_CAL).filter(c => cpVer(c.id).int.length);
  shell('progreso', `<div class="cab"><h1>Tu progreso</h1><span>${pct(total())}% de la materia</span></div>
<p class="sub">El progreso se guarda en este navegador. Para pasarlo a otra compu o al celular, copiá el código y pegalo allá: incluye tu rango y tus intentos.</p>
<ul class="temas">${TEMAS.map(filaTema).join('')}</ul>
<h2 class="sec">Tu rango</h2>
<div class="rango-card">${insignia(r, 'lg')}<div><small>Rango actual</small><b>${RANGOS[r].n}</b><span>${rendidos.length ? `${plural(RUTA.filter(c => aprobado(c.id)).length, 'checkpoint aprobado', 'checkpoints aprobados')} de ${RUTA.length}.` : 'Todavía no rendiste ningún checkpoint.'}</span></div><div class="acc"><button id="vruta">Ver la ruta</button></div></div>
${rendidos.length ? `<ul class="desglose">${rendidos.map(c => { const g = cpVer(c.id), m = Math.max(g.mejor, ...g.int.map(x => x.ok / x.n)); return `<li><span>${nombreLargo(c)}${g.ap ? ' ' + estrellas(g.est || 1) : ''}</span><span class="pc">${pct(m)} %</span><div class="barra"><i style="width:${pct(m)}%"></i></div></li>`; }).join('')}</ul>` : ''}
<h2 class="sec">Pasar el progreso</h2>
<div class="ajuste"><h2>Exportar</h2><p>Copiá este código y guardalo o pegalo en el otro dispositivo.</p><textarea id="exp" readonly>${codigo()}</textarea><div class="acc"><button class="pri" id="copiar">Copiar el código</button></div><p class="aviso" id="avc" role="status"></p></div>
<div class="ajuste"><h2>Importar</h2><p>Pegá un código que empiece con <code>AYD1.</code>. Reemplaza el progreso de este navegador.</p><textarea id="imp" placeholder="AYD1.…"></textarea><div class="acc"><button class="pri" id="cargar">Cargar el progreso</button></div><p class="aviso" id="avi" role="status"></p></div>
<div class="ajuste"><h2>Empezar de cero</h2><p>Borra lecciones leídas, respuestas y tarjetas de este navegador. No se puede deshacer (salvo que tengas un código exportado).</p><div class="acc"><button class="peligro" id="borrar">Borrar mi progreso</button></div></div>`);
  $('#copiar').onclick = async () => {
    const t = $('#exp'); t.select();
    try { await navigator.clipboard.writeText(t.value); $('#avc').textContent = 'Copiado.'; }
    catch (e) { document.execCommand && document.execCommand('copy'); $('#avc').textContent = 'Seleccionado: copialo con Ctrl+C.'; }
  };
  $('#cargar').onclick = () => {
    const v = $('#imp').value.trim();
    try {
      if (!v.startsWith('AYD1.')) throw 0;
      const s = JSON.parse(decodeURIComponent(escape(atob(v.slice(5)))));
      if (!s || s.v !== 1 || typeof s.q !== 'object') throw 0;
      SAVE = Object.assign(nuevo(), s); guardar(); setTema(SAVE.tema);
      $('#avi').textContent = 'Progreso cargado.'; setTimeout(vProgreso, 700);
    } catch (e) { $('#avi').textContent = 'Ese código no es válido. Tiene que empezar con AYD1. y estar completo.'; }
  };
  let armado = false;
  $('#borrar').onclick = () => {
    if (!armado) { armado = true; $('#borrar').textContent = '¿Seguro? Tocá de nuevo para borrar todo'; return; }
    if (!confirm('Se borra todo tu progreso de este navegador. ¿Seguir?')) return;
    const tema = SAVE.tema; SAVE = nuevo(); SAVE.tema = tema; guardar(); RUN = null; EXA = null; DECK = null; CPR = null; vProgreso();
  };
  $('#vruta').onclick = () => ir('#ruta');
  enfocar();
}

/* ===== Teclado ===== */
/* NAV_TAB: el alumno se mueve por las opciones con Tab, así que Enter marca la opción con foco.
   Si eligió con el mouse o con 1–7, Enter comprueba o sigue. */
let NAV_TAB = false;
document.addEventListener('keydown', e => { if (e.key === 'Tab') NAV_TAB = true; }, true);
document.addEventListener('pointerdown', () => { NAV_TAB = false; }, true);
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const enCampo = !!(e.target.matches && e.target.matches('input, textarea, select'));
  const { a } = ruta(), enFoco = document.body.classList.contains('foco');
  if (e.key === 'Escape' && enFoco) { const s = $('#salir'); if (s) { e.preventDefault(); s.click(); } return; }
  if (enCampo) return;
  if (a === 'tarjetas' && DECK && !DECK.fin) {
    if (e.key === ' ' && $('#voltear')) { e.preventDefault(); $('#voltear').click(); }
    else if (e.key === '1' && $('#si')) { e.preventDefault(); $('#si').click(); }
    else if (e.key === '2' && $('#no')) { e.preventDefault(); $('#no').click(); }
    return;
  }
  if (a === 'diferencias' && FDECK && !FDECK.fin) {
    if (e.key === ' ' && $('#voltear')) { e.preventDefault(); $('#voltear').click(); }
    else if (/^[123]$/.test(e.key) && $('#f' + e.key)) { e.preventDefault(); $('#f' + e.key).click(); }
    return;
  }
  /* Espacio muestra las opciones de una pregunta en modo «pensar primero» (salvo que el foco esté en otro botón) */
  if (e.key === ' ') {
    const v = $('.verops'), ae = document.activeElement;
    if (v && !(ae && ae !== v && ae.matches('button, a[href], summary'))) { e.preventDefault(); v.click(); }
    return;
  }
  if (/^[1-9]$/.test(e.key)) {
    NAV_TAB = false;
    const host = $$('.qh').find(h => !h.classList.contains('hecha'));
    const b = host && $$('.ops button', host)[+e.key - 1];
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
    return;
  }
  if (e.key === 'Enter') {
    /* El botón, enlace o desplegable con foco ya responde. Las opciones no: el foco queda en la 1.ª aunque elijas
       con 1–7 o con el mouse, y Enter la volvería a tocar. Si no hay nada que seguir ni comprobar, Enter toca la opción. */
    const ae = document.activeElement;
    if (ae && ae.matches('button, a[href], summary') && (!ae.closest('.ops') || NAV_TAB)) return; // con Tab llegaste a esa opción: Enter la marca
    const sig = $('#sig');
    if (sig && !sig.disabled) { e.preventDefault(); sig.click(); return; }
    const host = (ae && ae.closest('.qh')) || $$('.qh').find(h => !h.classList.contains('hecha'));
    const c = host && $('.comprobar', host);
    if (c && !c.disabled) { e.preventDefault(); c.click(); }
    return;
  }
  if ((e.key === 'r' || e.key === 'R') && !enFoco) { e.preventDefault(); AZ = null; ir('#azar'); }
});

/* ===== Impresión ===== */
/* Un <details> cerrado no se imprime aunque el CSS lo muestre: se abren «Para ampliar» y «Pensalo» y después se cierran. */
let PLEGADOS = [];
window.addEventListener('beforeprint', () => { PLEGADOS = $$('#vista details.extra:not([open]), #vista details.pensa:not([open])'); PLEGADOS.forEach(d => d.open = true); });
window.addEventListener('afterprint', () => { PLEGADOS.forEach(d => d.open = false); PLEGADOS = []; });

/* ===== Arranque ===== */
$$('.selt button').forEach(b => b.onclick = () => setTema(b.dataset.t));
setTema(SAVE.tema);
window.addEventListener('hashchange', render);
render();
