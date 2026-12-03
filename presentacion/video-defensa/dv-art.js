/* DERMIS · Video defensa — ilustraciones vectoriales (personaje, habitación, outfit, neceser, productos, manos) */
(function () {
  const DV = (window.DV = window.DV || {});

  // ---------- utilidades ----------
  DV.rng = function (seed) {
    let s = seed >>> 0;
    return function () {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  // ---------- habitación (fondo cálido desenfocado) ----------
  DV.roomSVG = function () {
    return `<svg viewBox="0 0 1600 900" width="1600" height="900" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="rmWall" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#3A2C26"/><stop offset=".22" stop-color="#6A5446"/><stop offset=".55" stop-color="#8A6C55"/><stop offset=".8" stop-color="#76604F"/><stop offset="1" stop-color="#4A3A31"/></linearGradient>
 <radialGradient id="rmLamp" cx="1330" cy="250" r="430" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".75"/><stop offset=".35" stop-color="#E8A86A" stop-opacity=".28"/><stop offset="1" stop-color="#E8A86A" stop-opacity="0"/></radialGradient>
 <radialGradient id="rmWin" cx="230" cy="380" r="300" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#F4E6CC" stop-opacity=".85"/><stop offset="1" stop-color="#F4E6CC" stop-opacity="0"/></radialGradient>
 <linearGradient id="rmFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4B3A31"/><stop offset="1" stop-color="#2A201C"/></linearGradient>
</defs>
<rect width="1600" height="900" fill="url(#rmWall)"/>
<rect y="700" width="1600" height="200" fill="url(#rmFloor)" opacity=".7"/>
<!-- puerta / marco izquierdo -->
<rect x="0" y="0" width="120" height="900" fill="#241A16"/>
<rect x="120" y="60" width="210" height="700" fill="#4C3A30"/>
<rect x="150" y="120" width="160" height="300" rx="6" fill="#CDB89A" opacity=".75"/>
<rect x="150" y="120" width="160" height="300" fill="url(#rmWin)"/>
<rect x="226" y="120" width="8" height="300" fill="#6A5242" opacity=".7"/>
<rect x="330" y="40" width="34" height="760" fill="#2E231E"/>
<!-- estante con plantas -->
<rect x="420" y="250" width="190" height="12" rx="3" fill="#3B2D25"/>
<ellipse cx="470" cy="225" rx="34" ry="30" fill="#5E7150" opacity=".85"/>
<rect x="455" y="228" width="30" height="24" rx="4" fill="#C9A98A"/>
<rect x="525" y="205" width="22" height="46" rx="4" fill="#E2D3C2" opacity=".8"/>
<rect x="560" y="214" width="34" height="36" rx="5" fill="#9C7A66" opacity=".8"/>
<!-- lámpara cálida -->
<rect width="1600" height="900" fill="url(#rmLamp)"/>
<path d="M1290,190 L1370,190 L1395,270 L1265,270Z" fill="#F3D9B5" opacity=".85"/>
<rect x="1326" y="270" width="8" height="140" fill="#3A2C24"/>
<!-- cama a la derecha -->
<path d="M1120,560 C1250,520 1480,520 1600,540 L1600,900 L1100,900Z" fill="#D8CCC4" opacity=".75"/>
<ellipse cx="1300" cy="560" rx="140" ry="45" fill="#EFE7E1" opacity=".8"/>
<ellipse cx="1490" cy="555" rx="120" ry="40" fill="#E6DCD5" opacity=".7"/>
<!-- respaldo de silla (malla clara) detrás de ella -->
<path d="M560,420 C560,330 600,300 660,300 L940,300 C1000,300 1040,330 1040,420 L1040,900 L560,900Z" fill="#B9BCC8" opacity=".55"/>
<path d="M590,430 C590,350 620,325 670,325 L930,325 C980,325 1010,350 1010,430 L1010,900 L590,900Z" fill="#A3A7B5" opacity=".5"/>
<!-- tinte general violeta muy suave -->
<rect width="1600" height="900" fill="#4A3A6A" opacity=".12"/>
</svg>`;
  };

  // ---------- personaje ----------
  const FACE = 'M800,236 C902,236 954,318 955,410 C956,500 922,582 862,626 C836,645 816,652 800,652 C784,652 764,645 738,626 C678,582 644,500 645,410 C646,318 698,236 800,236 Z';
  DV.FACE = FACE;

  function browLocal() {
    return {
      clean: 'M0,-1 C12,-11 32,-17 58,-20 C70,-21 81,-16 93,-6 C81,-10 70,-11 58,-8 C36,-5 16,0 2,9 Z',
      bushy: 'M-8,3 C4,-17 30,-28 60,-30 C77,-31 90,-22 103,-7 C93,0 80,2 62,3 C36,6 16,11 -3,16 Z'
    };
  }
  function browYc(x) {
    if (x < 58) return 3 + (-14 - 3) * (x / 58);
    return -14 + (-8 + 14) * ((x - 58) / 34);
  }
  DV.browYc = browYc;

  // genera vellos sobrantes (posiciones locales)
  DV.browStrays = function (seed) {
    const r = DV.rng(seed), out = [];
    const zones = [
      { n: 9, x: [-30, -6], y: [-10, 16], z: 'entrecejo' },
      { n: 12, x: [16, 82], y: [-2, 12], z: 'arco' },
      { n: 6, x: [26, 78], y: [-34, -24], z: 'arriba' },
      { n: 7, x: [94, 112], y: [-16, 4], z: 'extremos' }
    ];
    zones.forEach(Z => {
      for (let i = 0; i < Z.n; i++) {
        const x = Z.x[0] + r() * (Z.x[1] - Z.x[0]);
        let y = Z.y[0] + r() * (Z.y[1] - Z.y[0]);
        if (Z.z === 'arco') y = Math.max(y, browYc(x) + 6 + r() * 4);
        const a = -1.1 + r() * 0.7, L = 5 + r() * 5;
        out.push({ x, y, x2: x + Math.cos(a) * L, y2: y + Math.sin(a) * L, z: Z.z, k: r() });
      }
    });
    return out;
  };

  function browGroup(P, dir, o) {
    const B = browLocal();
    const tx = dir > 0 ? 830 : 770;
    const strays = DV.browStrays(dir > 0 ? 11 : 23);
    let s = '';
    strays.forEach((h, i) => {
      s += `<line class="${P}stray" data-k="${h.k.toFixed(3)}" x1="${h.x.toFixed(1)}" y1="${h.y.toFixed(1)}" x2="${h.x2.toFixed(1)}" y2="${h.y2.toFixed(1)}" stroke="#3E261A" stroke-width="1.7" stroke-linecap="round"/>`;
    });
    // textura de vellos peinados
    let tex = '';
    for (let i = 0; i < 26; i++) {
      const x = 3 + i * 3.4;
      const yc = browYc(x);
      const th = x < 58 ? 13 - x * 0.08 : 8 - (x - 58) * 0.12;
      tex += `<line x1="${x.toFixed(1)}" y1="${(yc + th * 0.45).toFixed(1)}" x2="${(x + 4.5).toFixed(1)}" y2="${(yc - th * 0.5).toFixed(1)}" stroke="#2E1B12" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>`;
    }
    const gaps = [[18, 0, 5, 3.2], [36, -1, 4.5, 3], [70, 0, 4, 2.6], [83, 1, 3.4, 2]]
      .map(g => `<ellipse cx="${g[0]}" cy="${(browYc(g[0]) + g[1]).toFixed(1)}" rx="${g[2]}" ry="${g[3]}" fill="${o.skin}"/>`).join('');
    const messy = o.brow === 'messy';
    let bushyTex = '';
    const rr = DV.rng(dir > 0 ? 5 : 9);
    for (let i = 0; i < 46; i++) { const x = -4 + rr() * 104; const yc = browYc(Math.max(0, Math.min(92, x))); const y = yc + (rr() - .5) * 20; const a = -1.3 + rr() * .9, L = 6 + rr() * 6;
      bushyTex += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + Math.cos(a) * L).toFixed(1)}" y2="${(y + Math.sin(a) * L).toFixed(1)}" stroke="#2E1B12" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>`; }
    return `<g id="${P}brow${dir > 0 ? 'R' : 'L'}" transform="translate(${tx},388) scale(${dir},1)">
  <path class="${P}browClean" d="${B.clean}" fill="${o.browCol || '#4A2E20'}" opacity="${messy ? .75 : .95}"/>
  <g class="${P}browGaps" opacity="${messy ? .9 : 0}">${gaps}</g>
  <path class="${P}browFill" d="${B.clean}" fill="${o.browFill || '#5C3D2A'}" opacity="${messy ? 0 : .55}"/>
  <g class="${P}browTex" opacity="${messy ? 0 : 1}">${tex}</g>
  <path id="${P}browBushy${dir}" class="${P}browBushy" d="${B.bushy}" fill="#4A2E20" opacity="${messy ? .92 : 0}" filter="url(#${P}b1)"/>
  <g class="${P}browBushyTex" opacity="${messy ? 1 : 0}">${bushyTex}</g>
  <g class="${P}browStrays" opacity="${messy ? 1 : 0}">${s}</g>
</g>`;
  }

  function eyeGroup(P, dir, o) {
    const cx = dir > 0 ? 867 : 733, cy = 418;
    const shape = 'M-32,0 C-18,-17 18,-18 34,-2 C20,11 -16,12 -32,0Z';
    return `<g id="${P}eye${dir > 0 ? 'R' : 'L'}" transform="translate(${cx},${cy}) scale(${dir},1)">
  <path d="M-30,-10 C-14,-30 16,-30 33,-12" fill="none" stroke="${o.sh}" stroke-width="2.2" opacity=".75"/>
  <g class="${P}lid">
   <path d="${shape}" fill="#FBF6F2"/>
   <clipPath id="${P}ec${dir}"><path d="${shape}"/></clipPath>
   <g clip-path="url(#${P}ec${dir})">
    <circle cx="1" cy="-2" r="12.5" fill="url(#${P}iris)"/>
    <circle cx="1" cy="-2" r="5.6" fill="#1C120D"/>
    <circle cx="${dir > 0 ? 5 : -3}" cy="-6.5" r="3" fill="#fff" opacity=".92" transform="scale(${dir},1)"/>
    <path d="M-36,-22 L38,-22 L38,-8 C18,-15 -18,-15 -36,-3Z" fill="${o.sh}" opacity=".3"/>
   </g>
   <path d="M-33,1 C-18,-18 18,-19 35,-2" fill="none" stroke="#2A1912" stroke-width="3.8" stroke-linecap="round"/>
   <path d="M34,-2 L43,-9 M30,-7 L37,-15 M25,-11 L29,-19" stroke="#2A1912" stroke-width="2" stroke-linecap="round"/>
   <path d="M-28,4 C-12,13 16,12 32,1" fill="none" stroke="#9A6A58" stroke-width="1.3" opacity=".55"/>
  </g>
 </g>`;
  }

  function hairBack(o) {
    if (o.style === 'bun')
      return `<path d="M800,168 C676,168 618,262 622,380 C626,430 640,470 660,500 L940,500 C960,470 974,430 978,380 C982,262 924,168 800,168Z" fill="${o.hair}"/>
<circle cx="800" cy="150" r="62" fill="${o.hair}"/><path d="M752,130 C780,110 820,110 848,130" stroke="${o.hairHi}" stroke-width="5" fill="none" opacity=".7"/>`;
    if (o.style === 'wavy')
      return `<path d="M800,150 C640,150 576,280 584,420 C570,480 600,520 572,580 C548,640 588,690 556,760 C540,800 530,860 520,900 L1080,900 C1070,860 1060,800 1044,760 C1012,690 1052,640 1028,580 C1000,520 1030,480 1016,420 C1024,280 960,150 800,150Z" fill="${o.hair}"/>
<path d="M600,520 C620,600 590,660 610,740 M1000,520 C980,600 1010,660 990,740" stroke="${o.hairHi}" stroke-width="7" fill="none" opacity=".6" stroke-linecap="round"/>`;
    return `<path d="M800,150 C640,150 582,280 586,420 C590,560 560,700 520,900 L1080,900 C1040,700 1010,560 1014,420 C1018,280 960,150 800,150Z" fill="${o.hair}"/>
<path d="M612,470 C606,600 586,720 566,860 M640,520 C634,640 622,760 608,880 M988,470 C994,600 1014,720 1034,860 M960,520 C966,640 978,760 992,880" stroke="${o.hairHi}" stroke-width="6" fill="none" opacity=".55" stroke-linecap="round"/>`;
  }

  function hairFront(P, o) {
    if (o.style === 'bun')
      return `<path d="M640,330 C650,214 720,172 800,172 C880,172 950,214 960,330 C930,262 870,232 800,230 C730,232 670,262 640,330Z" fill="${o.hair}"/>
<path d="M800,176 C790,200 788,216 790,232" stroke="${o.hairHi}" stroke-width="3" fill="none" opacity=".7"/>`;
    const left = 'M800,226 C736,228 682,262 664,332 C652,382 654,442 647,512 C642,562 630,612 612,662 L584,650 C600,600 606,540 607,480 C608,380 624,290 690,244 C724,221 770,212 800,212 Z';
    const cap = 'M606,340 C614,206 700,150 800,150 C900,150 986,206 994,340 C962,270 900,230 800,228 C700,230 638,270 606,340 Z';
    return `<path d="${cap}" fill="${o.hair}"/>
<path d="${left}" fill="${o.hair}"/>
<path d="${left}" fill="${o.hair}" transform="translate(1600,0) scale(-1,1)"/>
<path d="M800,152 C798,180 798,206 800,228" stroke="${o.hairSh || '#3E2519'}" stroke-width="2.5" fill="none" opacity=".8"/>
<path d="M760,232 C712,250 678,300 668,370 M840,232 C888,250 922,300 932,370" stroke="${o.hairHi}" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>
<path d="M700,190 C740,168 770,162 790,162 M900,190 C860,168 830,162 810,162" stroke="${o.hairHi}" stroke-width="6" fill="none" opacity=".5" stroke-linecap="round"/>`;
  }

  function clothes(o) {
    if (o.clothes === 'jacket')
      return `<path d="M520,900 C540,780 640,726 752,706 L848,706 C960,726 1060,780 1080,900 Z" fill="#7D9CC4"/>
<path d="M742,708 Q800,770 858,708 L884,900 L716,900 Z" fill="#F3F0EA"/>
<path d="M752,706 L716,760 L742,790 L770,736 Z M848,706 L884,760 L858,790 L830,736 Z" fill="#6A88B0"/>
<path d="M470,900 C478,800 560,742 690,720 L716,770 L664,900 Z" fill="#7B4F35"/>
<path d="M1130,900 C1122,800 1040,742 910,720 L884,770 L936,900 Z" fill="#7B4F35"/>
<path d="M690,720 L716,770 L700,850 L676,760 Z M910,720 L884,770 L900,850 L924,760 Z" fill="#5F3B26"/>`;
    return `<path d="M520,900 C540,780 640,726 752,706 L848,706 C960,726 1060,780 1080,900 Z" fill="${o.clothes}"/>
<path d="M742,708 Q800,752 858,708" stroke="#00000022" stroke-width="3" fill="none"/>`;
  }

  /* o: { P, skin, sh, hair, hairHi, style, clothes, main, look:{} } */
  DV.girlSVG = function (o) {
    const P = o.P;
    const L = Object.assign({ imp: 1, prep: 0, base: 0, conc: 0, conL: 0, conR: 0, blush: 0, hl: 0, eye: 0, lip: 0, liner: 0 }, o.look || {});
    const eyeA = o.eyeCols || ['#F0C56E', '#B57A38'];
    const lipCol = o.lipCol || '#B5584A';
    const blushCol = o.blushCol || '#E8808A';
    const vb = o.viewBox || '0 0 1600 900';
    const op = v => `opacity="${v}"`;
    const s = `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block;overflow:${o.main ? 'visible' : 'hidden'}">
<defs>
 <radialGradient id="${P}skinG" cx="800" cy="430" r="240" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${o.skin}"/><stop offset=".72" stop-color="${o.skin}"/><stop offset="1" stop-color="${o.sh}"/></radialGradient>
 <linearGradient id="${P}foreSh" x1="0" y1="236" x2="0" y2="330" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${o.sh}" stop-opacity=".9"/><stop offset="1" stop-color="${o.sh}" stop-opacity="0"/></linearGradient>
 <radialGradient id="${P}iris" cx="0" cy="-2" r="13" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#8A5C3C"/><stop offset="1" stop-color="#4E2F1E"/></radialGradient>
 <linearGradient id="${P}eyeSh" x1="-34" y1="0" x2="40" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${eyeA[0]}"/><stop offset=".55" stop-color="${eyeA[0]}"/><stop offset="1" stop-color="${eyeA[1]}"/></linearGradient>
 <linearGradient id="${P}lipG" x1="0" y1="548" x2="0" y2="580" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${lipCol}"/><stop offset="1" stop-color="${o.lipCol2 || lipCol}"/></linearGradient>
 <clipPath id="${P}faceClip"><path d="${FACE}"/></clipPath>
 <filter id="${P}b1" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.2"/></filter>
 <filter id="${P}b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
 <filter id="${P}b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
 <filter id="${P}b14" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>
</defs>
<g id="${P}girl">
${hairBack(o)}
<path d="M752,590 L752,712 Q800,740 848,712 L848,590 Z" fill="${o.sh}"/>
<ellipse cx="800" cy="640" rx="56" ry="26" fill="#000" opacity=".12" filter="url(#${P}b8)"/>
${clothes(o)}
<path d="${FACE}" fill="url(#${P}skinG)"/>
<g clip-path="url(#${P}faceClip)">
 <rect x="600" y="230" width="400" height="110" fill="url(#${P}foreSh)" opacity=".55"/>
 <!-- imperfecciones de la piel al natural -->
 <g id="${P}imp" ${op(L.imp)}>
  <ellipse cx="733" cy="446" rx="30" ry="11" fill="#A97C8E" opacity=".5" filter="url(#${P}b4)"/>
  <ellipse cx="867" cy="446" rx="30" ry="11" fill="#A97C8E" opacity=".5" filter="url(#${P}b4)"/>
  <ellipse cx="772" cy="500" rx="20" ry="14" fill="#E0857A" opacity=".35" filter="url(#${P}b8)"/>
  <ellipse cx="828" cy="500" rx="20" ry="14" fill="#E0857A" opacity=".35" filter="url(#${P}b8)"/>
  <ellipse cx="808" cy="612" rx="14" ry="9" fill="#E0857A" opacity=".35" filter="url(#${P}b4)"/>
  <ellipse cx="700" cy="500" rx="40" ry="26" fill="#E39A8A" opacity=".25" filter="url(#${P}b14)"/>
  <ellipse cx="900" cy="500" rx="40" ry="26" fill="#E39A8A" opacity=".25" filter="url(#${P}b14)"/>
 </g>
 <g id="${P}prep" ${op(L.prep)}>
  <ellipse cx="800" cy="300" rx="70" ry="26" fill="#fff" opacity=".35" filter="url(#${P}b14)"/>
  <ellipse cx="704" cy="470" rx="40" ry="24" fill="#fff" opacity=".35" filter="url(#${P}b14)"/>
  <ellipse cx="896" cy="470" rx="40" ry="24" fill="#fff" opacity=".35" filter="url(#${P}b14)"/>
  <ellipse cx="800" cy="600" rx="30" ry="14" fill="#fff" opacity=".3" filter="url(#${P}b8)"/>
 </g>
 <g id="${P}base" ${op(L.base)}><path d="${FACE}" fill="${o.baseCol || '#F3CBAE'}" opacity=".45"/></g>
 <g id="${P}conc" ${op(L.conc)} filter="url(#${P}b4)">
  <path d="M703,440 L763,440 L733,492 Z" fill="#F9DDC2" opacity=".85"/>
  <path d="M837,440 L897,440 L867,492 Z" fill="#F9DDC2" opacity=".85"/>
  <ellipse cx="800" cy="612" rx="18" ry="10" fill="#F9DDC2" opacity=".8"/>
 </g>
 <g id="${P}conL" ${op(L.conL * (o.conStr || 1))} fill="#8A5A42" filter="url(#${P}b14)">
  <path d="M662,300 C672,286 690,276 700,282 C690,300 680,330 670,350 C660,340 656,316 662,300Z" opacity=".5"/>
  <path id="${P}conLcheek" d="M650,466 C680,476 714,494 740,518 C720,520 688,508 656,496 Z" opacity=".75"/>
  <path d="M668,560 C690,594 718,618 750,636 C730,640 700,622 676,596 Z" opacity=".45"/>
 </g>
 <g id="${P}conR" ${op(L.conR * (o.conStr || 1))} fill="#8A5A42" filter="url(#${P}b14)" transform="translate(1600,0) scale(-1,1)">
  <path d="M662,300 C672,286 690,276 700,282 C690,300 680,330 670,350 C660,340 656,316 662,300Z" opacity=".5"/>
  <path d="M650,466 C680,476 714,494 740,518 C720,520 688,508 656,496 Z" opacity=".75"/>
  <path d="M668,560 C690,594 718,618 750,636 C730,640 700,622 676,596 Z" opacity=".45"/>
 </g>
 <g id="${P}blush" ${op(L.blush)} filter="url(#${P}b14)">
  <ellipse cx="700" cy="476" rx="42" ry="26" fill="${blushCol}" opacity=".45"/>
  <ellipse cx="900" cy="476" rx="42" ry="26" fill="${blushCol}" opacity=".45"/>
 </g>
 <g id="${P}hl" ${op(L.hl)}>
  <g filter="url(#${P}b4)" fill="#FFF6EC">
   <path d="M672,446 C694,436 722,436 744,446 C722,450 694,452 672,446Z" opacity=".9"/>
   <path d="M928,446 C906,436 878,436 856,446 C878,450 906,452 928,446Z" opacity=".9"/>
   <rect x="796" y="424" width="8" height="62" rx="4" opacity=".45"/>
   <ellipse cx="800" cy="496" rx="8" ry="6" opacity=".8"/>
   <ellipse cx="800" cy="544" rx="9" ry="3.5" opacity=".85"/>
  </g>
 </g>
</g>
<g id="${P}eyeSh" ${op(L.eye)} filter="url(#${P}b1)">
 <path d="M701,416 C714,388 752,382 768,408 C756,398 716,398 701,416Z" fill="url(#${P}eyeSh)" transform="translate(1466,0) scale(-1,1)" opacity=".95"/>
 <path d="M832,410 C846,386 884,382 902,412 C886,400 848,400 832,410Z" fill="url(#${P}eyeSh)" opacity=".95"/>
 <path d="M698,420 C708,382 760,372 772,404 L766,410 C750,394 712,398 698,420Z" fill="${eyeA[0]}" opacity=".55" filter="url(#${P}b4)"/>
 <path d="M902,420 C892,382 840,372 828,404 L834,410 C850,394 888,398 902,420Z" fill="${eyeA[0]}" opacity=".55" filter="url(#${P}b4)"/>
</g>
${eyeGroup(P, -1, o)}
${eyeGroup(P, 1, o)}
<!-- nariz -->
<path d="M786,430 C784,456 780,478 776,492" stroke="${o.sh}" stroke-width="3" fill="none" opacity=".45" filter="url(#${P}b1)"/>
<path d="M780,496 C786,507 795,509 800,506 C805,509 814,507 820,496" stroke="#C68C70" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<ellipse cx="800" cy="492" rx="9" ry="6" fill="#fff" opacity=".18"/>
<!-- labios -->
<g id="${P}lips">
 <path d="M764,560 C777,551 790,547 800,553 C810,547 823,551 836,560 C820,563 780,563 764,560Z" fill="#D2918A"/>
 <path d="M764,560 C780,582 820,582 836,560 C820,565 780,565 764,560Z" fill="#DC9C92"/>
 <g id="${P}lipFill" ${op(L.lip)}>
  <path d="M764,560 C777,551 790,547 800,553 C810,547 823,551 836,560 C820,563 780,563 764,560Z" fill="url(#${P}lipG)"/>
  <path d="M764,560 C780,582 820,582 836,560 C820,565 780,565 764,560Z" fill="url(#${P}lipG)"/>
  <ellipse cx="808" cy="569" rx="11" ry="3.5" fill="#fff" opacity=".35"/>
 </g>
 <path id="${P}lipLine" ${op(L.liner)} d="M764,560 C777,551 790,547 800,553 C810,547 823,551 836,560 C820,582 780,582 764,560Z" fill="none" stroke="${o.linerCol || '#9C4A3E'}" stroke-width="2"/>
 <path d="M763,556 C780,564 820,564 837,556" stroke="#8E5248" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
</g>
${browGroup(P, -1, o)}
${browGroup(P, 1, o)}
<g id="${P}sparkles" ${op(L.hl * (o.main ? 0 : .9))}>
 ${[[700, 440, 9], [900, 440, 9], [800, 452, 7], [800, 541, 6], [724, 448, 5], [876, 448, 5]].map((p, i) => `<path class="${P}spk" data-i="${i}" transform="translate(${p[0]},${p[1]})" d="M0,-${p[2]} L${p[2] * .22},-${p[2] * .22} L${p[2]},0 L${p[2] * .22},${p[2] * .22} L0,${p[2]} L-${p[2] * .22},${p[2] * .22} L-${p[2]},0 L-${p[2] * .22},-${p[2] * .22}Z" fill="#fff"/>`).join('')}
</g>
${hairFront(P, o)}
</g>
${o.main ? '<g id="guides"></g><g id="mesh"></g><g id="hands"></g>' : ''}
</svg>`;
    return s;
  };

  // ---------- ojo + ceja (miniaturas de estilo / referencia) ----------
  DV.browStyleSVG = function (P, kind) {
    const d = {
      0: 'M40,70 C80,40 150,22 210,18 C236,17 256,26 280,46 C254,38 232,36 208,40 C150,50 96,64 46,84 Z',
      1: 'M40,64 C90,44 160,34 220,32 C246,32 264,38 282,50 C260,46 240,46 218,48 C160,54 100,64 46,80 Z',
      2: 'M40,74 C80,36 140,12 196,8 C226,6 250,22 278,52 C252,34 230,30 206,32 C150,40 96,60 46,88 Z'
    }[kind];
    return `<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">
<defs><linearGradient id="${P}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9B791"/><stop offset="1" stop-color="#D39A74"/></linearGradient>
<radialGradient id="${P}ir" cx="168" cy="128" r="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9A6640"/><stop offset="1" stop-color="#4E2F1E"/></radialGradient>
<clipPath id="${P}ec"><path d="M70,130 C110,92 220,88 270,124 C220,150 120,156 70,130Z"/></clipPath></defs>
<rect width="320" height="160" fill="url(#${P}bg)"/>
<path d="${d}" fill="#4B2F21"/>
${Array.from({ length: 24 }, (_, i) => { const x = 50 + i * 9.5; return `<line x1="${x}" y1="${70 - i * 1.6 + (i > 16 ? (i - 16) * 3.6 : 0)}" x2="${x + 6}" y2="${58 - i * 1.6 + (i > 16 ? (i - 16) * 3.6 : 0)}" stroke="#2C1A10" stroke-width="2" stroke-linecap="round" opacity=".7"/>`; }).join('')}
<path d="M80,112 C120,80 220,78 266,110" stroke="#B9805E" stroke-width="3" fill="none" opacity=".7"/>
<path d="M70,130 C110,92 220,88 270,124 C220,150 120,156 70,130Z" fill="#FBF6F2"/>
<g clip-path="url(#${P}ec)"><circle cx="168" cy="128" r="26" fill="url(#${P}ir)"/><circle cx="168" cy="128" r="11" fill="#1C120D"/><circle cx="176" cy="119" r="5" fill="#fff"/></g>
<path d="M68,130 C110,90 222,86 272,122" stroke="#21130C" stroke-width="5" fill="none" stroke-linecap="round"/>
${Array.from({ length: 9 }, (_, i) => { const x = 110 + i * 18; return `<line x1="${x}" y1="${103 - Math.sin(i / 8 * 3.14) * 6}" x2="${x + 8}" y2="${88 - Math.sin(i / 8 * 3.14) * 6}" stroke="#21130C" stroke-width="2.4" stroke-linecap="round"/>`; }).join('')}
</svg>`;
  };

  // ---------- outfit ----------
  DV.outfitSVG = function () {
    return `<svg viewBox="0 0 520 330" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">
<defs><linearGradient id="ofBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9C3BC"/><stop offset="1" stop-color="#A7A19B"/></linearGradient>
<pattern id="ofSuede" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#7A4D33"/><circle cx="2" cy="2" r="1" fill="#86573B"/><circle cx="5" cy="4" r=".8" fill="#6E432B"/></pattern></defs>
<rect width="520" height="330" fill="url(#ofBg)"/>
<rect x="380" y="0" width="140" height="330" fill="#8E8984" opacity=".6"/><rect x="392" y="30" width="110" height="300" rx="4" fill="#77726D" opacity=".6"/>
<!-- piernas / jean claro -->
<path d="M200,300 L320,300 L330,340 L190,340Z" fill="#E9E4DA"/>
<!-- remera blanca -->
<path d="M214,40 L306,40 L318,300 L202,300 Z" fill="#F4F1EC"/>
<!-- cinturón -->
<rect x="200" y="268" width="122" height="14" fill="#4A2F20"/><rect x="252" y="266" width="18" height="18" rx="3" fill="none" stroke="#C9A46A" stroke-width="3"/>
<!-- camisa de jean abierta -->
<path d="M150,30 L226,20 L236,60 L222,330 L140,330 C130,220 132,120 150,30Z" fill="#7FA0C8"/>
<path d="M370,30 L294,20 L284,60 L298,330 L380,330 C390,220 388,120 370,30Z" fill="#7FA0C8"/>
<path d="M226,20 L216,70 L236,60Z M294,20 L304,70 L284,60Z" fill="#6688B2"/>
${[90, 140, 190, 240].map(y => `<circle cx="226" cy="${y}" r="3" fill="#E8E2D6"/>`).join('')}
<!-- campera de gamuza marrón -->
<path d="M80,40 C110,20 150,14 176,18 L196,120 L180,330 L60,330 C50,230 56,120 80,40Z" fill="url(#ofSuede)"/>
<path d="M440,40 C410,20 370,14 344,18 L324,120 L340,330 L460,330 C470,230 464,120 440,40Z" fill="url(#ofSuede)"/>
<path d="M176,18 L196,120 L172,100 L160,30Z M344,18 L324,120 L348,100 L360,30Z" fill="#5E3A25"/>
<!-- manos con anillos -->
<ellipse cx="70" cy="300" rx="22" ry="26" fill="#E7B898"/><ellipse cx="452" cy="250" rx="22" ry="26" fill="#E7B898"/>
<!-- pelo largo castaño a los costados -->
<path d="M150,0 C150,60 140,120 120,170 L160,160 C170,110 182,60 186,0Z M372,0 C372,60 382,120 400,170 L362,160 C352,110 340,60 336,0Z" fill="#7A5236" opacity=".95"/>
</svg>`;
  };

  // ---------- productos (genéricos, sin marcas) ----------
  DV.productSVG = function (k) {
    const W = (inner) => `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">${inner}</svg>`;
    switch (k) {
      case 'base': return W(`<rect x="62" y="30" width="36" height="78" rx="8" fill="#E9C9A6"/><rect x="62" y="30" width="36" height="78" rx="8" fill="none" stroke="#C9A27C" stroke-width="2"/><rect x="70" y="8" width="20" height="24" rx="4" fill="#D9C4A0"/><rect x="72" y="58" width="16" height="22" rx="2" fill="#fff" opacity=".6"/>`);
      case 'corrector': return W(`<rect x="72" y="40" width="16" height="70" rx="4" fill="#E8CDB0"/><rect x="72" y="6" width="16" height="38" rx="3" fill="#2A2530"/><rect x="74" y="60" width="12" height="2" fill="#fff" opacity=".6"/>`);
      case 'polvo': return W(`<ellipse cx="80" cy="70" rx="46" ry="34" fill="#2E2A33"/><ellipse cx="80" cy="66" rx="38" ry="27" fill="#D8AE82"/><ellipse cx="70" cy="58" rx="12" ry="6" fill="#fff" opacity=".25"/>`);
      case 'rubor': return W(`<rect x="66" y="44" width="28" height="64" rx="8" fill="#F1A9A4"/><rect x="70" y="22" width="20" height="24" rx="3" fill="#E8DCCF"/><circle cx="80" cy="16" r="9" fill="#E8DCCF"/>`);
      case 'bronzer': return W(`<rect x="38" y="28" width="84" height="76" rx="6" fill="#7A2F3B"/><rect x="48" y="38" width="64" height="56" rx="3" fill="#B98058"/>${[0, 1, 2, 3].map(i => `<line x1="${52 + i * 16}" y1="40" x2="${52 + i * 16}" y2="92" stroke="#A06E4C" stroke-width="2"/>`).join('')}`);
      case 'iluminador': return W(`<circle cx="80" cy="64" r="42" fill="#2A2530"/><circle cx="80" cy="62" r="33" fill="#F0B58E"/><path d="M60,52 C70,44 92,44 102,56" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/><circle cx="80" cy="62" r="20" fill="#F7CBA6" opacity=".7"/>`);
      case 'paleta': return W(`<rect x="28" y="26" width="104" height="78" rx="6" fill="#C9875E"/>${['#F3D2B0', '#E2A877', '#C98250', '#A9643A', '#D9A35E', '#8E4E2E', '#E6BE7E', '#B87742', '#6E3A22'].map((c, i) => `<rect x="${36 + (i % 3) * 31}" y="${32 + Math.floor(i / 3) * 23}" width="26" height="19" rx="2" fill="${c}"/>`).join('')}`);
      case 'mascara': return W(`<rect x="72" y="44" width="16" height="66" rx="5" fill="#C6B6D8"/><rect x="75" y="8" width="10" height="38" rx="3" fill="#2A2530"/><rect x="72" y="40" width="16" height="6" fill="#2A2530"/>`);
      case 'labial': return W(`<rect x="68" y="62" width="24" height="48" rx="3" fill="#2A2530"/><rect x="70" y="44" width="20" height="20" fill="#C9A46A"/><path d="M71,44 L71,22 L84,12 L89,16 L89,44Z" fill="#B5584A"/>`);
    }
    return W('');
  };

  // ---------- neceser abierto con productos (vista cenital) ----------
  DV.necesserSVG = function () {
    const pos = DV.NEC_POS;
    let items = '';
    pos.forEach(p => {
      items += `<g transform="translate(${p.x - 60},${p.y - 45}) rotate(${p.r},60,45)"><svg x="0" y="0" width="120" height="90" viewBox="0 0 160 120">${DV.productSVG(p.k).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg></g>`;
    });
    return `<svg viewBox="0 0 700 360" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block">
<defs><linearGradient id="ncT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EDE3D8"/><stop offset="1" stop-color="#D9CBBE"/></linearGradient></defs>
<rect width="700" height="360" fill="url(#ncT)"/>
<path d="M0,300 L700,280 L700,360 L0,360Z" fill="#CDBFB2" opacity=".6"/>
<path d="M470,40 C560,30 660,40 690,70 L690,170 C640,190 540,190 470,170 Z" fill="#C7B6E6"/>
<path d="M470,40 C560,30 660,40 690,70 L680,92 C620,78 540,74 476,82 Z" fill="#B3A0DA"/>
<rect x="520" y="52" width="120" height="6" rx="3" fill="#E9E1F7"/>
${items}
</svg>`;
  };
  DV.NEC_POS = [
    { k: 'base', x: 90, y: 90, r: -8 }, { k: 'corrector', x: 190, y: 80, r: 12 }, { k: 'polvo', x: 300, y: 92, r: 0 },
    { k: 'rubor', x: 410, y: 96, r: -10 }, { k: 'bronzer', x: 100, y: 230, r: 6 }, { k: 'iluminador', x: 215, y: 236, r: 0 },
    { k: 'paleta', x: 345, y: 240, r: -4 }, { k: 'mascara', x: 470, y: 250, r: 18 }, { k: 'labial', x: 575, y: 250, r: -14 }
  ];

  // ---------- mano con herramientas ----------
  DV.handSVG = function (skin, sh) {
    // origen = punta de la herramienta; la herramienta apunta hacia arriba
    const grip = (gy, extra) => `<g transform="translate(0,${gy})">
  <path d="M-18,50 L-30,560 L50,560 L36,46 Z" fill="${skin}"/>
  <path d="M-30,190 L-40,560 L60,560 L50,180 C30,170 -10,170 -30,190Z" fill="#7B4F35"/>
  <path d="M-30,190 C-10,176 30,176 50,184" stroke="#5F3B26" stroke-width="6" fill="none"/>
  <ellipse cx="10" cy="34" rx="32" ry="40" fill="${skin}"/>
  ${extra || ''}
  <rect x="-30" y="-6" width="34" height="15" rx="7.5" fill="${skin}" stroke="${sh}" stroke-width="1.5"/>
  <rect x="-32" y="9" width="36" height="15" rx="7.5" fill="${skin}" stroke="${sh}" stroke-width="1.5"/>
  <rect x="-30" y="24" width="34" height="15" rx="7.5" fill="${skin}" stroke="${sh}" stroke-width="1.5"/>
  <path d="M14,-18 C24,-12 30,2 26,20 C20,26 12,24 10,16 C10,4 8,-6 14,-18Z" fill="${skin}" stroke="${sh}" stroke-width="1.5"/>
 </g>`;
    const tools = {
      brush: `<path d="M-6,70 L6,70 L5,210 L-5,210Z" fill="#2E2433"/><rect x="-10" y="40" width="20" height="32" rx="3" fill="#CFC8D6"/><path class="tipFill" d="M-14,42 C-17,18 -9,-1 0,-3 C9,-1 17,18 14,42 Z" fill="#EADBCB"/><path class="tipCol" d="M-12,20 C-12,6 -6,-2 0,-3 C6,-2 12,6 12,20 C6,16 -6,16 -12,20Z" fill="#94634A" opacity=".85"/>` + grip(150),
      sponge: `<path d="M0,-4 C18,-4 26,24 24,44 C22,62 -22,62 -24,44 C-26,24 -18,-4 0,-4Z" fill="#F2A6B4"/><path class="tipCol" d="M0,-4 C10,-4 16,6 18,16 C6,12 -6,12 -18,16 C-16,6 -10,-4 0,-4Z" fill="#E9C2A0" opacity=".9"/>` + grip(58),
      pencil: `<path d="M-4,18 L0,0 L4,18Z" fill="#4A2E20"/><rect x="-4.5" y="18" width="9" height="200" fill="#6B4A33"/><rect x="-4.5" y="18" width="9" height="6" fill="#D9C2A6"/>` + grip(130),
      tweezers: `<path d="M-1,0 L-8,130 L-3,130 L1,4Z M1,0 L8,130 L3,130 L-1,4Z" fill="#C7C9D3" stroke="#9EA1AE" stroke-width="1"/>` + grip(80),
      spoolie: `<rect x="-3" y="40" width="6" height="180" fill="#2E2433"/><ellipse cx="0" cy="20" rx="8" ry="22" fill="#2E2433"/>${Array.from({ length: 9 }, (_, i) => `<line x1="-9" y1="${2 + i * 4.5}" x2="9" y2="${4 + i * 4.5}" stroke="#4E4458" stroke-width="1.6"/>`).join('')}` + grip(140),
      lipstick: `<path d="M-9,30 L-9,6 L5,-4 L9,0 L9,30Z" fill="#B5584A"/><rect x="-11" y="30" width="22" height="40" fill="#C9A46A"/><rect x="-12" y="70" width="24" height="80" rx="3" fill="#2A2530"/>` + grip(100),
      finger: `<rect x="-8" y="-2" width="16" height="70" rx="8" fill="${skin}" stroke="${sh}" stroke-width="1.5"/><ellipse cx="0" cy="6" rx="5" ry="6" fill="#F7DCCB"/><ellipse cx="0" cy="2" rx="9" ry="5" fill="#fff" opacity=".7"/>` + grip(64)
    };
    let s = '';
    Object.keys(tools).forEach(k => { s += `<g class="tool" data-tool="${k}" style="display:none">${tools[k]}</g>`; });
    return s;
  };

  // mano haciendo OK (palma hacia la cámara)
  DV.okHandSVG = function (skin, sh) {
    return `<path d="M-26,40 L-44,320 L50,320 L34,40Z" fill="${skin}"/>
<path d="M-40,170 L-52,330 L62,330 L50,164 C24,154 -18,156 -40,170Z" fill="#7B4F35"/>
<path d="M-40,170 C-18,158 24,156 50,164" stroke="#5F3B26" stroke-width="6" fill="none"/>
<path d="M-38,-12 C-42,30 -24,58 2,60 C30,60 44,34 40,-8 C30,-20 -26,-24 -38,-12Z" fill="${skin}" stroke="${sh}" stroke-width="1.6"/>
<rect x="-16" y="-92" width="17" height="86" rx="8.5" fill="${skin}" stroke="${sh}" stroke-width="1.6"/>
<rect x="3" y="-84" width="17" height="80" rx="8.5" fill="${skin}" stroke="${sh}" stroke-width="1.6"/>
<rect x="22" y="-66" width="15" height="64" rx="7.5" fill="${skin}" stroke="${sh}" stroke-width="1.6"/>
<circle cx="-36" cy="-26" r="17" fill="none" stroke="${skin}" stroke-width="14"/>
<circle cx="-36" cy="-26" r="17" fill="none" stroke="${sh}" stroke-width="1.4" opacity=".7"/>
<path d="M-12,-6 C-22,-2 -30,-6 -34,-12" stroke="${sh}" stroke-width="1.6" fill="none"/>
<ellipse cx="-7" cy="-86" rx="5" ry="5" fill="#F7DCCB"/><ellipse cx="11" cy="-78" rx="5" ry="5" fill="#F7DCCB"/><ellipse cx="29" cy="-60" rx="4.5" ry="4.5" fill="#F7DCCB"/>`;
  };

  // ---------- iconos de UI (trazos, estilo de la interfaz) ----------
  const ic = (d, sz, extra) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra || ''}>${d}</svg>`;
  DV.ICON = {
    heart: s => ic('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', s),
    heartFill: s => ic('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor"/>', s),
    dots: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="6" cy="12" r="1.9" fill="currentColor"/><circle cx="12" cy="12" r="1.9" fill="currentColor"/><circle cx="18" cy="12" r="1.9" fill="currentColor"/></svg>`,
    list: s => ic('<path d="M9 7h11M9 12h11M9 17h11"/><circle cx="4.5" cy="7" r=".6" fill="currentColor"/><circle cx="4.5" cy="12" r=".6" fill="currentColor"/><circle cx="4.5" cy="17" r=".6" fill="currentColor"/>', s),
    left: s => ic('<path d="M14.5 6l-6 6 6 6"/>', s),
    play: s => ic('<path d="M9 7l8 5-8 5z"/>', s),
    check: s => ic('<path d="M5 12.5l4.5 4.5L19 7.5"/>', s, 'stroke-width="2.6"'),
    search: s => ic('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/>', s),
    close: s => ic('<path d="M7 7l10 10M17 7L7 17"/>', s, 'stroke-width="2.2"'),
    plus: s => ic('<path d="M12 5v14M5 12h14"/>', s, 'stroke-width="2.2"'),
    camera: s => ic('<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.6"/>', s),
    upload: s => ic('<path d="M12 15V5M7.5 9.5L12 5l4.5 4.5M5 19h14"/>', s),
    pin: s => ic('<circle cx="12" cy="10" r="3"/><path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/>', s),
    brow: s => ic('<path d="M4 14c4-5 11-6 16-3"/>', s),
    sparkle: s => ic('<path d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8z"/>', s),
    bookmark: s => ic('<path d="M7 4h10v16l-5-3.5L7 20z"/>', s)
  };
  // íconos tipo emoji de mano (OK / palma) dibujados
  DV.ICON.okEmoji = s => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><g transform="translate(20,24) scale(.2)"><path d="M-38,-12 C-42,30 -24,58 2,60 C30,60 44,34 40,-8 C30,-20 -26,-24 -38,-12Z" fill="#FFC83D"/><rect x="-16" y="-92" width="17" height="86" rx="8.5" fill="#FFC83D"/><rect x="3" y="-84" width="17" height="80" rx="8.5" fill="#FFC83D"/><rect x="22" y="-66" width="15" height="64" rx="7.5" fill="#FFC83D"/><circle cx="-36" cy="-26" r="17" fill="none" stroke="#FFC83D" stroke-width="14"/><circle cx="-36" cy="-26" r="10" fill="none" stroke="#E0A422" stroke-width="3"/></g></svg>`;
  DV.ICON.palmEmoji = s => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><g transform="translate(20,25) scale(.2)"><path d="M-44,-10 C-46,34 -24,60 4,60 C34,60 46,34 44,-6 Z" fill="#FFC83D"/><rect x="-44" y="-70" width="16" height="70" rx="8" fill="#FFC83D"/><rect x="-24" y="-92" width="16" height="92" rx="8" fill="#FFC83D"/><rect x="-4" y="-96" width="16" height="96" rx="8" fill="#FFC83D"/><rect x="16" y="-86" width="16" height="86" rx="8" fill="#FFC83D"/><path d="M40,0 C52,-20 64,-30 72,-24 C76,-14 62,10 44,30Z" fill="#FFC83D"/></g></svg>`;
})();
