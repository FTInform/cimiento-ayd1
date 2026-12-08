#!/usr/bin/env node
/* Comprueba que cada examen de la ruta se pueda armar con el banco actual. Uso: node herramientas/ruta.js
   Lee la configuración real de app.js (RUTA, REPARTO, CP_CAL y el reparto por niveles), así no se desincroniza.
   Para cada checkpoint, la defensa de cada rango alto y las variantes con Calidad, verifica:
   - que alcancen las preguntas de cada tema y nivel para 3 intentos sin repetir (una pregunta por caso en cada intento);
   - que haya casos suficientes para el mínimo de preguntas de casos;
   - que haya preguntas de desarrollo suficientes, de unidades distintas cuando se piden varias.
   Sale con código 1 si algo no alcanza. Correrlo cada vez que cambie el banco o la ruta. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const RAIZ = path.join(__dirname, '..');
const INTENTOS = 3, PRUEBAS = 300; // el repaso se reparte al azar entre los temas anteriores: se prueban muchos repartos

/* Datos */
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(RAIZ, 'datos/_base.js'), 'utf8'), ctx);
for (const f of fs.readdirSync(path.join(RAIZ, 'datos')).filter(f => /^0\d.*\.js$/.test(f))) vm.runInContext(fs.readFileSync(path.join(RAIZ, 'datos', f), 'utf8'), ctx);
const TI = {}; for (const t of ctx.TEMAS) { t.casos = t.casos || []; t.desarrollo = t.desarrollo || []; TI[t.id] = t; }

/* Configuración y reparto, tomados de app.js */
const app = fs.readFileSync(path.join(RAIZ, 'app.js'), 'utf8');
const trozo = (desde, hasta) => { const a = app.indexOf(desde), b = app.indexOf(hasta, a); if (a < 0 || b < 0) throw new Error(`no encontré «${desde}» en app.js`); return app.slice(a, b); };
const UNI = vm.runInNewContext(trozo('const UNIDADES', 'const unidadDe') + '; UNIDADES');
const cfg = (cal) => vm.runInNewContext(
  trozo('const CAL_ENTRA', 'const CPI').replace(/const CAL_ENTRA = (true|false)/, 'const CAL_ENTRA = ' + cal)
  + trozo('function mayorResto', 'function filasCP') + '; ({ RUTA, REPARTO, CP_CAL, DES_MIN, mayorResto, niveles })');

const unidad = tid => (UNI.find(u => u.temas.includes(tid)) || { n: -1 }).n;
const disp = (tid, dif, k) => { // preguntas de ese tema y nivel para k intentos (de cada caso, una por intento)
  const t = TI[tid]; let n = t.preguntas.filter(q => q.dif === dif).length;
  if (dif === 3) for (const c of t.casos) n += Math.min(c.preguntas.length, k);
  return n;
};
const mezclar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

let fallas = 0;
const fila = (nombre, txt, ok) => { console.log(`${ok ? '✓' : '✗'} ${nombre.padEnd(22)} ${txt}`); if (!ok) fallas++; };

for (const cal of [false, true]) {
  const C = cfg(cal);
  console.log(`\n${cal ? 'Si Calidad entra (CAL_ENTRA = true)' : 'Configuración actual (CAL_ENTRA = false)'}`);
  const temasDe = cp => typeof cp.temas === 'string' ? C.REPARTO[cp.temas][cal ? 1 : 0] : cp.temas;
  const lista = C.RUTA.concat(C.CP_CAL);
  for (const r of [6, 7, 8]) { const b = C.RUTA[r - 1]; lista.push({ id: 'def' + r, nom: 'Defensa · ' + ['Master', 'Grandmaster', 'Challenger'][r - 6], temas: 'd15', mix: b.mix, ok: b.ok, def: true }); }
  for (const cp of lista) {
    const k = C.RUTA.indexOf(cp), prev = k > 0 ? C.RUTA.slice(0, k).flatMap(c => typeof c.temas === 'string' ? [] : Object.keys(c.temas)) : [];
    const T = temasDe(cp), n = Object.values(T).reduce((a, b) => a + b, 0) + (cp.rep || 0);
    const probs = new Set(); let D = null;
    for (let p = 0; p < (cp.rep ? PRUEBAS : 1); p++) {
      const filas = Object.entries(T).map(([t, x]) => [t, x]);
      if (cp.rep) { const pv = mezclar(prev); C.mayorResto(cp.rep, pv.map(() => 1)).forEach((x, i) => { if (x) filas.push([pv[i], x]); }); }
      const cel = C.niveles(filas, cp.mix), pide = {};
      filas.forEach(([t], i) => { pide[t] = (pide[t] || [0, 0, 0]).map((v, j) => v + cel[i][j]); });
      D = [0, 1, 2].map(j => cel.reduce((s, c) => s + c[j], 0));
      for (const [t, v] of Object.entries(pide)) v.forEach((x, j) => { const h = disp(t, j + 1, INTENTOS); if (x * INTENTOS > h) probs.add(`${t} nivel ${j + 1}: pide ${x} × ${INTENTOS}, hay ${h}`); });
    }
    const casos = Object.keys(T).reduce((s, t) => s + TI[t].casos.length, 0);
    if (cp.casos && casos < cp.casos) probs.add(`pide ${cp.casos} preguntas de casos y hay ${casos} casos`);
    if (cp.des) {
      const DT = cp.desDe || Object.keys(T), pool = DT.flatMap(t => TI[t].desarrollo), U = new Set(DT.filter(t => TI[t].desarrollo.length).map(unidad));
      if (pool.length < cp.des * INTENTOS) probs.add(`desarrollo: pide ${cp.des} × ${INTENTOS}, hay ${pool.length}`);
      if (cp.des > 1 && U.size < cp.des) probs.add(`desarrollo: pide ${cp.des} de unidades distintas y hay ${U.size} unidades`);
    }
    const nom = cp.nom || (cp.extra ? 'Extra · Calidad' : 'CP' + cp.r);
    const sum = D.reduce((a, b) => a + b, 0);
    fila(nom, `${n} preguntas (niveles ${D.join(' · ')})${cp.des ? ` + ${cp.des} de desarrollo` : ''} · aprobar ${Math.ceil(cp.ok * n - 1e-9)}/${n}${probs.size ? ' · ' + [...probs].join('; ') : ''}`, !probs.size && sum === n);
  }
}
console.log(fallas ? `\n${fallas} examen(es) no se pueden armar ${INTENTOS} veces sin repetir.` : `\nTodos los exámenes se pueden armar ${INTENTOS} veces sin repetir.`);
process.exit(fallas ? 1 : 0);
