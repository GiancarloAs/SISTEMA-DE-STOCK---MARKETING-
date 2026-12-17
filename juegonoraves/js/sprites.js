/* Sprites: Norman, Papá Noel, camión Noraves, vecinos, enemigos, ítems y fichas */
(function (root) {
  'use strict';
  const { PB } = root.PX;

  /* ---------- NORMAN DE FRENTE ---------- */
  // hat: 'cap' (uniforme) | 'santa' (llega en el trineo)
  function normanFront(o) {
    o = Object.assign({ hat: 'cap', uniform: true, bag: false, blink: false, mouth: 'open', wave: false }, o);
    const p = new PB(48, 52); p.ox = 2;
    const cx = 22;
    // patas largas con rodilla
    p.rect(17, 42, 2, 5, 'F'); p.rect(25, 42, 2, 5, 'F'); p.set(18, 44, 'f'); p.set(26, 44, 'f');
    // cuerpo (pecho) y cabeza separados: se marcan hombros y cuello
    p.ellS(cx, 33, 12.5, 10.5, 'Y', null, { fuzz: 0.06 });
    p.ellS(cx, 15.5, 10.5, 10.5, 'Y', null, { fuzz: 0.1 });
    p.rect(17, 42, 2, 5, 'F'); p.rect(25, 42, 2, 5, 'F'); p.set(18, 44, 'f'); p.set(25, 44, 'f');
    p.rowM(47, 12, 'FFFFFFF'); p.rowM(48, 11, 'F7.F.F'); p.rowM(46, 15, '7F');
    if (o.uniform) {
      p.ellS(cx, 33, 13.5, 11.2, 'W', (x, y) => y >= 28 && y <= 41);
      for (let y = 28; y <= 33; y++) {
        const h = 33 - y;
        for (let x = 21 - h; x <= 22 + h; x++) p.set(x, y, 'Y');
        p.set(20 - h, y, '2'); p.set(23 + h, y, '2');
      }
      p.rowM(28, 13, 'ww'); p.rowM(29, 14, 'w');
      p.row(36, 21, '22'); p.row(39, 21, '22');
      p.row(33, 26, 'BBBBBB'); p.row(34, 26, 'BWWWWB'); p.row(35, 26, 'BBBBBB');
      p.rowM(41, 10, 'ww'); 
      p.ellSK(8.5, 31, 3.6, 4, 'W'); p.ellSK(35.5, 31, 3.6, 4, 'W');
      p.rowM(34, 6, 'wwwwww');
    }
    // alas-mano con plumas
    p.ellSK(8, 37.5, 3, 3.4, 'Y'); p.row(39, 7, 'y.y');
    if (o.wave) { p.ellSK(38, 23, 3, 3.4, 'Y'); p.row(21, 37, 'y.y'); }
    else { p.ellSK(36, 37.5, 3, 3.4, 'Y'); p.row(39, 35, 'y.y'); }
    if (o.bag) bagFront(p, 39, 36);

    // gorra / gorro
    if (o.hat === 'cap') {
      p.ellS(cx, 3.5, 2, 3.2, 'R'); p.ellS(19.5, 5, 1.6, 2.2, 'R'); p.ellS(24.5, 5, 1.6, 2.2, 'R');
      p.ellS(cx, 13.5, 11.5, 10, 'W', (x, y) => y <= 12);
      for (let y = 5; y <= 11; y++) p.set(21, y, 'w');
      p.row(8, 15, 'B3BB.BBB.BB.B'); p.row(9, 15, 'BBBB.B.B.BBBB');
      p.row(12, 10, 'CCCCCCCCCCCCCCCCCCCCCCCC'); p.row(13, 11, 'cccccccccccccccccccccc');
      p.row(14, 13, '1111111111111111111');
    } else {
      santaHat(p, cx);
    }
    // cejas, ojos con párpado rojo, pupila y brillo
    p.rowM(15, 13, 'NNN'); p.rowM(14, 15, 'NN'); p.rowM(15, 16, 'N');
    if (o.blink) { p.rowM(19, 14, 'RRRRR'); p.rowM(20, 14, '.EEE.'); }
    else {
      p.rowM(16, 14, '.RRR.');
      p.rowM(17, 14, 'RVVVV');
      p.rowM(18, 14, 'VVEEE');
      p.rowM(19, 14, 'VVEVE');
      p.rowM(20, 14, 'VVEEE');
      p.rowM(21, 14, '.VVV.');
    }
    // pico
    p.row(21, 18, '44OOOOOO');
    p.row(22, 16, 'O44OOOOOOOOO');
    p.row(23, 15, 'oOOOOOOOOOOOOo');
    if (o.mouth === 'open') {
      p.row(24, 16, 'oooooooooooo');
      p.row(25, 17, 'MMPPPPPPMM');
      p.row(26, 18, 'MPPPPPPM');
      p.row(27, 19, 'OOOOOO');
      p.row(28, 20, 'oooo');
    } else {
      p.row(24, 16, 'oooooooooooo');
      p.row(25, 18, 'OOOOOOOO');
      p.row(26, 19, 'oooooo');
    }
    p.rowM(23, 11, 'LL');
    return p.finish();
  }

  function santaHat(p, cx) {
    p.ellS(cx, 13.5, 11.5, 10, 'R', (x, y) => y <= 12);
    p.ellS(cx + 9, 6, 4, 3, 'R');
    p.ellSK(cx + 13.5, 7.5, 2.4, 2.4, 'W');
    p.rect(Math.floor(cx) - 11, 11, 23, 4, 'W');
    p.row(14, Math.floor(cx) - 11, 'w.w.w.w.w.w.w.w.w.w.w.w');
  }

  function bagFront(p, cx, cy) {
    p.ellSK(cx, cy, 4.6, 5.8, 'B');
    p.ellS(cx, cy - 6.5, 1.8, 1.5, 'B');
    p.rect(Math.floor(cx) - 4, cy, 9, 2, 'C');
    p.set(Math.floor(cx), cy - 8, 'C'); p.set(Math.floor(cx) - 1, cy - 8, 'C');
    p.set(Math.floor(cx) + 2, cy - 3, 'L'); p.set(Math.floor(cx) - 2, cy + 3, 'L');
  }

  /* ---------- NORMAN DE PERFIL (mira a la derecha) ---------- */
  function normanSide(o) {
    o = Object.assign({ hat: 'cap', uniform: true, bag: true, legs: [0, 0], dy: 0, wing: 'down', blink: false,
      mouth: 'open', tuck: false, hurt: false }, o);
    const p = new PB(52, 52); p.ox = 3;
    drawLeg(p, 24 + o.legs[1], 'f', o.tuck);
    p.oy = o.dy;
    // plumas de cola
    p.ellSK(9, 30, 4, 2.6, 'Y'); p.row(26, 4, 'YY'); p.row(27, 3, 'YYY'); p.row(28, 4, 'Y'); p.row(32, 4, 'yy');
    if (o.bag) {
      p.ellSK(9, 31, 5.4, 6.6, 'B');
      p.ellS(11.5, 23.5, 2, 1.6, 'B'); p.set(12, 21, 'C'); p.set(11, 21, 'C');
      p.rect(3, 31, 12, 2, 'C');
      p.set(6, 27, 'L'); p.set(7, 26, 'L');
    }
    // cuerpo + cabeza (cabeza adelantada, pecho hacia atrás)
    p.ellS(22, 33, 12, 10.5, 'Y', null, { fuzz: 0.06 });
    p.ellS(27, 15.5, 9.8, 10.2, 'Y', null, { fuzz: 0.1 });
    if (o.hat === 'cap') {
      p.ellS(18, 5, 2.4, 2.4, 'R'); p.ellS(15.5, 7.5, 2, 2, 'R');
      p.ellS(26, 13.5, 10.5, 9.5, 'W', (x, y) => y <= 12);
      p.row(8, 26, 'B3BB.B'); p.row(9, 26, 'BBBB.B');
      p.row(13, 16, 'YY'); p.row(14, 17, 'L');
      p.row(12, 30, 'CCCCCCCCCCCCC'); p.row(13, 31, 'cccccccccccc'); p.row(14, 31, '11111');
    } else {
      p.ellS(26, 13.5, 10.5, 9.5, 'R', (x, y) => y <= 12);
      p.ellS(17, 6, 4, 3, 'R'); p.ellSK(12.5, 7.5, 2.4, 2.4, 'W');
      p.rect(15, 11, 22, 4, 'W'); p.row(14, 15, 'w.w.w.w.w.w.w.w.w.w.w.');
    }
    // ceja + ojo
    p.row(15, 29, 'NNN'); p.row(14, 31, 'NNN');
    if (o.hurt) { p.row(17, 30, 'E..E'); p.row(18, 31, 'EE'); p.row(19, 30, 'E..E'); }
    else if (o.blink) { p.row(19, 30, 'RRRR'); p.row(20, 30, 'EEE'); }
    else { p.row(16, 30, '.RR.'); p.row(17, 30, 'RVVV'); p.row(18, 30, 'VVEE'); p.row(19, 30, 'VVVE'); p.row(20, 30, 'VVEE'); p.row(21, 31, 'VV'); }
    // pico
    p.row(20, 35, '44OOO');
    p.row(21, 34, 'O44OOOOO');
    p.row(22, 35, 'OOOOOOOOO');
    p.row(23, 35, 'ooooooooo');
    if (o.mouth === 'open') { p.row(24, 36, 'MPPPPM'); p.row(25, 36, 'MPPPM'); p.row(26, 35, 'OOOOO'); p.row(27, 35, 'oooo'); }
    else { p.row(24, 36, 'OOOOOO'); p.row(25, 36, 'oooo'); }
    p.row(23, 26, 'LL');
    if (o.uniform) {
      p.ellS(22, 33, 13, 11.2, 'W', (x, y) => y >= 28 && y <= 41);
      p.row(28, 29, '2YYYYYY'); p.row(29, 30, '2YYYY'); p.row(30, 31, '2YYY'); p.row(31, 32, '2Y');
      p.set(33, 34, '2'); p.set(33, 38, '2');
    }
    // manga + ala
    if (o.wing === 'forward') { p.ellSK(31, 33, 4, 2.4, 'Y'); p.row(33, 33, 'y.y'); }
    else if (o.wing === 'up') { p.ellSK(18, 23, 2.6, 3.8, 'Y'); p.row(21, 17, 'y.y'); }
    else { p.ellSK(20, 35, 3.2, 4, 'Y'); p.row(38, 19, 'y.y'); }
    p.oy = 0;
    drawLeg(p, 19 + o.legs[0], 'F', o.tuck);
    return p.finish();
  }
  function drawLeg(p, lx, c, tuck) {
    const t = c === 'F' ? '7' : 'f';
    if (tuck) { p.rect(lx + 1, 42, 2, 2, c); p.rect(lx + 1, 44, 6, 2, c); p.set(lx + 7, 45, c); }
    else { p.rect(lx, 42, 2, 5, c); p.set(lx + 1, 44, t); p.rect(lx - 1, 47, 6, 2, c); p.set(lx + 5, 48, c); p.set(lx - 2, 48, c); }
  }

  /* ---------- NORMAN DE ESPALDAS ---------- */
  function normanBack(o) {
    o = Object.assign({ hat: 'cap', uniform: false, step: 0 }, o);
    const p = new PB(48, 52); p.ox = 2;
    const cx = 22;
    const l1 = o.step === 1 ? 1 : 0, l2 = o.step === 2 ? 1 : 0;
    p.rect(17, 42 - l1, 2, 5, 'F'); p.rect(25, 42 - l2, 2, 5, 'F');
    p.ellS(cx, 33, 12.5, 10.5, 'Y', null, { fuzz: 0.06 });
    p.ellS(cx, 15.5, 10.5, 10.5, 'Y', null, { fuzz: 0.1 });
    p.rect(17, 42 - l1, 2, 5, 'F'); p.rect(25, 42 - l2, 2, 5, 'F');
    p.rect(15, 47 - l1, 6, 2, 'F'); p.rect(23, 47 - l2, 6, 2, 'F');
    if (o.uniform) {
      p.ellS(cx, 33, 13.5, 11.2, 'W', (x, y) => y >= 28 && y <= 41);
      p.row(28, 11, 'wwwwwwwwwwwwwwwwwwwwww');
      p.logo(5, 6, 31, 'B');
    }
    p.ellSK(8.5, 33, 3.4, 4, 'Y'); p.ellSK(35.5, 33, 3.4, 4, 'Y');
    p.ellSK(cx, 41, 3.4, 2.6, 'Y'); p.row(37, 19, 'Y..Y..'); p.row(38, 18, 'YY..YY');
    if (o.hat === 'cap') {
      p.ellS(cx, 3.5, 2, 3.2, 'R');
      p.ellS(cx, 13.5, 11.5, 10, 'W', (x, y) => y <= 12);
      p.row(8, 18, 'YYYYYYYY'); p.row(9, 17, 'YYYYYYYYYY'); p.row(10, 16, 'wwwwwGGwwwww');
    } else {
      p.ellS(cx, 13.5, 11.5, 10, 'R', (x, y) => y <= 12);
      p.ellS(13, 6, 4, 3, 'R'); p.ellSK(8.5, 7.5, 2.4, 2.4, 'W');
      p.rect(11, 11, 23, 4, 'W');
    }
    return p.finish();
  }

  /* ---------- PARACAÍDAS ---------- */
  function parachute() {
    const p = new PB(56, 34);
    const cols = ['B', 'C', 'W', 'C'];
    p.ell(28, 14, 26, 13, 'B', (x, y) => y <= 13);
    for (let y = 0; y <= 13; y++) for (let x = 0; x < 56; x++) {
      if (p.get(x, y)) p.put(x, y, cols[Math.floor((x + 1) / 7) % 4]);
    }
    for (let x = 3; x < 54; x += 7) p.rect(x, 13, 7, 1, 'b');
    [3, 10, 17, 24, 31, 38, 45, 52].forEach(x => p.line(x, 14, 28, 33, 'g'));
    return p.finish();
  }

  /* ---------- PAPÁ NOEL EN TRINEO ---------- */
  function sleigh(frame, noSack) {
    const p = new PB(100, 42);
    // reno
    const lf = frame % 2 === 0;
    p.ell(66, 18, 1.5, 1.5, 'W');
    [[69, lf ? -2 : 2], [73, lf ? 2 : -2], [79, lf ? -2 : 2], [83, lf ? 2 : -2]].forEach(([x, d], i) => {
      p.line(x, 22, x + d, 30, i % 2 ? 't' : 'T'); p.line(x + 1, 22, x + 1 + d, 30, i % 2 ? 't' : 'T');
      p.rect(x + d, 30, 2, 1, 'X');
    });
    p.ellK(76, 19, 9, 5, 'T');
    p.ell(76, 21, 6, 2.5, 'U');
    p.ell(84, 13, 2.6, 5, 'T');
    p.ellK(88, 9, 4.2, 3.4, 'T');
    p.row(2, 85, 't..t'); p.row(3, 84, 'tt.tt'); p.row(4, 85, 'tt.t'); p.row(5, 86, 't.t'); p.row(6, 86, 'ttt');
    p.set(89, 8, 'E'); p.rect(92, 9, 2, 2, 'R');
    p.ell(84.5, 16, 2.5, 1.2, 'R'); p.set(84, 17, 'Z');
    // riendas
    p.line(40, 17, 83, 16, 't');
    // trineo
    if (!noSack) { p.ellK(12, 13, 6, 6, 'T'); p.rectK(18, 6, 4, 5, 'H'); p.rect(19, 6, 1, 5, 'R'); }
    p.ell(30, 9, 5, 4.4, 'S');
    p.ell(30, 13, 5.2, 4.4, 'W', (x, y) => y >= 10);
    p.ell(29.5, 6, 5, 3.4, 'R', (x, y) => y <= 6); p.ell(23, 4, 2.6, 2, 'R'); p.ellK(20, 5, 1.6, 1.6, 'W');
    p.rect(25, 6, 10, 1, 'W');
    p.set(31, 9, 'E'); p.set(33, 10, 's'); p.row(12, 28, 'WWW');
    p.ellK(29, 19, 8, 6, 'R'); p.rect(22, 21, 15, 2, 'X'); p.set(29, 21, 'Z');
    p.ellK(36, 17, 3.2, 2, 'R'); p.ellK(39.5, 17, 1.6, 1.6, 'X');
    p.ell(26, 26, 24, 8, 'R', (x, y) => y >= 22);
    p.rect(2, 14, 8, 14, 'R'); p.ell(6, 14, 4, 3, 'R');
    p.rect(2, 21, 46, 1, 'Z'); p.rect(2, 14, 1, 8, 'Z');
    for (let x = 8; x < 46; x += 6) p.set(x, 26, 'Z');
    p.rect(12, 33, 2, 3, 'z'); p.rect(38, 33, 2, 3, 'z');
    p.rect(1, 36, 50, 2, 'Z'); p.row(35, 50, 'ZZ'); p.row(34, 51, 'Z'); p.row(33, 51, 'Z'); p.row(32, 50, 'Z');
    return p.finish();
  }

  /* ---------- CAMIÓN NORAVES (furgón refrigerado blanco, cabina tipo Isuzu) ---------- */
  function truck(o) {
    o = Object.assign({ crashed: true, doorOpen: false }, o);
    const p = new PB(152, 72);
    // chasis
    p.rectK(4, 54, 136, 5, 'X');
    // furgón
    p.rectK(2, 10, 98, 44, 'W');
    p.rect(2, 10, 98, 2, 'G'); p.rect(2, 52, 98, 2, 'G'); p.rect(2, 10, 2, 44, 'G'); p.rect(98, 10, 2, 44, 'G');
    for (let x = 8; x < 98; x += 8) p.set(x, 53, 'g');
    p.rect(4, 12, 94, 1, '2');
    p.set(5, 13, 'A'); p.set(96, 13, 'A');
    // equipo de frío sobre la caja
    p.rectK(76, 2, 22, 8, 'W'); p.rect(78, 4, 16, 1, 'X'); p.rect(78, 6, 16, 1, 'X'); p.rect(76, 9, 22, 1, '2');
    // marca
    p.logo(12, 12, 19, 'B');
    p.text('AQUI SABEMOS DE POLLO', 12, 35, 'A', 1);
    p.row(42, 52, 'aAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAa'); p.row(41, 86, 'AA');
    // puerta trasera
    if (o.doorOpen) {
      p.rect(2, 10, 16, 44, 'b'); p.rect(2, 10, 1, 44, 'K'); p.rect(18, 10, 1, 44, 'K');
      [[3, 41], [3, 30], [3, 19]].forEach(([x, y]) => { p.rect(x, y, 14, 10, 'Y'); p.rect(x, y, 14, 1, 'L'); p.rect(x, y + 4, 14, 2, 'k'); p.rect(x + 4, y + 4, 1, 2, 'y'); p.rect(x + 9, y + 4, 1, 2, 'y'); p.rect(x, y + 9, 14, 1, '1'); p.rect(x + 2, y - 1, 3, 1, 'k'); p.rect(x + 8, y - 1, 3, 1, 'k'); });
      p.rect(5, 12, 1, 40, 'x');
    } else { p.rect(10, 12, 1, 40, 'w'); p.rect(7, 30, 2, 6, 'G'); }
    // cabina
    p.ell(121, 24, 21, 8, 'W', (x, y) => y < 24 && x >= 102 && x <= 141);
    p.rectK(102, 22, 40, 34, 'W');
    p.ell(121, 23, 20, 7, 'W', (x, y) => y < 23 && x >= 102 && x <= 141);
    p.rect(102, 22, 1, 34, '2');
    // ventana lateral oscura con reflejo
    p.rectK(106, 25, 22, 15, 'x');
    p.line(108, 38, 116, 26, 'g'); p.line(110, 38, 118, 26, 'g');
    // parabrisas visto de canto
    p.rect(138, 24, 4, 17, 'x');
    // puerta, manija, escalón
    p.rect(104, 24, 1, 30, '2'); p.rect(129, 24, 1, 30, '2'); p.rect(124, 43, 4, 2, 'g');
    p.rectK(114, 56, 10, 2, 'G');
    // frente: luz, parachoques, espejo
    p.rectK(139, 44, 3, 4, 'Q'); p.rect(139, 49, 3, 2, 'A');
    p.rectK(136, 52, 10, 5, 'W'); p.rect(136, 55, 10, 1, 'G');
    p.line(141, 30, 146, 26, 'X'); p.rectK(146, 22, 3, 9, 'X');
    if (o.crashed) {
      p.line(139, 26, 140, 32, 'W'); p.line(140, 32, 138, 36, 'W'); p.line(140, 32, 141, 38, 'W');
      p.rect(143, 52, 4, 5, null); p.line(142, 52, 146, 57, 'K'); p.line(141, 53, 145, 58, 'g');
      p.set(139, 44, 'X'); p.set(140, 45, 'X');
      p.line(147, 22, 149, 30, null); p.rect(146, 29, 3, 4, 'X');
    }
    // ruedas (traseras dobles)
    [[78, 'X'], [124, 'X']].forEach(([x]) => {
      p.ellK(x, 60, 8, 8, 'X'); p.ell(x, 60, 4.2, 4.2, 'G'); p.ell(x, 60, 1.6, 1.6, 'g');
      p.set(x - 2, 58, 'W');
    });
    p.rect(66, 52, 24, 2, 'X');
    return p.finish();
  }

  /* ---------- VECINO / CLIENTE ---------- */
  function person(o) {
    o = Object.assign({ skin: 'S', hair: 'X', shirt: 'H', pants: 'B', long: false, arms: 'out', hat: null }, o);
    const p = new PB(22, 34); p.ox = 2;
    p.rect(5, 22, 8, 7, o.pants); p.set(9, 25, null); p.set(9, 26, null); p.set(9, 27, null); p.set(9, 28, null);
    p.rect(4, 29, 4, 2, 'X'); p.rect(10, 29, 4, 2, 'X');
    p.rect(4, 13, 10, 10, o.shirt); p.set(4, 13, null); p.set(13, 13, null);
    if (o.arms === 'up') { p.rectK(1, 6, 2, 8, o.shirt); p.rectK(15, 6, 2, 8, o.shirt); p.rect(1, 4, 2, 2, o.skin); p.rect(15, 4, 2, 2, o.skin); }
    else if (o.arms === 'out') { p.rectK(1, 14, 2, 6, o.shirt); p.rectK(15, 14, 3, 2, o.shirt); p.rect(18, 14, 2, 2, o.skin); p.rect(1, 20, 2, 2, o.skin); }
    else { p.rectK(1, 14, 2, 7, o.shirt); p.rectK(15, 14, 2, 7, o.shirt); p.rect(1, 21, 2, 2, o.skin); p.rect(15, 21, 2, 2, o.skin); }
    if (o.long) p.rect(3, 4, 12, 11, o.hair);
    p.ell(9, 7.5, 5, 5.5, o.skin);
    p.ell(9, 4.5, 5.5, 3.6, o.hair, (x, y) => y <= 5);
    if (o.hat === 'santa') { p.ell(9, 3, 5.5, 3, 'R', (x, y) => y <= 3); p.rect(3, 3, 13, 2, 'W'); p.ell(15, 1.5, 1.4, 1.4, 'W'); }
    p.set(7, 8, 'E'); p.set(11, 8, 'E');
    p.row(10, 8, o.arms === 'up' ? 'MPM' : 'M.M'); if (o.arms !== 'up') p.set(9, 11, 'M');
    return p.finish();
  }

  /* ---------- RATERO (capucha azul, antifaz rojo, costal con pollo) ---------- */
  function thief(frame, o) {
    o = Object.assign({ stunned: false }, o);
    const p = new PB(28, 36); p.ox = 2;
    const a = frame % 2;
    // costal a la espalda (izquierda) con pollo asomando
    p.ellSK(4.5, 17, 4.5, 5.5, 'G'); p.ell(4.5, 11, 2.4, 1.8, 'k'); p.set(3, 10, 'm'); p.set(5, 10, 'm');
    // piernas
    if (o.stunned) { p.rect(7, 24, 3, 7, 'b'); p.rect(13, 24, 3, 7, 'b'); p.rect(6, 31, 5, 2, 'X'); p.rect(13, 31, 5, 2, 'X'); }
    else {
      p.rect(7 + (a ? -1 : 1), 24, 3, 7, 'b'); p.rect(13 + (a ? 1 : -1), 24, 3, 7, 'b');
      p.rect(6 + (a ? -2 : 1), 31, 5, 2, 'X'); p.rect(13 + (a ? 2 : -1), 31, 6, 2, 'X');
    }
    // polera con capucha
    p.ellS(11.5, 19, 7, 6.5, 'B', (x, y) => y >= 14);
    p.rect(5, 18, 14, 6, 'B'); p.rect(5, 22, 14, 2, 'b');
    p.rect(10, 15, 1, 7, '3'); p.rect(13, 15, 1, 7, '3');
    p.rect(8, 19, 8, 2, 'b');
    // brazos
    if (o.stunned) { p.rectK(2, 9, 2, 8, 'B'); p.rectK(19, 9, 2, 8, 'B'); p.rect(2, 7, 2, 2, 'D'); p.rect(19, 7, 2, 2, 'D'); }
    else { p.rectK(18, 16 + a, 4, 3, 'B'); p.rect(22, 16 + a, 2, 3, 'D'); p.rectK(4, 16 - a, 3, 6, 'B'); }
    // cabeza con capucha
    p.ellSK(11.5, 9, 7, 7.5, 'B');
    p.ell(12.5, 10, 4.6, 5, 'D');
    // antifaz rojo con agujeros
    p.rect(7, 8, 11, 3, 'R'); p.rect(5, 8, 2, 2, 'R'); p.row(7, 8, 'rrrrrrrrr');
    if (o.stunned) { p.row(9, 9, 'X.X..X.X'); p.row(8, 10, 'X....X'); }
    else { p.row(9, 9, 'VE...VE'); }
    p.row(13, 11, 'ddd'); p.set(15, 12, 'd');
    p.row(2, 9, 'bbbbb');
    return p.finish();
  }

  /* ---------- ENEMIGOS ---------- */
  function dog(frame, o) {
    o = Object.assign({ c: 'U', hairless: false, happy: false }, o);
    const p = new PB(30, 20);
    const a = frame % 2 === 0 ? 1 : -1;
    const leg = (x, d, c) => { p.line(x, 12, x + d, 17, c); p.line(x + 1, 12, x + 1 + d, 17, c); };
    leg(7, a, o.c.toLowerCase()); leg(17, -a, o.c.toLowerCase());
    p.ellK(13, 10, 8, 4.4, o.c);
    leg(9, -a, o.c); leg(19, a, o.c);
    p.ellK(23, 6, 4.2, 3.6, o.c);
    p.rect(26, 6, 3, 3, o.c); p.set(28, 6, 'X');
    if (o.happy) { p.row(5, 22, 'E.E'); p.row(9, 26, 'PP'); } else { p.set(23, 5, 'E'); p.row(8, 25, 'WMW'); }
    p.row(1, 21, o.hairless ? 'WW' : o.c.toLowerCase() + o.c.toLowerCase()); p.row(2, 20, o.c.toLowerCase() + o.c.toLowerCase());
    if (o.hairless) { p.row(1, 23, 'WW'); p.row(2, 22, 'WWW'); }
    p.line(5, 8, 2, o.happy ? 2 : 4, o.c); p.line(4, 8, 1, o.happy ? 2 : 4, o.c);
    if (o.c === 'U') { p.ell(15, 9, 3, 2, 'W'); }
    return p.finish();
  }
  function mototaxi(frame) {
    const p = new PB(48, 34);
    p.rectK(10, 4, 30, 3, 'R');
    p.rect(11, 7, 2, 14, 'X'); p.rect(37, 7, 2, 14, 'X');
    p.rectK(9, 15, 31, 10, 'J'); p.rect(9, 19, 31, 2, 'W');
    p.rect(14, 8, 20, 6, 'Q'); p.rect(15, 9, 4, 1, 'W');
    p.ell(24, 13, 3, 3, 'D'); p.ell(24, 11, 3.2, 1.6, 'X');
    p.line(40, 16, 44, 9, 'G'); p.line(43, 9, 46, 9, 'X');
    p.rectK(40, 18, 5, 4, 'R'); p.set(45, 19, 'Z'); p.set(45, 20, 'Z');
    [[14, 27], [34, 27], [42, 27]].forEach(([x, y]) => { p.ellK(x, y, 4, 4, 'X'); p.ell(x, y, 1.5, 1.5, 'G'); });
    p.set(frame % 2 ? 13 : 15, 25, 'G');
    return p.finish();
  }
  function crab(frame) {
    const p = new PB(20, 14);
    const a = frame % 2;
    [[4, 8], [6, 9], [13, 9], [15, 8]].forEach(([x, y], i) => p.line(x, y, x + (i < 2 ? -2 : 2), y + 3 + (a ^ (i % 2)), 'r'));
    p.ellK(10, 8, 6, 3.4, 'R');
    p.ellK(3, 3 + a, 2, 1.8, 'R'); p.ellK(17, 3 + (1 - a), 2, 1.8, 'R');
    p.set(8, 3, 'E'); p.set(12, 3, 'E'); p.set(8, 4, 'R'); p.set(12, 4, 'R');
    p.row(9, 8, 'M.M');
    return p.finish();
  }
  function pelican(frame) {
    const p = new PB(34, 20);
    const up = frame % 2 === 0;
    p.ellK(14, 11, 8, 4, 'W');
    p.ellK(24, 7, 3.4, 3, 'W'); p.set(25, 6, 'E');
    p.rect(27, 8, 6, 1, 'O'); p.rect(27, 9, 5, 2, 'C');
    p.ell(9, 10, 3, 2, 'G');
    if (up) p.ellK(12, 4, 7, 2.4, 'G'); else p.ellK(12, 16, 7, 2.4, 'G');
    p.rect(4, 11, 3, 2, 'G');
    return p.finish();
  }
  function lizard(frame) {
    const p = new PB(26, 10);
    const a = frame % 2;
    p.line(1, 5, 7, 5, 'H'); p.set(0, 4, 'H');
    p.ellK(13, 5, 6, 2.2, 'H');
    p.ellK(21, 4, 3, 2, 'H'); p.set(22, 3, 'E');
    p.line(9, 7, 7, 9 - a, 'h'); p.line(16, 7, 18, 9 - (1 - a), 'h');
    p.row(5, 10, 'Z.Z.Z');
    return p.finish();
  }

  /* ---------- POLLO BENEFICIADO (entero, crudo) ---------- */
  function rawChicken() {
    const p = new PB(22, 16);
    p.ellK(10, 9.5, 7.5, 5, 'k');
    p.ell(8, 7.5, 4, 2, 'm'); p.row(13, 5, 'nnnnnnnnnn');
    p.ellK(16, 5, 2.2, 3.2, 'k'); p.ellK(12.5, 4.5, 2, 3, 'k');
    p.rect(16, 1, 2, 2, 'm'); p.rect(12, 1, 2, 2, 'm');
    p.ellK(3.5, 8.5, 2, 3, 'n');
    p.set(9, 9, 'm'); p.set(11, 10, 'm');
    return p.finish();
  }
  /* ---------- JABA AMARILLA CON POLLOS ---------- */
  function jaba(tipped) {
    const p = new PB(16, 16);
    // pollos asomando por arriba
    [[3, 2.5], [8, 2], [13, 2.5]].forEach(([x, y]) => { p.ell(x, y + 1, 2.6, 2.2, 'k'); p.set(x - 1, y, 'm'); });
    p.rect(0, 3, 16, 13, 'Y'); p.rect(0, 3, 16, 1, 'L'); p.rect(0, 15, 16, 1, '1');
    p.rect(0, 3, 1, 13, 'y'); p.rect(15, 3, 1, 13, 'y');
    [6, 10].forEach(y => { for (let x = 2; x < 14; x += 4) { p.rect(x, y, 3, 2, 'k'); p.set(x + 2, y + 1, 'n'); p.rect(x, y + 2, 3, 1, 'y'); } });
    p.rect(5, 13, 6, 1, 'y');
    return p;
  }

  /* ---------- COFRE ---------- */
  function chest(open) {
    const p = new PB(26, 22);
    if (open) {
      p.rectK(2, 1, 22, 6, 'T'); p.rect(2, 1, 22, 1, 'U'); p.rect(2, 5, 22, 1, 'Z');
      p.rect(4, 7, 18, 3, 'Q');
    } else {
      p.ellSK(13, 9, 11, 5, 'T', (x, y) => y <= 9); p.rect(2, 8, 22, 1, 'Z');
      for (let y = 4; y <= 8; y++) { p.set(7, y, 't'); p.set(19, y, 't'); }
    }
    p.rectK(2, 10, 22, 10, 'T');
    p.rect(2, 10, 22, 1, 'Z'); p.rect(2, 19, 22, 1, 'z');
    p.rect(7, 10, 1, 10, 'z'); p.rect(18, 10, 1, 10, 'z');
    p.rectK(11, 11, 4, 4, 'Z'); p.set(12, 13, 'X'); p.set(13, 13, 'X');
    p.rect(3, 15, 22, 1, 't');
    return p.finish();
  }

  /* ---------- ÍTEMS ---------- */
  function chickenPack() {
    const p = new PB(14, 12);
    p.rectK(1, 5, 12, 5, 'B'); p.rect(1, 7, 12, 1, 'C');
    p.ellK(6, 4, 3.6, 2.6, 'A'); p.rect(9, 2, 3, 2, 'W'); p.set(12, 1, 'W'); p.set(12, 4, 'W');
    p.set(5, 3, 'C');
    return p.finish();
  }
  function drumstick() {
    const p = new PB(12, 12);
    p.ellK(5, 5, 4, 3.4, 'A'); p.set(3, 3, 'C'); p.set(4, 3, 'C');
    p.line(7, 7, 9, 9, 'W'); p.line(8, 7, 10, 9, 'W'); p.rect(9, 9, 2, 2, 'W'); p.set(11, 9, 'W'); p.set(9, 11, 'W');
    return p.finish();
  }
  function egg(f) {
    const p = new PB(10, 12);
    p.ell(5, 6.5, 3.6, 4.6, 'Z');
    p.set(3, 4, 'W'); p.set(3, 5, 'L');
    if (f) p.set(6, 3, 'W');
    return p.finish();
  }
  function heart(full) {
    const p = new PB(11, 10);
    p.rows(0, 0, ['.KK...KK..', 'KRRK.KRRK.', 'KRWRKRRRRK', 'KRRRRRRRRK', '.KRRRRRRK.', '..KRRRRK..', '...KRRK...', '....KK....']);
    if (!full) for (let i = 0; i < p.d.length; i++) if (p.d[i] && p.d[i] !== 'K') p.d[i] = 'x';
    return p;
  }
  function bubble() {
    const p = new PB(18, 18);
    p.ell(9, 7.5, 8, 7, 'W'); p.rows(13, 5, ['WWW', '.WW', '..W']);
    p.finish({ shade: false });
    const d = rawChicken();
    for (let y = 0; y < 16; y++) for (let x = 0; x < 22; x++) { const c = d.get(x, y); if (c && x + -2 >= 0) p.put(x - 2, y, c); }
    return p;
  }

  /* ---------- TIENDA NORAVES AV. LARCO (meta) ---------- */
  function store() {
    const p = new PB(180, 124);
    p.rectK(2, 4, 176, 119, 'W');
    // ventanal superior de vidrio oscuro
    p.rectK(42, 8, 112, 28, 'b');
    for (let x = 42; x < 154; x += 19) p.rect(x, 8, 1, 28, 'x');
    p.rect(42, 21, 112, 1, 'x');
    for (let i = 0; i < 14; i++) { p.set(60 + i, 30 - i, 'q'); p.set(61 + i, 30 - i, 'q'); p.set(110 + i, 34 - i, 'q'); }
    // franja azul y letrero
    p.rect(2, 40, 176, 14, 'B'); p.rect(2, 40, 176, 1, '3'); p.rect(2, 53, 176, 1, 'b');
    p.rectK(46, 35, 88, 24, 'b'); p.rect(46, 35, 88, 1, 'B');
    p.text('AVICOLA', 54, 38, 'W', 1);
    p.logo(12, 50, 45, 'W');
    p.rect(2, 59, 176, 3, 'w'); p.rect(2, 62, 176, 1, '2');
    // cortinas superiores
    [[10, 52], [76, 54], [140, 36]].forEach(([x, w]) => { p.rect(x, 64, w, 7, 'G'); for (let y = 65; y < 71; y += 2) p.rect(x, y, w, 1, 'g'); });
    // mampara de vidrio (puerta de entrada)
    p.rectK(10, 72, 52, 51, 'Q');
    p.rect(35, 72, 2, 51, 'G'); p.rect(10, 72, 52, 1, 'G');
    p.rect(30, 94, 2, 8, 'G'); p.rect(40, 94, 2, 8, 'G');
    p.rect(46, 84, 2, 30, 'W'); p.rect(54, 84, 2, 30, 'W'); for (let y = 88; y < 114; y += 7) p.rect(46, y, 10, 1, 'W');
    p.rect(14, 76, 8, 2, 'W'); p.rect(14, 79, 3, 1, 'W');
    // columna con afiche de huevos
    p.rectK(64, 76, 10, 28, 'B'); p.rect(65, 80, 8, 6, 'C'); for (let y = 90; y < 102; y += 3) for (let x = 65; x < 73; x += 3) p.set(x, y, 'A');
    // vitrina con la ola azul y línea naranja
    p.rectK(78, 72, 52, 51, 'Q');
    p.rect(95, 72, 1, 51, 'G'); p.rect(112, 72, 1, 51, 'G');
    for (let x = 78; x < 130; x++) {
      const wy = Math.round(104 - (x - 78) * 0.32 + Math.sin((x - 78) / 8) * 2);
      p.rect(x, wy + 1, 1, 123 - wy - 1, 'B'); p.set(x, wy, 'A');
    }
    p.rect(78, 112, 52, 1, 'W'); p.rect(103, 112, 1, 11, 'W');
    p.rectK(98, 76, 14, 24, 'b'); p.rect(100, 80, 10, 12, 'C'); p.rect(101, 81, 8, 10, 'W');
    // cortina metálica cerrada
    p.rectK(140, 72, 36, 51, 'G'); for (let y = 74; y < 123; y += 3) p.rect(140, y, 36, 1, 'g');
    return p.finish();
  }

  /* ---------- FICHAS DE NIVEL (16x16) ---------- */
  function tile(kind) {
    const p = new PB(16, 16);
    if (kind === 'adoquin') {
      p.rect(0, 0, 16, 16, 'g'); p.rect(0, 0, 16, 2, 'G'); p.rect(0, 2, 16, 1, 'x');
      [[1, 4, 6], [8, 4, 7], [0, 9, 4], [5, 9, 6], [12, 9, 4], [2, 13, 6], [9, 13, 6]].forEach(([x, y, w]) => p.rect(x, y, w, 3, 'G'));
      return p;
    }
    if (kind === 'tierra') { p.rect(0, 0, 16, 16, 'x'); for (let i = 0; i < 10; i++) p.set((i * 7) % 16, (i * 5) % 16, 'X'); return p; }
    if (kind === 'adobe') {
      p.rect(0, 0, 16, 16, 'U'); p.rect(0, 0, 16, 2, 'L');
      [[0, 6], [0, 11]].forEach(([x, y]) => p.rect(x, y, 16, 1, 'u'));
      p.rect(7, 2, 1, 4, 'u'); p.rect(3, 7, 1, 4, 'u'); p.rect(12, 7, 1, 4, 'u'); p.rect(8, 12, 1, 4, 'u');
      return p;
    }
    if (kind === 'adobe2') { p.rect(0, 0, 16, 16, 'u'); p.rect(0, 5, 16, 1, 't'); p.rect(0, 11, 16, 1, 't'); p.rect(5, 0, 1, 5, 't'); p.rect(11, 6, 1, 5, 't'); return p; }
    if (kind === 'arena') {
      p.rect(0, 0, 16, 16, 'U'); p.rect(0, 0, 16, 1, 'L');
      [[3, 4], [10, 6], [6, 10], [13, 12], [1, 13], [8, 2]].forEach(([x, y]) => p.set(x, y, 'u')); return p;
    }
    if (kind === 'arena2') { p.rect(0, 0, 16, 16, 'u'); [[3, 4], [10, 9], [6, 13]].forEach(([x, y]) => p.set(x, y, 'U')); return p; }
    if (kind === 'balcon') {
      p.rect(0, 0, 16, 3, 'T'); p.rect(0, 0, 16, 1, 'C'); p.rect(0, 3, 16, 1, 't');
      for (let x = 1; x < 16; x += 3) p.rect(x, 4, 1, 7, 't');
      p.rect(0, 7, 16, 1, 't'); p.rect(0, 11, 16, 2, 'T'); p.rect(0, 13, 16, 1, 't');
      return p;
    }
    if (kind === 'muelle') {
      p.rect(0, 0, 16, 4, 'T'); p.rect(0, 0, 16, 1, 'U'); p.rect(7, 0, 1, 4, 't'); p.rect(0, 4, 16, 1, 't');
      p.rect(3, 5, 2, 11, 't'); p.rect(12, 5, 2, 11, 't');
      return p;
    }
    if (kind === 'friso') {
      p.rect(0, 0, 16, 4, 'U'); p.rect(0, 0, 16, 1, 'L'); p.rect(0, 4, 16, 1, 'u');
      p.row(6, 0, 'u...u...u...u...'); p.row(7, 0, '.u.u.u.u.u.u.u.u'); p.row(8, 0, '..u...u...u...u.');
      p.rect(0, 10, 16, 1, 'u');
      return p;
    }
    if (kind === 'caja') {
      p.rect(0, 0, 16, 16, 'B'); p.rect(0, 0, 16, 1, 'W'); p.rect(0, 15, 16, 1, 'b'); p.rect(15, 0, 1, 16, 'b');
      p.rect(0, 0, 1, 16, 'b'); p.rect(2, 7, 12, 2, 'C'); p.rect(2, 2, 12, 1, 'b'); p.rect(2, 12, 12, 1, 'b');
      return p;
    }
    if (kind === 'toldoB' || kind === 'toldoA') {
      const c = kind === 'toldoB' ? 'B' : 'A';
      p.rect(0, 0, 16, 2, 'G'); p.rect(0, 0, 16, 1, 'W');
      for (let x = 0; x < 16; x++) p.rect(x, 2, 1, 7, Math.floor(x / 4) % 2 ? 'W' : c);
      for (let x = 0; x < 16; x++) { const sc = (x % 4 === 1 || x % 4 === 2) ? 2 : 1; p.rect(x, 9, 1, sc, Math.floor(x / 4) % 2 ? 'w' : c.toLowerCase()); }
      return p;
    }
    if (kind === 'totora') {
      p.rect(0, 1, 16, 5, 'Z'); p.rect(0, 1, 16, 1, 'L'); p.rect(0, 6, 16, 2, 'z');
      for (let x = 2; x < 16; x += 4) p.rect(x, 1, 1, 7, 'c');
      return p;
    }
    return p;
  }

  root.SPR = { normanFront, normanSide, normanBack, parachute, sleigh, truck, person, thief, dog, mototaxi, crab, pelican, lizard,
    chickenPack, rawChicken, jaba, chest, drumstick, egg, heart, bubble, store, tile };
})(typeof window !== 'undefined' ? window : globalThis);
