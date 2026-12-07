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
const nuevo = () => ({ v: 1, lec: {}, q: {}, card: {}, des: {}, exa: {}, tot: { q: 0, ok: 0 }, ult: null, tema: 'plano', reloj: true });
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
  r.n++; r.ok = ok ? 1 : 0; r.b = !ok ? 0 : conPista ? r.b : Math.min(CAJA_MAX, r.b + 1); r.t = Date.now();
  SAVE.tot.q++; if (ok) SAVE.tot.ok++;
  guardar();
}
function marcarLeida(id) { if (!SAVE.lec[id]) { SAVE.lec[id] = Date.now(); guardar(); } }
const pendQ = () => QB.filter(q => tocaHoy(SAVE.q[q.id])).sort((a, b) => vence(SAVE.q[a.id]) - vence(SAVE.q[b.id]));
const pendC = () => CARDS.filter(c => tocaHoy(SAVE.card[c.id]));

/* ===== Progreso ===== */
/* Desarrollo: cuenta como hecha cuando viste la respuesta modelo; vale lo que marcaste de los puntos clave. */
const desHecha = d => !!(SAVE.des[d.id] && SAVE.des[d.id].v);
const desValor = d => { const r = SAVE.des[d.id]; return r && r.v ? Math.max(0.25, (r.k || []).length / d.k.length) : 0; };
function stats(tid) {
  const t = TI[tid], L = t.lecciones.length, lr = t.lecciones.filter(l => SAVE.lec[l.id]).length;
  const P = t.banco, resp = P.filter(q => SAVE.q[q.id]).length, dom = P.filter(q => SAVE.q[q.id] && SAVE.q[q.id].ok).length;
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

/* ===== Temas visuales ===== */
const TEMAS_V = ['plano', 'claro', 'noche'];
function setTema(t) {
  if (!TEMAS_V.includes(t)) t = 'plano';
  document.documentElement.dataset.tema = t; SAVE.tema = t; guardar();
  $$('.selt button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t));
}

/* ===== Ruteo ===== */
let RELOJ = null;
function ruta() { const h = decodeURIComponent(location.hash.slice(1)) || 'inicio'; const k = h.indexOf('/'); return k < 0 ? { a: h, p: '' } : { a: h.slice(0, k), p: h.slice(k + 1) }; }
function ir(h) { if (location.hash === h) render(); else location.hash = h; }
const NOMBRES = { inicio: 'Inicio', temas: 'Temas', tema: 'Temas', leccion: 'Temas', practicar: 'Practicar', sesion: 'Practicar', resultado: 'Practicar', examen: 'Examen rápido', azar: 'Practicar', tarjetas: 'Tarjetas', desarrollo: 'Desarrollo', resumen: 'Resumen', glosario: 'Glosario', guia: 'Cómo estudiar', progreso: 'Tu progreso' };
function render() {
  const { a, p } = ruta();
  const V = { inicio: vInicio, temas: vTemas, tema: vTema, leccion: vLeccion, practicar: vPracticar, sesion: vSesion, resultado: vResultado, examen: vExamen, azar: vAzar, tarjetas: vTarjetas, desarrollo: vDesarrollo, resumen: vResumen, glosario: vGlosario, guia: vGuia, progreso: vProgreso };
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
/* ===== Motor de preguntas =====
   pregunta(host, it, opciones)
   - normal: corrige al responder y muestra la explicación.
   - examen: solo registra la elección; evaluar() la corrige sin mostrar nada. */
function pregunta(host, it, { onDone, onListo, examen = false, pista = false, enLeccion = false, tag = true } = {}) {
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
    fbx.innerHTML = `<div class="fb ${ok ? '' : 'mal'}"><b>${ok ? '¡Bien!' : 'No es eso.'}</b>${ok || it.t === 'par' ? '' : `<p><b>La correcta:</b> ${solTexto(it)}</p>`}${pq}<p><b>${ok ? 'Por qué' : 'Explicación'}:</b> ${it.w}</p>${extra}${lec}</div>`;
    acc.innerHTML = ''; acc.style.display = 'none';
    onDone && onDone(ok, resp);
  }

  if (['s', 'vf', 'caso', 'img', 'comp'].includes(it.t)) {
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
  const tot = total(), sg = seguir(), fl = flojo(), ne = errores().length, pq = pendQ().length, pc = pendC().length;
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
${sg ? `<button class="seguir" id="seguir"><small>${SAVE.ult ? 'Seguí donde quedaste' : 'Empezá por acá'} · Tema ${T.n} · ${sg.min} min</small><b>${sg.t}</b></button>`
      : `<button class="seguir" id="seguir"><small>Leíste todas las lecciones</small><b>${fl ? 'Practicá ' + fl.t : 'Hacé un examen rápido'}</b></button>`}
${pq || pc ? `<div class="hoy"><div><small>Repaso espaciado</small><b>Para repasar hoy: ${[pq ? plural(pq, 'pregunta') : '', pc ? plural(pc, 'tarjeta') : ''].filter(Boolean).join(' y ')}</b><span>Lo que respondiste antes vuelve cuando estás por olvidarlo: mañana, en 3 días, en una semana…</span></div><div class="acc">${pq ? '<button class="ficha" id="hoyq">Repasar preguntas</button>' : ''}${pc ? '<button id="hoyc">Repasar tarjetas</button>' : ''}</div></div>` : ''}
<div class="acciones"><button class="pri" id="azar">Una pregunta al azar</button><button id="ex">Examen rápido (15)</button><button id="tj">Repasar tarjetas</button><button id="des">Practicar desarrollo</button></div>
<h2 class="sec">Temas</h2>
<ul class="temas">${TEMAS.map(filaTema).join('')}</ul>
<div class="discreto"><span>Mis errores: ${ne ? `<a href="#" id="errs">${plural(ne, 'pregunta')} para repasar</a>` : 'ninguno por ahora'}</span>${fl ? `<span>Tema más flojo: <a href="#tema/${fl.id}">${fl.t}</a></span>` : ''}<span>${SAVE.tot.q ? `${SAVE.tot.q} respuestas, ${pct(SAVE.tot.ok / SAVE.tot.q)}% bien` : ''}</span></div>
<p class="atajos noprint">Atajos: <kbd>R</kbd> pregunta al azar · en una pregunta, <kbd>1</kbd>–<kbd>7</kbd> elige y <kbd>Enter</kbd> sigue</p>`);
  $('#seguir').onclick = () => sg ? ir('#leccion/' + sg.id) : (fl ? empezar('tema', fl.id) : ir('#examen'));
  $('#azar').onclick = () => ir('#azar');
  $('#ex').onclick = () => { if (EXA && EXA.fin) EXA = null; ir('#examen'); };
  $('#tj').onclick = () => ir('#tarjetas');
  $('#des').onclick = () => ir('#desarrollo');
  if ($('#hoyq')) $('#hoyq').onclick = () => empezar('hoy');
  if ($('#hoyc')) $('#hoyc').onclick = () => { TFILT = null; DECK = { cs: shuffle(pendC()).slice(0, 30), i: 0, vuelta: false, sab: new Set(), rep: new Set(), veces: {}, fin: false }; ir('#tarjetas'); };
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
  L.push({ t: 'Rendir el examen del tema', d: ex != null ? `Mejor nota: ${ex}/10 · meta 7` : '15 preguntas sin ayuda · meta 7', ok: ex >= 7, go: () => examenTema(tid), b: 'Examen' });
  return L;
}
function vTema(id) {
  const t = TI[id]; if (!t) return ir('#temas');
  const x = stats(id), ne = errores().filter(q => q.tema === id).length, u = unidadDe(id);
  const P = pasos(id), sig = P.findIndex(p => !p.ok);
  shell('temas', `<p class="miga"><a href="#temas">Temas</a> /${u ? ` ${u.n ? 'Unidad ' + u.n : 'Complementario'}: ${u.t} /` : ''}</p>
<div class="tema-cab t${t.n}"><span class="n">Tema ${dos(t.n)}</span><h1 style="font-size:2.1rem">${t.t}</h1></div>
<p class="sub">${t.pp}</p>
<div class="cifras"><span><b>${pct(x.comp)}%</b>completado</span><span><b>${x.lr}/${x.L}</b>lecciones leídas</span><span><b>${x.dom}/${x.P}</b>preguntas dominadas</span><span><b>${x.cs}/${x.C}</b>tarjetas sabidas</span>${x.D ? `<span><b>${x.dh}/${x.D}</b>desarrollo</span>` : ''}</div>
<h2 class="sec">Tu camino en este tema</h2>
<ol class="camino">${P.map((p, i) => `<li class="${p.ok ? 'ok' : i === sig ? 'sig' : ''}"><span class="paso">${p.ok ? '✓' : i + 1}</span><div><b>${p.t}</b><small>${p.d}</small></div><button type="button" data-i="${i}" class="${i === sig ? 'ficha' : ''}">${i === sig ? 'Seguir acá' : p.b}</button></li>`).join('')}</ol>
${sig < 0 ? '<p class="leida-ok">◆ Completaste el camino. Volvé cada tanto con «Para repasar hoy» para no olvidarlo.</p>' : ''}
${ne ? `<div class="acciones"><button id="err">Mis errores del tema (${ne})</button></div>` : ''}
<h2 class="sec">Lecciones</h2>
<ul class="lecs t${t.n}">${t.lecciones.map((l, i) => `<li class="${SAVE.lec[l.id] ? 'leida' : ''}"><a href="#leccion/${l.id}"><span class="chk" aria-label="${SAVE.lec[l.id] ? 'Leída' : 'Sin leer'}"></span><div><b>${i + 1}. ${l.t}</b><small>${l.pp}</small></div><span class="min">${l.min} min</span></a></li>`).join('')}</ul>
${t.desarrollo.length ? `<h2 class="sec">Preguntas de desarrollo</h2><ul class="lecs t${t.n}">${t.desarrollo.map((d, i) => `<li class="${desHecha(d) ? 'leida' : ''}"><a href="#desarrollo/${d.id}"><span class="chk" aria-label="${desHecha(d) ? 'Hecha' : 'Sin hacer'}"></span><div><b>${i + 1}. ${d.q}</b></div><span class="min">${desHecha(d) ? `${(SAVE.des[d.id].k || []).length}/${d.k.length} puntos` : ''}</span></a></li>`).join('')}</ul>` : ''}
${t.casos.length ? `<h2 class="sec">Casos de estudio</h2><ul class="lecs t${t.n}">${t.casos.map(k => { const r = k.preguntas.filter(q => SAVE.q[q.id]).length; return `<li class="${r === k.preguntas.length ? 'leida' : ''}"><a href="#" data-k="${k.id}"><span class="chk"></span><div><b>${k.t}</b><small>${plural(k.preguntas.length, 'pregunta')} sobre un mismo escenario</small></div><span class="min">${r}/${k.preguntas.length}</span></a></li>`; }).join('')}</ul>` : ''}`);
  $$('.camino button').forEach(b => b.onclick = () => P[+b.dataset.i].go());
  $$('a[data-k]').forEach(a => a.onclick = e => { e.preventDefault(); empezar('caso', a.dataset.k); });
  if ($('#err')) $('#err').onclick = () => empezar('errores', id);
  enfocar();
}

/* ===== Lección ===== */
function vLeccion(id) {
  const l = LI[id]; if (!l) return ir('#temas');
  const t = TI[l.tema], k = LECS.indexOf(l), prev = LECS[k - 1], next = LECS[k + 1];
  SAVE.ult = id; guardar();
  const leida = !!SAVE.lec[id];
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
<div id="estado">${leida ? '<p class="leida-ok">◆ Lección leída</p>' : '<div class="acc"><button type="button" id="marcar">Marcarla como leída sin responder</button></div>'}</div></section>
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
  enfocar();
}

/* ===== Practicar ===== */
let FILT = null, RUN = null;
const TIPOF = { todas: ['Todas', null], s: ['Opción única', ['s', 'img', 'comp']], vf: ['Los por qué (V/F)', ['vf']], caso: ['Situaciones', ['caso']], k: ['Casos de estudio', null], m: ['Varias correctas', ['m']], op: ['Ordenar y unir', ['ord', 'par']] };
const filtrados = () => QB.filter(q => FILT.temas.has(q.tema)
  && (FILT.tipo === 'k' ? !!q.caso : (!TIPOF[FILT.tipo][1] || TIPOF[FILT.tipo][1].includes(q.t)))
  && (!FILT.dif || q.dif === FILT.dif));
const filtroNuevo = () => ({ temas: new Set(TEMAS.map(t => t.id)), tipo: 'todas', dif: 0 });
function vPracticar() {
  if (!FILT) FILT = filtroNuevo();
  const pool = filtrados(), nuevas = pool.filter(q => !SAVE.q[q.id]).length, ne = errores().filter(q => FILT.temas.has(q.tema)).length;
  const hoy = pendQ().filter(q => pool.includes(q)).length;
  const todos = FILT.temas.size === TEMAS.length;
  shell('practicar', `<div class="cab"><h1>Practicar</h1><span>${QB.length} preguntas en total</span></div>
<p class="sub">Cada respuesta trae su explicación. Si fallás, la pregunta vuelve al final de la sesión y queda en <b>Mis errores</b> hasta que la respondas bien.</p>
${RUN && !RUN.fin ? `<button class="seguir" id="ret"><small>Tenés una sesión empezada · pregunta ${Math.min(RUN.res.length + 1, RUN.items.length)} de ${RUN.items.length}</small><b>Retomar: ${RUN.nom}</b></button>` : ''}
<p class="foco-t">Temas</p><div class="chips" id="ft"><button data-t="*" aria-pressed="${todos}">Todos</button>${TEMAS.map(t => `<button data-t="${t.id}" class="t${t.n}" aria-pressed="${!todos && FILT.temas.has(t.id)}" style="--tc:var(--t${t.n})"><i></i>${t.t}</button>`).join('')}</div>
<p class="foco-t">Tipo de pregunta</p><div class="chips" id="fp">${Object.entries(TIPOF).map(([k, v]) => `<button data-p="${k}" aria-pressed="${FILT.tipo === k}">${v[0]}</button>`).join('')}</div>
<p class="foco-t">Nivel</p><div class="chips" id="fd"><button data-d="0" aria-pressed="${!FILT.dif}">Todos</button>${[1, 2, 3].map(d => `<button data-d="${d}" aria-pressed="${FILT.dif === d}">${DIF[d]}</button>`).join('')}</div>
<p class="cuenta" role="status">${plural(pool.length, 'pregunta')} con estos filtros · ${nuevas} sin ver todavía</p>
<div class="modos">
<button class="prim" data-m="diez" ${pool.length ? '' : 'disabled'}><b>Sesión de 10</b><span>Al azar con los filtros de arriba</span></button>
<button data-m="repaso" ${pool.length ? '' : 'disabled'}><b>Para repasar hoy</b><span>${hoy ? plural(hoy, 'pregunta') + ' te toca repasar hoy' : 'Hoy no te toca ninguna: primero lo que menos sabés'}</span></button>
<button data-m="nuevas" ${nuevas ? '' : 'disabled'}><b>Solo las nuevas</b><span>${nuevas ? plural(nuevas, 'pregunta') + ' que todavía no respondiste' : 'Ya respondiste todas'}</span></button>
<button data-m="errores" ${ne ? '' : 'disabled'}><b>Mis errores</b><span>${ne ? plural(ne, 'pregunta') + ' para repasar' : 'Todavía no tenés'}</span></button>
<button data-m="todas" ${pool.length ? '' : 'disabled'}><b>Todas las filtradas</b><span>${plural(pool.length, 'pregunta')}, en orden al azar</span></button>
<button data-m="azar"><b>Una al azar</b><span>Prioriza errores y no vistas</span></button>
</div>
<p class="sub" style="margin-top:18px">¿Querés simular una evaluación? Probá el <a href="#examen">examen rápido</a>: sin explicaciones hasta el final.</p>`);
  if ($('#ret')) $('#ret').onclick = () => ir('#sesion');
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
  else if (m === 'repaso') { items = shuffle(prioridad(pool).slice(0, 10)); nom = 'Para repasar hoy'; }
  else if (m === 'hoy') { items = shuffle(pendQ().slice(0, 15)); nom = 'Para repasar hoy'; }
  else if (m === 'caso') { const k = KI[arg]; if (!k) return; items = k.preguntas.slice(); nom = 'Caso: ' + k.t; }
  else if (m === 'nuevas') { items = shuffle(pool.filter(q => !SAVE.q[q.id])).slice(0, 10); nom = 'Preguntas nuevas'; }
  else if (m === 'todas') { items = shuffle(pool); nom = 'Todas las filtradas'; }
  /* errores: arg = id de un tema, '*' = todos (Inicio) o nada = los temas filtrados en Practicar */
  else if (m === 'errores') { items = shuffle(errores().filter(q => arg === '*' || (arg ? q.tema === arg : FILT.temas.has(q.tema)))).slice(0, 15); nom = 'Mis errores'; }
  else if (m === 'tema') { items = shuffle(prioridad(TI[arg].preguntas).slice(0, 10)); nom = TI[arg].t; }
  else if (m === 'lista') { items = arg; nom = 'Repaso de la sesión'; }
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
<p class="atajos">Atajos: <kbd>1</kbd>–<kbd>7</kbd> elige · <kbd>Enter</kbd> comprueba y sigue · <kbd>Esc</kbd> sale</p>`, { foco: true, titulo: R.nom });
  $('#salir').onclick = salirSesion;
  pregunta($('#hq'), it, {
    pista: true, onDone: ok => {
      R.res.push(ok); R.hist.push(it.id);
      if (!ok && !R.vuelta.has(it.id) && R.nom !== 'Repaso de la sesión') { R.vuelta.add(it.id); R.items.push(it); $('#hq .fb').insertAdjacentHTML('beforeend', '<p class="vuelve">↻ Esta pregunta vuelve al final de la sesión.</p>'); }
      $$('.pips li')[R.i].className = ok ? 'ok' : 'err';
      if (R.items.length > $$('.pips li').length) $('.pips').insertAdjacentHTML('beforeend', '<li></li>');
      const ult = R.i === R.items.length - 1;
      $('#sigue').innerHTML = `<button type="button" class="ficha" id="sig">${ult ? 'Ver resultado' : 'Siguiente'} <kbd>Enter</kbd></button>`;
      $('#sig').onclick = () => { if (ult) { R.fin = true; ir('#resultado'); } else { R.i++; vSesion(); } };
      $('#sig').focus({ preventScroll: true });
    }
  });
  const f = $('#hq .ops button, #hq .pool button, #hq select'); if (f) f.focus({ preventScroll: true });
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
<p class="atajos">Atajos: <kbd>1</kbd>–<kbd>7</kbd> elige · <kbd>Enter</kbd> otra · <kbd>Esc</kbd> sale</p>`, { foco: true, titulo: 'Una al azar' });
  $('#salir').onclick = () => { AZ = null; ir('#inicio'); };
  pregunta($('#hq'), it, {
    pista: true, onDone: () => {
      AZ.usada = true;
      $('#sigue').innerHTML = `<button type="button" class="ficha" id="sig">Otra al azar <kbd>Enter</kbd></button><button type="button" id="volver">Volver al inicio</button>`;
      $('#sig').onclick = () => vAzar();
      $('#volver').onclick = () => { AZ = null; ir('#inicio'); };
      $('#sig').focus({ preventScroll: true });
    }
  });
  const f = $('#hq .ops button, #hq .pool button, #hq select'); if (f) f.focus({ preventScroll: true });
}

/* ===== Examen rápido ===== */
let EXA = null, EFILT = null;
function vExamen() {
  if (EXA && EXA.fin) return vExamenFin();
  if (EXA) return vExamenRun();
  if (!EFILT) EFILT = { temas: new Set(TEMAS.map(t => t.id)), n: 15 };
  const todos = EFILT.temas.size === TEMAS.length, disp = QB.filter(q => EFILT.temas.has(q.tema)).length;
  shell('examen', `<div class="cab"><h1>Examen rápido</h1><span>${QB.length} preguntas disponibles</span></div>
<p class="sub">Preguntas al azar de los temas que elijas, <b>sin explicaciones hasta el final</b>. Al terminar ves la nota sobre 10, cómo te fue en cada tema y la explicación de las que fallaste. Si elegís un solo tema, la mejor nota queda como el último paso de su camino.</p>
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
<p class="sub">Leé el concepto y <b>decí la definición en voz alta antes de darla vuelta</b>. Si la sabías, vuelve a salir cada vez más espaciada (mañana, en 3 días, en una semana…); si no, sale de nuevo en este mazo y mañana. Primero salen las que te toca repasar hoy.</p>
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
<p class="sub">${D.rep.size ? `${plural(D.rep.size, 'tarjeta')} quedaron para repasar: van a salir primero la próxima vez.` : 'Todas sabidas. ¡Bien!'}</p>
<div class="acciones"><button class="ficha" id="otro">Otro mazo</button><button id="vol">Volver al inicio</button></div>`, { titulo: 'Tarjetas' });
  $('#otro').onclick = () => { DECK = null; vTarjetas(); };
  $('#vol').onclick = () => { DECK = null; ir('#inicio'); };
  enfocar();
}

/* ===== Desarrollo: responder con tus palabras ===== */
function vDesarrollo(p) {
  if (DI[p]) return vDesItem(DI[p]);
  const tsel = TI[p] ? p : null, con = TEMAS.filter(t => t.desarrollo.length);
  const lista = con.filter(t => !tsel || t.id === tsel);
  shell('desarrollo', `<div class="cab"><h1>Desarrollo</h1><span>${DES.length} preguntas · ${DES.filter(desHecha).length} hechas</span></div>
<p class="sub">Preguntas para responder con tus palabras, como en el parcial o en la defensa oral del final. Escribí (o decí en voz alta) tu respuesta <b>antes</b> de ver la modelo; después marcá qué puntos clave pusiste. Lo que escribís queda guardado en este navegador.</p>
${con.length ? `<div class="chips" id="ft"><button data-t="" aria-pressed="${!tsel}">Todos</button>${con.map(t => `<button data-t="${t.id}" aria-pressed="${tsel === t.id}" style="--tc:var(--t${t.n})"><i></i>${t.t}</button>`).join('')}</div>` : '<p class="vacio">Todavía no hay preguntas de desarrollo cargadas.</p>'}
${lista.map(t => `<h2 class="sec">${dos(t.n)} · ${t.t}</h2><ul class="lecs t${t.n}">${t.desarrollo.map((d, i) => { const r = SAVE.des[d.id]; return `<li class="${desHecha(d) ? 'leida' : ''}"><a href="#desarrollo/${d.id}"><span class="chk" aria-label="${desHecha(d) ? 'Hecha' : 'Sin hacer'}"></span><div><b>${i + 1}. ${d.q}</b>${r && r.txt && !r.v ? '<small>Borrador guardado</small>' : ''}</div><span class="min">${desHecha(d) ? `${(r.k || []).length}/${d.k.length} puntos` : ''}</span></a></li>`; }).join('')}</ul>`).join('')}`);
  $$('#ft button').forEach(b => b.onclick = () => ir('#desarrollo' + (b.dataset.t ? '/' + b.dataset.t : '')));
  enfocar();
}
let DES_T = null;
function vDesItem(d) {
  const t = TI[d.tema], L = t.desarrollo, prev = L[d.i - 1], next = L[d.i + 1];
  const reg = () => SAVE.des[d.id] || (SAVE.des[d.id] = { txt: '', k: [] });
  const r = SAVE.des[d.id] || {};
  shell('desarrollo', `<p class="miga noprint"><a href="#desarrollo">Desarrollo</a> / <a href="#desarrollo/${t.id}">${t.t}</a> /</p>
<article class="hoja des">
<span class="tag t${t.n}">${dot(t)}Tema ${t.n} · Desarrollo ${d.i + 1} de ${L.length}</span>
<h1 class="qq">${d.q}</h1>
<label class="consigna" for="txt">Tu respuesta: escribila sin mirar el material, como en el parcial. Arrancá por la idea central y justificá con un ejemplo. Se guarda sola.</label>
<textarea id="txt" class="resp" rows="9" placeholder="Escribí acá…">${esc(r.txt || '')}</textarea>
<p class="cuenta" id="cp" aria-live="polite"></p>
<div class="acc" id="accv"><button type="button" class="pri" id="ver">${r.v ? 'Ver de nuevo la respuesta modelo' : 'Ver la respuesta modelo'}</button>${r.txt ? '<button type="button" id="limpiar">Borrar y volver a intentar</button>' : ''}</div>
<div id="modelo"></div>
</article>
<nav class="navlec" aria-label="Preguntas de desarrollo">${prev ? `<a href="#desarrollo/${prev.id}"><small>← Anterior</small>${corto(prev.q)}</a>` : `<a href="#tema/${t.id}"><small>← Volver</small>${t.t}</a>`}${next ? `<a class="sig" href="#desarrollo/${next.id}"><small>Siguiente →</small>${corto(next.q)}</a>` : `<a class="sig" href="#tema/${t.id}"><small>Terminaste el desarrollo →</small>Volver al tema</a>`}</nav>`, { titulo: 'Desarrollo' });
  const txt = $('#txt'), cp = $('#cp');
  const cuenta = () => { const n = txt.value.trim().split(/\s+/).filter(Boolean).length; cp.textContent = n ? plural(n, 'palabra') + ' · guardado' : ''; };
  cuenta();
  txt.oninput = () => { clearTimeout(DES_T); DES_T = setTimeout(() => { const R = reg(); R.txt = txt.value; R.t = Date.now(); guardar(); cuenta(); }, 350); };
  if ($('#limpiar')) $('#limpiar').onclick = () => { const R = reg(); R.txt = ''; R.k = []; guardar(); vDesItem(d); };
  const ver = () => {
    const R = reg(); R.txt = txt.value; R.v = 1; R.k = R.k || []; R.t = Date.now(); guardar();
    $('#accv').remove();
    $('#modelo').innerHTML = `<div class="modelo"><h3>Respuesta modelo</h3>${d.a}<p class="meta">Fuente: ${d.src}</p></div>
<div class="puntos"><h3>¿Pusiste estos puntos clave?</h3><p class="consigna">Marcá los que aparecen en tu respuesta, aunque los hayas dicho con otras palabras.</p>
${d.k.map((k, i) => `<label><input type="checkbox" data-i="${i}"${R.k.includes(i) ? ' checked' : ''}><span>${k}</span></label>`).join('')}
<p class="pje" id="pje" role="status"></p></div>`;
    const pinta = () => {
      const n = R.k.length, N = d.k.length;
      $('#pje').innerHTML = `<b>${n} de ${N} puntos.</b> ${n === N ? 'Completa: si la podés decir así en voz alta, está lista.' : n >= N * 0.6 ? 'Bien encaminada: sumá lo que faltó y volvé a escribirla en unos días, sin mirar.' : 'Faltan ideas centrales: repasá la lección y volvé a intentarla mañana, sin mirar.'}${LI[d.l] ? ` <a href="#leccion/${d.l}">Lección: ${LI[d.l].t}</a>` : ''}`;
    };
    $$('.puntos input').forEach(c => c.onchange = () => { const i = +c.dataset.i; R.k = R.k.filter(x => x !== i); if (c.checked) R.k.push(i); guardar(); pinta(); });
    pinta();
    $('#modelo').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  $('#ver').onclick = () => {
    if (!r.v && !txt.value.trim() && !confirm('Todavía no escribiste nada. Ver la respuesta antes de intentarla enseña mucho menos. ¿Verla igual?')) return;
    ver();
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
${clave('La plantilla para responder cualquier pregunta', `<p>Sirve para el oral y para el escrito. Casi todas las preguntas del final son «¿qué es X?» o «¿en qué se diferencian X e Y?».</p>
<ol><li><b>Qué es:</b> «X es…» en una frase.</li><li><b>Para qué sirve</b> o por qué existe.</li><li><b>Un ejemplo</b> concreto.</li><li><b>Con qué se confunde</b> y en qué se diferencia.</li></ol>
<p>Ejemplo: «La <b>TGS</b> es una forma de estudiar la realidad mirando el todo y las relaciones entre sus partes. Surge porque estudiar cada parte aislada no explicaba el comportamiento del conjunto. Por ejemplo, conocer a cada jugador no te dice cómo juega el equipo. Se opone al enfoque analítico-reduccionista, pero lo complementa.»</p>`)}
<h3>Por qué funciona</h3>
<ol class="cuatro">
<li><b>Recordar en vez de releer.</b> Cada vez que intentás responder sin mirar, el recuerdo se fortalece, aunque te equivoques. Por eso las lecciones traen <em>Pensalo antes de seguir</em> y terminan con un control, y por eso la explicación aparece recién después de responder.</li>
<li><b>Espaciar.</b> Repasar un poco cada día rinde más que una maratón la noche anterior. Lo que respondés bien vuelve mañana, después en 3 días, en una semana y en dos; lo que fallás vuelve enseguida. Todo eso se junta en <b>Para repasar hoy</b>, en el Inicio.</li>
<li><b>Mezclar.</b> En el parcial no te avisan de qué tema es cada pregunta. Cuando un tema ya lo leíste, practicá con varios temas a la vez o hacé un examen rápido mezclado.</li>
<li><b>Explicar con tus palabras.</b> Si no lo podés explicar, todavía no lo entendiste. Las preguntas de <a href="#desarrollo">Desarrollo</a> te piden escribir o decir en voz alta, y después comparar con una respuesta modelo.</li>
</ol>
${clave('El camino de cada tema', `<p>En la portada de cada tema hay un camino de pasos con el siguiente recomendado marcado: <b>leer</b> las lecciones → <b>practicar</b> con explicación hasta dominar el 70 % → <b>tarjetas</b> → <b>desarrollo</b> → <b>casos de estudio</b> → <b>examen del tema</b> sin ayudas (meta: 7). No hace falta hacerlo de un tirón.</p>`)}
<h3>Una semana tipo (30 a 40 minutos por día)</h3>
${tabla(['Día', 'Qué hacer'], [
    ['Lunes', 'Dos lecciones nuevas, con su control. Antes, 10 minutos de <em>Para repasar hoy</em>.'],
    ['Martes', '<em>Para repasar hoy</em> + una sesión de 10 del tema que estás viendo + un mazo de tarjetas.'],
    ['Miércoles', 'Una o dos preguntas de desarrollo, escritas a mano o dichas en voz alta, sin mirar.'],
    ['Jueves', 'Una lección nueva + preguntas de nivel <em>Aplicar</em> del tema.'],
    ['Viernes', 'Un caso de estudio y, si ya terminaste las lecciones, el examen del tema.'],
    ['Fin de semana', 'Un examen rápido mezclando todos los temas vistos + <em>Mis errores</em> hasta vaciarlo.'],
  ])}
<h3>Antes de un parcial</h3>
<ul>
<li><b>Una semana antes:</b> examen rápido de 30 preguntas con los temas de la unidad. Mirá el desglose por tema y empezá por el más flojo.</li>
<li><b>Desarrollo:</b> escribí las respuestas con tiempo y sin mirar, como el día del parcial. Después marcá los puntos clave que te faltaron.</li>
<li><b>Mis errores:</b> repasalos hasta que la lista quede vacía. Cada error que corregís es una pregunta menos que te puede tocar mal.</li>
<li><b>La noche anterior:</b> tarjetas y el resumen impreso. Nada de temas nuevos: dormir también es estudiar.</li>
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
  shell('progreso', `<div class="cab"><h1>Tu progreso</h1><span>${pct(total())}% de la materia</span></div>
<p class="sub">El progreso se guarda en este navegador. Para pasarlo a otra compu o al celular, copiá el código y pegalo allá.</p>
<ul class="temas">${TEMAS.map(filaTema).join('')}</ul>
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
    const tema = SAVE.tema; SAVE = nuevo(); SAVE.tema = tema; guardar(); RUN = null; EXA = null; DECK = null; vProgreso();
  };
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
