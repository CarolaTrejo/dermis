/* DERMIS · Presentación de la defensa — diapositivas animadas, render determinista por tiempo */
(function () {
  const stage = document.getElementById('stage');
  const RENDER = /[?&]render=1/.test(location.search);
  if (RENDER) document.body.classList.add('render');
  const IMG = n => `presentacion-defensa/${n}.jpg`;
  const DVI = (window.DV && window.DV.ICON) || {};

  // ---------- helpers ----------
  const cl = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const P = (t, a, b) => cl((t - a) / (b - a));
  const E = x => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const EO = x => 1 - Math.pow(1 - x, 3);
  const EB = x => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
  const lerp = (a, b, p) => a + (b - a) * p;

  // ---------- íconos ----------
  const ic = (d, s = 24, sw = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = {
    eye: s => ic('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', s),
    route: s => ic('<circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="5" r="2.2"/><path d="M8.2 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.8"/>', s),
    checkC: s => ic('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9.5"/>', s),
    check: s => ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>', s, 2.6),
    x: s => ic('<path d="M7 7l10 10M17 7L7 17"/>', s, 2.4),
    video: s => ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5l5 2.5-5 2.5z"/>', s),
    eyeOff: s => ic('<path d="M3 3l18 18"/><path d="M10.6 6.1A9.9 9.9 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.8M6.4 7.4C3.8 9.1 2 12 2 12s3.6 6 10 6c1.6 0 3-.3 4.2-.8"/>', s),
    user: s => ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>', s),
    scan: s => ic('<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><circle cx="12" cy="11" r="3.2"/><path d="M7.5 17c1-1.8 2.6-2.6 4.5-2.6s3.5.8 4.5 2.6"/>', s),
    image: s => ic('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/>', s),
    list: s => ic('<path d="M9 7h11M9 12h11M9 17h11"/><circle cx="4.5" cy="7" r=".7" fill="currentColor"/><circle cx="4.5" cy="12" r=".7" fill="currentColor"/><circle cx="4.5" cy="17" r=".7" fill="currentColor"/>', s),
    guide: s => ic('<ellipse cx="12" cy="12" rx="8" ry="5" stroke-dasharray="2.5 2.5"/><circle cx="4" cy="12" r="1.2" fill="currentColor"/><circle cx="20" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="7" r="1.2" fill="currentColor"/>', s),
    next: s => ic('<path d="M5 12h14M13 6l6 6-6 6"/>', s),
    brush: s => ic('<path d="M14.5 4.5l5 5-7.5 7.5-5-5z"/><path d="M7 12c-2.5 0-4 1.8-4 4.5V20h3.5C9.2 20 11 18.5 11 16"/>', s),
    droplet: s => ic('<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>', s),
    lock: s => ic('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', s),
    sparkle: s => ic('<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>', s),
    target: s => ic('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>', s),
    palette: s => ic('<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.6-1-2.6 0-1 .8-1.7 1.9-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10" cy="7.3" r="1.2" fill="currentColor"/><circle cx="15" cy="7.5" r="1.2" fill="currentColor"/>', s),
    ok: s => (DVI.okEmoji ? DVI.okEmoji(s) : ''),
    palm: s => (DVI.palmEmoji ? DVI.palmEmoji(s) : '')
  };
  const VID = (n, len, vd, style = '') => `<video src="presentacion-defensa/${n}.mp4" data-len="${len}" data-vd="${vd}" muted playsinline preload="auto" style="width:100%;height:100%;object-fit:cover;display:block;${style}"></video>`;
  const LF = (T) => A('lift', T / .6, 'data-t="1.7"');
  const PT = (T, st = '') => `<div ${A('out', T / .6, 'data-t="1.1"')} style="position:absolute;inset:0;border-radius:inherit;box-shadow:0 8px 26px rgba(123,108,246,.24),0 0 14px rgba(123,108,246,.12);z-index:-2;pointer-events:none"></div><div ${A('fade', T / .6, 'data-t="1.1"')} style="position:absolute;inset:-1px;border-radius:inherit;background:linear-gradient(160deg,rgba(123,108,246,.62),rgba(123,108,246,.3));border:1px solid rgba(233,228,255,.85);box-shadow:0 0 0 5px rgba(185,174,250,.16),0 0 46px rgba(123,108,246,.6);z-index:-1;pointer-events:none;${st}"></div>`;
  const A = (a, d, extra) => `data-a="${a}" data-d="${d}"${extra ? ' ' + extra : ''}`;
  const crop = (img, size, x, y, extra = '') => `background:url('${IMG(img)}') ${x}px ${y}px / ${size}px auto no-repeat;${extra}`;

  // malla tipo escaneo facial (decorativa)
  function meshSVG(cx, cy, rx, ry, seed, op) {
    let s = 1 * seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const pts = [];
    for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
    for (let k = 0; k < 120; k++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * .92; pts.push([cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d]); }
    let lines = '';
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]); if (d < rx * .2) lines += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}"/>`; }
    return `<svg class="abs" style="left:0;top:0;opacity:${op}" width="1600" height="900" viewBox="0 0 1600 900"><g stroke="rgba(207,198,255,.5)" stroke-width=".8">${lines}</g><g fill="#E9E4FF">${pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2"/>`).join('')}</g></svg>`;
  }

  // ---------- tiempos (del speech) ----------
  const TIMES = [[0, 19.1], [19.1, 17.1], [36.2, 26.7], [62.9, 19.2], [82.1, 29.2], [111.3, 23.7], [135.0, 8.0], [143.0, 12.7], [155.7, 23.9], [179.6, 19.3], [198.9, 13.1], [212.0, 15.8], [227.8, 17.0], [244.8, 10.8], [255.6, 15.4], [271.0, 18.9], [289.9, 20.0], [309.9, 24.0], [333.9, 22.0], [355.9, 11.0]];
  const DUR = 366.9;

  // ---------- diapositivas (siguen el speech, bloque por bloque) ----------
  const K = (txt, top, d = .3, left = 120) => `<div class="abs k" ${A('up', d)} style="left:${left}px;top:${top}px">${txt}</div>`;
  const S = [];
  const qmark = s => `<span style="font-size:${s}px;font-weight:600;line-height:1">?</span>`;

  // 1 · Apertura
  S.push({ g: [[350, -260], [-120, 380]], chrome: false, html: `
  <div class="abs" ${A('fade', .2, 'data-t="2.6"')} style="left:0;top:0">${meshSVG(800, 430, 360, 310, 7, .28)}</div>
  <div class="abs" ${A('up', .3)} style="left:0;right:0;top:236px;display:flex;justify-content:center"><span class="chip" style="height:38px;font-size:16px;letter-spacing:.12em">PROYECTO DE TESIS</span></div>
  <div class="abs" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:132px;font-weight:500;letter-spacing:.42em;padding-left:.42em;line-height:1">${'DERMIS'.split('').map((c, i) => `<span ${A('up', .5 + i * .13)} style="display:inline-block">${c}</span>`).join('')}</div></div>
  <div class="abs" ${A('up', 1.5)} style="left:0;right:0;top:488px;text-align:center;font-size:31px;color:#E9E4FF">Asistencia al maquillaje con feedback en tiempo real</div>
  <div class="abs" ${A('scalex', 1.9)} style="left:740px;top:558px;width:120px;height:3px;border-radius:2px;background:linear-gradient(90deg,#7B6CF6,#CFC6FF)"></div>
  <div class="abs" ${A('up', 2.2)} style="left:0;right:0;top:592px;text-align:center;font-size:20px;color:rgba(255,255,255,.72)">Carola Trejo · Diseño Multimedia · Facultad de Artes, UNLP · 2026</div>` });

  // 3 · El problema
  const flow3 = [[I.image(30), 'Ve un maquillaje', 'en una foto o en redes'], [I.video(30), 'Busca un tutorial', 'y lo mira'], [I.brush(30), 'Lo intenta', 'frente al espejo'], [qmark(40), 'No se parece', 'y no sabe por qué']];
  S.push({ g: [[-150, -100], [800, -350]], html: `
  ${K('El problema', 150)}
  <div class="abs h1" ${A('up', .5)} style="left:120px;top:196px">Una situación muy común</div>
  <svg class="abs" style="left:0;top:0" width="1600" height="900"><line ${A('draw', 1.0, 'data-t="2.2"')} pathLength="1" stroke-dasharray="1 1" x1="250" y1="476" x2="1350" y2="476" stroke="rgba(207,198,255,.5)" stroke-width="2"/></svg>
  ${flow3.map((n, i) => `<div class="abs" ${A('pop', 1.0 + i * .45)} style="left:${250 + i * 366 - 130}px;top:420px;width:260px;display:flex;flex-direction:column;align-items:center;gap:18px">
     <span style="position:relative;isolation:isolate;width:112px;height:112px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#1A1428;border:1.5px solid rgba(255,255,255,.35)">${PT(2.6 + i * 2.2, 'background:#7B6CF6;inset:-1.5px')}${n[0]}</span>
     <span style="font-size:25px;font-weight:600;text-align:center">${n[1]}</span><span style="font-size:18px;color:rgba(255,255,255,.7);margin-top:-10px">${n[2]}</span></div>`).join('')}` });

  // 6 · Cómo se aprende hoy
  const bars = [['TikTok', 58], ['YouTube', 52]];
  S.push({ g: [[1000, 100], [-300, -300]], html: `
  ${K('Cómo se aprende hoy', 150)}
  <div class="abs h1" ${A('up', .5)} style="left:120px;top:196px">El aprendizaje está en las redes</div>
  <div class="abs" ${A('up', 1.1)} style="left:120px;top:330px;font-size:20px;color:rgba(255,255,255,.7)">Generación Z que busca contenido de belleza en…</div>
  ${bars.map((b, i) => `<div class="abs" ${A('up', 1.3 + i * .3)} style="left:120px;top:${384 + i * 100}px;display:flex;align-items:center;gap:24px">
     <span style="width:120px;font-size:25px">${b[0]}</span>
     <span style="position:relative;width:520px;height:58px;border-radius:29px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);overflow:hidden"><span ${A('bar', 1.5 + i * .3, `data-w="${b[1]}" data-t="1.4"`)} style="position:absolute;left:0;top:0;bottom:0;width:0;border-radius:29px;background:linear-gradient(90deg,#7B6CF6,#B9AEFA)"></span></span>
     <span style="font-size:34px;font-weight:600;width:90px"><span ${A('count', 1.5 + i * .3, `data-n="${b[1]}" data-suf="%" data-t="1.4"`)}>0%</span></span></div>`).join('')}
  <div class="abs card" ${A('right', 2.3)} style="left:980px;top:330px;width:500px;height:300px;padding:38px 40px">
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:26px"><span class="icc">${I.video(28)}</span><svg width="150" height="20" viewBox="0 0 150 20"><path ${A('draw', 2.7, 'data-t="1"')} pathLength="1" stroke-dasharray="1 1" d="M2 10H140M130 3l10 7-10 7" stroke="#CFC6FF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="icc" style="opacity:.45">${I.user(26)}</span></div>
    <div style="font-size:34px;font-weight:500">El video enseña,</div>
    <div style="font-size:34px;font-weight:500;color:#CFC6FF">pero no acompaña.</div></div>` });

  // 4 · Primer motivo
  S.push({ g: [[700, -250], [-250, 250]], html: `
  ${K('Primer motivo', 150)}
  <div class="abs h1" ${A('up', .5)} style="left:120px;top:196px;width:1100px">El tutorial está pensado <span class="lil">para otra cara.</span></div>
  <div class="abs card" ${A('left', 1.2)} style="isolation:isolate;left:120px;top:400px;width:420px;height:300px;padding:34px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">${PT(3.0)}<span class="icc" style="width:96px;height:96px">${I.user(46)}</span><div style="font-size:26px;font-weight:600">Quien enseña</div><div style="font-size:19px;color:rgba(255,255,255,.72)">aplica sobre su propio rostro</div></div>
  <div class="abs" ${A('pop', 1.8)} style="left:580px;top:500px;width:100px;height:100px;display:flex;align-items:center;justify-content:center;color:#CFC6FF">${I.next(54)}</div>
  <div class="abs card" ${A('right', 2.1)} style="isolation:isolate;left:720px;top:400px;width:420px;height:300px;padding:34px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">${PT(5.5)}<span class="icc" style="width:96px;height:96px">${I.user(46)}</span><div style="font-size:26px;font-weight:600">Quien mira</div><div style="font-size:19px">traslada todo a otro rostro, sin guía</div></div>
  <div class="abs" style="left:1190px;top:420px;display:flex;flex-direction:column;gap:14px">${['Otra forma de rostro', 'Otro tono', 'Otro subtono'].map((c, i) => `<span class="chip" ${A('left', 2.6 + i * .25)} ><span class="dot" style="background:${['#CFC6FF', '#FFC27A', '#F2A6B4'][i]}"></span>${c}</span>`).join('')}</div>` });

  // 5 · Segundo motivo
  const q5 = ['¿Es la cantidad correcta?', '¿Un lado quedó distinto del otro?', '¿Ya puedo pasar al siguiente paso?'];
  S.push({ g: [[900, -200], [-200, 400]], html: `
  ${K('Segundo motivo · el central', 140)}
  <div class="abs h1" ${A('up', .5)} style="left:120px;top:186px">Muestra, pero <span class="lil">no observa.</span></div>
  ${q5.map((c, i) => `<div class="abs card" ${A('up', 1.2 + i * .3)} style="left:${120 + i * 466}px;top:330px;width:430px;height:170px;padding:30px;display:flex;align-items:center;gap:20px"><span class="icc" style="width:60px;height:60px">${qmark(30)}</span><span style="font-size:24px;line-height:1.3">${c}</span></div>`).join('')}
  <div class="abs" ${A('up', 2.4)} style="left:120px;top:560px;font-size:46px;font-weight:500;letter-spacing:-.01em">Se aprende por imitación, <span class="lil">pero sin corrección.</span></div>` });

  // 9 · Lo que existe hoy
  const cols9 = [['Probadores virtuales', 'Muestran cómo quedaría.', 'No ayudan a aplicarlo'], ['Tutoriales', 'Explican qué hacer.', 'No saben si está bien'], ['Apps que evalúan una foto', 'Analizan el resultado.', 'Cuando ya es tarde para corregir']];
  S.push({ g: [[500, -400], [-200, 300]], html: `
  ${K('Lo que existe hoy', 130)}
  <div class="abs h2" ${A('up', .5)} style="left:120px;top:172px">Tres enfoques, <span class="lil">un mismo límite</span></div>
  ${cols9.map((c, i) => `<div class="abs card" ${A('up', 1.2 + i * .35)} style="left:${120 + i * 466}px;top:300px;width:430px;height:330px;padding:38px 36px;display:flex;flex-direction:column">
    <div style="font-size:30px;font-weight:600;line-height:1.15">${c[0]}</div>
    <div style="font-size:23px;line-height:1.35;margin-top:16px;color:rgba(255,255,255,.88)">${c[1]}</div>
    <div style="flex:1"></div><div style="height:1px;background:rgba(255,255,255,.2);margin-bottom:20px"></div>
    <div style="display:flex;align-items:center;gap:12px;font-size:19px"><span style="width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;background:rgba(255,255,255,.1);color:rgba(255,255,255,.75)">${I.x(16)}</span>${c[2]}</div></div>`).join('')}` });

  // 7 · Pregunta de partida
  S.push({ g: [[350, -150], [350, 300]], html: `
  <div class="abs" ${A('fade', .2, 'data-t="2"')} style="left:0;top:0">${meshSVG(800, 450, 520, 340, 5, .16)}</div>
  <div class="abs" ${A('up', .3)} style="left:0;right:0;top:250px;display:flex;justify-content:center"><span class="k">Pregunta de partida</span></div>
  <div class="abs" ${A('up', .6)} style="left:200px;right:200px;top:310px;text-align:center;font-size:64px;font-weight:500;line-height:1.15;letter-spacing:-.015em">¿Qué pasaría si el tutorial pudiera <span class="lil">ver</span> lo que la persona está haciendo?</div>` });

  // 8 · La propuesta
  const rows8 = [[I.image(26), 'Elegís un look de referencia'], [I.list(26), 'DERMIS lo convierte en pasos'], [I.scan(26), 'Adaptados a tu propio rostro']];
  S.push({ g: [[-250, -250], [950, 200]], html: `
  ${K('La propuesta', 160)}
  <div class="abs h1" ${A('up', .5)} style="left:120px;top:206px;width:620px;font-size:60px">DERMIS responde <span class="lil">esa pregunta.</span></div>
  ${rows8.map((r, i) => `<div class="abs" ${A('left', 1.3 + i * .3)} style="left:120px;top:${430 + i * 90}px;display:flex;align-items:center;gap:20px"><span class="icc" style="background:rgba(123,108,246,.35);border-color:rgba(233,228,255,.6)">${r[0]}</span><span style="font-size:26px">${r[1]}</span></div>`).join('')}
  <div class="abs frame" ${A('kb', .6)} style="left:800px;top:150px;width:680px;height:600px">${VID('v_prop', 14.5, .4, 'object-position:50% 50%')}</div>` });

  // 10 · Valor diferencial
  const tl = [['Antes', 'Te explican qué hacer', false], ['Durante', 'DERMIS verifica cada paso', true], ['Después', 'Se evalúa el resultado', false]];
  S.push({ g: [[-300, -300], [900, 300]], html: `
  ${K('Propuesta de valor', 130)}
  <div class="abs h2" ${A('up', .5)} style="left:120px;top:172px">Acompaña la ejecución, <span class="lil">no evalúa el final</span></div>
  <svg class="abs" style="left:0;top:0" width="1600" height="900"><line ${A('draw', 1.0, 'data-t="1.8"')} pathLength="1" stroke-dasharray="1 1" x1="330" y1="420" x2="1270" y2="420" stroke="rgba(207,198,255,.5)" stroke-width="2"/></svg>
  ${tl.map((c, i) => `<div class="abs" ${A('pop', 1.2 + i * .45)} style="left:${330 + i * 470 - 20}px;top:400px;width:40px;height:40px;border-radius:50%;background:#2A2140;border:2px solid rgba(255,255,255,.5);margin-left:40px;isolation:isolate">${PT(3.0 + i * 2.5, 'background:#7B6CF6;inset:-2px;box-shadow:0 0 0 8px rgba(185,174,250,.2),0 0 40px rgba(123,108,246,.8)')}</div>
    <div class="abs card" ${A('up', 1.4 + i * .45)} style="isolation:isolate;left:${330 + i * 470 - 170}px;top:470px;width:340px;height:170px;padding:28px;text-align:center">${PT(3.0 + i * 2.5)}<div style="font-size:${c[2] ? 34 : 28}px;font-weight:600">${c[0]}</div><div style="font-size:20px;margin-top:10px;color:rgba(255,255,255,.88)">${c[1]}</div></div>`).join('')}` });

  // 21 · Público
  const per = [['Quien recién empieza', 'y necesita una guía desde cero'], ['Quien sabe lo básico', 'pero no logra que el look le salga en su rostro'], ['Quien se prepara para un evento', 'sin tener a alguien que la ayude']];
  S.push({ g: [[900, -350], [-300, 150]], html: `
  ${K('Público', 140)}
  <div class="abs h1" ${A('up', .5)} style="left:120px;top:186px;width:980px;font-size:58px">Personas jóvenes que <span class="lil">aprenden con videos</span></div>
  <div class="abs" ${A('scale', .8)} style="left:1170px;top:116px;width:300px;height:300px;border-radius:50%;border:2px solid rgba(255,255,255,.7);box-shadow:0 0 0 8px rgba(185,174,250,.14),0 0 60px rgba(123,108,246,.5);overflow:hidden">${VID('v_avatar', 23.5, .5, 'transform:scale(1.55);transform-origin:50% 40%')}</div>
  ${per.map((c, i) => `<div class="abs" ${A('up', 1.6 + i * .3)} style="left:${120 + i * 466}px;top:440px;width:430px;height:230px"><div class="card" ${LF(3.2 + i * 3)} style="width:100%;height:100%;box-sizing:border-box;padding:34px 32px"><span class="icc" style="width:50px;height:50px">${I.user(24)}</span><div style="font-size:26px;font-weight:600;margin-top:22px">${c[0]}</div><div style="font-size:19px;line-height:1.4;margin-top:8px;color:rgba(255,255,255,.88)">${c[1]}</div></div></div>`).join('')}` });

  // 20 · Contexto de uso
  S.push({ g: [[-200, -200], [800, 100]], html: `
  ${K('Contexto de uso', 130)}
  <div class="abs h2" ${A('up', .5)} style="left:120px;top:172px">En el hogar, <span class="lil">en dos formatos</span></div>
  <div class="abs" ${A('up', 1.0)} style="left:180px;top:276px;width:640px;height:420px">
    <div style="position:absolute;left:0;top:0;width:640px;height:370px;border-radius:34px;border:12px solid rgba(240,234,255,.14);box-shadow:0 0 0 1.5px rgba(255,255,255,.45),0 0 60px rgba(123,108,246,.4);overflow:hidden;background:#1a1426">${VID('v_mirror', 16.0, .7)}</div>
    <div style="position:absolute;left:303px;top:370px;width:34px;height:36px;background:linear-gradient(#3A3050,#241C34)"></div>
    <div style="position:absolute;left:210px;top:404px;width:220px;height:16px;border-radius:8px;background:linear-gradient(#4A3F64,#2A2140)"></div></div>
  <div class="abs" ${A('up', 1.3)} style="left:180px;top:718px;width:640px;text-align:center"><div style="font-size:28px;font-weight:600">Espejo inteligente</div><div style="font-size:19px;color:rgba(255,255,255,.72);margin-top:4px">Para el tocador · cámara e iluminación controlada</div></div>
  <div class="abs" ${A('up', 1.6)} style="left:1030px;top:256px;width:230px;height:450px;border-radius:42px;border:9px solid #2B2340;box-shadow:0 0 0 1.5px rgba(255,255,255,.4),0 0 60px rgba(123,108,246,.35);overflow:hidden;background:#1a1426">
    ${VID('v_phone', 12.8, 1.0, 'object-position:50% 40%')}
    <div style="position:absolute;left:78px;top:8px;width:56px;height:16px;border-radius:8px;background:#0B0812"></div></div>
  <div class="abs" ${A('up', 1.9)} style="left:955px;top:718px;width:380px;text-align:center"><div style="font-size:28px;font-weight:600">App móvil</div><div style="font-size:19px;color:rgba(255,255,255,.72);margin-top:4px">Su versión más accesible</div></div>` });

  // 12 · Maquillaje: tutorial personalizado
  const rows12 = [[I.palette(26), 'Qué producto'], [I.target(26), 'En qué zona'], [I.brush(26), 'Con qué técnica']];
  S.push({ g: [[900, -300], [-200, 300]], html: `
  ${K('Módulo 1 · Maquillaje', 170)}
  <div class="abs h2" ${A('up', .5)} style="left:120px;top:214px;width:560px">Tu referencia, convertida en pasos</div>
  ${rows12.map((r, i) => `<div class="abs" ${A('left', 1.3 + i * .3)} style="left:120px;top:${420 + i * 80}px;display:flex;align-items:center;gap:18px"><span class="icc">${r[0]}</span><span style="font-size:27px">${r[1]}</span></div>`).join('')}
  <div class="abs" ${A('up', 2.4)} style="left:120px;top:684px"><span class="chip" style="font-size:17px;height:42px">${I.guide(20)} Guías dibujadas sobre tu rostro</span></div>
  <div class="abs frame" ${A('kb', .6)} style="left:740px;top:150px;width:740px;height:600px">${VID('v_tut', 22.3, .4, 'object-position:50% 50%')}</div>` });

  // 13 · Maquillaje: feedback
  S.push({ g: [[300, -350], [600, 350]], html: `
  ${K('Módulo 1 · Feedback en tiempo real', 120)}
  <div class="abs h2" ${A('up', .45)} style="left:120px;top:160px">Señala la zona exacta</div>
  <div class="abs p" ${A('up', .8)} style="left:120px;top:232px">Cuando se corrige, el paso queda listo y se habilita el siguiente.</div>
  <div class="abs frame" ${A('scale', 1.2)} style="left:120px;top:300px;width:640px;height:400px">${VID('v_falta', 18.1, .7, 'object-position:35% 50%')}</div>
  <div class="abs frame" ${A('scale', 2.0)} style="left:840px;top:300px;width:640px;height:400px">${VID('v_listo', 18.0, 1.2, 'object-position:45% 50%')}</div>
  <div class="abs" ${A('pop', 1.8)} style="left:768px;top:470px;width:64px;height:64px;border-radius:50%;background:#7B6CF6;display:flex;align-items:center;justify-content:center;box-shadow:0 0 30px rgba(123,108,246,.8)">${I.next(28)}</div>
  <div class="abs" ${A('up', 1.6)} style="left:120px;top:722px"><span class="chip" style="border-color:#FFC27A"><span class="dot" style="background:#FFC27A"></span>Falta producto</span></div>
  <div class="abs" ${A('up', 2.4)} style="left:840px;top:722px;display:flex;gap:12px;align-items:center"><span class="chip"><span class="dot" style="background:#fff"></span>Listo</span><span style="font-size:18px;color:rgba(255,255,255,.7)">Se habilita el siguiente paso</span></div>` });

  // 14 · Maquillaje: gestos
  S.push({ g: [[-250, -250], [950, 200]], html: `
  ${K('Módulo 1 · Navegación por gestos', 170)}
  <div class="abs h2" ${A('up', .5)} style="left:120px;top:214px;width:620px">Manos ocupadas, <span class="lil">interfaz sin contacto.</span></div>
  <div class="abs card" ${A('left', 1.2)} style="isolation:isolate;left:120px;top:440px;width:600px;height:120px;padding:0 30px;display:flex;align-items:center;gap:24px;border-radius:24px">${PT(1.8)}<span class="icc" style="width:76px;height:76px">${I.ok(54)}</span><div><div style="font-size:30px;font-weight:600">OK</div><div style="font-size:20px;color:rgba(255,255,255,.75)">Siguiente paso</div></div></div>
  <div class="abs card" ${A('left', 1.5)} style="isolation:isolate;left:120px;top:584px;width:600px;height:120px;padding:0 30px;display:flex;align-items:center;gap:24px;border-radius:24px">${PT(7.0)}<span class="icc" style="width:76px;height:76px">${I.palm(54)}</span><div><div style="font-size:30px;font-weight:600">Palma abierta</div><div style="font-size:20px;color:rgba(255,255,255,.75)">Paso anterior</div></div></div>
  <div class="abs frame" ${A('kb', .5)} style="left:790px;top:150px;width:690px;height:600px">${VID('v_ok', 17.7, .4, 'object-position:56% 50%')}</div>` });

  // 15 · Cejas: estilos
  const st15 = ['Rectas', 'Arqueadas', 'Redondeadas', 'Pobladas'];
  S.push({ g: [[-300, -300], [900, 300]], html: `
  ${K('Módulo 2 · Diseño de cejas', 160)}
  <div class="abs h2" ${A('up', .5)} style="left:120px;top:204px;width:560px">Estilos según tu rostro</div>
  <div class="abs" ${A('up', 1.0)} style="left:120px;top:330px;font-size:19px;color:rgba(255,255,255,.7)">Estilos compatibles</div>
  <div class="abs" style="left:120px;top:370px;width:560px;display:flex;flex-wrap:wrap;gap:12px">${st15.map((c, i) => `<span class="chip" ${A('up', 1.2 + i * .2)}>${c}</span>`).join('')}</div>
  <div class="abs" ${A('up', 2.2)} style="left:120px;top:520px;font-size:19px;color:rgba(255,255,255,.7)">Tono sugerido</div>
  <div class="abs" ${A('up', 2.4)} style="left:120px;top:560px;display:flex;gap:14px">${['#6B4A33', '#8E6A4E', '#4B3427'].map((c, j) => `<span style="width:52px;height:52px;border-radius:50%;background:${c};border:2px solid ${j === 0 ? '#fff' : 'rgba(255,255,255,.3)'};box-shadow:${j === 0 ? '0 0 14px rgba(255,255,255,.6)' : 'none'}"></span>`).join('')}</div>
  <div class="abs frame" ${A('kb', .5)} style="left:740px;top:150px;width:740px;height:600px">${VID('v_cej1', 16.5, .4, 'object-position:50% 50%')}</div>` });

  // 16 · Cejas: cuatro pasos
  const bsteps = [['Depilación', 'Lo que queda fuera de la forma'], ['Relleno', 'Espacios vacíos, tono sugerido'], ['Fijación', 'Peinar y fijar la forma'], ['Toque final', 'Definir y revisar el resultado']];
  S.push({ g: [[800, -350], [-250, 250]], html: `
  ${K('Módulo 2 · Diseño de cejas', 130)}
  <div class="abs h2" ${A('up', .5)} style="left:120px;top:172px">Cuatro pasos, <span class="lil">guiados sobre el rostro</span></div>
  <div class="abs frame" ${A('kb', .7)} style="left:120px;top:282px;width:760px;height:470px">${VID('v_cej2', 19.5, .5, 'object-position:50% 50%')}</div>
  ${bsteps.map((b, i) => `<div class="abs" ${A('left', 1.3 + i * .3)} style="left:930px;top:${300 + i * 92}px;display:flex;align-items:center;gap:18px"><span style="position:relative;isolation:isolate;width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center;font-size:21px;font-weight:600">${PT(2.2 + i * 2.6, 'background:#7B6CF6')}${i + 1}</span><div><div style="font-size:27px;font-weight:600">${b[0]}</div><div style="font-size:18px;color:rgba(255,255,255,.7)">${b[1]}</div></div></div>`).join('')}
  <div class="abs" ${A('up', 2.6)} style="left:930px;top:690px;font-size:19px;color:rgba(255,255,255,.8);width:550px">Accesible incluso para quien nunca diseñó sus cejas.</div>` });

  // 17 · Recomendación por outfit
  const of = [[I.image(26), 'Foto del outfit'], [I.palette(26), 'Colores clave'], [I.sparkle(26), 'Looks que armonizan']];
  S.push({ g: [[-200, -200], [800, 100]], html: `
  ${K('Módulo 3 · Recomendación por outfit', 160)}
  <div class="abs h2" ${A('up', .5)} style="left:120px;top:204px;width:600px">Un maquillaje que acompaña tu ropa</div>
  ${of.map((r, i) => `<div class="abs" ${A('left', 1.2 + i * .3)} style="left:120px;top:${400 + i * 84}px;display:flex;align-items:center;gap:18px"><span class="icc" style="background:rgba(123,108,246,.35);border-color:rgba(233,228,255,.6)">${r[0]}</span><span style="font-size:26px">${r[1]}</span>${i === 1 ? `<span style="display:flex;gap:8px;margin-left:8px">${['#7A4E33', '#7FA0C8', '#F2EFEA', '#C9A27E'].map(c => `<span style="width:26px;height:26px;border-radius:50%;background:${c};border:1px solid rgba(255,255,255,.4)"></span>`).join('')}</span>` : ''}</div>`).join('')}
  <div class="abs frame" ${A('kb', .6)} style="left:740px;top:170px;width:740px;height:560px">${VID('v_outfit', 19.3, .4, 'object-position:50% 50%')}</div>` });

  // 18 · Módulos complementarios
  const mods = [
    ['Mi colección', 'Registra tus productos y prioriza usarlos.', VID('v_col', 14.2, .9, 'object-position:50% 50%')],
    ['Looks guardados', 'Cada look con su referencia y su fecha.', VID('v_looks', 14.17, 1.1, 'object-position:50% 50%')],
    ['Cuidado post-maquillaje', 'Rutinas simples de limpieza e hidratación.', VID('v_cui', 14.7, 1.3, 'object-position:50% 50%')]];
  S.push({ g: [[900, -350], [-300, 150]], html: `
  ${K('Módulos complementarios', 130)}
  <div class="abs h2" ${A('up', .5)} style="left:120px;top:172px">La experiencia se completa</div>
  ${mods.map((m, i) => `<div class="abs card" ${A('up', 1.0 + i * .3)} style="left:${120 + i * 466}px;top:288px;width:430px;height:450px;padding:14px">
     <div style="height:270px;border-radius:20px;overflow:hidden;background:#1a1426">${m[2]}</div>
     <div style="font-size:27px;font-weight:600;margin:22px 12px 0">${m[0]}</div>
     <div style="font-size:19px;line-height:1.4;margin:10px 12px 0;color:rgba(255,255,255,.78)">${m[1]}</div></div>`).join('')}` });

  // 21 · Cierre
  const cl21 = [[I.eye(26), 'Observa'], [I.checkC(26), 'Responde'], [I.route(26), 'Guía']];
  S.push({ g: [[350, -150], [350, 300]], chrome: false, html: `
  <div class="abs" ${A('fade', .2, 'data-t="2.4"')} style="left:0;top:0">${meshSVG(800, 450, 520, 360, 11, .16)}</div>
  <div class="abs" ${A('up', .3)} style="left:0;right:0;top:160px;display:flex;justify-content:center"><span class="k">Para cerrar</span></div>
  <div class="abs" ${A('up', .6)} style="left:0;right:0;top:214px;text-align:center;font-size:60px;font-weight:500;line-height:1.15;letter-spacing:-.015em">Un tutorial que te acompaña<br><span class="lil">en cada paso.</span></div>
  <div class="abs" style="left:0;right:0;top:418px;display:flex;justify-content:center;gap:18px">${cl21.map((c, i) => `<span ${A('pop', 1.5 + i * .3)} style="display:inline-flex"><span class="chip" ${LF(3.0 + i * 2)} style="height:56px;font-size:23px;padding:0 26px;gap:12px">${c[0]}${c[1]}</span></span>`).join('')}</div>
  <div class="abs" style="left:0;right:0;top:540px;display:flex;justify-content:center;align-items:center;gap:18px">
    <span class="chip" ${A('pop', 15.5)} style="height:56px;font-size:23px;padding:0 28px;background:#7B6CF6;border-color:rgba(233,228,255,.9);box-shadow:0 0 30px rgba(123,108,246,.6)">Un proceso de aprendizaje</span></div>
  <div class="abs" ${A('up', 17.5)} style="left:0;right:0;top:668px;text-align:center;font-size:26px;color:#E9E4FF">Cada sesión, una oportunidad de <span class="lil">aprender mientras se hace.</span></div>` });

  // 22 · Muchas gracias (mosaico de videos)
  S.push({ g: [[350, -150], [350, 300]], chrome: false, html: `
  <div class="abs" style="left:0;top:0;width:1600px;height:900px;overflow:hidden">${VID('v_collage', 12.0, 0)}</div>
  ${Array.from({ length: 12 }, (_, k) => { const o = [0, 5, 2, 7, 10, 1, 8, 3, 6, 11, 4, 9][k]; return `<div class="abs" ${A('out', .1 + o * .3, 'data-t=".9"')} style="left:${(k % 4) * 400}px;top:${Math.floor(k / 4) * 300}px;width:401px;height:301px;background:#0E0A18"></div>`; }).join('')}
  <div class="abs" style="left:0;top:0;width:1600px;height:900px;pointer-events:none;background:repeating-linear-gradient(90deg,transparent 0 397px,#0E0A18 397px 400px),repeating-linear-gradient(0deg,transparent 0 297px,#0E0A18 297px 300px)"></div>
  <div class="abs" ${A('fade', 4.4, 'data-t="2"')} style="left:0;top:0;width:1600px;height:900px;background:radial-gradient(70% 70% at 50% 50%,rgba(74,52,170,.62) 0%,rgba(40,26,96,.74) 60%,rgba(16,10,34,.86) 100%)"></div>
  <div class="abs" style="left:0;right:0;top:300px;text-align:center"><div style="font-size:132px;font-weight:500;letter-spacing:.42em;padding-left:.42em;line-height:1;text-shadow:0 4px 40px rgba(20,10,50,.6)">${'DERMIS'.split('').map((c, i) => `<span ${A('up', 5.2 + i * .13)} style="display:inline-block">${c}</span>`).join('')}</div></div>
  <div class="abs" ${A('up', 6.4)} style="left:0;right:0;top:462px;text-align:center;font-size:44px;font-weight:500;color:#F3F0FF;text-shadow:0 2px 24px rgba(20,10,50,.6)">Muchas gracias</div>
  <div class="abs" ${A('scalex', 6.9)} style="left:740px;top:548px;width:120px;height:3px;border-radius:2px;background:linear-gradient(90deg,#B9AEFA,#fff)"></div>
  <div class="abs" ${A('up', 7.3)} style="left:0;right:0;top:584px;text-align:center;font-size:24px;color:rgba(255,255,255,.9);text-shadow:0 2px 18px rgba(20,10,50,.7)">Carola Trejo · Diseño Multimedia · Facultad de Artes · 2026</div>` });


  // ---------- construcción ----------
  stage.innerHTML = `<div id="bg"></div><div class="glow" id="g1"></div><div class="glow" id="g2"></div><div id="grain"></div><div id="slides"></div>
  <div class="abs" id="logo">DERMIS</div><div class="abs" id="count">01 / 18</div><div class="abs" id="prog">${S.map(() => '<span></span>').join('')}</div><div class="abs" id="foot">Defensa de tesis · Carola Trejo</div>`;
  const slidesEl = stage.querySelector('#slides');
  const g1 = stage.querySelector('#g1'), g2 = stage.querySelector('#g2');
  const logo = stage.querySelector('#logo'), count = stage.querySelector('#count'), foot = stage.querySelector('#foot');
  const progSegs = Array.from(stage.querySelectorAll('#prog span')), prog = stage.querySelector('#prog');
  S.forEach((s, i) => {
    s.start = TIMES[i][0]; s.end = i < S.length - 1 ? TIMES[i + 1][0] : DUR;
    const el = document.createElement('div'); el.className = 'slide'; el.innerHTML = s.html; slidesEl.appendChild(el); s.el = el;
    s.anims = Array.from(el.querySelectorAll('[data-a]')).map(e => {
      const a = e.dataset.a, d = +e.dataset.d * .6, dur = (e.dataset.t ? +e.dataset.t : (a === 'kb' ? 5 : a === 'pop' ? .7 : .85)) * .72;
      return { e, a, d, dur, n: +e.dataset.n || 0, suf: e.dataset.suf || '', sep: !!e.dataset.sep, w: +e.dataset.w || 0 };
    });
    s.animEnd = Math.max(1, ...s.anims.map(x => x.d + x.dur));
    s.vids = Array.from(el.querySelectorAll('video')).map(v => ({ v, len: +v.dataset.len, vd: +v.dataset.vd }));
    if (!RENDER) s.vids.forEach(o => { o.v.loop = true; o.v.addEventListener('ended', () => { try { o.v.currentTime = 0; } catch (e) { } o.v.play().catch(() => { }); }); });
    if (s.vids.length) s.animEnd = 1e9;
  });
  window.PRES = { DUR, slides: S.map(s => ({ start: s.start, end: s.end, animEnd: s.animEnd })) };

  const fmtN = (v, sep) => { const r = Math.round(v); return sep ? r.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(r); };
  function applyAnim(x, lt) {
    const raw = P(lt, x.d, x.d + x.dur), p = E(raw), e = x.e;
    let o = p, tr = '';
    switch (x.a) {
      case 'up': tr = `translateY(${(26 * (1 - EO(raw))).toFixed(2)}px)`; break;
      case 'left': tr = `translateX(${(-30 * (1 - EO(raw))).toFixed(2)}px)`; break;
      case 'right': tr = `translateX(${(30 * (1 - EO(raw))).toFixed(2)}px)`; break;
      case 'scale': tr = `scale(${(.94 + .06 * EO(raw)).toFixed(4)})`; break;
      case 'pop': tr = `scale(${(.5 + .5 * EB(raw)).toFixed(4)})`; o = P(lt, x.d, x.d + .25); break;
      case 'scalex': tr = `scaleX(${EO(raw).toFixed(4)})`; o = 1 * (raw > 0); break;
      case 'kb': o = E(P(lt, x.d, x.d + .9)); { const im = e.querySelector('img,video'); const v = `scale(${(1.07 - .07 * EO(raw)).toFixed(4)})`; if (im && im._tr !== v) { im.style.transform = v; im._tr = v; } } tr = `translateY(${(18 * (1 - EO(P(lt, x.d, x.d + 1)))).toFixed(2)}px)`; break;
      case 'bar': o = 1; e.style.width = (x.w * EO(raw)).toFixed(2) + '%'; break;
      case 'count': o = 1; { const s = fmtN(x.n * EO(raw), x.sep) + x.suf; if (e._t !== s) { e.textContent = s; e._t = s; } } break;
      case 'draw': o = 1; e.setAttribute('stroke-dashoffset', (1 - p).toFixed(4)); break;
      case 'fade': break;
      case 'out': o = 1 - p; break;
      case 'lift': { o = 1; const b = Math.sin(Math.PI * raw); tr = `translateY(${(-16 * b).toFixed(2)}px)`; const sa = .16 + .38 * b + .14 * raw; const bs = `inset 0 1px 0 rgba(255,255,255,.12),0 ${(10 + 16 * b).toFixed(1)}px ${(30 + 24 * b).toFixed(1)}px rgba(123,108,246,${sa.toFixed(3)})`; if (e._bs !== bs) { e.style.boxShadow = bs; e._bs = bs; e.style.borderColor = `rgba(207,198,255,${(.2 + .32 * raw).toFixed(3)})`; } } break;
    }
    const oo = Math.round(o * 1000) / 1000;
    if (e._o !== oo) { e.style.opacity = oo; e._o = oo; }
    if (tr && e._tr2 !== tr) { e.style.transform = tr; e._tr2 = tr; }
  }

  function idxAt(t) { let i = 0; for (let k = 0; k < S.length; k++) if (t >= S[k].start) i = k; return i; }
  let lastIdx = -1;
  function render(t) {
    t = cl(t, 0, DUR);
    const i = idxAt(t), s = S[i];
    if (i !== lastIdx) { S.forEach((x, k) => { if (k !== i) { x.el.style.visibility = 'hidden'; x.el.style.opacity = 0; x.el._o = 0; } }); lastIdx = i; }
    const lt = t - s.start;
    const out = i < S.length - 1 ? E(P(t, s.end - .4, s.end)) : 0;
    const so = Math.round((1 - out) * 1000) / 1000;
    s.el.style.visibility = 'visible'; if (s.el._o !== so) { s.el.style.opacity = so; s.el._o = so; }
    s.el.style.transform = out > 0 ? `translateY(${(-12 * out).toFixed(2)}px)` : '';
    s.anims.forEach(x => applyAnim(x, lt));
    // fondo: luces que se desplazan entre diapositivas
    const prev = S[Math.max(0, i - 1)], gp = i === 0 ? 1 : E(P(t, s.start - .3, s.start + 1.6));
    const gx = k => lerp(prev.g[k][0], s.g[k][0], gp), gy = k => lerp(prev.g[k][1], s.g[k][1], gp);
    g1.style.transform = `translate(${gx(0).toFixed(1)}px,${gy(0).toFixed(1)}px)`;
    g2.style.transform = `translate(${gx(1).toFixed(1)}px,${gy(1).toFixed(1)}px)`;
    // cromo
    const showC = s.chrome !== false;
    const cA = showC ? Math.min(E(P(lt, .1, .7)), 1 - out) : 0;
    [logo, count, prog, foot].forEach(e => { e.style.opacity = cA; });
    const cs = String(i + 1).padStart(2, '0') + ' / ' + S.length;
    if (count._t !== cs) { count.textContent = cs; count._t = cs; }
    progSegs.forEach((p, k) => { const b = k < i ? '#B9AEFA' : k === i ? '#FFFFFF' : 'rgba(255,255,255,.22)'; if (p._b !== b) { p.style.background = b; p._b = b; } });
    // videos reales: avanzan con la diapositiva y se repiten en loop
    S.forEach((x, k) => x.vids && x.vids.forEach(o => {
      if (k !== i) { if (!o.v.paused) o.v.pause(); return; }
      const target = lt < o.vd ? 0 : (lt - o.vd) % (o.len - .1);
      if (RENDER) { o.target = target; return; }
      // en reproducción el video corre en loop por su cuenta (también mientras la diapositiva espera en modo manual)
      if (!o.v.loop) o.v.loop = true;
      const run = playing && lt >= o.vd;
      if (run) {
        if (o.v.paused) { try { o.v.currentTime = target; } catch (e) { } o.v.play().catch(() => { }); }
        else if (window.__dermisSeek) { try { o.v.currentTime = target; } catch (e) { } }
        else {
          // vigilancia: si el video se trabó (no avanza), lo destraba y lo vuelve a reproducir
          const ct = o.v.currentTime, now = performance.now();
          if (o._ct !== ct) { o._ct = ct; o._t = now; }
          else if (now - (o._t || now) > 900) { const d = o.v.duration || o.len; try { o.v.currentTime = ct >= d - .25 ? 0 : ct + .05; } catch (e) { } o.v.play().catch(() => { }); o._t = now; }
        }
      }
      else { if (!o.v.paused) o.v.pause(); if (Math.abs(o.v.currentTime - target) > .05) { try { o.v.currentTime = target; } catch (e) { } } }
    }));
  }

  // ---------- encuadre ----------
  let stageScale = 1;
  function fit() {
    const w = window.innerWidth, h = window.innerHeight;
    stageScale = Math.min(w / 1600, h / 900);
    stage.style.transform = `translate(${(w - 1600 * stageScale) / 2}px,${(h - 900 * stageScale) / 2}px) scale(${stageScale})`;
  }
  window.addEventListener('resize', () => { fit(); render(T); });
  fit();

  // ---------- reproductor ----------
  let T = 0, playing = false, last = 0, manual = true, holdAt = null;
  const music = document.getElementById('music');
  const $ = id => document.getElementById(id);
  const pp = $('pp'), scrub = $('scrub'), tm = $('tm'), vol = $('vol'), modeB = $('mode');
  scrub.max = DUR;
  const fmt = v => Math.floor(v / 60) + ':' + String(Math.floor(v % 60)).padStart(2, '0');
  function ui() { pp.textContent = playing ? '❚❚' : '▶'; scrub.value = T; tm.textContent = fmt(T) + ' / ' + fmt(DUR); modeB.textContent = manual ? 'Avance: manual' : 'Avance: auto'; modeB.classList.toggle('on', manual); }
  function syncMusic() { if (music && music.readyState > 0) { try { music.currentTime = T % (music.duration || 1e9); } catch (e) { } } }
  function setT(v, keepPlaying) { T = cl(v, 0, DUR); holdAt = null; window.__dermisSeek = true; render(T); window.__dermisSeek = false; ui(); syncMusic(); }
  function play() {
    if (T >= DUR - .05) setT(0);
    playing = true; last = performance.now(); $('startHint').style.display = 'none';
    if (music) { music.volume = +vol.value; syncMusic(); music.play().catch(() => { }); }
    requestAnimationFrame(loop); ui();
  }
  function pause() { playing = false; if (music) music.pause(); ui(); }
  function loop(now) {
    if (!playing) return;
    T += (now - last) / 1000; last = now;
    if (manual) { const s = S[idxAt(T)]; const stop = s.end - .45; if (T >= stop && idxAt(T) < S.length - 1) { T = stop; render(T); ui(); requestAnimationFrame(loop); return; } }
    if (T >= DUR) { T = DUR; render(T); pause(); return; }
    render(T); ui(); requestAnimationFrame(loop);
  }
  function go(d) { const i = cl(idxAt(T) + d, 0, S.length - 1); setT(S[i].start + .001); if (!playing) play(); }
  pp.onclick = () => (playing ? pause() : play());
  $('prev').onclick = () => go(-1); $('next').onclick = () => go(1);
  modeB.onclick = () => { manual = !manual; ui(); };
  $('startHint').onclick = play;
  scrub.oninput = () => setT(+scrub.value);
  vol.oninput = () => { if (music) music.volume = +vol.value; };
  $('fs').onclick = () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => { }); else document.exitFullscreen(); };
  document.addEventListener('keydown', e => {
    if (e.code === 'Space') { e.preventDefault(); playing ? pause() : play(); }
    else if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1); }
    else if (e.key === 'f' || e.key === 'F') $('fs').click();
    else if (e.key === 'm' || e.key === 'M') modeB.click();
  });
  let idleT = 0;
  const wake = () => { document.body.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => { if (playing) document.body.classList.add('idle'); }, 2500); };
  document.addEventListener('mousemove', wake); wake();

  window.renderAt = async t => {
    render(t);
    const s = S[idxAt(cl(t, 0, DUR))];
    await Promise.all((s.vids || []).map(o => new Promise(res => {
      const v = o.v;
      const go = () => {
        if (Math.abs(v.currentTime - o.target) < .001 && v.readyState >= 2 && v._shown === o.target) return res();
        let fin = false; const end = () => { if (!fin) { fin = true; v._shown = o.target; res(); } };
        if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(() => end());
        v.addEventListener('seeked', () => setTimeout(end, 400), { once: true });
        v.currentTime = o.target; setTimeout(end, 3000);
      };
      if (v.readyState >= 1) go(); else v.addEventListener('loadedmetadata', go, { once: true });
    })));
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  };
  const m = location.hash.match(/t=([\d.]+)/);
  setT(m ? +m[1] : 0);
})();
