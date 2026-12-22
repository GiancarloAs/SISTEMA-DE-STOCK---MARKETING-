/* Norman y la bolsa mágica — demo: intro + nivel Av. Larco (Trujillo) */
(function () {
  'use strict';
  const { PB, toCanvas, flipCanvas, ctxText } = window.PX;
  const S = window.SPR;

  let VW = 960; const VH = 540, T = 32, GROUND = 14, ROWS = 17, OFF = 27;          // fichas de 32 px (arte 16 px a escala 2)
  const GY = GROUND * T;                                // y del piso
  const cv = document.getElementById('game');
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  /* ================= RECURSOS ================= */
  const IMG = {};
  function up(cnv, k) {                                  // escalar arte procedural x2 sin suavizado
    const c = document.createElement('canvas'); c.width = cnv.width * k; c.height = cnv.height * k;
    const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(cnv, 0, 0, c.width, c.height); return c;
  }
  const pb2 = (pb, k) => up(toCanvas(pb), k || 2);
  function both(name, cnv) { IMG[name] = cnv; IMG[name + '_L'] = flipCanvas(cnv); }

  const FILES = { fachadas: 'img/larco-fachadas.webp', sueloArriba: 'img/suelo-arriba.webp', sueloPista: 'img/suelo-pista.webp', sueloAbajo: 'img/suelo-abajo.webp', cielo: 'img/larco-cielo.webp', camion: 'img/camion.png',
    'deco-arbol-vereda': 'img/deco-arbol-vereda.png', 'deco-jardinera': 'img/deco-jardinera.png', 'deco-rejilla': 'img/deco-rejilla.png',
    'deco-rejilla-borde': 'img/deco-rejilla-borde.png', 'deco-cruce': 'img/deco-cruce.png', 'deco-mancha': 'img/deco-mancha.png',
    auto_gris: 'img/auto_gris.png', auto_negro: 'img/auto_negro.png', auto_rojo: 'img/auto_rojo.png', auto_viejo: 'img/auto_viejo.png', moto: 'img/moto.png',
    vecina1: 'img/vecina1.png', vecino2: 'img/vecino2.png', vecina3: 'img/vecina3.png', vecino4: 'img/vecino4.png', vecino4_feliz: 'img/vecino4_feliz.png', celebrate: 'img/celebrate.png',
    pollo: 'img/pollo.png', vecina1_feliz: 'img/vecina1_feliz.png', vecino2_feliz: 'img/vecino2_feliz.png', vecina3_feliz: 'img/vecina3_feliz.png' };
  // Norman con la pistola congeladora (dibujada en cada pose)
  FILES.arma_mototaxi = 'img/mototaxi.png'; FILES.mototaxi_hielo = 'img/mototaxi_hielo.png'; FILES.arma_rayo = 'img/rayo_hielo.png'; FILES.cooler = 'img/cooler.png'; FILES.cooler_abriendo = 'img/cooler_abriendo.png'; FILES.cooler_abierto = 'img/cooler_abierto.png'; for (let i = 0; i < 8; i++) FILES['arma_nd' + i] = 'img/norman_derrota' + i + '.png'; FILES.paracaidas = 'img/paracaidas.png'; for (let i = 0; i < 8; i++) FILES['arma_rey' + i] = 'img/rey' + i + '.png'; for (let i = 0; i < 6; i++) { FILES['arma_reyw' + i] = 'img/rey_walk' + i + '.png'; FILES['arma_reywh' + i] = 'img/rey_walk_herido' + i + '.png'; } FILES.carbon = 'img/carbon.png'; FILES.arma_reyhielo = 'img/rey_hielo.png'; FILES.carbon_magico = 'img/carbon_magico.png'; for (let i = 0; i < 6; i++) FILES['arma_reys' + i] = 'img/rey_salto' + i + '.png'; for (let i = 0; i < 8; i++) FILES['arma_reym' + i] = 'img/rey_mareo' + i + '.png'; for (let i = 0; i < 7; i++) FILES['arma_reyf' + i] = 'img/rey_furia' + i + '.png'; for (let i = 0; i < 8; i++) FILES['arma_corredora' + i] = 'img/corredora' + i + '.png'; for (let i = 0; i < 8; i++) FILES['arma_corrida' + i] = 'img/corrida' + i + '.png'; FILES.impacto_hielo = 'img/impacto_hielo.png'; ['vereda_lisa', 'vereda_planta', 'vereda_rejilla'].forEach(k => { FILES[k] = 'img/' + k + '.png'; }); FILES.hueco = 'img/hueco.png'; FILES.hueco_frente = 'img/hueco_frente.png'; FILES.cinta = 'img/cinta.png'; FILES.micro = 'img/micro.png'; FILES.aplanadora = 'img/aplanadora.png'; FILES.retroexcavadora = 'img/retroexcavadora.png';
  ['caida1', 'caida2', 'caida3'].forEach(k => { FILES['arma_' + k] = 'img/' + k + '.png'; });
  for (let i = 0; i < 6; i++) FILES['arma_nomoAtk' + i] = 'img/nomo_ataque' + i + '.png';
  for (let i = 0; i < 8; i++) FILES['arma_nomo_run' + i] = 'img/nomo_run' + i + '.png';
  FILES.micro_chocado = 'img/micro_chocado.png';
  ['nomo_walk0', 'nomo_walk1', 'nomo_walk2', 'nomo_hit', 'nomo_frozen'].forEach(k => { FILES['arma_' + k] = 'img/' + k + '.png'; });
  for (let i = 0; i < 4; i++) { FILES['arma_trineo' + i] = 'img/trineo' + i + '.png'; FILES['arma_trineoSolo' + i] = 'img/trineo_solo' + i + '.png'; }
  ['gw0', 'gw1', 'gw2', 'gw3', 'gw4', 'gw5', 'gw6', 'gw7', 'gj1', 'gj2', 'gj3', 'gland', 'gshoot'].forEach(k => { FILES['arma_' + k] = 'img/norman-arma/g_' + k + '.png'; });
  function loadPNGs() {
    const keys = Object.keys(window.ASSETS);
    const files = Object.keys(FILES).map(k => new Promise(res => { const im = new Image(); im.onload = () => { if (k.startsWith('arma_')) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); both(k, c); } else IMG[k] = im; res(); }; im.onerror = res; im.src = FILES[k]; }));
    return Promise.all(keys.map(k => new Promise(res => {
      const im = new Image(); im.onload = () => {
        const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
        c.getContext('2d').drawImage(im, 0, 0); both(k, c); res();
      }; im.src = window.ASSETS[k];
    })).concat(files));
  }
  function buildProcedural() {
    both('truck', pb2(S.truck({ crashed: true })));
    both('truckOpen', pb2(S.truck({ crashed: true, doorOpen: true })));
    both('store', pb2(S.store()));
    both('sleigh0', pb2(S.sleigh(0))); both('sleigh1', pb2(S.sleigh(1))); both('sleighN0', pb2(S.sleigh(0, true))); both('sleighN1', pb2(S.sleigh(1, true)));
    both('chute', pb2(S.parachute()));
    both('dog0', IMG.thief_walk0); both('dog1', IMG.thief_walk1); both('dog2', IMG.thief_walk2); both('dogHappy', IMG.thief_hit); both('dogFrozen', IMG.thief_frozen);
    both('moto0', pb2(S.mototaxi(0))); both('moto1', pb2(S.mototaxi(1)));
    both('pack', pb2(S.rawChicken())); both('jabaS', pb2(S.jaba().finish())); both('egg0', pb2(S.egg(0))); both('egg1', pb2(S.egg(1)));
    both('bubble', pb2(S.bubble())); both('chest', pb2(S.chest(false))); both('chestOpen', pb2(S.chest(true)));
    const bag = new PB(14, 18); bag.ellSK(7, 10, 5, 6.2, 'B'); bag.ellS(7, 3, 2, 1.6, 'B'); bag.rect(2, 10, 11, 2, 'C');
    bag.set(7, 1, 'C'); bag.set(5, 7, 'L'); both('bag', pb2(bag.finish()));
    const people = [
      { skin: 'S', hair: 'X', shirt: 'H', pants: 'B' }, { skin: 'D', hair: 't', shirt: 'I', pants: 'X', long: true },
      { skin: 'D', hair: 'X', shirt: 'A', pants: 'b', hat: 'santa' }, { skin: 'S', hair: 'T', shirt: 'J', pants: 'B', long: true }];
    people.forEach((p, i) => {
      both('person' + i, pb2(S.person(Object.assign({ arms: 'out' }, p))));
      both('personHappy' + i, pb2(S.person(Object.assign({}, p, { arms: 'up' }))));
    });
    ['adoquin', 'tierra', 'toldoB', 'toldoA', 'balcon'].forEach(k => IMG['t_' + k] = pb2(S.tile(k)));
    IMG.t_caja = pb2(S.jaba());
    IMG.heart = pb2(S.heart(true)); IMG.heartE = pb2(S.heart(false));
    IMG.drum = pb2(S.rawChicken());
  }

  /* ================= FONDO: AV. LARCO DE NOCHE ================= */
  function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function buildBackground() {
    // cielo de día, en franjas, que empalma con el cielo de la ilustración
    const sky = document.createElement('canvas'); sky.width = VW; sky.height = VH;
    const c = sky.getContext('2d');
    const top = [112, 178, 222], bot = [169, 214, 233];
    for (let i = 0; i < 12; i++) { const t = i / 11; c.fillStyle = `rgb(${top.map((v, j) => Math.round(v + (bot[j] - v) * t)).join(',')})`; c.fillRect(0, i * 8, VW, 8); }
    c.fillStyle = 'rgb(169,214,233)'; c.fillRect(0, 96, VW, VH);
    IMG.sky = sky;
  }
  function circle(c, cx, cy, r) { for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y)); c.fillRect(cx - w, cy + y, w * 2 + 1, 1); } }
  function palm(c, x, gy) {
    for (let i = 0; i < 26; i++) { c.fillStyle = i % 3 ? '#7a4a24' : '#5e3216'; c.fillRect(x + Math.round(Math.sin(i / 8) * 4), gy - 8 - i * 6, 7, 6); }
    const tx = x + 4, ty = gy - 166;
    const fr = [[-1, -0.35], [1, -0.35], [-1, 0.15], [1, 0.15], [-0.4, -0.9], [0.5, -0.9], [-0.9, 0.6], [0.9, 0.6]];
    fr.forEach(([dx, dy]) => {
      for (let t = 0; t < 34; t++) {
        const px = tx + dx * t * 1.4, py = ty + dy * t + (t * t) / 38;
        c.fillStyle = '#1d6b2c'; c.fillRect(Math.round(px), Math.round(py), 4, 3);
        c.fillStyle = '#2f9e44'; c.fillRect(Math.round(px), Math.round(py) - 1, 3, 1);
      }
    });
    c.fillStyle = '#7a4a24'; c.fillRect(tx - 3, ty - 2, 10, 6);
  }

  /* ================= SUELO POR CAPAS ================= */
  // tres bandas que se repiten sin cortes + líneas de carril + piezas de detalle en su propia capa
  const SUELO_Y = 405 - 27;            // borde superior de la vereda de arriba (pantalla)
  const SIDE_Y = 388;                  // pies de quien camina por la vereda de enfrente
  function drawGround(x0, x1) {
    let y = SUELO_Y;
    for (const k of ['sueloArriba', 'sueloPista', 'sueloAbajo']) {
      const im = IMG[k]; if (!im) continue;
      if (k === 'sueloAbajo' && IMG.vereda_lisa) {
        // vereda de bloques: el liso es el principal; planta y rejilla se intercalan cada 5-6 bloques
        const TW = IMG.vereda_lisa.width;
        for (let i = Math.floor(x0 / TW); i * TW < x1; i++) {
          const m = ((i % 11) + 11) % 11, b = m === 5 ? IMG.vereda_planta : m === 10 ? IMG.vereda_rejilla : IMG.vereda_lisa;
          ctx.drawImage(b, i * TW, y - 10);
        }
        y += im.height; continue;
      }
      for (let x = Math.floor(x0 / im.width) * im.width; x < x1; x += im.width) ctx.drawImage(im, x, y);
      if (k === 'sueloPista') {
        const ly = y + 28;
        for (let x = Math.floor(x0 / 435) * 435; x < x1; x += 435) { ctx.fillStyle = '#ecebe2'; ctx.fillRect(x + 40, ly, 169, 3); ctx.fillStyle = '#b9b8ae'; ctx.fillRect(x + 40, ly + 3, 169, 1); }
      }
      y += im.height;
    }
    ctx.fillStyle = '#8f8a7c'; ctx.fillRect(x0, y, x1 - x0, VH - y + 2);
  }
  // [pieza, x en el mundo, banda (0 arriba, 1 pista, 2 abajo), desplazamiento dentro de la banda]
  const DECO = [
    ['deco-rejilla', 640, 0, 17], ['deco-rejilla', 1060, 0, 17], ['deco-rejilla', 1660, 0, 17], ['deco-rejilla', 2260, 0, 17],
    ['deco-mancha', 900, 0, 15], ['deco-mancha', 2040, 0, 15],
  ];
  DECO.forEach(d => { if (d[1] >= 2400) d[1] += 1200; });
  DECO.forEach(d => { if (d[1] >= 3600) d[1] += 116; });   // tras el hueco del local Celebrate (GAP)
  DECO.filter(d => d[1] >= 1200 && d[1] < 2400).forEach(d => DECO.push([d[0], d[1] + 1200, d[2], d[3]]));
  DECO.push(['deco-cruce', 2858, 1, 3]);   // cruce peatonal frente a la calle Sta. Lucía
  function drawDeco(x0, x1) {
    const bandY = [SUELO_Y, SUELO_Y + 45, SUELO_Y + 124];
    DECO.forEach(([k, x, b, dy]) => { const im = IMG[k]; if (im && x + im.width > x0 && x < x1) ctx.drawImage(im, x, bandY[b] + dy); });
  }

  /* ================= SONIDO ================= */
  let AC = null;
  function beep(f1, f2, dur, type, vol) {
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      const o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'square';
      o.frequency.setValueAtTime(f1, AC.currentTime); o.frequency.exponentialRampToValueAtTime(f2, AC.currentTime + dur);
      g.gain.setValueAtTime(vol || 0.06, AC.currentTime); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + dur);
      o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + dur);
    } catch (e) { /* sin audio */ }
  }
  const SFX = {
    jump: () => beep(380, 720, 0.12), throw: () => beep(600, 300, 0.1, 'triangle'),
    deliver: () => { beep(660, 990, 0.12, 'square'); setTimeout(() => beep(990, 1320, 0.14, 'square'), 90); },
    egg: () => beep(1200, 1800, 0.08, 'triangle', 0.05), hurt: () => beep(300, 90, 0.3, 'sawtooth', 0.07),
    ice: () => beep(1600, 400, 0.18, 'sine', 0.08), freeze: () => beep(2000, 1200, 0.2, 'triangle', 0.06),
    shatter: () => beep(900, 120, 0.25, 'square', 0.05), chest: () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => beep(f, f, 0.12, 'square', 0.05), i * 80)); },
    stomp: () => beep(220, 520, 0.1)
  };

  /* ================= ENTRADA ================= */
  const keys = {}, pressed = {};
  const MAP = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ArrowUp: 'jump', w: 'jump', W: 'jump',
    ' ': 'jump', z: 'jump', Z: 'jump', x: 'throw', X: 'throw', j: 'throw', J: 'throw', c: 'ice', C: 'ice', k: 'ice', K: 'ice', Enter: 'ok' };
  addEventListener('keydown', e => { const k = MAP[e.key]; if (!k) return; e.preventDefault(); if (!keys[k]) pressed[k] = true; keys[k] = true; });
  addEventListener('keyup', e => { const k = MAP[e.key]; if (k) keys[k] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  // sin zoom ni desplazamiento al tocar la pantalla (doble toque, pellizco, menú de mantener presionado)
  ['gesturestart', 'gesturechange', 'dblclick', 'contextmenu'].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), { passive: false }));
  let lastTouch = 0;
  document.addEventListener('touchend', e => { const now = Date.now(); if (now - lastTouch < 350 && !e.target.closest('button')) e.preventDefault(); lastTouch = now; }, { passive: false });
  document.addEventListener('touchmove', e => { if (e.touches.length > 1 || !e.target.closest('#howto')) e.preventDefault(); }, { passive: false });
  document.querySelectorAll('[data-k]').forEach(b => {
    const k = b.dataset.k;
    const on = e => { e.preventDefault(); if (!keys[k]) pressed[k] = true; keys[k] = true; b.classList.add('on'); };
    const off = e => { e.preventDefault(); keys[k] = false; b.classList.remove('on'); };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
  });
  const take = k => { const v = pressed[k]; pressed[k] = false; return v; };
  // joystick de vidrio: aparece donde pones el dedo en la mitad izquierda
  (function joystick() {
    const zone = document.getElementById('tzone'), joy = document.getElementById('joy'), knob = joy.querySelector('.knob');
    let id = null, ox = 0, oy = 0;
    const R = () => parseFloat(getComputedStyle(document.getElementById('touch')).getPropertyValue('--u')) * 12;
    zone.addEventListener('pointerdown', e => {
      if (id !== null) return; id = e.pointerId; try { zone.setPointerCapture(id); } catch (err) { /* sin captura */ }
      const r = zone.getBoundingClientRect(); ox = e.clientX - r.left; oy = e.clientY - r.top;
      joy.style.left = ox + 'px'; joy.style.top = oy + 'px'; knob.style.left = '0px'; knob.style.top = '0px'; joy.hidden = false;
      document.getElementById('tzHint').classList.add('gone');
    });
    zone.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      const r = zone.getBoundingClientRect(); let dx = e.clientX - r.left - ox, dy = e.clientY - r.top - oy;
      const m = Math.hypot(dx, dy), lim = R(); if (m > lim) { dx *= lim / m; dy *= lim / m; }
      knob.style.left = dx + 'px'; knob.style.top = dy + 'px';
      const dead = lim * 0.25; keys.left = dx < -dead; keys.right = dx > dead;
    });
    const end = e => { if (e.pointerId !== id) return; id = null; joy.hidden = true; keys.left = keys.right = false; };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  })();

  /* ================= NIVEL: AV. LARCO ================= */
  const COLS = 136;
  const GAP = 136;   // tienda Noraves alineada con la puerta del fondo   // el local Celebrate reemplaza la casa amarilla final y tapa el borde izquierdo de la tienda (árboles cortados)
  const HOUSE = 105; // ancho de la casa amarilla que se omite al final de la cuadra extra
  const NEED = 5;   // 4 vecinos + la vecina que corre
  const SPLIT = 2400, EXT = 1200;   // tramo nuevo de avenida insertado antes de la tienda
  let grid, ents;
  function buildLevel() {
    grid = []; for (let r = 0; r < ROWS; r++) grid.push(new Array(COLS).fill(0));
    const ground = (a, b) => { for (let c = a; c <= b; c++) for (let r = GROUND; r < ROWS; r++) grid[r][c] = 1; };
    const plat = (c, r, n, kind) => { for (let i = 0; i < n; i++) grid[r][c + i] = kind || 2; };
    const crate = (c, r) => { grid[r][c] = 3; };
    // Progresión: recoger → entregar → primer ratero → cofre → zanja + ratero → mototaxi → balcón → tienda
    ground(0, 42); ground(46, 64); ground(67, COLS - 1);
    // maquinaria de obra en la pista: se puede subir por escalones (chasis/pala → capó → techo)
    const BUS_X = 2720;
    const MACH = { micro_chocado: [[14, 150, 164], [150, 292, 174], [236, 318, 86]], aplanadora: [[4, 60, 52], [62, 112, 99]], retroexcavadora: [[10, 46, 45], [50, 82, 73], [86, 150, 110]] };
    const machines = [['aplanadora', 24 * T], ['aplanadora', 35 * T], ['aplanadora', 48 * T], ['aplanadora', 57 * T], ['retroexcavadora', 70 * T], ['micro_chocado', BUS_X]];
    const plats = [];
    machines.forEach(([k, x]) => MACH[k].forEach(([a, b, h]) => plats.push([x + a, x + b, GY - h])));
    ents = {
      customers: [
        { x: 18 * T, y: GY, k: 0 }, { x: 52 * T, y: GY, k: 1 },
        { x: 70 * T + 118, y: GY - 110, k: 2 }, { x: 3170, y: GY, k: 3 }].map(c => Object.assign(c, { done: false, t: 0 })),
      dogs: [{ x: 31 * T, min: 27 * T, max: 33 * T, sp: 0.6 }, { x: 52 * T, min: 47 * T, max: 55 * T, sp: 1.1 }, { x: 70 * T, min: 67 * T + 10, max: 73 * T, sp: 1.3 },
        ...[0, 1, 2].map(i => ({ x: BUS_X + 150, min: 2450 + i * 40, max: 3080 - i * 50, sp: 1.3 + i * 0.25, bus: true, st0: 'hidden', delay: i * 45 }))]
        .map(d => Object.assign(d, { y: GY, vx: -d.sp, st: d.st0 || 'walk', t: 0, frz: 0 })),
      bus: { x: BUS_X, triggered: false },
      heartDrop: null,
      boss: { x: 3590 + GAP, y: GY, hp: 20, max: 20, st: 'wait', t: 0, frz: 0, flash: 0, face: -1, vx: 0, vy: 0 },
      coals: [],
      runner: { x: 520, y: SIDE_Y, vx: 2.1, ph: 'side', t: 0, vy: 0, air: false, done: false },
      motos: [],
      motoTriggered: false,
      eggs: [[9, 7], [10, 6.5], [11, 7], [24.5, 4], [25.5, 4], [36, 4.2], [37, 4.2], [43.5, 6], [44.5, 5.5], [49, 4], [58, 5], [60.5, 5.5], [70.5, 4], [72.5, 4], [81, 7], [82, 6.5], [83, 7], [87, 2.6], [89.5, 2.4], [92, 2.4], [103.5, 6], [104.5, 5.5], [107, 7], [108, 6.5], [108, 7], [109, 6.5]]
        .map(([c, r]) => ({ x: c * T, y: (r + 5) * T, got: false })),
      chest: { x: 1000, y: GY, open: false },
      machines, plats,
      loose: [[330, GY], [560, GY], [39 * T, GY], [47 * T, GY], [63 * T + 16, GY], [74 * T, GY], [83 * T, GY], [97 * T, GY]].map(([x, y]) => ({ x, y, got: false })),
      gunDrop: null,
      store: { x: 2506 + EXT + GAP - 72, w: 150 },
      truck: { x: -40, y: GY },
      cars: [['auto_gris', 600], ['auto_negro', 880], ['moto', 1190], ['auto_rojo', 1500], ['auto_viejo', 1760], ['auto_gris', 2090], ['auto_rojo', 2560], ['auto_negro', 3180], ['moto', 3420]],
      gaps: [[43, 45], [65, 66]]
    };
  }
  // hueco en la pista dibujado sobre cada tramo sin suelo
  function holeOf(g) { const [a, b] = g, w = (b - a + 1) * T + 64, h = Math.round(w * 85 / 200); return { cx: (a + b + 1) * T / 2, w, h, top: GY - Math.round(h * 0.38) }; }
  const tileAt = (px, py) => {
    const c = Math.floor(px / T), r = Math.floor(py / T);
    if (c < 0) return 1; if (c >= COLS || r < 0 || r >= ROWS) return 0; return grid[r][c];
  };
  const solid = v => v === 1 || v === 3;
  const oneway = v => v === 2 || v === 4 || v === 5;

  /* ================= ESTADO ================= */
  const P = { x: 0, y: GY, vx: 0, vy: 0, face: 1, onG: true, coy: 0, buf: 0, inv: 0, hearts: 3, act: 0, actK: '', anim: 0,
    gun: false, del: 0, eggs: 0, score: 0, safeX: 100, w: 26, h: 62 };
  let shots = [], parts = [], camX = 0, frame = 0, mode = 'title', scene = null, shake = 0, msg = null;

  function resetPlayer() {
    Object.assign(P, { x: 190, y: GY, vx: 0, vy: 0, face: 1, inv: 0, hearts: 3, maxH: 3, gun: false, del: 0, heat: 0, ovh: 0, eggs: 0, score: 0, safeX: 190, act: 0, hits: 0 });
    shots = []; parts = []; camX = 0;
  }

  /* ================= FÍSICA ================= */
  function moveBody(b, prevBottom) {
    // horizontal
    b.x += b.vx;
    const top = b.y - b.h + 2, bot = b.y - 2;
    if (b.vx > 0) { for (let yy = top; yy <= bot; yy += 14) if (solid(tileAt(b.x + b.w / 2, yy))) { b.x = Math.floor((b.x + b.w / 2) / T) * T - b.w / 2 - 0.01; b.vx = 0; break; } }
    else if (b.vx < 0) { for (let yy = top; yy <= bot; yy += 14) if (solid(tileAt(b.x - b.w / 2, yy))) { b.x = (Math.floor((b.x - b.w / 2) / T) + 1) * T + b.w / 2 + 0.01; b.vx = 0; break; } }
    for (let yy = top; yy <= bot; yy += 14) { const v = solid(tileAt(b.x + b.w / 2 - 1, bot)) || solid(tileAt(b.x - b.w / 2 + 1, bot)); if (!v) break; }
    // vertical
    b.y += b.vy; b.onG = false;
    const xs = [b.x - b.w / 2 + 2, b.x, b.x + b.w / 2 - 2];
    if (b.vy >= 0) {
      for (let r = Math.floor(prevBottom / T); r <= Math.floor(b.y / T); r++) {
        let hit = false;
        for (const xx of xs) { const v = tileAt(xx, r * T + 1); if (solid(v) || (oneway(v) && prevBottom <= r * T + 0.5)) hit = true; }
        if (hit && b.y >= r * T) { b.y = r * T; b.vy = 0; b.onG = true; break; }
      }
      // plataformas de hielo (enemigos congelados)
      if (!b.onG && b === P) for (const [x0, x1, py] of ents.plats) {
        if (P.x > x0 && P.x < x1 && prevBottom <= py + 1 && P.y >= py) { P.y = py; P.vy = 0; P.onG = true; break; }
      }
      if (!b.onG && b === P) for (const d of allFrozen()) {
        if (Math.abs(P.x - d.x) < d.hw + 8 && prevBottom <= d.top + 1 && P.y >= d.top) { P.y = d.top; P.vy = 0; P.onG = true; }
      }
    } else {
      for (const xx of xs) if (solid(tileAt(xx, b.y - b.h))) { b.y = (Math.floor((b.y - b.h) / T) + 1) * T + b.h; b.vy = 0; break; }
    }
  }
  function allFrozen() {
    const out = [];
    ents.dogs.forEach(d => { if (d.frz > 0 && d.st !== 'gone') out.push({ x: d.x, top: d.y - 82, hw: 30 }); });
    ents.motos.forEach(m => { if (m.frz > 0) out.push({ x: m.x, top: m.y - 92, hw: 56 }); });
    return out;
  }

  function hurt(from) {
    if (P.inv > 0) return;
    P.hearts--; P.hits = (P.hits || 0) + 1; P.inv = 110; P.vy = -6; P.vx = (P.x < from ? -1 : 1) * 4; shake = 10; SFX.hurt();
    pop(P.x, P.y - 80, '¡AUCH!', '#ef3b2c');
    if (P.gun && P.hearts > 0) {                         // al recibir un golpe se le cae la pistola: 4 s para recogerla
      P.gun = false;
      ents.gunDrop = { x: P.x, y: P.y - 40, vx: (P.x < from ? 1 : -1) * 3, vy: -7, t: 240, w: 30, h: 20, onG: false };
      say(null, '¡Se te cayó la pistola! Recógela antes de 4 segundos.', 2000);
    }
    if (P.hearts <= 0) startDying();
  }

  /* ================= ACTUALIZAR JUEGO ================= */
  function updatePlay() {
    if (P.fall) {                                     // cayendo al hueco
      const F = P.fall; F.t++;
      if (F.t >= 64) {
        P.fall = null; P.hearts--; P.hits = (P.hits || 0) + 1; shake = 8;
        if (P.hearts <= 0) return gameOver();
        P.x = P.safeX; P.y = GY; P.vy = 0; P.vx = 0; P.inv = 90; say(null, P.lostGun ? 'La pistola se perdió en el hueco y volvió al cooler. ¡Ve por ella otra vez!' : 'Cuidado con los huecos de la pista: sáltalos con ▲.', 2600); P.lostGun = false;
      }
      const target = (P.x - VW * 0.38); camX += (Math.max(0, Math.min(COLS * T - VW, target)) - camX) * 0.12;
      return;
    }
    const ax = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (ax) { P.vx += ax * 0.42; P.face = ax; } else P.vx *= P.onG ? 0.74 : 0.94;
    P.vx = Math.max(-3.4, Math.min(3.4, P.vx)); if (Math.abs(P.vx) < 0.05) P.vx = 0;
    if (take('jump')) P.buf = 8;
    if (P.onG) P.coy = 7; else if (P.coy > 0) P.coy--;
    if (P.buf > 0) { P.buf--; if (P.coy > 0) { P.vy = -9.6; P.coy = 0; P.buf = 0; P.onG = false; SFX.jump(); } }
    if (!keys.jump && P.vy < -3.5) P.vy = -3.5;
    P.vy = Math.min(P.vy + 0.42, 10);
    const pb = P.y, wasG = P.onG; moveBody(P, pb);
    if (P.onG && !wasG) P.land = 8; else if (P.land > 0) P.land--;
    if (P.onG && !ents.gaps.some(([a, b]) => P.x > a * T - 30 && P.x < (b + 1) * T + 30)) P.safeX = P.x;
    if (P.x < 20) P.x = 20;
    if (P.x > COLS * T - 24) { P.x = COLS * T - 24; P.vx = 0; }
    const gap = ents.gaps.find(([a, b]) => P.x > a * T && P.x < (b + 1) * T);
    if (gap && P.y > GY + 4) { P.fall = { t: 0, H: holeOf(gap), x0: P.x }; P.vx = 0; P.vy = 0; P.gunHad = P.gun; if (P.gun) { P.gun = false; ents.gunDrop = null; ents.chest.open = false; P.lostGun = true; } SFX.hurt(); [600, 480, 360, 240].forEach((f, i) => setTimeout(() => beep(f, f * 0.7, 0.12, 'triangle', 0.06), i * 110)); return; }
    if (P.y > VH + 80) { P.y = GY; }
    if (P.inv > 0) P.inv--;
    if (P.act > 0) P.act--;
    P.anim += Math.abs(P.vx) * 0.075 + 0.02;

    // lanzar pollo (entrega)
    if (take('throw') && P.act <= 0) {
      P.act = 16; P.actK = 'point'; SFX.throw();
      shots.push({ k: 'pack', x: P.x + P.face * 30, y: P.y - 44, vx: P.face * 6 + P.vx * 0.4, vy: -5.2, g: 0.3, life: 120 });
    }
    // disparo congelante
    // calor de la pistola: 5 disparos seguidos; el 6.º la sobrecarga 3 s
    if (P.ovh > 0) { P.ovh--; if (P.ovh % 8 === 0) smoke(P.x + P.face * 40, P.y - 44); if (P.ovh === 0) { pop(P.x, P.y - 90, '¡LISTA!', '#bff1ff'); beep(600, 1200, 0.12, 'square', 0.05); } }
    else if (P.heat > 0 && ++P.cool > 50) { P.heat--; P.cool = 0; }
    if (take('ice')) {
      if (P.gun && P.ovh > 0) { if (!P.ovhMsg) { P.ovhMsg = 1; pop(P.x, P.y - 90, 'ENFRIANDO…', '#ff9a6a'); } beep(140, 90, 0.08, 'square', 0.04); }
      else if (P.gun && P.act <= 0 && (P.heat || 0) >= 5) {
        P.ovh = 180; P.heat = 0; P.ovhMsg = 0; P.act = 14; shake = 4;
        pop(P.x, P.y - 90, '¡SOBRECARGA!', '#ff5a3a'); beep(300, 80, 0.4, 'sawtooth', 0.07);
        for (let i = 0; i < 6; i++) smoke(P.x + P.face * (30 + i * 4), P.y - 44);
        say(null, '¡La pistola se sobrecargó! Espera 3 segundos a que se enfríe.', 2000);
      }
      else if (P.gun && P.act <= 0) {
        P.heat = (P.heat || 0) + 1; P.cool = 0;
        P.act = 18; P.actK = 'fire'; SFX.ice();
        shots.push({ k: 'ice', x: P.x + P.face * 44, y: P.y - 38, vx: P.face * 8.5, vy: 0, g: 0, life: 44, t: 0 });
        parts.push({ k: 'ring', x: P.x + P.face * 58, y: P.y - 34, t: 0, life: 14 });
        for (let i = 0; i < 6; i++) parts.push({ k: 'flake', x: P.x + P.face * 58, y: P.y - 34, vx: P.face * (1 + Math.random() * 2), vy: (Math.random() - 0.5) * 3, t: 0, life: 20 + Math.random() * 10 });
      } else if (!P.gun) say(null, 'Todavía no tienes la pistola congeladora. Búscala en el cooler del suelo.', 2200);
    }

    // cofre
    const ch = ents.chest;
    if (!ch.open && Math.abs(P.x - ch.x) < 34 && Math.abs(P.y - ch.y) < 50) {
      ch.open = true; P.gun = true; P.gunHits = 0; SFX.chest(); burst(ch.x, ch.y - 30, '#bff1ff', 18);
      pop(ch.x, ch.y - 70, '¡PISTOLA CONGELADORA!', '#bff1ff');
      say('Norman', 'Con esto los nomos antinavidad se quedan congelados un buen rato. Tecla C para disparar.', 3200);
    }
    // pistola caída
    const g = ents.gunDrop;
    if (g) {
      g.vy = Math.min(g.vy + 0.4, 9); const gp = g.y; moveBody(g, gp); if (g.onG) g.vx *= 0.8;
      g.t--;
      if (g.y > VH + 40 || g.t <= 0) { ents.gunDrop = null; ents.chest.open = false; say(null, 'La pistola desapareció y volvió al cooler.', 1800); }
      else if (Math.abs(P.x - g.x) < 30 && Math.abs(P.y - g.y) < 50 && P.inv < 70) { P.gun = true; P.gunHits = 0; ents.gunDrop = null; SFX.chest(); pop(P.x, P.y - 80, '¡LA TENGO!', '#bff1ff'); }
    }

    // proyectiles
    shots.forEach(s => {
      s.vy += s.g; s.x += s.vx; s.y += s.vy; s.life--;
      if (s.k === 'ice') { s.t++; if (s.t % 2 === 0) parts.push({ k: 'flake', x: s.x - s.vx * 2, y: s.y + (Math.random() - 0.5) * 10, vx: -s.vx * 0.05, vy: (Math.random() - 0.5) * 0.8, t: 0, life: 18 + Math.random() * 12 }); }
      if (solid(tileAt(s.x, s.y))) { s.life = 0; if (s.k === 'ice') iceBlast(s.x, s.y, 0.6); else burst(s.x, s.y, '#ffa700', 6); }
      { const B = ents.boss; if (s.life > 0 && B.st === 'fight' && Math.abs(s.x - B.x) < 40 && s.y > B.y - 118 && s.y < B.y) {
        s.life = 0;
        if (s.k === 'ice') { if (!B.frz) { B.frzN = (B.frzN || 0) + 1; B.frz = B.frzMax = Math.max(40, 120 - (B.frzN - 1) * 16); SFX.freeze(); iceBlast(B.x, B.y - 60, 1.2); bossHit(0.5, '¡CONGELADO!'); }
          else { iceBlast(s.x, s.y, 0.4); bossHit(0.6, '¡CRAC!'); } }   // ya congelado: cada bala le baja 0.6   // cada congelada dura menos
        else { pop(B.x, B.y - 140, '¡NI LE HACE COSQUILLAS!', '#ffffff'); burst(s.x, s.y, '#ffe3d6', 6); beep(500, 300, 0.1, 'triangle', 0.05); if (!B.packTip) { B.packTip = 1; say(null, 'El pollo no le hace daño al rey. ¡Congélalo con la pistola o salta sobre su corona!', 2600); } }
      } }
      if (s.k === 'pack') {
        { const R = ents.runner; if (!R.done && (R.ph === 'road' || R.ph === 'help') && s.life > 0 && Math.abs(s.x - R.x) < 28 && s.y > R.y - 96 && s.y < R.y) { s.life = 0; runnerDelivered(R); } }
        ents.customers.forEach(c => {
          if (!c.done && Math.abs(s.x - c.x) < 26 && s.y > c.y - 88 && s.y < c.y) {
            c.done = true; c.t = 0; s.life = 0; P.del++; P.score += 100; SFX.deliver();
            pop(c.x, c.y - 120, ['¡GRACIAS NORMAN!', '¡FELIZ NAVIDAD!', '¡QUE RICO!', '¡AL FIN, POLLO!'][c.k], '#ffd300');
            burst(c.x, c.y - 50, '#ffd300', 14);
          }
        });
        ents.dogs.forEach(d => {
          if ((d.st === 'walk' || d.st === 'attack') && !d.frz && Math.abs(s.x - d.x) < 26 && s.y > d.y - 74 && s.y < d.y) {
            d.st = 'happy'; d.t = 0; d.stun = 150; s.life = 0; P.score += 50; pop(d.x, d.y - 80, '¡PLAF!', '#ffffff'); SFX.stomp();
          }
        });
      } else {
        const hit = (o, hw, hh) => Math.abs(s.x - o.x) < hw && s.y > o.y - hh && s.y < o.y;
        ents.dogs.forEach(d => {
          if (d.st !== 'gone' && d.st !== 'flee' && d.st !== 'hidden' && hit(d, 28, 74)) {
            s.life = 0;
            if (d.frz > 0) { d.st = 'gone'; SFX.shatter(); iceBlast(d.x, d.y - 40, 1.6); P.score += 80; }
            else { d.frz = 300; d.st = 'walk'; SFX.freeze(); iceBlast(d.x, d.y - 40, 1); pop(d.x, d.y - 100, '¡CONGELADO!', '#bff1ff'); }
          }
        });
        ents.motos.forEach(m => {
          if (hit(m, 56, 92)) {
            s.life = 0; m.hits = (m.hits || 0) + 1; SFX.freeze(); iceBlast(m.x, m.y - 34, 1.2);
            if (m.hits >= 3) {                 // al tercer disparo la mototaxi queda destruida
              const mx = m.x; m.x = -999; m.frz = 0; P.score += 150; shake = 10; beep(120, 40, 0.5, 'sawtooth', 0.09);
              for (let i = 0; i < 12; i++) smoke(mx - 50 + i * 9, m.y - 20 - Math.random() * 40);
              burst(mx, m.y - 40, '#bff1ff', 20); pop(mx, m.y - 90, '¡MOTO DESTRUIDA!', '#bff1ff');
            } else { m.frz = 360; pop(m.x, m.y - 90, m.hits === 1 ? '¡FRENADA EN SECO! 1/3' : '¡CRACK! 2/3', '#bff1ff'); }
          }
        });
      }
    });
    shots = shots.filter(s => s.life > 0 && s.y < VH + 40);

    // vecinos
    ents.customers.forEach(c => c.t++);
    // perros
    ents.dogs.forEach(d => {
      d.t++;
      if (d.st === 'gone') return;
      if (d.st === 'hidden') { if (ents.bus.triggered && ents.bus.t > d.delay) { d.st = 'walk'; d.t = 0; burst(d.x, d.y - 40, '#7fbf3f', 8); } return; }
      if (d.frz > 0) { d.frz--; return; }
      if (d.st === 'happy') {
        if (P.vy > 1 && Math.abs(P.x - d.x) < 34 && P.y < d.y - 40 && P.y > d.y - 90) {   // aturdido: se le puede pisar
          d.st = 'flee'; d.vx = P.face * 3; d.vy = -6; P.vy = -8; SFX.stomp(); P.score += 60; shake = 4;
          pop(d.x, d.y - 80, '¡APLASTADO!', '#ffd300'); burst(d.x, d.y - 40, '#ffd34d', 10); return;
        }
        if (--d.stun <= 0) d.st = 'walk'; return;
      }
      if (d.st === 'flee') { d.x += d.vx; d.y += d.vy; d.vy += 0.4; if (d.y > VH + 60) d.st = 'gone'; return; }
      // ataque con el costal: aviso (cuadros 0-1), golpe (3-4), recuperación
      if (d.cd > 0) d.cd--;
      const sameLevel = Math.abs(P.y - d.y) < 40;
      if (d.st === 'walk' && !d.cd && sameLevel && Math.abs(d.x - P.x) < 120 && P.inv <= 0) { d.st = 'attack'; d.at = 0; d.hit = false; d.vx = (P.x > d.x ? 1 : -1) * Math.abs(d.vx); }
      if (d.st === 'attack') {
        d.at++;
        const f = Math.floor(d.at / 8);
        if ((f === 3 || f === 4) && !d.hit && sameLevel && (P.x - d.x) * Math.sign(d.vx) > -10 && Math.abs(P.x - d.x) < 78) { d.hit = true; hurt(d.x); }
        if (f === 3 && d.at % 8 === 0) beep(260, 120, 0.12, 'sawtooth', 0.05);
        if (d.at >= 48) { d.st = 'walk'; d.cd = 100; }
      } else d.x += d.vx;
      if (d.x < d.min || d.x > d.max) { d.vx *= -1; d.x = Math.max(d.min, Math.min(d.max, d.x)); }
      if (Math.abs(d.x - P.x) < 30 && P.y > d.y - 70 && P.y - P.h < d.y) {
        if (P.vy > 1 && P.y < d.y - 44) { d.st = 'flee'; d.vx = P.face * 3; d.vy = -5; P.vy = -7; SFX.stomp(); P.score += 30; pop(d.x, d.y - 80, '¡A CORRER!', '#ffffff'); }
        else if (d.st !== 'attack') hurt(d.x);
      }
    });
    updateRunner();
    updateBoss(); updateCoals();
    // corazón que suelta la vecina corredora
    const hd = ents.heartDrop;
    if (hd) {
      hd.t++;
      if (hd.y < GY - 6) { hd.vy += 0.3; hd.x += hd.vx; hd.y += hd.vy; if (hd.y >= GY - 6) { hd.y = GY - 6; hd.vy = 0; hd.vx = 0; } }
      if (Math.abs(P.x - hd.x) < 30 && P.y > hd.y - 20 && P.y - P.h < hd.y + 10) {
        ents.heartDrop = null; P.maxH = Math.max(P.maxH || 3, Math.min(4, P.hearts + 1)); P.hearts = Math.min(P.maxH, P.hearts + 1);
        SFX.deliver(); burst(hd.x, hd.y - 10, '#ff7b8c', 14); pop(P.x, P.y - 100, '+1 VIDA EXTRA', '#ff7b8c');
      }
    }
    // el rey bloquea el paso a la tienda
    if (bossAlive() && ents.boss.st === 'fight' && P.x > 3640 + GAP) { P.x = 3640 + GAP; if (P.vx > 0) P.vx = 0; if (!msg) say(null, 'El Rey de los Nomos no te deja entrar. ¡Véncelo primero!', 1800); }
    // micro chocado tomado por los nomos
    const bu = ents.bus;
    if (!bu.triggered && P.x > bu.x - 470) { bu.triggered = true; bu.t = 0; shake = 8; SFX.hurt(); say(null, '¡Cuidado! ¡Los nomos tomaron el micro!', 2400); }
    if (bu.triggered) bu.t++;
    if (frame % 9 === 0 && Math.abs(bu.x - camX) < VW + 400) parts.push({ k: 'smoke', x: bu.x + 300 + Math.random() * 8, y: GY - 112, vx: 0.4 + Math.random() * 0.3, vy: -0.7 - Math.random() * 0.4, r: 4 + Math.random() * 3, t: 0, life: 60 });
    // mototaxi
    if (!ents.motoTriggered && P.x > 56 * T) {
      ents.motoTriggered = true; ents.motos.push({ x: camX + VW + 80, y: GY, vx: -4.2, frz: 0, t: 0 });
      say(null, '¡Cuidado, mototaxi! Sáltala o congélala.', 2000);
    }
    ents.motos.forEach(m => {
      m.t++;
      // salta los huecos como rampa (antes cruzaba flotando)
      if (m.vy === undefined) { m.vy = 0; m.air = false; }
      if (m.air || m.y < GY) {
        m.vy += 0.22; m.y += m.vy;
        const over = ents.gaps.some(([a, b]) => m.x > a * T - 20 && m.x < (b + 1) * T + 20);
        if (m.y >= GY && !over) { m.y = GY; m.vy = 0; m.air = false; shake = 4; for (let i = 0; i < 6; i++) smoke(m.x - 50 + i * 20, GY - 4); }
        if (m.y > VH + 120) m.x = -999;
      }
      if (m.frz > 0) { m.frz--; return; }
      if (!m.air && m.vx < 0 && ents.gaps.some(([a, b]) => { const e = (b + 1) * T + 32; return m.x - 50 <= e && m.x - 50 > e - 8; })) {
        m.air = true; m.vy = -6.8; beep(300, 700, 0.25, 'sawtooth', 0.05); for (let i = 0; i < 4; i++) smoke(m.x + 20 + i * 10, GY - 4);
      }
      m.x += m.vx;
      if (Math.abs(m.x - P.x) < 52 && P.y > m.y - 80 && P.y - P.h < m.y) {
        if (P.vy > 1 && P.y < m.y - 60) { P.vy = -8; SFX.stomp(); } else hurt(m.x);
      }
    });
    ents.motos = ents.motos.filter(m => m.x > -200);

    // pollos sueltos
    ents.loose.forEach(l => {
      if (!l.got && Math.abs(P.x - l.x) < 28 && Math.abs(P.y - l.y) < 40) {
        l.got = true; SFX.egg(); burst(l.x, l.y - 16, '#ffe3d6', 8);
        if (P.hearts < (P.maxH || 3)) { P.hearts++; pop(l.x, l.y - 60, '+1 VIDA', '#ff7b8c'); }
        else { P.score += 25; pop(l.x, l.y - 60, '+25 POLLO RECUPERADO', '#ffe3d6'); }
      }
    });
    // huevos dorados
    ents.eggs.forEach(e => {
      if (!e.got && Math.abs(P.x - e.x - 10) < 24 && P.y > e.y && P.y - P.h < e.y + 22) {
        e.got = true; P.eggs++; P.score += 10; SFX.egg(); burst(e.x + 10, e.y + 10, '#ffd34d', 6);
      }
    });

    // tienda (meta)
    const st = ents.store;
    if (P.x > st.x + 20 && P.x < st.x + 124 && P.onG) {
      if (bossAlive()) { if (!msg || msg.kind !== 'boss') { say(null, 'El Rey de los Nomos bloquea la tienda. ¡Véncelo primero!', 2200); msg && (msg.kind = 'boss'); } }
      else if (P.del >= NEED) return finishLevel();
      if (!msg || msg.kind !== 'store') { say(null, 'Te faltan ' + (NEED - P.del) + ' pedidos por entregar. Lanza el pollo beneficiado con la tecla X a los vecinos que lo esperan.', 2600); msg && (msg.kind = 'store'); }
    }

    // cámara
    const target = Math.max(0, Math.min(COLS * T - VW, P.x - VW * 0.38));
    camX += (target - camX) * 0.12;
  }

  /* ================= AYUDA DE TECLAS SEGÚN LO QUE ESTÁ CERCA ================= */
  const TOUCH = matchMedia('(pointer: coarse)').matches;
  if (TOUCH) document.body.classList.add('touch');
  const ICON = { jump: '▲', ice: '❄', left: '◀', right: '▶' };
  const KEYN = { jump: 'Espacio', throw: 'X', ice: 'C', left: '←', right: '→' };
  function chip(kind, text) {
    const ic = kind === 'throw' ? `<img src="${IMG.pack.toDataURL()}" alt="">` : ICON[kind];
    return `<span class="chip k-${kind}"><i>${ic}</i>${text}<small>${KEYN[kind]}</small></span>`;
  }
  function currentHint() {
    if (mode !== 'play') return null;
    const near = (o, r) => Math.abs(o.x - P.x) < r && Math.abs(o.y - P.y) < 140;
    const dir = o => (o.x > P.x ? 'right' : 'left');
    const fz = ents.dogs.find(d => d.frz > 0 && near(d, 170));
    if (fz) return [['jump', 'Súbete al hielo'], ['ice', 'Rómpelo']];
    const en = ents.dogs.find(d => (d.st === 'walk' || d.st === 'attack') && !d.frz && near(d, 230));
    if (en) return P.gun ? [['ice', 'Congela al nomo'], ['jump', 'O sáltale encima']] : [['throw', 'Lánzale pollo'], ['jump', 'O sáltale encima']];
    const mo = ents.motos.find(m => !m.frz && Math.abs(m.x - P.x) < 320);
    if (mo) return P.gun ? [['ice', 'Frena la mototaxi'], ['jump', 'O sáltala']] : [['jump', 'Salta la mototaxi']];
    const BO = ents.boss;
    if (ents.heartDrop && Math.abs(ents.heartDrop.x - P.x) < 300) return [[dir(ents.heartDrop), 'Recoge el corazón']];
    if (BO.st === 'fight' && Math.abs(BO.x - P.x) < 420) return P.gun ? [['ice', 'Congela al rey'], ['jump', 'Salta a su corona']] : [['jump', 'Salta a su corona']];
    const RU = ents.runner;
    if (!RU.done && (RU.ph === 'road' || RU.ph === 'help') && near(RU, 300)) return (RU.x - P.x) * P.face < 0 ? [[dir(RU), 'Mira a la vecina'], ['throw', 'Lánzale el pollo']] : [['throw', 'Lánzale el pollo']];
    const cu = ents.customers.find(c => !c.done && near(c, 260));
    if (cu) return (cu.x - P.x) * P.face < 0 ? [[dir(cu), 'Mira al vecino'], ['throw', 'Entrega el pollo']] : [['throw', 'Entrega el pollo']];
    if (ents.gaps.some(([a]) => a * T - P.x > 0 && a * T - P.x < 170 && P.face > 0)) return [['jump', 'Salta el hueco']];
    const ch = ents.chest;
    if (!ch.open && Math.abs(ch.x - P.x) < 220) return [[dir(ch), 'Abre el cooler']];
    if (ents.gunDrop) return [[dir(ents.gunDrop), 'Recoge la pistola']];
    const lo = ents.loose.find(l => !l.got && near(l, 160));
    if (lo) return [[dir(lo), 'Recoge el pollo']];
    if (P.del >= NEED && ents.store.x - P.x < 400) return [['right', 'Entra a la tienda']];
    return null;
  }
  let hintKey = '';
  function updateHint() {
    const h = currentHint(); const el = $('prompt');
    if (!h) { el.hidden = true; hintKey = ''; return; }
    const k = JSON.stringify(h);
    if (k !== hintKey) { hintKey = k; el.innerHTML = h.map(([kind, txt]) => chip(kind, txt)).join(''); }
    el.hidden = false;
    const sx = (P.x - camX) / VW * 100, sy = (P.y - 96) / VH * 100;
    el.style.left = Math.max(14, Math.min(86, sx)) + '%'; el.style.top = Math.max(12, sy) + '%';
  }

  /* ================= PARTÍCULAS ================= */
  function pop(x, y, text, color) { parts.push({ k: 'text', x, y, text, color, t: 0, life: 70 }); }
  function burst(x, y, color, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 3; parts.push({ k: 'dot', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, color, t: 0, life: 24 + Math.random() * 16 }); } }
  function shatter(x, y) { parts.push({ k: 'img', img: 'ice_shatter', x, y, t: 0, life: 30 }); burst(x, y, '#bff1ff', 20); }
  function iceBlast(x, y, k) {
    parts.push({ k: 'ring', x, y, t: 0, life: 18, big: k }); parts.push({ k: 'imp', x, y, t: 0, life: 20, big: k });
    for (let i = 0; i < 10 * k; i++) { const a = Math.random() * 6.28, v = 2 + Math.random() * 4 * k; parts.push({ k: 'shard', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, ang: a, len: 6 + Math.random() * 8, t: 0, life: 26 + Math.random() * 14 }); }
    for (let i = 0; i < 8 * k; i++) parts.push({ k: 'flake', x: x + (Math.random() - 0.5) * 30, y: y + (Math.random() - 0.5) * 30, vx: (Math.random() - 0.5) * 2, vy: -Math.random() * 1.5, t: 0, life: 30 + Math.random() * 20 });
  }
  function smoke(x, y) { parts.push({ k: 'smoke', x, y, vx: 0.3 + Math.random() * 0.4, vy: -0.6 - Math.random() * 0.4, r: 4 + Math.random() * 4, t: 0, life: 70 }); }
  function updateParts() {
    parts.forEach(p => { p.t++; if (p.k === 'dot' || p.k === 'shard') { p.x += p.vx; p.y += p.vy; p.vy += 0.16; p.vx *= 0.97; } if (p.k === 'flake') { p.x += p.vx; p.y += p.vy; p.vy += 0.02; } if (p.k === 'smoke') { p.x += p.vx; p.y += p.vy; p.r += 0.12; } if (p.k === 'text') p.y -= 0.6; });
    parts = parts.filter(p => p.t < p.life);
  }

  /* ================= DIBUJO ================= */
  function draw(img, x, y, flip) { const c = IMG[img + (flip ? '_L' : '')]; if (c) ctx.drawImage(c, Math.round(x), Math.round(y)); return c; }
  /* ---- jefe final: el Rey de los Nomos, lanza carbón ---- */
  const bossAlive = () => ['wait', 'fight'].includes(ents.boss.st);
  function bossHit(dmg, txt) {
    const B = ents.boss; if (B.st !== 'fight') return;
    B.hp = Math.max(0, B.hp - dmg); B.flash = 14; SFX.stomp(); P.score += 40 * dmg;
    pop(B.x, B.y - 140, txt, '#ffd300'); burst(B.x, B.y - 70, '#ffd34d', 10);
    if (B.hp <= 0) {
      B.st = 'down'; B.t = 0; B.frz = 0; ents.coals = [];
      ents.dogs.forEach(d => { if (d.minion && d.st !== 'gone') { d.st = 'flee'; d.vx = (d.x < B.x ? -1 : 1) * 3; d.vy = -5; } }); P.score += 500; shake = 14; SFX.deliver();
      say(null, '¡Venciste al Rey de los Nomos! Quedó mareado y la tienda Noraves está libre.', 3000);
    }
  }
  function updateBoss() {
    const B = ents.boss; B.t++; if (B.flash > 0) B.flash--;
    if (B.st === 'wait') {
      if (P.x > B.x - 420 && !P.fall && P.onG) {
        B.st = 'fight'; B.t = 0; shake = 10; SFX.hurt(); P.vx = 0; ents.coals = [];
        startTalk([['Rey de los Nomos', '¡Hasta aquí llegaste, pollo!'], ['Norman', 'No lo creo, nomo.'], ['Rey de los Nomos', '¿Ah, no? ¡Esta Navidad nadie come pollo!'], ['Norman', 'Ya lo verás, porque aquí sabemos de pollo.']]);
      }
      return;
    }
    if (B.st === 'down') {          // 3 segundos mareado y desaparece en una nube
      if (B.t >= 180) { B.st = 'gone'; for (let i = 0; i < 14; i++) smoke(B.x - 40 + Math.random() * 80, B.y - 20 - Math.random() * 100); burst(B.x, B.y - 60, '#ffd34d', 16); SFX.chest(); }
      return;
    }
    if (B.st === 'flee') { B.x += B.vx; B.y += B.vy; B.vy += 0.4; if (B.y > VH + 140) B.st = 'gone'; return; }
    if (B.st !== 'fight') return;
    const AX0 = 3360 + GAP, AX1 = 3660 + GAP, rageAt = Math.floor(B.max * 0.7);   // débil desde el 70 % de vida
    // física vertical (también si está congelado en el aire)
    if (B.air) {
      B.vy += 0.45; B.y += B.vy; if (!(B.frz > 0)) B.x += B.vx; B.x = Math.max(AX0, Math.min(AX1, B.x));
      if (B.y >= GY && B.vy > 0) {
        B.y = GY; B.air = false; B.vy = 0; B.vx = 0; B.land = 14; shake = 8; beep(120, 50, 0.25, 'square', 0.08);
        for (let i = 0; i < 8; i++) smoke(B.x - 60 + i * 17, GY - 6);
        if (P.onG && Math.abs(P.x - B.x) < 140) hurt(B.x);          // onda de choque al caer
        if (B.act === 'jump') { B.act = 'move'; B.at = 0; B.tx = AX0 + Math.random() * (AX1 - AX0); }
      }
    }
    if (B.land > 0) B.land--;
    // refuerzos: un nomo normal entra por un lado cada 5 segundos (máx. 3)
    if (mode === 'play') {
      B.spawnT = (B.spawnT || 0) + 1;
      const alive = ents.dogs.filter(d => d.minion && d.st !== 'gone' && d.st !== 'flee').length;
      if (B.spawnT >= 300 && alive < 3) {
        B.spawnT = 0; B.side = !B.side;
        const fromL = B.side, x = fromL ? camX - 40 : camX + VW + 40;
        ents.dogs.push({ x, y: GY, min: 2980, max: 4000 + GAP, sp: 1.4 + Math.random() * 0.5, vx: (fromL ? 1 : -1) * 1.6, st: 'walk', t: 0, frz: 0, minion: true });
      }
    }
    // al 10 % de vida llama a 3 nomos de golpe
    if (mode === 'play' && !B.lastWave && B.hp <= Math.ceil(B.max * 0.1)) {
      B.lastWave = true; shake = 8; say('Rey de los Nomos', '¡Nomos, a mí! ¡Deténganlo!', 2000);
      [camX - 40, camX + VW + 40, camX - 110].forEach((x, i) => ents.dogs.push({ x, y: GY, min: 2980, max: 4000 + GAP, sp: 1.5 + i * 0.2, vx: (x < camX ? 1 : -1) * 1.7, st: 'walk', t: 0, frz: 0, minion: true }));
    }
    if (B.frz > 0) {
      B.frz--;
      // antes de liberarse: el hielo tiembla, se agrieta y suelta trocitos
      const BW = Math.min(40, Math.round((B.frzMax || 80) * 0.5));
      if (B.frz < BW) {
        if (B.frz % 5 === 0) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4; parts.push({ k: 'shard', x: B.x + (Math.random() - 0.5) * 70, y: B.y - 20 - Math.random() * 90, vx: Math.cos(a) * 1.5, vy: Math.sin(a) * 2, ang: a, len: 4 + Math.random() * 5, t: 0, life: 24 }); }
        if (B.frz % 10 === 0) beep(1400 + (BW - B.frz) * 14, 900, 0.05, 'square', 0.03);
      }
      if (B.frz === 0) { iceBlast(B.x, B.y - 60, 1.6); SFX.shatter(); shake = 6; pop(B.x, B.y - 150, '¡SE LIBERÓ!', '#bff1ff'); }
      // congelado: se le puede pisar, pero hace muy poco daño
      if (P.vy > 1 && Math.abs(P.x - B.x) < 44 && P.y < B.y - 100 && P.y > B.y - 150) { P.vy = -9; bossHit(0.5, '¡CRACK!'); }
      return;
    }
    if (!B.air) B.face = P.x < B.x ? -1 : 1;
    if (B.hp <= rageAt && !B.rage) { B.rage = true; shake = 12; say('Rey de los Nomos', '¡Grrr! ¡Ahora sí, LLUVIA DE CARBÓN MÁGICO!', 2200); }
    B.act = B.act || 'move'; B.at = (B.at || 0) + 1; if (B.dodgeCd > 0) B.dodgeCd--;
    const jumpNow = () => { B.act = 'jump'; B.at = 0; B.walking = false; };
    // esquiva: si viene un pollo o un disparo, a veces salta
    if (B.rage && B.act === 'move' && !B.air && !(B.dodgeCd > 0) && shots.some(sh => Math.sign(B.x - sh.x) === Math.sign(sh.vx) && Math.abs(B.x - sh.x) < 150 && Math.abs(sh.y - (B.y - 60)) < 80)) {
      B.dodgeCd = 90; if (Math.random() < (B.rage ? 0.6 : 0.4)) jumpNow();
    }
    if (B.act === 'move') {
      const sp = B.rage ? 2.3 : 1.7;
      if (B.tx === undefined) B.tx = AX0 + Math.random() * (AX1 - AX0);
      if (B.rage && B.tx > AX0 + 10 && B.tx < AX1 - 10) B.tx = B.x < (AX0 + AX1) / 2 ? AX1 : AX0;   // débil: corre de lado a lado
      const dx = B.tx - B.x;
      if (Math.abs(dx) > 4) { B.x += Math.sign(dx) * sp; B.walking = true; B.face = Math.sign(dx); } else B.walking = false;
      B.x = Math.max(AX0, Math.min(AX1, B.x));
      if (Math.abs(dx) <= 4 || B.at > 100) {
        B.at = 0; B.walking = false; const near = Math.abs(P.x - B.x) < 170, r = Math.random();
        if (B.rage) {                      // débil: solo ataques especiales, saltos y carreras
          if (near && r < 0.5) jumpNow();
          else if (r < 0.55) B.act = 'rage';
          else if (r < 0.8) jumpNow();
          else B.tx = B.x < (AX0 + AX1) / 2 ? AX1 : AX0;
        }
        else if (r < 0.65) B.act = 'throw';          // fase 1: sin saltos, solo carbón normal
        else B.tx = AX0 + Math.random() * (AX1 - AX0);
      }
    } else if (B.act === 'throw') {
      if (B.at === 56) {   // suelta el carbón en arco hacia Norman (dos si está herido)
        const n = B.hp <= B.max / 2 ? 2 : 1;
        for (let i = 0; i < n; i++) {
          const x0 = B.x + B.face * 40, y0 = B.y - 92, tt = 46 + i * 14, RNG = (AX1 - AX0) * 0.8, tx = x0 + Math.max(-RNG, Math.min(RNG, P.x + P.vx * 20 * i - x0));   // alcance recortado al 80 %
          ents.coals.push({ x: x0, y: y0, vx: (tx - x0) / tt, vy: (P.y - 30 - y0 - 0.15 * tt * tt) / tt, t: 0 });
        }
        beep(220, 90, 0.18, 'sawtooth', 0.06);
      }
      if (B.at >= 90) { B.act = 'move'; B.at = 0; B.tx = AX0 + Math.random() * (AX1 - AX0); }
    } else if (B.act === 'rage') {
      if (B.at === 100) {
        shake = 10; beep(160, 60, 0.35, 'sawtooth', 0.08);
        for (let i = 0; i < 6; i++) ents.coals.push({ x: B.x + B.face * 52, y: B.y - 78, vx: B.face * (2.6 + i * 0.85), vy: -5.2 + i * 0.6 + Math.random() * 0.4, t: 0, fire: true });
      }
      if (B.at >= 160) { B.act = 'move'; B.at = 0; B.tx = B.x < (AX0 + AX1) / 2 ? AX1 : AX0; }
    } else if (B.act === 'jump') {
      if (B.at === 10 && !B.air) { B.air = true; B.vy = -10.5; B.vx = Math.max(-4.2, Math.min(4.2, (P.x - B.x) / 50)); B.face = Math.sign(B.vx) || B.face; beep(300, 600, 0.15, 'square', 0.05); }
    }
    // contacto: salto en la corona o golpe
    if (Math.abs(P.x - B.x) < 40 && P.y > B.y - 112 && P.y - P.h < B.y) {
      if (P.vy > 1 && P.y < B.y - 96 && !(B.air && B.vy < 0)) { P.vy = -9; bossHit(2, '¡EN LA CORONA!'); }
      else hurt(B.x);
    }
  }
  function updateCoals() {
    ents.coals.forEach(k => {
      k.t++; k.vy += k.fire ? 0.22 : 0.3; k.x += k.vx; k.y += k.vy;
      if (Math.abs(k.x - P.x) < 22 && k.y > P.y - P.h && k.y < P.y) { k.dead = true; hurt(k.x); }
      if (k.y > GY - 4) { k.dead = true; for (let i = 0; i < 6; i++) parts.push({ k: 'dot', x: k.x, y: GY - 6, vx: (Math.random() - 0.5) * 4, vy: -2 - Math.random() * 2, t: 0, life: 26, color: '#2b2830' }); }
    });
    ents.coals = ents.coals.filter(k => !k.dead && k.t < 200);
  }
  function drawBoss() {
    const B = ents.boss; if (B.st === 'gone') return;
    let key; const at = B.at || 0;
    const wk = B.hp <= B.max / 2 || B.rage ? 'arma_reywh' : 'arma_reyw';   // a mitad de vida camina golpeado
    if (B.st === 'down' || B.st === 'flee') key = 'arma_reym' + (Math.floor(B.t / 6) % 8);
    else if (B.st === 'wait') key = 'arma_rey0';
    else if (B.air) key = B.vy < -5 ? 'arma_reys1' : B.vy < -1.5 ? 'arma_reys2' : B.vy < 2.5 ? 'arma_reys3' : 'arma_reys4';
    else if (B.land > 0) key = 'arma_reys5';
    else if (B.act === 'jump') key = 'arma_reys0';
    else if (B.act === 'throw') key = at < 18 ? 'arma_rey1' : at < 34 ? 'arma_rey2' : at < 48 ? 'arma_rey3' : at < 56 ? 'arma_rey4' : at < 68 ? 'arma_rey5' : at < 84 ? 'arma_rey6' : 'arma_rey0';
    else if (B.act === 'rage') key = at < 30 ? 'arma_reyf0' : at < 55 ? 'arma_reyf1' : at < 80 ? 'arma_reyf2' : at < 100 ? 'arma_reyf3' : at < 125 ? 'arma_reyf4' : at < 150 ? 'arma_reyf5' : 'arma_reyf6';
    else key = B.walking ? wk + (Math.floor(B.t / 6) % 6) : (B.rage ? 'arma_reyf6' : 'arma_rey0');
    const flip = B.face < 0;
    if (B.frz > 0) {
      const BW = Math.min(40, Math.round((B.frzMax || 80) * 0.5)), k = B.frz < BW ? (BW - B.frz) / BW : 0, amp = k ? 1 + Math.round(k * 3) : 0;
      const sx = amp ? ((frame >> 1) % 2 ? amp : -amp) : 0, sy = k > 0.6 && frame % 3 === 0 ? -1 : 0;
      if (IMG.arma_reyhielo) drawAnchored('arma_reyhielo', B.x + sx, B.y + 6 + sy, flip); else frozen(key, B.x, B.y + 2, flip, B.frz, 90, 120);
      if (k > 0) {   // grietas que crecen sobre el hielo
        const cx = B.x + sx, cy = B.y - 62 + sy;
        const CR = [[[0, 0], [-10, -14], [-14, -30], [-24, -40]], [[0, 0], [12, -10], [16, -26], [28, -36]], [[0, 0], [-12, 10], [-22, 18], [-30, 34]], [[0, 0], [10, 14], [14, 30], [24, 44]], [[-10, -14], [-24, -12]], [[12, -10], [26, -4]], [[10, 14], [26, 16]]];
        ctx.lineWidth = 2; ctx.lineCap = 'square';
        CR.forEach((c, i) => {
          const need = i < 4 ? 0 : 0.45; if (k <= need) return;
          const f = Math.min(1, (k - need) / 0.4), n = Math.max(1, Math.ceil((c.length - 1) * f));
          for (const [col, off] of [['rgba(18,15,61,0.55)', 1], ['#ffffff', 0]]) {
            ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(Math.round(cx + c[0][0]) + off, Math.round(cy + c[0][1]) + off);
            for (let j = 1; j <= n; j++) ctx.lineTo(Math.round(cx + c[j][0]) + off, Math.round(cy + c[j][1]) + off);
            ctx.stroke();
          }
        });
        if ((frame >> 2) % 2) { ctx.globalAlpha = 0.25 * k; ctx.fillStyle = '#ffffff'; ctx.fillRect(Math.round(cx - 40), Math.round(cy - 50), 80, 104); ctx.globalAlpha = 1; }
      }
    }
    else if (!(B.flash > 0 && (B.flash >> 1) % 2)) { if (B.st === 'down' && B.t > 160) ctx.globalAlpha = Math.max(0, 1 - (B.t - 160) / 20); drawAnchored(key, B.x, B.y + 2, flip); ctx.globalAlpha = 1; }
    if (B.st === 'fight') {   // barra de vida sobre la corona
      const w = 90, x0 = Math.round(B.x - w / 2), y0 = B.y - 140;
      ctx.fillStyle = '#120f3d'; ctx.fillRect(x0 - 2, y0 - 2, w + 4, 10);
      ctx.fillStyle = '#5b1a1a'; ctx.fillRect(x0, y0, w, 6);
      ctx.fillStyle = '#ff4b3a'; ctx.fillRect(x0, y0, Math.round(w * B.hp / B.max), 6);
      ctx.fillStyle = '#ffd300'; ctx.fillRect(x0, y0, Math.round(w * B.hp / B.max), 2);
    }
    ents.coals.forEach(k => { if (k.fire) { ctx.fillStyle = (frame >> 2) % 2 ? 'rgba(150,235,255,0.35)' : 'rgba(255,225,140,0.32)'; ctx.beginPath(); ctx.arc(Math.round(k.x), Math.round(k.y), 13 + (frame % 4), 0, 7); ctx.fill(); if (frame % 3 === 0) parts.push({ k: 'dot', x: k.x, y: k.y, vx: -k.vx * 0.2, vy: -0.5, t: 0, life: 14, color: ['#bff1ff', '#ffe28a', '#ffffff'][frame % 3] }); } });
    ents.coals.forEach(k => { const CI = k.fire && IMG.carbon_magico ? IMG.carbon_magico : IMG.carbon; if (CI) ctx.drawImage(CI, Math.round(k.x - CI.width / 2), Math.round(k.y - CI.height / 2)); });
  }
  /* ---- vecina que corre: vereda de enfrente → pista a mitad del nivel ---- */
  function runnerHop(R) { R.air = true; R.vy = -5.2; }
  function updateRunner() {
    const R = ents.runner; R.t++;
    if (R.ph === 'side') {
      R.x += R.vx; if (R.x < 260 || R.x > 1980) { R.vx *= -1; R.x = Math.max(260, Math.min(1980, R.x)); }
      if (P.x > COLS * T / 2) {                       // mitad del nivel: baja a la pista
        R.ph = 'drop'; R.t = 0; R.x = P.x + 430; R.vx = 0; R.vy = -4; R.y = SIDE_Y;
      }
      return;
    }
    if (R.ph === 'drop') {
      R.vy += 0.3; R.y += R.vy; R.x += 0.6;
      if (R.y >= GY && R.vy > 0) { R.y = GY; R.ph = 'help'; R.t = 0; say(null, '¡Una vecina se quedó sin pollo! Alcánzala y lánzale uno.', 2400); }
      return;
    }
    if (R.ph === 'kiss') return;
    if (R.ph === 'help') { if (R.t > 75) { R.ph = 'road'; R.t = 0; R.vx = 2.3; } return; }
    if (R.ph === 'road') {
      // salta ligeramente los huecos
      if (!R.air && ents.gaps.some(([a, b]) => { const L = a * T - 34, Rr = (b + 1) * T + 34; return R.vx > 0 ? R.x + 10 >= L && R.x < L + 6 : R.x - 10 <= Rr && R.x > Rr - 6; })) runnerHop(R);
      if (R.air) { R.vy += 0.2; R.y += R.vy; if (R.y >= GY) { R.y = GY; R.vy = 0; R.air = false; } }
      R.x += R.vx;
      if (!R.air && (R.x > 3200 || R.x < 2170)) { R.vx *= -1; R.x = Math.max(2170, Math.min(3200, R.x)); }
      return;
    }
  }
  function runnerDelivered(R) {
    R.ph = 'kiss'; R.t = 0; R.done = true; P.del++; P.score += 150; SFX.deliver();
    ents.heartDrop = { x: R.x, y: R.y - 70, vx: (P.x < R.x ? -1.4 : 1.4), vy: -5, t: 0 };   // suelta un corazón de vida extra
    pop(R.x, R.y - 130, '¡GRACIAS, NORMAN!', '#ff9fb4'); burst(R.x, R.y - 60, '#ff7b8c', 16);
  }
  // globos en el DOM: se acumulan por cuadro y se sincronizan tras dibujar
  let bubQ = [];
  const bubPool = [];
  function queueBubble(x, y, text, cls) { bubQ.push({ x, y, text, cls }); }
  function syncBubbles() {
    const host = document.getElementById('bubbles'); if (!host) return;
    bubQ.forEach((b, i) => {
      let el = bubPool[i]; if (!el) { el = document.createElement('div'); host.appendChild(el); bubPool[i] = el; }
      if (el.textContent !== b.text) el.textContent = b.text;
      const cn = 'bub ' + (b.cls || ''); if (el.className !== cn) el.className = cn;
      el.style.display = ''; el.style.left = ((b.x - camX) / VW * 100).toFixed(2) + '%'; el.style.top = (b.y / VH * 100).toFixed(2) + '%';
    });
    for (let i = bubQ.length; i < bubPool.length; i++) bubPool[i].style.display = 'none';
    bubQ = [];
  }
  function talkBubble(x, y, text, tint) { queueBubble(x, y, text, tint === '#1d3aa8' ? '' : 'nomo'); }
  function talkBubbleCanvas(x, y, text, tint) {   // globo redondeado con texto en varias líneas
    ctx.save(); ctx.font = '700 13px "Pixelify Sans", monospace'; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
    const words = text.split(' '), lines = []; let cur = '';
    words.forEach(w => { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > 150 && cur) { lines.push(cur); cur = w; } else cur = t; });
    lines.push(cur);
    const w = Math.ceil(Math.max(...lines.map(l => ctx.measureText(l).width))) + 16, h = lines.length * 15 + 10;
    const x0 = Math.round(Math.max(camX + 4, Math.min(camX + VW - w - 4, x - w / 2))), y0 = Math.round(y - h);
    ctx.fillStyle = '#120f3d'; ctx.fillRect(x0 - 2, y0, w + 4, h); ctx.fillRect(x0, y0 - 2, w, h + 4);
    ctx.beginPath(); ctx.moveTo(x - 7, y0 + h); ctx.lineTo(x - 1, y0 + h + 10); ctx.lineTo(x + 7, y0 + h); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x0, y0, w, h);
    ctx.beginPath(); ctx.moveTo(x - 4, y0 + h - 1); ctx.lineTo(x - 1, y0 + h + 6); ctx.lineTo(x + 4, y0 + h - 1); ctx.fill();
    ctx.fillStyle = tint || '#120f3d'; lines.forEach((l, i) => ctx.fillText(l, x0 + 8, y0 + 6 + i * 15));
    ctx.restore();
  }
  function shoutBubble(x, y, text) { queueBubble(x, y, text, 'shout'); }
  function shoutBubbleCanvas(x, y, text) {      // globo de grito con picos, borde oscuro y cola hacia la cabeza
    ctx.save(); ctx.font = '700 16px "Pixelify Sans", monospace'; ctx.textBaseline = 'middle';
    const w = Math.ceil(ctx.measureText(text).width) + 22, h = 28, x0 = Math.round(x - w / 2), y0 = Math.round(y - h);
    const jig = (frame >> 3) % 2;
    ctx.fillStyle = '#120f3d';
    ctx.fillRect(x0 - 2, y0 - 2, w + 4, h + 4);
    for (let i = 0; i < 4; i++) { const px = x0 + 8 + i * ((w - 16) / 3); ctx.fillRect(px - 3, y0 - 6 - ((i + jig) % 2) * 2, 6, 6); ctx.fillRect(px - 3, y0 + h, 6, 6 + ((i + jig) % 2) * 2); }
    ctx.beginPath(); ctx.moveTo(x - 6, y0 + h + 2); ctx.lineTo(x + 4, y0 + h + 14); ctx.lineTo(x + 8, y0 + h + 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.fillRect(x0, y0, w, h);
    for (let i = 0; i < 4; i++) { const px = x0 + 8 + i * ((w - 16) / 3); ctx.fillRect(px - 1, y0 - 4 - ((i + jig) % 2) * 2, 2, 4); }
    ctx.beginPath(); ctx.moveTo(x - 3, y0 + h - 1); ctx.lineTo(x + 4, y0 + h + 9); ctx.lineTo(x + 5, y0 + h - 1); ctx.fill();
    ctx.fillStyle = '#1d3aa8'; ctx.textAlign = 'center'; ctx.fillText(text, Math.round(x) + jig, y0 + h / 2 + 1);
    ctx.restore();
  }
  function drawRunner(front) {
    const R = ents.runner; if (!R) return;
    const onRoad = R.ph !== 'side' && !(R.ph === 'drop' && R.y < SIDE_Y + 14);
    if (onRoad !== front) return;
    let f;
    let run = false;
    if (R.ph === 'side' || R.ph === 'road' || R.ph === 'drop') { f = Math.floor(R.t / 5) % 8; run = true; }
    else if (R.ph === 'help') f = 4 + (Math.floor(R.t / 12) % 2);
    else f = R.t < 50 ? 6 : 7;
    const key = (run ? 'arma_corrida' : 'arma_corredora') + f, c = IMG[key]; if (!c) return;
    const flip = R.vx < 0 && R.ph !== 'kiss';
    const k = R.ph === 'side' ? 0.82 : R.ph === 'drop' ? 0.82 + 0.18 * Math.min(1, (R.y - SIDE_Y) / (GY - SIDE_Y)) : 1;
    const bob = 0;
    const w = Math.round(c.width * k), h = Math.round(c.height * k), im = IMG[key + (flip ? '_L' : '')];
    ctx.drawImage(im, Math.round(R.x - w / 2), Math.round(R.y + 2 - h - bob), w, h);
    const shout = R.ph === 'help' || (R.ph === 'road' && (R.t % 200) < 90) || (R.ph === 'side' && P.x > COLS * T / 2 - 700 && (R.t % 160) < 70);
    if (shout && front) shoutBubble(R.x + 6, Math.round(R.y - h - 10), '¡AYUDA!');
    if (R.ph === 'kiss' && IMG.heart) for (let i = 0; i < 2; i++) { const tt = (R.t + i * 40) % 80; ctx.globalAlpha = Math.max(0, 1 - tt / 80); ctx.drawImage(IMG.heart, Math.round(R.x + 22 + tt * 0.3), Math.round(R.y - 92 - tt * 0.6)); ctx.globalAlpha = 1; }
  }
  function drawAnchored(img, x, y, flip) { const c = IMG[img]; if (!c) return; draw(img, x - c.width / 2, y - c.height, flip); }

  function drawWorld() {
    // cielo lejano (se mueve lento)
    const cw = IMG.cielo.width, cx0 = -Math.round(camX * 0.15) % cw;
    ctx.drawImage(IMG.cielo, cx0, -20); ctx.drawImage(IMG.cielo, cx0 + cw, -20);
    ctx.save();
    ctx.translate(-Math.round(camX) + (shake ? (Math.random() * shake - shake / 2) | 0 : 0), 0);
    if (shake) shake--;
    // fachadas de la Av. Larco
    { const F = IMG.fachadas, H = F.height;
      ctx.drawImage(F, 0, -OFF); }   // edificios recortados y colocados uno junto a otro, sin superponerse
    // suelo infinito y sus detalles en otra capa
    drawGround(camX - 10, camX + VW + 10);
    drawDeco(camX - 300, camX + VW + 10);
    // autos estacionados detrás de Norman
    drawRunner(false);   // la vecina corre por la vereda de atrás, detrás de los autos
    ents.cars.forEach(([k, x]) => { const im = IMG[k]; if (im) ctx.drawImage(im, x, GY - (k === 'micro' ? 26 : 34) - im.height); });
    // maquinaria de obra (plataformas)
    ents.machines.forEach(([k, x]) => { const im = IMG[k]; if (im) ctx.drawImage(im, x, GY + 4 - im.height); });
    // camión Noraves chocado, con las puertas abiertas
    const tr = ents.truck, tk = scene && scene.truckShake ? ((frame >> 1) % 2 ? 2 : -2) : 0;
    ctx.drawImage(IMG.camion, tr.x + tk, GY - 22 - IMG.camion.height);
    // fichas
    const c0 = Math.max(0, Math.floor(camX / T)), c1 = Math.min(COLS - 1, c0 + 31);
    for (let r = 0; r < ROWS; r++) for (let c = c0; c <= c1; c++) {
      const v = grid[r][c]; if (!v) continue;
      const x = c * T, y = r * T;
      if (v === 1) { /* el suelo es la capa ilustrada */ }
      else if (v === 2) ctx.drawImage(IMG.t_balcon, x, y);
      else if (v === 3) ctx.drawImage(IMG.t_caja, x, y);
      else if (v === 4) ctx.drawImage(IMG.t_toldoB, x, y);
      else if (v === 5) ctx.drawImage(IMG.t_toldoA, x, y);
    }
    // parantes: los toldos y balcones son puestos de la calle apoyados en el suelo
    for (let r = 0; r < GROUND; r++) for (let c = c0; c <= c1; c++) {
      const v = grid[r][c]; if (!oneway(v)) continue;
      const left = c === 0 || !oneway(grid[r][c - 1]), right = c === COLS - 1 || !oneway(grid[r][c + 1]);
      const y0 = r * T + 10;
      [[left, c * T + 3], [right, c * T + T - 7]].forEach(([on, px]) => {
        if (!on) return;
        ctx.fillStyle = '#120f3d'; ctx.fillRect(px - 1, y0, 6, GY - y0 + 2);
        ctx.fillStyle = '#8d93a8'; ctx.fillRect(px, y0, 4, GY - y0); ctx.fillStyle = '#5d6380'; ctx.fillRect(px + 3, y0, 1, GY - y0);
        ctx.fillStyle = '#120f3d'; ctx.fillRect(px - 3, GY - 2, 10, 3);
      });
    }
    // huecos en la pista
    ents.gaps.forEach(g => { const H = holeOf(g); if (IMG.hueco) ctx.drawImage(IMG.hueco, Math.round(H.cx - H.w / 2), H.top, H.w, H.h); });
    // caballete de obra con cinta de peligro justo antes de cada hueco
    ents.gaps.forEach(g => { const H = holeOf(g); warnBarrier(Math.round(H.cx - H.w / 2) - 104, GY - 6); });
    // cofre
    const ch = ents.chest;
    if (IMG.cooler) { if (ch.open) ch.openT = (ch.openT || 0) + 1; else ch.openT = 0; const C = !ch.open ? IMG.cooler : ch.openT < 12 && IMG.cooler_abriendo ? IMG.cooler_abriendo : (IMG.cooler_abierto || IMG.cooler); const bump = !ch.open ? (frame % 90 < 6 ? -2 : 0) : 0; ctx.drawImage(C, Math.round(ch.x - C.width / 2), ch.y - C.height + 2 + bump);
        if (ch.open && ch.openT >= 8) {          // luz mágica: brillo que late y píxeles dorados que suben
          const mouthY = ch.y - 30, pulse = 0.22 + 0.12 * Math.sin(frame / 9);
          ctx.save(); ctx.globalCompositeOperation = 'lighter';
          for (let r = 0; r < 5; r++) {          // rayos de luz que se abren y oscilan
            const a = -Math.PI / 2 + Math.sin(frame / 40 + r * 1.3) * 0.25 + (r - 2) * 0.32, L = 46 + 10 * Math.sin(frame / 11 + r);
            ctx.fillStyle = 'rgba(255,214,90,' + (0.16 + 0.08 * Math.sin(frame / 7 + r)).toFixed(3) + ')';
            ctx.beginPath(); ctx.moveTo(ch.x - 6, mouthY); ctx.lineTo(ch.x + Math.cos(a - 0.08) * L, mouthY + Math.sin(a - 0.08) * L); ctx.lineTo(ch.x + Math.cos(a + 0.08) * L, mouthY + Math.sin(a + 0.08) * L); ctx.lineTo(ch.x + 6, mouthY); ctx.fill();
          }
          ctx.fillStyle = 'rgba(255,226,120,' + pulse.toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(ch.x, mouthY, 32 + 3 * Math.sin(frame / 9), 14, 0, 0, 7); ctx.fill();
          ctx.restore();
          for (let i = 0; i < 18; i++) {
            const life = 64 + (i % 5) * 8, ph = (frame + i * 37) % life, k = ph / life;
            const px = Math.round(ch.x + Math.sin(i * 12.9) * 22 + Math.sin((frame + i * 20) / 14) * 4), py = Math.round(mouthY - k * (60 + (i % 4) * 8));
            const sz = (i % 3 === 0) ? 3 : 2; ctx.globalAlpha = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
            ctx.fillStyle = 'rgba(18,15,61,0.55)'; ctx.fillRect(px - 1, py - 1, sz + 2, sz + 2); ctx.fillStyle = ['#ffe066', '#ffb300', '#5fd8ff', '#ffffff'][i % 4]; ctx.fillRect(px, py, sz, sz);
            if (i % 4 === 3 && ph % 20 < 10) { ctx.fillRect(px - 2, py + 1, 1, 1); ctx.fillRect(px + sz + 1, py + 1, 1, 1); ctx.fillRect(px + 1, py - 2, 1, 1); ctx.fillRect(px + 1, py + sz + 1, 1, 1); }
          }
          ctx.globalAlpha = 1;
        } } else draw(ch.open ? 'chestOpen' : 'chest', ch.x - 26, ch.y - 44);
    if (!ch.open) { const by = Math.sin(frame / 10) * 2; ctx.globalAlpha = 0.5 + Math.sin(frame / 8) * 0.3; draw('ice_gun', ch.x - 22, ch.y - 74 + by); ctx.globalAlpha = 1; }
    // pollos sueltos para recoger
    ents.loose.forEach(l => { if (!l.got) draw('pack', l.x - 12, l.y - 42 + Math.round(Math.sin(frame / 10 + l.x) * 1.5)); });
    // huevos
    ents.eggs.forEach(e => {
      if (e.got) return;
      const ey = e.y + Math.sin(frame / 12 + e.x) * 2; draw((frame >> 4) % 2 ? 'egg1' : 'egg0', e.x, ey);
      const ph = (frame + Math.round(e.x)) % 90;                 // destello que pasa cada tanto
      if (ph < 12) { ctx.fillStyle = '#fffbe0'; const cx = e.x + 16, cy = ey + 6; const r = ph < 6 ? ph : 12 - ph; ctx.fillRect(cx - r, cy, r * 2 + 1, 1); ctx.fillRect(cx, cy - r, 1, r * 2 + 1); }
    });
    drawBoss();
    if (ents.heartDrop && IMG.heart) { const hd = ents.heartDrop, H = IMG.heart, k = 1.6, w = Math.round(H.width * k), h = Math.round(H.height * k), bob = hd.vy === 0 ? Math.round(Math.sin(frame / 8) * 3) : 0;
      ctx.fillStyle = 'rgba(255,123,140,0.25)'; ctx.beginPath(); ctx.arc(hd.x, hd.y - h / 2 + bob, 16 + (frame >> 2) % 3, 0, 7); ctx.fill();
      ctx.drawImage(H, Math.round(hd.x - w / 2), Math.round(hd.y - h + bob), w, h); }
    drawRunner(true);
    // vecinos
    ents.customers.forEach(c => {
      const im = IMG[['vecina1', 'vecino2', 'vecina3', 'vecino4'][c.k] + (c.done ? '_feliz' : '')];
      const jump = c.done && c.t < 70 ? -Math.round(Math.abs(Math.sin(c.t / 6)) * 12) : 0;
      const y = c.y - im.height + 2 + jump;
      if (c.x > P.x) { ctx.save(); ctx.translate(Math.round(c.x), 0); ctx.scale(-1, 1); ctx.drawImage(im, -Math.round(im.width / 2), y); ctx.restore(); }
      else ctx.drawImage(im, Math.round(c.x - im.width / 2), y);
      if (!c.done) {
        const talk = Math.abs(c.x - P.x) < 520 && (frame + c.k * 97) % 300 < 150;
        if (talk) talkBubble(c.x, c.y - im.height - 8, ['¡Sin pollo en Navidad!', '¡Mi pollo, por favor!', '¡Ayuda, quiero pollo!', '¡Tengo hambre!'][c.k], '#1d3aa8');
        else draw('bubble', c.x - 24, c.y - im.height - 50 + Math.sin(frame / 14) * 3);
      }
      else if (c.t < 90) for (let i = 0; i < 3; i++) { const a2 = c.t / 10 + i * 2.1; ctxText(ctx, '+', Math.round(c.x - 4 + Math.cos(a2) * 18), Math.round(c.y - im.height - 14 - (c.t % 30)), '#ff7b8c', 3); }
    });
    // perros
    ents.dogs.forEach(d => {
      if (d.st === 'gone' || d.st === 'hidden') return;
      const im = d.st === 'happy' ? 'arma_nomo_hit' : d.st === 'attack' ? 'arma_nomoAtk' + Math.min(5, Math.floor(d.at / 8)) : 'arma_nomo_run' + (Math.floor(d.t / 5) % 8);
      const flip = d.vx < 0;
      if (d.frz > 0) drawAnchored('arma_nomo_frozen', d.x + (d.frz < 70 ? ((frame >> 1) % 2 ? 1 : -1) : 0), d.y + 2, flip);
      else drawAnchored(im, d.x, d.y + 2, flip);
      if ((d.st === 'walk' || d.st === 'attack') && !d.frz && Math.abs(d.x - P.x) < 380) {
        const ph = (frame + Math.round(d.min)) % 420;
        if (ph < 120) talkBubble(d.x, d.y - 88, ['¡No llegarás!', '¡Lo impediremos!', '¡Sin pollo!'][Math.round(d.min / 32) % 3]);
      }
      if (d.st === 'happy') for (let i = 0; i < 3; i++) { const a = frame / 8 + i * 2.1; ctxText(ctx, '+', Math.round(d.x - 4 + Math.cos(a) * 14), Math.round(d.y - 80 + Math.sin(a) * 4), '#ffd300', 2); }
    });
    ents.motos.forEach(m => {
      const jit = m.frz > 0 ? 0 : ((m.t >> 1) % 2);
      const ang = m.air ? Math.max(-0.22, Math.min(0.28, -(m.vy || 0) * 0.04)) : 0;
      ctx.save(); if (ang) { ctx.translate(m.x, m.y); ctx.rotate(ang); ctx.translate(-m.x, -m.y); }
      if (m.frz > 0) drawAnchored(IMG.mototaxi_hielo ? 'mototaxi_hielo' : 'arma_mototaxi', m.x + (m.frz < 70 ? ((frame >> 1) % 2 ? 1 : -1) : 0), m.y + 4, false); else drawAnchored('arma_mototaxi', m.x, m.y + 2 - (m.air ? 0 : jit), false);
      ctx.restore();
      if (!m.frz && m.t % 4 === 0) parts.push({ k: 'smoke', x: m.x + 52, y: m.y - 14, vx: 0.8, vy: -0.4, r: 3, t: 0, life: 30 });
    });
    // pistola caída
    const g = ents.gunDrop; if (g && (g.t > 90 || (frame >> 2) % 2)) draw('ice_gun', g.x - 22, g.y - 22);
    // proyectiles
    shots.forEach(s => {
      if (s.k === 'pack') draw('pack', s.x - 12, s.y - 21);
      else drawIceShot(s);
    });
    // Norman
    if (mode === 'play' || mode === 'talk' || mode === 'dying' || (mode === 'win' && W && !W.inside)) drawNorman();
    else if (scene) scene.drawActors();
    // partículas
    parts.forEach(p => {
      if (p.k === 'dot') { ctx.fillStyle = p.color; ctx.fillRect(Math.round(p.x), Math.round(p.y), 3, 3); }
      else if (p.k === 'smoke') { ctx.fillStyle = `rgba(200,204,230,${0.5 * (1 - p.t / p.life)})`; circle(ctx, Math.round(p.x), Math.round(p.y), Math.round(p.r)); }
      else if (p.k === 'ring') { const r = (p.big ? 10 : 6) + p.t * (p.big ? 3 : 2); ctx.strokeStyle = `rgba(191,241,255,${1 - p.t / p.life})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.stroke(); }
      else if (p.k === 'shard') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.ang + p.t * 0.2); ctx.globalAlpha = 1 - p.t / p.life; ctx.fillStyle = '#e8fbff'; ctx.fillRect(-p.len / 2, -1.5, p.len, 3); ctx.fillStyle = '#5bc0ff'; ctx.fillRect(-p.len / 2, 1, p.len, 1); ctx.restore(); }
      else if (p.k === 'imp' && IMG.impacto_hielo) { const I = IMG.impacto_hielo, s2 = (1 + p.t / 14) * Math.min(1.6, p.big), w = Math.round(I.width * s2), h = Math.round(I.height * s2); ctx.globalAlpha = Math.max(0, 1 - p.t / p.life); ctx.drawImage(I, Math.round(p.x - w / 2), Math.round(p.y - h / 2), w, h); ctx.globalAlpha = 1; }
      else if (p.k === 'flake') { const al = 1 - p.t / p.life; ctx.fillStyle = `rgba(255,255,255,${al})`; ctx.fillRect(Math.round(p.x) - 1, Math.round(p.y), 3, 1); ctx.fillRect(Math.round(p.x), Math.round(p.y) - 1, 1, 3); }
      else if (p.k === 'img') { ctx.globalAlpha = 1 - p.t / p.life; drawAnchored(p.img, p.x, p.y + 26); ctx.globalAlpha = 1; }
      else if (p.k === 'text') { const w = p.text.length * 8; ctxText(ctx, p.text, Math.round(p.x - w / 2), Math.round(p.y), p.color, 2, '#120f3d'); }
    });
    ctx.restore();
  }
  // rayo de hielo: núcleo blanco, halo celeste, punta de cristal y copo que gira
  function drawIceShot(s) {
    const d = Math.sign(s.vx), x = Math.round(s.x), y = Math.round(s.y);
    const R = IMG.arma_rayo;
    if (R) {   // rayo de hielo de la hoja Noraves; crece al salir del cañón
      const k = Math.min(1, 0.45 + s.t * 0.11), w = Math.round(R.width * 0.6 * k), h = Math.round(R.height * 0.6 * k);
      const c = d < 0 ? IMG.arma_rayo_L : R, tip = Math.round(w * 0.86);
      const wob = Math.round(Math.sin(s.t * 0.9) * 1.5);
      ctx.drawImage(c, d > 0 ? x - tip : x - (w - tip), y - (h >> 1) + wob, w, h);
      if (s.t % 2 === 0) parts.push({ k: 'dot', x: x - d * (tip - 6), y: y + (Math.random() - 0.5) * 10, vx: -d * (0.5 + Math.random()), vy: (Math.random() - 0.5) * 0.8, t: 0, life: 16, color: ['#bff1ff', '#ffffff', '#8fd3ff'][s.t % 3] });
      return;
    }
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 5; i >= 1; i--) { ctx.fillStyle = `rgba(90,190,255,${0.08 * (6 - i)})`; ctx.fillRect(x - d * (8 + i * 9), y - 2 - i, 10, 4 + i * 2); }
    ctx.restore();
    const L = 34;
    const px = (dx, dy, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(d > 0 ? x + dx - w : x - dx, y + dy, w, h); };
    px(-L + 34, -5, 30, 10, 'rgba(120,210,255,0.55)');
    px(4, -3, L, 6, '#8fe0ff');
    px(6, -1, L - 4, 3, '#ffffff');
    for (let i = 0; i < 7; i++) px(8 + i, -6 + i, 2, 12 - i * 2, i < 3 ? '#e8fbff' : '#bff1ff');   // punta
    const a = s.t * 0.35, cx = x + d * 12;
    ctx.fillStyle = '#ffffff';
    for (let k = 0; k < 3; k++) { const ang = a + k * Math.PI / 3; for (let r = -6; r <= 6; r += 2) ctx.fillRect(Math.round(cx + Math.cos(ang) * r) - 1, Math.round(y + Math.sin(ang) * r) - 1, 2, 2); }
  }
  function frozen(im, x, y, flip, t, w, h) {
    const c = IMG[im + (flip ? '_L' : '')]; const ox = Math.round(x - c.width / 2), oy = Math.round(y - c.height);
    const shiver = t < 70 ? ((frame >> 1) % 2 ? 1 : -1) : 0;
    ctx.drawImage(c, ox + shiver, oy);
    ctx.globalCompositeOperation = 'source-atop';
    // tinte de hielo solo sobre el sprite: se dibuja en un lienzo temporal
    ctx.globalCompositeOperation = 'source-over';
    const tmp = frozen.tmp || (frozen.tmp = document.createElement('canvas'));
    tmp.width = c.width; tmp.height = c.height; const tc = tmp.getContext('2d');
    tc.drawImage(c, 0, 0); tc.globalCompositeOperation = 'source-atop'; tc.fillStyle = 'rgba(150,225,255,0.65)'; tc.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(tmp, ox + shiver, oy);
    // bloque de hielo
    const bx = Math.round(x - w / 2) + shiver, by = Math.round(y - h);
    ctx.fillStyle = 'rgba(190,240,255,0.32)'; ctx.fillRect(bx, by, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(bx, by, w, 2); ctx.fillRect(bx, by, 2, h); ctx.fillRect(bx + 5, by + 5, 10, 2); ctx.fillRect(bx + 5, by + 5, 2, 8);
    ctx.fillStyle = 'rgba(70,150,210,0.8)'; ctx.fillRect(bx, by + h - 2, w, 2); ctx.fillRect(bx + w - 2, by, 2, h);
    ctx.fillStyle = '#120f3d'; ctx.fillRect(bx - 1, by - 1, w + 2, 1); ctx.fillRect(bx - 1, by + h, w + 2, 1); ctx.fillRect(bx - 1, by, 1, h); ctx.fillRect(bx + w, by, 1, h);
  }
  function lamp(x, nextX) {
    ctx.fillStyle = '#120f3d'; ctx.fillRect(x - 3, GY - 150, 6, 150);
    ctx.fillStyle = '#5d6380'; ctx.fillRect(x - 2, GY - 150, 4, 150);
    ctx.fillStyle = '#5d6380'; ctx.fillRect(x - 2, GY - 152, 22, 4); ctx.fillStyle = '#ffe98a'; ctx.fillRect(x + 12, GY - 148, 10, 4);
    ctx.fillStyle = 'rgba(255,233,138,0.10)'; ctx.beginPath(); ctx.moveTo(x + 12, GY - 144); ctx.lineTo(x + 50, GY); ctx.lineTo(x - 16, GY); ctx.fill();
    // guirnalda hasta el siguiente poste
    const cols = ['#ef3b2c', '#ffd300', '#2f9e44', '#ffffff', '#ffa700'];
    for (let i = 0; i <= 32; i++) {
      const t = i / 32, px = x + (nextX - x) * t, py = GY - 140 + Math.sin(t * Math.PI) * 30;
      ctx.fillStyle = '#120f3d'; ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
      if (i % 2 === 0) { const on = ((i + (frame >> 4)) % 3) !== 0; ctx.fillStyle = on ? cols[(i / 2) % 5] : '#3a3858'; ctx.fillRect(Math.round(px) - 1, Math.round(py) + 2, 4, 4); }
    }
  }
  function poste(x, gy) { ctx.fillStyle = '#120f3d'; ctx.fillRect(x - 5, gy - 170, 10, 170); ctx.fillStyle = '#a3a9c2'; ctx.fillRect(x - 4, gy - 170, 7, 170); ctx.fillStyle = '#5d6380'; ctx.fillRect(x + 1, gy - 170, 2, 170); ctx.fillStyle = '#a3a9c2'; ctx.fillRect(x - 30, gy - 166, 60, 4); }
  function warnBarrier(x, gy) {
    const w = 96, top = gy - 46, ink = '#120f3d';
    // patas en A
    [[x + 10, x + 4], [x + 22, x + 30], [x + w - 22, x + w - 30], [x + w - 10, x + w - 4]].forEach(([a, b]) => {
      ctx.strokeStyle = ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(a, top + 8); ctx.lineTo(b, gy); ctx.stroke();
      ctx.strokeStyle = '#a3a9c2'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a, top + 8); ctx.lineTo(b, gy); ctx.stroke();
    });
    ctx.fillStyle = ink; ctx.fillRect(x + 6, gy - 20, w - 12, 4); ctx.fillStyle = '#5d6380'; ctx.fillRect(x + 7, gy - 19, w - 14, 2);
    // tablero con la cinta amarilla y negra
    ctx.fillStyle = ink; ctx.fillRect(x - 2, top - 2, w + 4, 16);
    if (IMG.cinta) ctx.drawImage(IMG.cinta, x, top, w, 12);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x, top, w, 2);
    // luz de advertencia que parpadea
    const on = (frame >> 4) % 2 === 0;
    ctx.fillStyle = ink; ctx.fillRect(x + w / 2 - 6, top - 12, 12, 11);
    ctx.fillStyle = on ? '#ffb020' : '#8a4b10'; ctx.fillRect(x + w / 2 - 4, top - 10, 8, 8);
    if (on) { ctx.fillStyle = 'rgba(255,176,32,0.28)'; ctx.beginPath(); ctx.arc(x + w / 2, top - 6, 16, 0, 7); ctx.fill(); }
  }
  function barrier(x, gy) {
    ctx.fillStyle = '#120f3d'; ctx.fillRect(x - 1, gy - 31, 28, 20); ctx.fillRect(x + 2, gy - 12, 3, 12); ctx.fillRect(x + 20, gy - 12, 3, 12);
    for (let i = 0; i < 26; i++) { ctx.fillStyle = Math.floor(i / 4) % 2 ? '#ffffff' : '#ffa700'; ctx.fillRect(x + i, gy - 30, 1, 18); }
  }

  // Todo sale del mismo ciclo de caminar: así la cara de Norman nunca cambia
  // Mismo diseño de Norman con y sin arma (hojas sin nada rojo en el pico)
  function normanFrame() {
    if (P.gun) {
      if (P.act > 0 && P.actK === 'fire') return 'arma_gshoot';
      if (!P.onG) return P.vy < -6 ? 'arma_gj1' : P.vy < -1.5 ? 'arma_gj2' : 'arma_gj3';
      if (P.land > 0) return 'arma_gland';
      if (Math.abs(P.vx) > 0.3) return 'arma_gw' + (Math.floor(P.anim) % 8);
      return 'arma_gw2';
    }
    if (!P.onG) return 'norman_jump';
    if (P.act > 0) return 'norman_w3';
    if (Math.abs(P.vx) > 0.3) return 'norman_w' + (Math.floor(P.anim) % 8);
    return 'norman_w2';
  }
  function drawNorman() {
    if (mode === 'dying' && D) {
      const t = D.t, f = t < 12 ? 0 : t < 24 ? 1 : t < 36 ? 2 : t < 48 ? 3 : t < 62 ? 4 : 5 + (Math.floor((t - 62) / 14) % 3);
      drawAnchored('arma_nd' + f, P.x, P.y + 2, P.face < 0); return;
    }
    if (P.fall) {
      const F = P.fall, t = F.t, H = F.H, flip = P.face < 0;
      const im = t < 12 ? 'arma_caida1' : t < 30 ? 'arma_caida2' : 'arma_caida3';
      const c = IMG[im]; if (!c) return;
      const k = t < 30 ? 1 : Math.max(0.15, 1 - (t - 30) / 34);
      const x = F.x0 + (H.cx - F.x0) * Math.min(1, t / 30), y = t < 12 ? GY : GY + (t - 12) * 1.4;
      ctx.save();
      if (t >= 24) { ctx.beginPath(); ctx.ellipse(H.cx, H.top + H.h * 0.5, H.w * 0.4, H.h * 0.38, 0, 0, 7); ctx.clip(); }
      ctx.globalAlpha = t < 44 ? 1 : Math.max(0, 1 - (t - 44) / 20);
      if (t > 16) ctx.filter = 'brightness(' + Math.max(0.35, 1 - (t - 16) / 50).toFixed(2) + ')';
      const w = c.width * k, h = c.height * k;
      if (flip) { ctx.translate(Math.round(x), 0); ctx.scale(-1, 1); ctx.drawImage(c, -w / 2, y - h, w, h); }
      else ctx.drawImage(c, Math.round(x - w / 2), Math.round(y - h), w, h);
      ctx.restore();
      if (IMG.hueco_frente && t >= 12) ctx.drawImage(IMG.hueco_frente, Math.round(H.cx - H.w / 2), H.top, H.w, H.h);
      return;
    }
    if (P.inv > 0 && (P.inv >> 2) % 2) return;
    const im = normanFrame(); const flip = P.face < 0; const c = IMG[im];
    draw('bag', P.x - (flip ? -6 : 34), P.y - 50, flip);
    draw(im, P.x - c.width / 2, P.y - c.height + 2, flip);
  }

  /* ---------- HUD estilo arcade: Norman a la izquierda, etapa al centro, rateros a la derecha ---------- */
  function hudPanel(x, y, w, h) {
    ctx.fillStyle = '#120f3d'; ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    ctx.fillStyle = 'rgba(13,17,181,0.88)'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#ffd300'; ctx.fillRect(x, y, w, 2);
  }
  function hudText(t, x, y, size, color, align) {
    ctx.font = `700 ${size}px "Pixelify Sans", sans-serif`; ctx.textAlign = align || 'left'; ctx.textBaseline = 'top';
    ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(3, size / 4); ctx.strokeStyle = '#120f3d'; ctx.strokeText(t, x, y);
    ctx.fillStyle = color; ctx.fillText(t, x, y); ctx.textAlign = 'left';
  }
  function hudBar(x, y, w, h, frac, good) {
    ctx.fillStyle = '#120f3d'; ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
    ctx.fillStyle = '#d23a2c'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = good; ctx.fillRect(x, y, Math.round(w * frac), h);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x, y, Math.round(w * frac), 3);
  }
  function hudPortrait(img, x, y, s, sx, sy, sw, sh) {
    ctx.fillStyle = '#120f3d'; ctx.fillRect(x - 2, y - 2, s + 4, s + 4);
    ctx.fillStyle = '#ffd300'; ctx.fillRect(x, y, s, s);
    if (img) ctx.drawImage(img, sx, sy, sw, sh, x, y, s, s);
  }
  function drawHUD() {
    // Norman
    hudPanel(14, 12, 352, 62);
    const pr = IMG.norman_portrait; hudPortrait(pr, 22, 18, 50, 0, 0, pr.width, pr.width);
    hudText('NORMAN', 84, 16, 18, '#ffffff');
    hudText(String(P.score).padStart(6, '0'), 356, 16, 18, '#ffd300', 'right');
    hudBar(84, 46, 150, 14, P.hearts / (P.maxH || 3), '#ffd300');
    ctx.drawImage(IMG.drum, 252, 32, 18, 30);
    hudText(P.del + '/' + NEED, 280, 41, 18, '#ffffff');
    ctx.drawImage(IMG.egg0, 322, 40, 15, 18);
    hudText('' + P.eggs, 340, 41, 16, '#ffd34d');
    if (P.gun) {
      ctx.drawImage(IMG.ice_gun, 44, 54, 34, 18);
      for (let i = 0; i < 5; i++) {
        const x = 84 + i * 12, used = i >= 5 - (P.heat || 0);
        ctx.fillStyle = '#120f3d'; ctx.fillRect(x - 1, 63, 11, 8);
        ctx.fillStyle = P.ovh > 0 ? ((frame >> 3) % 2 ? '#ff5a3a' : '#7a2418') : used ? '#2d4a63' : '#8fe0ff'; ctx.fillRect(x, 64, 9, 6);
      }
      if (P.ovh > 0) { ctx.fillStyle = '#120f3d'; ctx.fillRect(147, 63, 52, 8); ctx.fillStyle = '#ff9a6a'; ctx.fillRect(148, 64, Math.round(50 * (1 - P.ovh / 180)), 6); }
    }
    // Objetivos (pequeños, arriba a la izquierda)
    {
      const bossDone = !bossAlive(), objs = [
        [P.del >= NEED, 'Entrega pollo a los vecinos ' + P.del + '/' + NEED],
        [bossDone, 'Vence al Rey de los Nomos'],
        [false, 'Llega a la tienda Noraves']];
      ctx.fillStyle = 'rgba(18,15,61,0.72)'; ctx.fillRect(12, 80, 226, 62);
      ctx.fillStyle = '#ffd300'; ctx.fillRect(12, 80, 3, 62);
      objs.forEach(([ok, t], i) => {
        const y = 86 + i * 18;
        ctx.fillStyle = ok ? '#7be07b' : '#ffffff'; ctx.fillRect(22, y + 4, 8, 8);
        if (!ok) { ctx.fillStyle = 'rgba(18,15,61,0.9)'; ctx.fillRect(24, y + 6, 4, 4); }
        ctx.font = '700 12px "Pixelify Sans", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillStyle = ok ? '#7be07b' : '#ffffff'; ctx.fillText(t, 36, y + 1);
        if (ok) { ctx.fillStyle = '#7be07b'; ctx.fillRect(36, y + 8, ctx.measureText(t).width, 1); }
      });
    }
    // Etapa
    hudText('STAGE 1-1', VW / 2, 12, 26, '#ffffff', 'center');
    hudText('TRUJILLO · AV. LARCO', VW / 2, 44, 15, '#ffd300', 'center');
    // Rateros
    const BO = ents.boss;
    if (BO.st === 'fight') {
      hudPanel(VW - 366, 12, 352, 62);
      const rk = IMG.arma_rey0; hudPortrait(rk, VW - 72, 18, 50, Math.round(rk.width * 0.36), Math.round(rk.height * 0.12), Math.round(rk.width * 0.42), Math.round(rk.width * 0.42));
      hudText('REY DE LOS NOMOS', VW - 84, 16, 18, '#ffffff', 'right');
      hudBar(VW - 290, 46, 206, 14, BO.hp / BO.max, '#ff4b3a');
      return;
    }
    const total = ents.dogs.length, left = ents.dogs.filter(d => d.st !== 'gone' && d.st !== 'flee').length;
    hudPanel(VW - 366, 12, 352, 62);
    const th = IMG.arma_nomo_walk0; hudPortrait(th, VW - 72, 18, 50, Math.round(th.width * 0.34), Math.round(th.height * 0.08), Math.round(th.width * 0.52), Math.round(th.width * 0.52));
    hudText('NOMOS', VW - 84, 16, 18, '#ffffff', 'right');
    hudBar(VW - 290, 46, 206, 14, left / total, '#ff7b3a');
    hudText(left ? left + ' en la avenida' : '¡Avenida libre!', VW - 356, 16, 15, '#ffd300');
  }


  /* ================= INTRO (CINEMÁTICA) ================= */
  function makeScene() {
    const N = { x: 0, y: 0, vy: 0, img: 'norman_n2', flip: false, show: false, alpha: 1, chute: false };
    const SL = { x: -260, y: 60 };
    const sc = { N, SL, step: 0, t: 0, doorOpen: false, truckShake: false, done: false, waiting: false };
    const steps = [
      { say: [null, 'Es Navidad en Trujillo y ninguna familia debe quedarse sin su pollo. Pero el camión de Noraves chocó en la Av. Larco… ¡con todo el pollo de Navidad adentro!'] },
      { run: s => { SL.x += 3.2; if (SL.x > 150) return true; } },
      { say: ['Papá Noel', '¡Jo, jo, jo! Norman, ahí está el camión. Rescata ese pollo y llévalo a la tienda. ¡Cuento contigo!'] },
      { say: ['Norman', '¡Déjamelo a mí, Papá Noel! Hoy nadie se queda sin pollo.'] },
      { run: s => {
        if (s.t === 1) { N.show = true; N.x = SL.x + 37; N.y = SL.y + 92; N.vy = -6; N.img = 'norman_n3'; SFX.jump(); }
        SL.x += 3.6; N.vy = N.chute ? Math.min(N.vy + 0.05, 1.3) : N.vy + 0.32; N.y += N.vy; N.x += N.chute ? Math.sin(s.t / 18) * 0.6 : 1.2;
        if (!N.chute && s.t > 34) { N.chute = true; N.vy = -1; SFX.chest(); N.img = 'norman_n2'; }
        if (N.y >= GY) { N.y = GY; N.chute = false; burst(N.x, GY - 4, '#ffffff', 10); return true; }
      } },
      { run: s => { N.img = 'norman_n' + ((s.t >> 2) % 8); N.flip = N.x > 150; N.x += N.x < 150 ? 1.6 : -1.6; if (Math.abs(N.x - 150) < 1.7) return true; } },
      { run: s => { if (s.t === 1) { sc.doorOpen = true; SFX.stomp(); } N.img = 'norman_n2'; N.flip = true; if (s.t > 20) N.alpha = Math.max(0, 1 - (s.t - 20) / 18); if (s.t > 42) { N.show = false; sc.doorOpen = false; return true; } } },
      { run: s => { sc.truckShake = true; if (s.t % 5 === 0) burst(ents.truck.x + 40 + Math.random() * 150, GY - 40 - Math.random() * 90, ['#ffd300', '#ffffff', '#ffa700'][s.t % 3], 3); if (s.t > 70) { sc.truckShake = false; return true; } } },
      { run: s => { if (s.t === 1) { sc.doorOpen = true; N.show = true; N.alpha = 1; N.img = 'norman_idle'; N.x = 160; N.flip = false; burst(160, GY - 40, '#ffd300', 26); SFX.deliver(); } if (s.t > 30) { sc.doorOpen = false; return true; } } },
      { say: ['Norman', 'Uniforme puesto. Todo el pollo del camión entró en mi bolsa mágica de Noraves. ¡Ahora a la tienda de Larco!'] },
      { say: [null, 'Pero los nomos antinavidad no quieren que la Navidad salga bien… ¡y harán todo para detener a Norman!'] },
    ];
    sc.update = () => {
      const st = steps[sc.step]; if (!st) { sc.done = true; return; }
      sc.t++;
      if (st.say) {
        if (!sc.waiting) { sc.waiting = true; dialog(st.say[0], st.say[1], true); }
        if (take('ok') || take('jump') || take('throw') || tapped) { tapped = false; sc.waiting = false; hideDialog(); sc.step++; sc.t = 0; }
      } else if (st.run(sc)) { sc.step++; sc.t = 0; }
      if (frame % 6 === 0) smoke(ents.truck.x + 30, GY - 100);
    };
    sc.drawActors = () => {
      // trineo
      const seated = sc.step < 4;
      const fr = sc.step === 2 ? 2 : (frame >> 3) % 4;        // saluda cuando habla
      const sl = (seated ? 'arma_trineo' : 'arma_trineoSolo') + fr;
      if (SL.x > -260 && SL.x < VW + 40) {
        const bob = Math.round(Math.sin(frame / 12) * 4);
        draw(sl, SL.x, SL.y + bob);
        for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#ffd300', '#ffffff', '#ffa700'][(frame + i) % 3]; ctx.fillRect(SL.x - 8 - i * 14 - (frame % 14), SL.y + 110 + i * 3, 3, 3); }
      }
      if (N.show) {
        if (N.chute && IMG.paracaidas) { const pc = IMG.paracaidas, sw = Math.round(Math.sin(frame / 18) * 2); ctx.drawImage(pc, Math.round(N.x - pc.width / 2) + sw, Math.round(N.y - pc.height + 2)); }
        else {
          if (N.chute) draw('chute', N.x - IMG.chute.width / 2, N.y - 74 - IMG.chute.height + 18);
          ctx.globalAlpha = N.alpha; const c = IMG[N.img];
          draw(N.img, N.x - c.width / 2, N.y - c.height + 2, N.flip); ctx.globalAlpha = 1;
        }
      }
    };
    return sc;
  }

  /* ================= INTERFAZ (DOM) ================= */
  const $ = id => document.getElementById(id);
  let tapped = false, dlgTimer = null;
  $('stage').addEventListener('pointerdown', e => { if (!e.target.closest('[data-k]') && !e.target.closest('button') && !e.target.closest('#howto')) tapped = true; });
  function dialog(who, text, wait) {
    const d = $('dialog'); d.hidden = false; d.classList.toggle('toast', !wait);
    $('dlgWho').textContent = who || ''; $('dlgWho').hidden = !who;
    $('dlgPortrait').hidden = who !== 'Norman' || !wait;
    $('dlgText').textContent = text; $('dlgNext').hidden = !wait;
  }
  function hideDialog() { $('dialog').hidden = true; }
  function say(who, text, ms) {
    dialog(who, text, false); msg = { kind: '' }; clearTimeout(dlgTimer);
    dlgTimer = setTimeout(() => { hideDialog(); msg = null; }, ms || 2400);
  }

  let talkQ = [], talkWait = false;
  function startTalk(lines) { talkQ = lines.slice(); talkWait = false; mode = 'talk'; tapped = false; }
  function updateTalk() {
    if (!talkQ.length) { hideDialog(); mode = 'play'; return; }
    if (!talkWait) { talkWait = true; dialog(talkQ[0][0], talkQ[0][1], true); }
    if (take('ok') || take('jump') || take('throw') || take('ice') || tapped) { tapped = false; talkWait = false; talkQ.shift(); if (!talkQ.length) { hideDialog(); mode = 'play'; } }
  }
  function startIntro() {
    buildLevel(); resetPlayer(); mode = 'intro'; scene = makeScene(); camX = 0;
    $('title').hidden = true; $('skip').hidden = false; tapped = false;
  }
  function startPlay() {
    scene = null; hideDialog(); $('skip').hidden = true;
    P.x = 190; P.y = GY; P.face = 1;
    showHowto();
  }
  function showHowto() {
    mode = 'howto'; $('howto').hidden = false; document.body.classList.remove('playing');
    for (const k in keys) keys[k] = false;
  }
  function resume() { $('howto').hidden = true; mode = 'play'; document.body.classList.add('playing'); }
  $('go').addEventListener('click', resume);
  $('help').addEventListener('click', () => { if (mode === 'play') showHowto(); });
  /* pausa */
  let prevMode = 'play';
  function pauseGame() { if (mode !== 'play' && mode !== 'talk') return; prevMode = mode; mode = 'pause'; $('pause').hidden = false; for (const k in keys) keys[k] = false;  syncMusic(); }
  function resumeGame() { if (mode !== 'pause') return; $('pause').hidden = true; mode = prevMode; last = performance.now(); acc = 0;  syncMusic(); }
  $('pauseBtn').addEventListener('click', e => { e.stopPropagation(); mode === 'pause' ? resumeGame() : pauseGame(); });
  $('pResume').addEventListener('click', e => { e.stopPropagation(); resumeGame(); });
  $('pHelp').addEventListener('click', e => { e.stopPropagation(); $('pause').hidden = true; mode = 'play'; showHowto(); });
  $('pRestart').addEventListener('click', e => { e.stopPropagation(); $('pause').hidden = true; hideDialog(); W = null; buildLevel(); resetPlayer(); P.x = 190; P.y = GY; resume(); });
  addEventListener('keydown', e => { if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { e.preventDefault(); mode === 'pause' ? resumeGame() : pauseGame(); } else if (e.key === 'm' || e.key === 'M') $('musicBtn').click(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseGame(); syncMusic(); });
  /* ---- música de fondo: "Campanas del Norte" ---- */
  const music = new Audio('audio/campanas-del-norte.mp3'); music.loop = true; music.volume = 0.2; music.preload = 'auto';
  let musicOn = true, started = false; try { musicOn = localStorage.getItem('norman_musica') !== '0'; } catch (e) {}
  function syncMusic() {
    const want = musicOn && started && !document.hidden && mode !== 'pause';
    if (want && music.paused) music.play().catch(() => {}); else if (!want && !music.paused) music.pause();
    $('musicBtn').classList.toggle('off', !musicOn);
  }
  const startMusic = () => { started = true; syncMusic(); };
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => window.addEventListener(ev, startMusic, { once: true, capture: true }));
  $('musicBtn').addEventListener('click', e => { e.stopPropagation(); musicOn = !musicOn; try { localStorage.setItem('norman_musica', musicOn ? '1' : '0'); } catch (err) {} syncMusic(); });
  $('musicBtn').addEventListener('pointerdown', e => e.stopPropagation());
  /* ---------- VICTORIA: Norman entra a la tienda, fuegos artificiales, confeti y ¡GANASTE! ---------- */
  let W = null;
  function finishLevel() {
    mode = 'win'; document.body.classList.remove('playing'); hideDialog(); $('prompt').hidden = true;
    const stars = 1 + (P.eggs >= 8 ? 1 : 0) + (!P.hits ? 1 : 0);
    W = { t: 0, door: ents.store.x + 72, stars, fx: [], inside: false };
    [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => setTimeout(() => beep(f, f * 1.01, 0.18, 'square', 0.06), i * 110));
    try { const b = +localStorage.getItem('norman_best') || 0; if (P.score > b) localStorage.setItem('norman_best', P.score); } catch (e) { /* sin almacenamiento */ }
  }
  function showEndPanel() {
    $('endTitle').textContent = '¡Salvaste la Navidad en Av. Larco!';
    $('endText').textContent = `El pollo llegó a la tienda Noraves y ningún vecino se quedó sin su cena: ${P.del} pedidos entregados, ${P.eggs} huevos dorados y ${P.score} puntos. Siguiente parada: Chan Chan.`;
    $('end').hidden = false;
  }
  function updateWin() {
    W.t++;
    const t = W.t;
    camX += (Math.max(0, Math.min(COLS * T - VW, W.door - VW / 2)) - camX) * 0.08;
    if (!W.inside) {
      const dx = W.door - P.x; P.face = Math.sign(dx) || 1; P.vx = Math.abs(dx) > 3 ? Math.sign(dx) * 2.4 : 0; P.x += P.vx; P.anim += 0.18; P.onG = true; P.act = 0;
      if (Math.abs(dx) <= 3 && t > 20) { W.inside = true; W.inT = t; SFX.chest(); }
    }
    if (t === 95) { SFX.deliver(); }
    if (t > 90 && t < 230 && t % 16 === 0) firework(120 + Math.random() * (VW - 240), 90 + Math.random() * 140);
    if (t > 90 && t < 190) for (let i = 0; i < 4; i++) W.fx.push({ k: 'conf', x: Math.random() * VW, y: -10, vx: (Math.random() - 0.5) * 2, vy: 2 + Math.random() * 2, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3, c: ['#ffd300', '#0d11b5', '#ffffff', '#ffa700'][i], t: 0, life: 260 });
    [150, 175, 200].forEach((st, i) => { if (t === st && i < W.stars) beep(880 + i * 220, 1320 + i * 220, 0.15, 'triangle', 0.07); });
    W.fx.forEach(f => { f.t++; f.x += f.vx; f.y += f.vy; if (f.k === 'conf') { f.a += f.va; f.vx += Math.sin(f.t / 9) * 0.05; } else { f.vy += 0.05; f.vx *= 0.98; } });
    W.fx = W.fx.filter(f => f.t < f.life && f.y < VH + 20);
    if (t === 250) showEndPanel();
    if (t > 100 && t < 250 && (take('ok') || take('jump') || tapped)) { tapped = false; W.t = 249; }
  }
  function firework(x, y) {
    const c = ['#ffd300', '#ffffff', '#ffa700', '#8fd3ff', '#ef3b2c'][Math.floor(Math.random() * 5)];
    for (let i = 0; i < 36; i++) { const a = i / 36 * 6.28, v = 2.5 + Math.random() * 1.5; W.fx.push({ k: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c, t: 0, life: 50 + Math.random() * 20 }); }
    beep(200, 80, 0.25, 'sawtooth', 0.03);
  }
  function starShape(cx, cy, r, fill) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
    ctx.closePath(); ctx.lineWidth = 5; ctx.strokeStyle = '#120f3d'; ctx.stroke(); ctx.fillStyle = fill; ctx.fill();
  }
  function drawWin() {
    const t = W.t;
    // Norman sale saludando de la tienda
    if (W.inside) {
      const k = t - W.inT;
      ctx.save(); ctx.translate(-Math.round(camX), 0);
      if (k < 24) { ctx.globalAlpha = 1 - k / 24; drawNorman(); }
      else if (t > 100) { const c = IMG.norman_idle, hop = Math.round(Math.abs(Math.sin(t / 8)) * 14); ctx.globalAlpha = Math.min(1, (t - 100) / 15); ctx.drawImage(c, Math.round(W.door - c.width / 2), GY - c.height + 2 - hop); }
      // el letrero de la tienda parpadea
      if (t > 60 && t < 240 && (t >> 3) % 2) { ctx.globalAlpha = 0.35; ctx.fillStyle = '#fff3a0'; ctx.fillRect(2288 + 176, 247, 304, 37); }
      ctx.restore(); ctx.globalAlpha = 1;
    }
    // fuegos artificiales y confeti
    W.fx.forEach(f => {
      if (f.k === 'spark') { ctx.globalAlpha = 1 - f.t / f.life; ctx.fillStyle = f.c; ctx.fillRect(Math.round(f.x), Math.round(f.y), 3, 3); }
      else { ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.a); ctx.fillStyle = f.c; ctx.fillRect(-4, -2, 8, 4); ctx.restore(); }
    });
    ctx.globalAlpha = 1;
    if (t < 105) return;
    // ¡GANASTE! letra por letra con rebote
    ctx.fillStyle = 'rgba(6,9,112,0.35)'; ctx.fillRect(0, 120, VW, 210);
    const word = '¡GANASTE!', size = 92; ctx.font = `700 ${size}px "Pixelify Sans", sans-serif`; ctx.textBaseline = 'alphabetic';
    const widths = [...word].map(ch => ctx.measureText(ch).width), total = widths.reduce((a, b) => a + b, 0);
    let x = VW / 2 - total / 2;
    [...word].forEach((ch, i) => {
      const lt = t - 105 - i * 5; if (lt < 0) { x += widths[i]; return; }
      const p = Math.min(1, lt / 22); const bounce = 1 - Math.abs(Math.cos(p * Math.PI * 1.5)) * (1 - p);
      const y = -60 + (230 - -60) * bounce + Math.sin((t + i * 7) / 9) * (p >= 1 ? 3 : 0);
      ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = '#120f3d'; ctx.strokeText(ch, x, y);
      ctx.fillStyle = '#0d11b5'; ctx.fillText(ch, x + 5, y + 6);
      ctx.fillStyle = '#ffd300'; ctx.fillText(ch, x, y);
      ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(x + 4, y - size * 0.62, widths[i] * 0.5, 4);
      x += widths[i];
    });
    if (t > 140) hudText('Todos los pedidos llegaron a tiempo', VW / 2, 252, 22, '#ffffff', 'center');
    // estrellas
    [0, 1, 2].forEach(i => {
      const st = 150 + i * 25; if (t < st) return;
      const k = Math.min(1, (t - st) / 10), sc = k < 1 ? 1.6 - 0.6 * k : 1 + Math.sin(t / 10 + i) * 0.04;
      starShape(VW / 2 - 70 + i * 70, 305, 24 * sc, i < W.stars ? '#ffd300' : '#5d6380');
    });
  }

  /* animación de derrota: golpe, tropiezo, caída y mareado en el piso */
  let D = null;
  function startDying() { mode = 'dying'; D = { t: 0 }; P.vx = 0; hideDialog(); }
  function updateDying() {
    D.t++;
    if (P.y < GY) { P.vy = Math.min(10, (P.vy || 0) + 0.45); P.y = Math.min(GY, P.y + P.vy); }
    if (D.t < 48) P.x += P.face * -0.8;            // retrocede tambaleándose
    if (D.t === 48) { shake = 8; beep(140, 60, 0.3, 'square', 0.08); for (let i = 0; i < 6; i++) smoke(P.x - 30 + i * 12, GY - 4); }
    if (D.t >= 200) { D = null; gameOver(); }
  }
  function gameOver() {
    mode = 'over'; document.body.classList.remove('playing'); hideDialog();
    $('endTitle').textContent = 'Los nomos antinavidad se salieron con la suya… por ahora';
    $('endText').textContent = `Llevabas ${P.del} pedidos entregados. Consejo: un pollo bien lanzado deja mareado a un nomo, y la pistola los congela.`;
    $('end').hidden = false;
  }
  $('play').addEventListener('click', () => { beep(1, 1, 0.01); if (TOUCH && !fsEl() && (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen)) goFull(); startIntro(); });
  $('skip').addEventListener('click', () => { if (mode === 'intro') startPlay(); });
  $('again').addEventListener('click', () => { $('end').hidden = true; W = null; buildLevel(); resetPlayer(); P.x = 190; P.y = GY; resume(); });

  /* ================= BUCLE ================= */
  function drawTitle() {
    ctx.drawImage(IMG.cielo, 0, -20);
    const ox = -Math.round((frame * 0.5) % (IMG.fachadas.width - VW));
    ctx.drawImage(IMG.fachadas, ox, -OFF);
    drawGround(0, VW);
    const sx = (frame * 2.4) % (VW + 400) - 300; draw('arma_trineo' + ((frame >> 3) % 4), sx, 40 + Math.sin(frame / 14) * 6);
  }
  let last = 0, acc = 0;
  function loop(ts) {
    acc += Math.min(100, ts - last); last = ts;
    while (acc >= 1000 / 60) {
      acc -= 1000 / 60; frame++;
      if (mode === 'intro') { scene.update(); if (scene.done) startPlay(); }
      else if (mode === 'howto') { if (take('ok')) resume(); }
      else if (mode === 'play') updatePlay();
      else if (mode === 'talk') updateTalk();
      else if (mode === 'dying') updateDying();
      else if (mode === 'win' && W) updateWin();
      if (mode !== 'pause') updateParts();
      for (const k in pressed) if (mode !== 'intro') pressed[k] = false;
    }
    if (mode === 'title') drawTitle();
    else { drawWorld(); if (mode !== 'intro') drawHUD(); if (mode === 'win' && W) drawWin(); }
    document.querySelectorAll('[data-k=ice]').forEach(b => b.classList.toggle('locked', !P.gun));
    if (mode !== 'play' && mode !== 'talk') bubQ = [];
    syncBubbles();
    updateHint();
    requestAnimationFrame(loop);
  }

  function fit() {
    const st = $('stage');
    document.body.classList.toggle('touchmode', TOUCH);
    if (TOUCH) {
      // teléfono en horizontal: el juego se ensancha para llenar la pantalla (más vista de la avenida, sin franjas a los lados)
      const nv = Math.max(960, Math.min(1440, Math.round(VH * innerWidth / innerHeight)));
      if (nv !== VW) { VW = nv; cv.width = VW; ctx.imageSmoothingEnabled = false; }
      const k = Math.min(innerWidth / VW, innerHeight / VH);
      st.style.width = Math.floor(VW * k) + 'px'; st.style.height = Math.floor(VH * k) + 'px';
      $('touch').style.setProperty('--u', (VH * k / 100) + 'px');
      return;
    }
    const padH = 118, W = innerWidth - 16, H = innerHeight - 16;
    const s1 = Math.min(W / VW, (H - padH) / VH); const k = s1 >= 1 ? Math.floor(s1 * 4) / 4 : s1;
    st.style.width = Math.floor(VW * k) + 'px'; st.style.height = Math.floor(VH * k) + 'px';
  }
  addEventListener('resize', fit);
  /* pantalla completa en el teléfono */
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  function goFull() {
    const el = document.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!req) {                                   // iPhone: Safari no permite pantalla completa en páginas
      const tip = $('fsTip'); tip.innerHTML = 'Para jugar en pantalla completa en iPhone:<br>1. Toca los <b>tres puntos (•••)</b> junto a la barra de dirección de Safari.<br>2. Toca <b>Compartir</b> (cuadrado con flecha hacia arriba).<br>3. Baja y toca <b>Agregar a inicio</b>.<br>Abre el juego desde el ícono de Norman.';
      tip.style.display = 'block'; clearTimeout(goFull.t); goFull.t = setTimeout(() => { tip.style.display = 'none'; }, 12000); return Promise.resolve(false);
    }
    return Promise.resolve(req.call(el, { navigationUI: 'hide' })).then(() => {
      try { screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {}); } catch (e) {}
      return true;
    }).catch(() => false);
  }
  function exitFull() { const ex = document.exitFullscreen || document.webkitExitFullscreen; if (ex && fsEl()) ex.call(document); }
  $('fs').addEventListener('click', e => { e.stopPropagation(); fsEl() ? exitFull() : goFull(); });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, () => { $('fs').textContent = fsEl() ? '✕' : '⛶'; setTimeout(fit, 120); }));
  $('fsTip').addEventListener('click', () => { $('fsTip').style.display = 'none'; });

  Promise.all([loadPNGs(), document.fonts ? document.fonts.load('700 18px "Pixelify Sans"').catch(() => {}) : null]).then(() => {
    buildProcedural(); buildBackground(); buildLevel(); fit();
    // pollo beneficiado (ilustración convertida) para proyectil, pollos tirados, burbuja y barra superior
    if (IMG.pollo) {
      const pc = document.createElement('canvas'); pc.width = IMG.pollo.width; pc.height = IMG.pollo.height; pc.getContext('2d').drawImage(IMG.pollo, 0, 0);
      both('pack', pc); IMG.drum = pc;
      const b = document.createElement('canvas'); b.width = 48; b.height = 50; const bx = b.getContext('2d');
      bx.fillStyle = '#120f3d'; bx.beginPath(); bx.ellipse(24, 21, 23, 20, 0, 0, 7); bx.fill(); bx.beginPath(); bx.moveTo(14, 36); bx.lineTo(10, 49); bx.lineTo(26, 38); bx.fill();
      bx.fillStyle = '#ffffff'; bx.beginPath(); bx.ellipse(24, 21, 21, 18, 0, 0, 7); bx.fill(); bx.beginPath(); bx.moveTo(15, 35); bx.lineTo(12, 46); bx.lineTo(24, 37); bx.fill();
      bx.imageSmoothingEnabled = false; { const ph = 30, pw = Math.round(IMG.pollo.width * ph / IMG.pollo.height); bx.drawImage(IMG.pollo, 24 - (pw >> 1), 21 - 15, pw, ph); }
      both('bubble', b);
    }
    $('icoPollo').src = 'img/pollo.png';
    $('hiCustomer').src = 'img/vecina1.png'; $('hiStore').src = IMG.store.toDataURL();
    $('hiChest').src = IMG.cooler ? 'img/cooler.png' : IMG.chest.toDataURL(); $('hiThief').src = 'img/nomo_walk0.png';
    $('howKeys').innerHTML = chip('jump', 'Saltar') + chip('left', 'Izquierda') + chip('right', 'Derecha') + chip('throw', 'Lanzar pollo') + chip('ice', 'Congelar');
    $('loading').hidden = true; $('title').hidden = false;
    requestAnimationFrame(t => { last = t; loop(t); });
  });
  window.__NORMAN = { P, get music() { return music; }, get mode() { return mode; }, startIntro, startPlay, get ents() { return ents; } };
})();
