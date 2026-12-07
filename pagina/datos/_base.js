/* Base de los datos: se carga ANTES que los archivos de temas.
   Define TEMA() para registrar un tema y los ayudantes para escribir lecciones. */
var TEMAS = [];
function TEMA(t) { TEMAS.push(t); }

/* Cajas de lección. h = HTML. */
function clave(t, h) { if (h === undefined) { h = t; t = 'Idea clave'; } return '<div class="caja"><b class="t">' + t + '</b>' + h + '</div>'; }
function ojo(h, t) { return '<div class="caja ojo"><b class="t">' + (t || 'Ojo') + '</b>' + h + '</div>'; }
function ej(h, t) { return '<div class="caja ej"><b class="t">' + (t || 'Ejemplo') + '</b>' + h + '</div>'; }
function parcial(h, t) { return '<div class="caja parcial"><b class="t">' + (t || 'Cómo responderlo') + '</b>' + h + '</div>'; }
/* Pensalo antes de seguir: recuperación activa, la respuesta queda oculta hasta abrirla. */
function pensa(q, a) { return '<details class="pensa"><summary><span class="t">Pensalo antes de seguir</span><span class="pq">' + q + '</span><span class="ver">Ver respuesta</span></summary><div class="pr">' + a + '</div></details>'; }
/* Definición directa: «X es …». Va al principio de cada concepto importante. */
function def(h, t) { return '<div class="caja def"><b class="t">' + (t || 'Definición') + '</b>' + h + '</div>'; }
/* Para ampliar: detalle del material que no es lo central (nombres, historia, matices entre autores). Queda plegado. */
function extra(h, t) { return '<details class="extra"><summary>' + (t || 'Para ampliar') + ' <small>(detalle del material, no es lo central)</small></summary><div class="ex">' + h + '</div></details>'; }
function fuera(h) { return '<div class="caja fuera"><b class="t">Fuera del material</b>' + h + '</div>'; }
/* Figura con imagen de img/ */
function fig(src, alt, pie) { return '<figure class="fig"><img src="img/' + src + '" alt="' + alt.replace(/"/g, '&quot;') + '" loading="lazy">' + (pie ? '<figcaption>' + pie + '</figcaption>' : '') + '</figure>'; }
/* Figura con SVG propio (dibujado con currentColor y las clases .s-* de estilo.css) */
function figsvg(svg, pie) { return '<figure class="fig svg">' + svg + (pie ? '<figcaption>' + pie + '</figcaption>' : '') + '</figure>'; }
/* Tabla: tabla(['Col 1','Col 2'], [['a','b'],['c','d']]) */
function tabla(cab, filas) {
  return '<div class="tabla"><table><thead><tr>' + cab.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
    filas.map(function (f) { return '<tr>' + f.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
}
