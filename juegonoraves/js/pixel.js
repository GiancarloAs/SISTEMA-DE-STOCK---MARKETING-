/* Norman y la bolsa mágica — motor de pixel art
   Todo el arte se dibuja con código: figuras simples sobre una grilla,
   luego sombra automática (luz desde arriba-izquierda) y contorno. */
(function (root) {
  'use strict';

  const PAL = {
    K: '#120f3d', // contorno
    Y: '#ffd300', y: '#e09c00', L: '#fff38a',           // amarillo Norman
    C: '#ffc21a', c: '#c98600',                         // visera / dorado
    A: '#ffa700', a: '#c97400',                         // naranja Noraves
    W: '#ffffff', w: '#d2d6ee', V: '#ffffff',           // blanco (V = ojo, sin sombra)
    B: '#0d11b5', b: '#060970',                         // azul Noraves
    O: '#ff9a2e', o: '#cf6418',                         // pico
    F: '#ff8a3d', f: '#c4531a',                         // patas
    R: '#ef3b2c', r: '#a8221a',                         // rojo (cresta, Papá Noel)
    E: '#141046',                                       // pupila
    M: '#7b1d33', P: '#ff7b8c',                         // boca / lengua
    N: '#7a3d1a',                                       // ceja
    G: '#a3a9c2', g: '#5d6380',                         // gris
    S: '#f6c39a', s: '#d0916a',                         // piel clara
    D: '#b9785a', d: '#8a523a',                         // piel morena
    T: '#9a5a2c', t: '#5e3216',                         // madera / marrón
    U: '#d9b98f', u: '#a9875e',                         // beige (perro, arena)
    H: '#2f9e44', h: '#1d6b2c',                         // verde
    X: '#23213a', x: '#3a3858',                         // negro suave
    Q: '#8fd3ff', q: '#4a8fc9',                         // vidrio
    Z: '#ffd34d', z: '#b88a12',                         // oro
    I: '#e86a8a', i: '#b2435f',                         // rosado (casonas)
    J: '#4fb3a9', j: '#2d7d75',                         // turquesa
    '1': '#c27800', '2': '#8d93bb', '3': '#3b40e6', '4': '#ffc27a', '6': '#ff7563', '7': '#ffb27a', '8': '#3a1a0c',
    k: '#f7b9a4', n: '#d98a76', m: '#ffe3d6'          // pollo beneficiado
  };
  // familias de material (para no sombrear entre tonos del mismo material)
  const FAM = { L: 'Y', Y: 'Y', y: 'Y', '1': 'Y', W: 'W', w: 'W', '2': 'W', '3': 'B', B: 'B', b: 'B',
    '4': 'O', O: 'O', o: 'O', '6': 'R', R: 'R', r: 'R', '7': 'F', F: 'F', f: 'F' };
  const fam = c => FAM[c] || c;
  const TONES = { Y: ['L', 'Y', 'y', '1'], W: ['W', 'W', 'w', '2'], B: ['3', 'B', 'b', 'b'], O: ['4', 'O', 'o', 'o'],
    R: ['6', 'R', 'r', 'r'], F: ['7', 'F', 'f', 'f'] };
  const LX = -0.48, LY = -0.62, LZ = 0.62;
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const SHADE = { Y: 'y', W: 'w', O: 'o', F: 'f', R: 'r', C: 'c', B: 'b', S: 's', D: 'd',
    T: 't', H: 'h', G: 'g', U: 'u', A: 'a', Z: 'z', Q: 'q', I: 'i', J: 'j', X: 'x', k: 'n' };

  class PB {
    constructor(w, h) { this.w = w; this.h = h; this.d = new Array(w * h).fill(null); this.ox = 0; this.oy = 0; }
    get(x, y) { return (x < 0 || y < 0 || x >= this.w || y >= this.h) ? null : this.d[y * this.w + x]; }
    put(x, y, c) { if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; this.d[y * this.w + x] = c; }
    set(x, y, c) { this.put(Math.floor(x + this.ox), Math.floor(y + this.oy), c); }
    rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c); }
    ell(cx, cy, rx, ry, c, clip) {
      for (let y = Math.floor(cy - ry) - 1; y <= Math.ceil(cy + ry); y++)
        for (let x = Math.floor(cx - rx) - 1; x <= Math.ceil(cx + rx); x++) {
          const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
          if (dx * dx + dy * dy <= 1 && (!clip || clip(x, y))) this.set(x, y, c);
        }
    }
    // elipse con volumen: 4 tonos según la luz (arriba-izquierda), con tramado suave
    ellS(cx, cy, rx, ry, m, clip, o) {
      o = o || {}; const t = TONES[m] || [m, m, m, m]; const fz = o.fuzz || 0;
      for (let y = Math.floor(cy - ry) - 2; y <= Math.ceil(cy + ry) + 1; y++)
        for (let x = Math.floor(cx - rx) - 2; x <= Math.ceil(cx + rx) + 1; x++) {
          const nx = (x + 0.5 - cx) / rx, ny = (y + 0.5 - cy) / ry; const r2 = nx * nx + ny * ny;
          const gx = Math.floor(x + this.ox), gy = Math.floor(y + this.oy);
          if (r2 > 1 && !(fz && r2 < 1 + fz && hash(gx, gy) > 0.7)) continue;
          if (clip && !clip(x, y)) continue;
          const nz = Math.sqrt(Math.max(0, 1 - Math.min(1, r2)));
          let d = nx * LX + ny * LY + nz * LZ + ((gx + gy) % 2 ? 0.015 : -0.015) + (o.bias || 0);
          this.set(x, y, d > 0.86 ? t[0] : d > 0.38 ? t[1] : d > 0.05 ? t[2] : t[3]);
        }
    }
    ellSK(cx, cy, rx, ry, m, clip, o) { this.ell(cx, cy, rx + 1, ry + 1, 'K', clip); this.ellS(cx, cy, rx, ry, m, clip, o); }
    // elipse con contorno propio (separa piezas del mismo color)
    ellK(cx, cy, rx, ry, c, clip) { this.ell(cx, cy, rx + 1, ry + 1, 'K', clip); this.ell(cx, cy, rx, ry, c, clip); }
    rectK(x, y, w, h, c) { this.rect(x - 1, y - 1, w + 2, h + 2, 'K'); this.rect(x, y, w, h, c); }
    row(y, x0, str) { for (let i = 0; i < str.length; i++) if (str[i] !== '.') this.set(x0 + i, y, str[i] === '_' ? null : str[i]); }
    // fila espejada respecto al centro del lienzo
    rowM(y, x0, str) { this.row(y, x0, str); this.row(y, this.w - x0 - str.length, [...str].reverse().join('')); }
    logo(h, x, y, c) { const L = root.LOGO && root.LOGO[h]; if (L) L.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') this.set(x + i, y + j, c); }); }
    rows(y0, x0, arr) { arr.forEach((s, j) => this.row(y0 + j, x0, s)); }
    line(x0, y0, x1, y1, c) {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
      for (let i = 0; i <= n; i++) this.set(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), c);
    }
    text(str, x, y, c, scale) { drawText(this, str, x, y, c, scale || 1); }
    // sombra en los bordes derecho/inferior de cada material + contorno exterior
    finish(opts) {
      opts = opts || {};
      const src = this.d.slice();
      const at = (x, y) => (x < 0 || y < 0 || x >= this.w || y >= this.h) ? null : src[y * this.w + x];
      if (opts.shade !== false) {
        for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
          const c = at(x, y); const s = SHADE[c];
          if (!s) continue;
          if (fam(at(x + 1, y)) !== fam(c) || fam(at(x, y + 1)) !== fam(c)) this.d[y * this.w + x] = s;
        }
      }
      if (opts.outline !== false) {
        const cur = this.d.slice();
        const at2 = (x, y) => (x < 0 || y < 0 || x >= this.w || y >= this.h) ? null : cur[y * this.w + x];
        for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
          if (at2(x, y) !== null) continue;
          const n = [at2(x - 1, y), at2(x + 1, y), at2(x, y - 1), at2(x, y + 1)];
          if (n.some(v => v !== null && v !== 'K')) this.d[y * this.w + x] = 'K';
        }
      }
      return this;
    }
  }

  // Fuente bitmap 3x5 (mayúsculas, números y signos básicos)
  const FONT = {
    A: ['.#.', '#.#', '###', '#.#', '#.#'], B: ['##.', '#.#', '##.', '#.#', '##.'], C: ['.##', '#..', '#..', '#..', '.##'],
    D: ['##.', '#.#', '#.#', '#.#', '##.'], E: ['###', '#..', '##.', '#..', '###'], F: ['###', '#..', '##.', '#..', '#..'],
    G: ['.##', '#..', '#.#', '#.#', '.##'], H: ['#.#', '#.#', '###', '#.#', '#.#'], I: ['###', '.#.', '.#.', '.#.', '###'],
    J: ['..#', '..#', '..#', '#.#', '.#.'], K: ['#.#', '#.#', '##.', '#.#', '#.#'], L: ['#..', '#..', '#..', '#..', '###'],
    M: ['#.#', '###', '#.#', '#.#', '#.#'], N: ['#.#', '###', '###', '###', '#.#'], O: ['.#.', '#.#', '#.#', '#.#', '.#.'],
    P: ['##.', '#.#', '##.', '#..', '#..'], Q: ['.#.', '#.#', '#.#', '##.', '.##'], R: ['##.', '#.#', '##.', '#.#', '#.#'],
    S: ['.##', '#..', '.#.', '..#', '##.'], T: ['###', '.#.', '.#.', '.#.', '.#.'], U: ['#.#', '#.#', '#.#', '#.#', '###'],
    V: ['#.#', '#.#', '#.#', '#.#', '.#.'], W: ['#.#', '#.#', '###', '###', '#.#'], X: ['#.#', '#.#', '.#.', '#.#', '#.#'],
    Y: ['#.#', '#.#', '.#.', '.#.', '.#.'], Z: ['###', '..#', '.#.', '#..', '###'],
    '0': ['###', '#.#', '#.#', '#.#', '###'], '1': ['.#.', '##.', '.#.', '.#.', '###'], '2': ['##.', '..#', '.#.', '#..', '###'],
    '3': ['##.', '..#', '.#.', '..#', '##.'], '4': ['#.#', '#.#', '###', '..#', '..#'], '5': ['###', '#..', '##.', '..#', '##.'],
    '6': ['.##', '#..', '###', '#.#', '###'], '7': ['###', '..#', '.#.', '.#.', '.#.'], '8': ['###', '#.#', '###', '#.#', '###'],
    '9': ['###', '#.#', '###', '..#', '##.'], ' ': ['...', '...', '...', '...', '...'], '!': ['.#.', '.#.', '.#.', '...', '.#.'],
    '/': ['..#', '..#', '.#.', '#..', '#..'], ':': ['...', '.#.', '...', '.#.', '...'], '.': ['...', '...', '...', '...', '.#.'],
    '-': ['...', '...', '###', '...', '...'], '+': ['...', '.#.', '###', '.#.', '...'], 'x': ['...', '#.#', '.#.', '#.#', '...'],
    '¡': ['.#.', '...', '.#.', '.#.', '.#.']
  };
  const ACC = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ñ': 'N' };
  function textWidth(str, scale) { return str.length * 4 * (scale || 1) - (scale || 1); }
  function drawText(pb, str, x, y, c, scale) {
    scale = scale || 1;
    [...str.toUpperCase()].forEach((ch, i) => {
      const g = FONT[ACC[ch] || ch] || FONT[' '];
      g.forEach((r, j) => { for (let k = 0; k < 3; k++) if (r[k] === '#') pb.rect(x + (i * 4 + k) * scale, y + j * scale, scale, scale, c); });
    });
  }
  // dibujar texto directo en un contexto 2D (HUD)
  function ctxText(ctx, str, x, y, color, scale, shadow) {
    scale = scale || 1;
    const draw = (ox, oy, col) => {
      ctx.fillStyle = col;
      [...str.toUpperCase()].forEach((ch, i) => {
        const g = FONT[ACC[ch] || ch] || FONT[' '];
        g.forEach((r, j) => { for (let k = 0; k < 3; k++) if (r[k] === '#') ctx.fillRect(x + ox + (i * 4 + k) * scale, y + oy + j * scale, scale, scale); });
      });
    };
    if (shadow) draw(scale, scale, shadow);
    draw(0, 0, color);
  }

  function toCanvas(pb) {
    const cv = (typeof OffscreenCanvas !== 'undefined' && typeof document === 'undefined')
      ? new OffscreenCanvas(pb.w, pb.h) : document.createElement('canvas');
    cv.width = pb.w; cv.height = pb.h;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(pb.w, pb.h);
    for (let i = 0; i < pb.d.length; i++) {
      const c = pb.d[i]; if (!c) continue;
      const hex = PAL[c] || c;
      img.data[i * 4] = parseInt(hex.slice(1, 3), 16);
      img.data[i * 4 + 1] = parseInt(hex.slice(3, 5), 16);
      img.data[i * 4 + 2] = parseInt(hex.slice(5, 7), 16);
      img.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return cv;
  }
  function flipCanvas(cv) {
    const f = document.createElement('canvas'); f.width = cv.width; f.height = cv.height;
    const c = f.getContext('2d'); c.translate(cv.width, 0); c.scale(-1, 1); c.drawImage(cv, 0, 0); return f;
  }

  root.PX = { PAL, PB, FONT, drawText, ctxText, textWidth, toCanvas, flipCanvas };
})(typeof window !== 'undefined' ? window : globalThis);
