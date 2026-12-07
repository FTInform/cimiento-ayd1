"""Convierte 00_RESUMEN_GENERAL.md en datos/resumen.js (var RESUMEN = {html, toc}).
Uso (desde pagina/): python -I herramientas/resumen.py ../00_RESUMEN_GENERAL.md datos/resumen.js
Markdown soportado: #..####, párrafos, **negrita**, *cursiva*, `código`, listas (- y 1.) con un nivel
de anidado, tablas, bloques ``` y citas >. "[fuera del material]" se marca con una etiqueta.
"""
import html, json, re, sys, unicodedata


def slug(s):
    s = unicodedata.normalize('NFD', s)
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn').lower()
    return 'r-' + re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    s = re.sub(r'\*\*\[fuera del material\]\*\*|\[fuera del material\]', '<span class="fuera-m">fuera del material</span>', s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<em>\1</em>', s)
    return s


def convertir(md):
    lines = md.split('\n')
    out, toc, i = [], [], 0
    para = []

    def flush():
        if para:
            out.append('<p>' + inline(' '.join(para)) + '</p>')
            para.clear()

    while i < len(lines):
        ln = lines[i]
        if ln.startswith('```'):
            flush(); j = i + 1; buf = []
            while j < len(lines) and not lines[j].startswith('```'):
                buf.append(html.escape(lines[j], quote=False)); j += 1
            out.append('<pre>' + '\n'.join(buf) + '</pre>'); i = j + 1; continue
        m = re.match(r'^(#{1,4})\s+(.*)', ln)
        if m:
            flush(); n = len(m.group(1)); txt = m.group(2).strip()
            if n == 1:
                i += 1; continue  # el título ya lo pone la página
            if n == 2:
                sid = slug(txt); toc.append([sid, txt])
                out.append(f'<h2 id="{sid}">{inline(txt)}</h2>')
            else:
                out.append(f'<h{n}>{inline(txt)}</h{n}>')
            i += 1; continue
        if re.match(r'^-{3,}\s*$', ln):
            flush(); i += 1; continue
        if ln.startswith('>'):
            flush(); buf = []
            while i < len(lines) and lines[i].startswith('>'):
                buf.append(lines[i][1:].strip()); i += 1
            paras = [p for p in ' \n'.join(buf).split(' \n \n') if p.strip()]
            text = '\n'.join(buf)
            ps = [p.strip() for p in re.split(r'\n\s*\n', text) if p.strip()]
            out.append('<blockquote>' + ''.join('<p>' + inline(' '.join(p.split('\n'))) + '</p>' for p in ps) + '</blockquote>')
            continue
        if ln.startswith('|'):
            flush(); rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append(lines[i]); i += 1
            cells = [[c.strip() for c in r.strip().strip('|').split('|')] for r in rows]
            head, body = cells[0], [r for r in cells[1:] if not all(re.match(r'^:?-+:?$', c) for c in r)]
            out.append('<div class="tabla"><table><thead><tr>' + ''.join(f'<th>{inline(c)}</th>' for c in head) + '</tr></thead><tbody>' +
                       ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r) + '</tr>' for r in body) + '</tbody></table></div>')
            continue
        m = re.match(r'^(\s*)([-*]|\d+\.)\s+(.*)', ln)
        if m:
            flush()
            ordered = m.group(2)[0].isdigit()
            tag = 'ol' if ordered else 'ul'
            items = []
            while i < len(lines):
                m2 = re.match(r'^(\s*)([-*]|\d+\.)\s+(.*)', lines[i])
                if not m2:
                    if lines[i].strip() and lines[i].startswith('   ') and items:
                        items[-1][1].append(lines[i].strip()); i += 1; continue
                    break
                if len(m2.group(1)) >= 2 and items:
                    items[-1][2].append(m2.group(3))
                else:
                    items.append([m2.group(3), [], []])
                i += 1
            h = f'<{tag}>'
            for txt, cont, sub in items:
                h += '<li>' + inline(' '.join([txt] + cont))
                if sub:
                    h += '<ul>' + ''.join('<li>' + inline(s) + '</li>' for s in sub) + '</ul>'
                h += '</li>'
            out.append(h + f'</{tag}>')
            continue
        if not ln.strip():
            flush(); i += 1; continue
        para.append(ln.strip()); i += 1
    flush()
    return '\n'.join(out), toc


md = open(sys.argv[1], encoding='utf8').read().replace(' (ver `00_INDICE.md`)', '')
h, toc = convertir(md)
js = '/* Generado por herramientas/resumen.py desde 00_RESUMEN_GENERAL.md: no editar a mano. */\nvar RESUMEN = ' + json.dumps({'html': h, 'toc': toc}, ensure_ascii=False) + ';\n'
open(sys.argv[2], 'w', encoding='utf8').write(js)
print('ok', len(js), 'bytes,', len(toc), 'secciones')
