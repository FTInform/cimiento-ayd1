#!/usr/bin/env node
/* Valida los archivos de datos. Uso: node herramientas/validar.js [datos/01-tgs.js ...]
   Sale con código 1 si hay errores. Las advertencias no cortan. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const RAIZ = path.join(__dirname, '..');
const FILES = { tgs: '01-tgs.js', mod: '02-modelos.js', agi: '03-agiles.js', ir: '04-requerimientos.js', dfd: '05-dfd.js', oo: '06-objetos.js', cal: '07-calidad.js', pat: '08-patrones.js' };
const TIPOS = ['s', 'vf', 'caso', 'm', 'ord', 'par', 'img', 'comp'];
let args = process.argv.slice(2);
if (!args.length) args = Object.values(FILES).map(f => 'datos/' + f).filter(f => fs.existsSync(path.join(RAIZ, f)));

let errTotal = 0;
const todosIds = new Map();
const quitarTags = s => String(s).replace(/<[^>]+>/g, '');

for (const arg of args) {
  const file = path.resolve(RAIZ, arg);
  const errs = [], warns = [];
  const E = m => errs.push(m), W = m => warns.push(m);
  const ctx = {}; vm.createContext(ctx);
  try {
    vm.runInContext(fs.readFileSync(path.join(RAIZ, 'datos/_base.js'), 'utf8'), ctx, { filename: '_base.js' });
    vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: path.basename(file) });
  } catch (e) { console.log(`\n✗ ${arg}: no se pudo ejecutar: ${e.message}`); errTotal++; continue; }
  const T = ctx.TEMAS;
  if (!T || T.length !== 1) { console.log(`\n✗ ${arg}: tiene que llamar a TEMA() exactamente una vez (llamó ${T ? T.length : 0})`); errTotal++; continue; }
  const t = T[0];
  if (!FILES[t.id]) E(`id de tema desconocido: ${t.id}`);
  else if (FILES[t.id] !== path.basename(file)) E(`el id ${t.id} corresponde a ${FILES[t.id]}`);
  for (const k of ['n', 't', 'c', 'pp']) if (!t[k]) E(`falta ${k} en el tema`);
  if (!Array.isArray(t.lecciones) || !t.lecciones.length) E('sin lecciones');
  if (!Array.isArray(t.preguntas)) E('sin preguntas');
  if (!Array.isArray(t.tarjetas)) E('sin tarjetas');
  const lecs = new Set();
  const ids = new Set();
  const usarId = (id, donde) => {
    if (!id || typeof id !== 'string') return E(`${donde}: falta id`);
    if (ids.has(id) || todosIds.has(id)) E(`${donde}: id repetido ${id}`);
    ids.add(id); todosIds.set(id, arg);
  };
  let largaCorrecta = 0, conOpciones = 0;
  const enunciados = new Map();

  const porDif = {};
  function pregunta(p, donde, lecId, conDif) {
    if (!p || typeof p !== 'object') return E(`${donde}: no es un objeto`);
    const d = `${donde} [${p.id || '?'}]`;
    if (!TIPOS.includes(p.t)) E(`${d}: tipo inválido ${p.t}`);
    if (conDif) {
      if (![1, 2, 3].includes(p.dif)) E(`${d}: falta dif (1 recordar, 2 comprender, 3 aplicar)`);
      else porDif[p.dif] = (porDif[p.dif] || 0) + 1;
    } else if (p.dif !== undefined && ![1, 2, 3].includes(p.dif)) E(`${d}: dif inválido`);
    if (/\bUML\b/.test(quitarTags(p.q) + ' ' + (Array.isArray(p.o) ? p.o.flat().join(' ') : ''))) W(`${d}: menciona UML (no entra): revisá que no sea lo que se evalúa`);
    if (['s', 'vf', 'caso', 'img', 'comp'].includes(p.t) && !Array.isArray(p.n)) E(`${d}: falta n (por qué no cada opción)`);
    if (!p.q || !String(p.q).trim()) E(`${d}: falta q`);
    if (!p.w || quitarTags(p.w).trim().length < 15) E(`${d}: falta w (explicación) o es muy corta`);
    if (!p.src) E(`${d}: falta src`);
    if (!Array.isArray(p.o)) return E(`${d}: falta o`);
    const key = quitarTags(p.q).toLowerCase().replace(/\s+/g, ' ').trim();
    if (enunciados.has(key)) W(`${d}: mismo enunciado que ${enunciados.get(key)}`); else enunciados.set(key, p.id);
    const o = p.o;
    const uniq = a => new Set(a.map(x => quitarTags(x).trim().toLowerCase())).size === a.length;
    if (['s', 'vf', 'caso', 'img', 'comp'].includes(p.t)) {
      if (o.length < 3 || o.length > 4) E(`${d}: ${p.t} necesita 3-4 opciones (tiene ${o.length})`);
      if (!uniq(o)) E(`${d}: opciones repetidas`);
      if (o.some(x => typeof x !== 'string' || !x.trim())) E(`${d}: opción vacía o no es texto`);
      if (o.some(x => /todas las anteriores|ninguna de las anteriores/i.test(x))) E(`${d}: «todas/ninguna de las anteriores» no sirve (se mezclan)`);
      if (p.n !== undefined) {
        if (!Array.isArray(p.n) || p.n.length !== o.length) E(`${d}: n tiene que tener el mismo largo que o`);
        else if (p.n[0] !== null) E(`${d}: n[0] tiene que ser null (la correcta)`);
      }
      if (p.t === 'caso' && !Array.isArray(p.n)) E(`${d}: caso necesita n`);
      if (p.t === 'vf') {
        if (!o.every(x => /^(Verdadero|Falso)\b/.test(x))) E(`${d}: en vf cada opción empieza con «Verdadero» o «Falso»`);
        else if (new Set(o.map(x => x.split(/\b/)[0])).size < 2) E(`${d}: vf con todas las opciones del mismo valor`);
      }
      if (p.t === 'comp' && (String(p.q).match(/___/g) || []).length !== 1) E(`${d}: comp necesita exactamente un ___ en q`);
      if (p.t === 'img') {
        if (!p.img) E(`${d}: img necesita img`);
        else if (!fs.existsSync(path.join(RAIZ, 'img', p.img))) E(`${d}: no existe img/${p.img}`);
        if (!p.alt) E(`${d}: img necesita alt`);
        else if (quitarTags(o[0]).length > 3 && String(p.alt).toLowerCase().includes(quitarTags(o[0]).toLowerCase())) E(`${d}: el alt revela la respuesta`);
      }
      conOpciones++;
      const L = o.map(x => quitarTags(x).length);
      const otras = Math.max(...L.slice(1));
      if (L[0] > otras * 1.35 && L[0] - otras > 12) largaCorrecta++;
    } else if (p.t === 'm') {
      if (o.length < 4 || o.length > 6) E(`${d}: m necesita 4-6 opciones`);
      if (!uniq(o)) E(`${d}: opciones repetidas`);
      if (!Array.isArray(p.c) || p.c.length < 2 || p.c.length >= o.length) E(`${d}: m necesita c con al menos 2 correctas y al menos 1 incorrecta`);
      else if (p.c.some(i => !Number.isInteger(i) || i < 0 || i >= o.length) || new Set(p.c).size !== p.c.length) E(`${d}: c tiene índices inválidos`);
      if (p.n !== undefined && (!Array.isArray(p.n) || p.n.length !== o.length)) E(`${d}: n tiene que tener el mismo largo que o`);
    } else if (p.t === 'ord') {
      if (o.length < 3 || o.length > 6) E(`${d}: ord necesita 3-6 elementos`);
      if (!uniq(o)) E(`${d}: elementos repetidos`);
    } else if (p.t === 'par') {
      if (o.length < 3 || o.length > 6) E(`${d}: par necesita 3-6 pares`);
      if (!o.every(x => Array.isArray(x) && x.length === 2 && x[0] && x[1])) E(`${d}: par: cada elemento es [izquierda, derecha]`);
      else {
        if (!uniq(o.map(x => x[1]))) E(`${d}: par: derechas repetidas`);
        if (!uniq(o.map(x => x[0]))) E(`${d}: par: izquierdas repetidas`);
      }
    }
    if (lecId && p.l && p.l !== lecId) E(`${d}: l no coincide con su lección`);
  }

  (t.lecciones || []).forEach((l, i) => {
    const d = `lección ${i + 1} [${l.id}]`;
    if (!l.id || !new RegExp('^' + t.id + '\\d+$').test(l.id)) E(`${d}: id tiene que ser ${t.id}1, ${t.id}2…`);
    if (lecs.has(l.id)) E(`${d}: id repetido`);
    lecs.add(l.id);
    for (const k of ['t', 'pp', 'html', 'src']) if (!l[k]) E(`${d}: falta ${k}`);
    if (!Number.isFinite(l.min)) E(`${d}: falta min`);
    if (!Array.isArray(l.obj) || l.obj.length < 2 || l.obj.length > 4 || l.obj.some(x => typeof x !== 'string' || !x.trim())) E(`${d}: obj necesita 2-4 objetivos (texto)`);
    const nPensa = ((l.html || '').match(/class="pensa"/g) || []).length;
    if (nPensa < 2) E(`${d}: necesita 2-3 «pensa()» (tiene ${nPensa})`);
    else if (nPensa > 4) W(`${d}: muchos «pensa()» (${nPensa})`);
    if (!Array.isArray(l.mem) || l.mem.length < 2) E(`${d}: mem necesita 2-5 ítems`);
    if (/style=|color:|#[0-9a-f]{3,6}\b/i.test(l.html || '')) W(`${d}: html con estilos o colores fijos`);
    if (quitarTags(l.html || '').length < 600) W(`${d}: lección muy corta (${quitarTags(l.html || '').length} caracteres)`);
    if (!Array.isArray(l.chk) || l.chk.length !== 3) E(`${d}: chk necesita 3 preguntas`);
    (l.chk || []).forEach((p, j) => {
      usarId(p && p.id, `${d} chk ${j + 1}`);
      if (p && p.id !== `${l.id}-c${j + 1}`) E(`${d} chk ${j + 1}: id tiene que ser ${l.id}-c${j + 1}`);
      pregunta(p, `${d} chk ${j + 1}`, null);
    });
  });
  const porLec = {}, porTipo = {};
  (t.preguntas || []).forEach((p, i) => {
    const d = `pregunta ${i + 1}`;
    usarId(p && p.id, d);
    if (p && p.id && !new RegExp('^' + t.id + '-\\d{2,3}$').test(p.id)) E(`${d}: id tiene que ser ${t.id}-01, ${t.id}-02…`);
    if (p && !lecs.has(p.l)) E(`${d} [${p.id}]: l=${p.l} no es una lección del tema`);
    pregunta(p, d, null, true);
    if (p) { porLec[p.l] = (porLec[p.l] || 0) + 1; porTipo[p.t] = (porTipo[p.t] || 0) + 1; }
  });
  for (const l of lecs) if (!porLec[l]) E(`la lección ${l} no tiene preguntas en el banco`);

  const des = t.desarrollo;
  if (!Array.isArray(des) || des.length < 4 || des.length > 6) E(`desarrollo necesita 4-6 preguntas (tiene ${Array.isArray(des) ? des.length : 0})`);
  (des || []).forEach((x, i) => {
    const d = `desarrollo ${i + 1} [${x && x.id}]`;
    usarId(x && x.id, d);
    if (!x) return;
    if (!new RegExp('^' + t.id + '-d\\d+$').test(x.id)) E(`${d}: id tiene que ser ${t.id}-d1, ${t.id}-d2…`);
    if (!lecs.has(x.l)) E(`${d}: l=${x.l} no es una lección del tema`);
    if (!x.q || !x.src) E(`${d}: falta q o src`);
    const largo = quitarTags(x.a || '').split(/\s+/).filter(Boolean).length;
    if (largo < 50) E(`${d}: a (respuesta modelo) muy corta (${largo} palabras)`);
    else if (largo > 240) W(`${d}: respuesta modelo larga (${largo} palabras)`);
    if (!Array.isArray(x.k) || x.k.length < 3 || x.k.length > 6 || x.k.some(k => typeof k !== 'string' || !k.trim())) E(`${d}: k necesita 3-6 puntos clave`);
    if (/\bUML\b/.test(x.q)) W(`${d}: menciona UML (no entra)`);
  });

  const casos = t.casos || [];
  if (!Array.isArray(casos) || casos.length > 2) E('casos: 0-2 casos');
  let nCasoP = 0;
  casos.forEach((k, i) => {
    const d = `caso ${i + 1} [${k && k.id}]`;
    usarId(k && k.id, d);
    if (!k) return;
    if (!new RegExp('^' + t.id + '-k\\d+$').test(k.id)) E(`${d}: id tiene que ser ${t.id}-k1, ${t.id}-k2…`);
    if (!k.t || !k.src) E(`${d}: falta t o src`);
    if (!lecs.has(k.l)) E(`${d}: l=${k.l} no es una lección del tema`);
    const lesc = quitarTags(k.esc || '').split(/\s+/).filter(Boolean).length;
    if (lesc < 60) E(`${d}: escenario muy corto (${lesc} palabras)`);
    else if (lesc > 220) W(`${d}: escenario largo (${lesc} palabras)`);
    if (!Array.isArray(k.preguntas) || k.preguntas.length < 4 || k.preguntas.length > 7) E(`${d}: necesita 4-7 preguntas`);
    (k.preguntas || []).forEach((p, j) => {
      usarId(p && p.id, `${d} pregunta ${j + 1}`);
      if (p && p.id !== `${k.id}-${j + 1}`) E(`${d} pregunta ${j + 1}: id tiene que ser ${k.id}-${j + 1}`);
      if (p && p.l && !lecs.has(p.l)) E(`${d} pregunta ${j + 1}: l=${p.l} no es una lección del tema`);
      pregunta(p, `${d} pregunta ${j + 1}`, null, true);
      nCasoP++;
    });
  });
  const frentes = new Set(), idsTarj = new Set();
  (t.tarjetas || []).forEach((c, i) => {
    const d = `tarjeta ${i + 1}`;
    if (!Array.isArray(c) || c.length < 3 || c.length > 4 || !c[0] || !c[1] || (c.length === 4 && (typeof c[3] !== 'string' || !c[3].trim()))) return E(`${d}: formato ['frente','dorso','idLeccion'] o ['frente','dorso','idLeccion','frenteAnterior']`);
    if (!lecs.has(c[2])) E(`${d} (${c[0]}): lección ${c[2]} no existe`);
    if (frentes.has(c[0].toLowerCase())) W(`${d}: frente repetido «${c[0]}»`);
    frentes.add(c[0].toLowerCase());
    const idT = quitarTags(c[3] || c[0]).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
    if (idsTarj.has(idT)) E(`${d}: id de tarjeta repetido «${c[3] || c[0]}» (el progreso se guarda por frente o frente anterior)`);
    idsTarj.add(idT);
    if (quitarTags(c[1]).split(/\s+/).length > 55) W(`${d} (${c[0]}): dorso largo`);
  });
  if (conOpciones && largaCorrecta / conOpciones > 0.25) W(`la correcta es claramente la más larga en ${largaCorrecta}/${conOpciones} preguntas: emparejá largos`);

  const nP = (t.preguntas || []).length;
  console.log(`\n${errs.length ? '✗' : '✓'} ${arg}: ${t.id} · ${(t.lecciones || []).length} lecciones · ${nP} preguntas (${Object.entries(porTipo).map(([k, v]) => k + ' ' + v).join(', ')}) · ${(t.tarjetas || []).length} tarjetas`);
  console.log(`  por lección: ${Object.entries(porLec).map(([k, v]) => k + ' ' + v).join(', ')}`);
  const totDif = (porDif[1] || 0) + (porDif[2] || 0) + (porDif[3] || 0);
  if (totDif) console.log(`  dificultad: recordar ${porDif[1] || 0} · comprender ${porDif[2] || 0} · aplicar ${porDif[3] || 0} (${Math.round(100 * (porDif[3] || 0) / totDif)} % aplicar) · desarrollo ${(des || []).length} · casos ${casos.length} (${nCasoP} preguntas)`);
  if (totDif && (porDif[1] || 0) / totDif > 0.4) W(`demasiadas preguntas de recordar (${porDif[1]}/${totDif})`);
  errs.forEach(e => console.log('  ERROR ' + e));
  warns.forEach(w => console.log('  aviso ' + w));
  errTotal += errs.length;
}

/* «¿En qué se diferencian?» (datos/diferencias.js): se valida contra las lecciones de todos los temas */
const DIFF = path.join(RAIZ, 'datos/diferencias.js');
if (fs.existsSync(DIFF)) (() => {
  const errs = [], warns = [];
  const E = m => errs.push(m), W = m => warns.push(m);
  const ctx = {}; vm.createContext(ctx);
  try {
    vm.runInContext(fs.readFileSync(path.join(RAIZ, 'datos/_base.js'), 'utf8'), ctx, { filename: '_base.js' });
    for (const f of Object.values(FILES)) if (fs.existsSync(path.join(RAIZ, 'datos', f))) vm.runInContext(fs.readFileSync(path.join(RAIZ, 'datos', f), 'utf8'), ctx, { filename: f });
    vm.runInContext(fs.readFileSync(DIFF, 'utf8'), ctx, { filename: 'diferencias.js' });
  } catch (e) { console.log(`\n✗ datos/diferencias.js: no se pudo ejecutar: ${e.message}`); errTotal++; return; }
  const lecTema = {};
  (ctx.TEMAS || []).forEach(t => (t.lecciones || []).forEach(l => { lecTema[l.id] = t.id; }));
  const P = ctx.DIFS || [], ids = new Set(), pares = new Map(), porTema = {};
  if (!P.length) E('no registró ningún par: falta DIFERENCIAS([...])');
  P.forEach((p, i) => {
    const d = `par ${i + 1} [${(p && p.id) || '?'}]`;
    if (!p || typeof p !== 'object') return E(`${d}: no es un objeto`);
    if (!p.id || !/^[a-z]+-[a-z0-9-]+$/.test(p.id)) E(`${d}: id tiene que ser tema-algo (minúsculas, números y guiones)`);
    else if (ids.has(p.id)) E(`${d}: id repetido (el progreso se guarda por id)`);
    ids.add(p.id);
    if (!FILES[p.tema]) E(`${d}: tema desconocido ${p.tema}`);
    else if (p.id && !p.id.startsWith(p.tema + '-')) E(`${d}: el id tiene que empezar con ${p.tema}-`);
    if (!lecTema[p.l]) E(`${d}: l=${p.l} no es una lección`);
    else if (lecTema[p.l] !== p.tema) E(`${d}: la lección ${p.l} es de otro tema (${lecTema[p.l]})`);
    for (const k of ['a', 'b', 'clave', 'src']) if (typeof p[k] !== 'string' || !p[k].trim()) E(`${d}: falta ${k}`);
    if (typeof p.a === 'string' && typeof p.b === 'string') {
      const k = [p.a, p.b].map(x => quitarTags(x).trim().toLowerCase()).sort().join(' | ');
      if (k.split(' | ')[0] === k.split(' | ')[1]) E(`${d}: a y b son el mismo concepto`);
      else if (pares.has(k)) W(`${d}: mismo par que ${pares.get(k)}`); else pares.set(k, p.id);
    }
    if (!Array.isArray(p.c) || p.c.length < 2 || p.c.length > 4) E(`${d}: c necesita 2-4 filas`);
    else p.c.forEach((f, j) => { if (!Array.isArray(f) || f.length !== 3 || f.some(x => typeof x !== 'string' || !x.trim())) E(`${d} fila ${j + 1}: tiene que ser [criterio, cómo es A, cómo es B], con texto`); });
    if (typeof p.clave === 'string' && quitarTags(p.clave).split(/\s+/).length > 60) W(`${d}: clave larga (más de 60 palabras)`);
    if (p.fuera !== undefined && p.fuera !== true) E(`${d}: fuera es true o no va`);
    if (/\bUML\b/.test(JSON.stringify(p))) W(`${d}: menciona UML (no entra)`);
    porTema[p.tema] = (porTema[p.tema] || 0) + 1;
  });
  console.log(`\n${errs.length ? '✗' : '✓'} datos/diferencias.js: ${P.length} pares (${Object.entries(porTema).map(([k, v]) => k + ' ' + v).join(', ')})`);
  errs.forEach(e => console.log('  ERROR ' + e));
  warns.forEach(w => console.log('  aviso ' + w));
  errTotal += errs.length;
})();
console.log(errTotal ? `\n${errTotal} error(es)` : '\nSin errores');
process.exit(errTotal ? 1 : 0);
