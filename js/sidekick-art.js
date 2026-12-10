/* =========================================================
   JINtelligence — sidekick artwork (animated SVG characters)
   Twelve characters, each with colours, a hat and extras, and four
   moods (idle, think, happy, sad). window.SK.svg(id, {color, hat, glass,
   phones, bow, mood}) returns an <svg> string; the animation is in css.
========================================================= */
(function () {
  var INK = '#1b1220';
  function eyes(xl, xr, y, r, sc, pc, lc) {
    sc = sc || '#fff'; pc = pc || INK; lc = lc || INK;
    function open(x) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + sc + '"/><circle cx="' + (x + r * .15) + '" cy="' + (y + r * .1) + '" r="' + (r * .55) + '" fill="' + pc + '"/><circle cx="' + (x + r * .38) + '" cy="' + (y - r * .25) + '" r="' + (r * .2) + '" fill="#fff"/>'; }
    function happy(x) { return '<path d="M' + (x - r) + ' ' + (y + r * .4) + ' Q' + x + ' ' + (y - r * 1.25) + ' ' + (x + r) + ' ' + (y + r * .4) + '" stroke="' + lc + '" stroke-width="' + Math.max(3.5, r * .42) + '" fill="none" stroke-linecap="round"/>'; }
    function sadEye(x) { return '<circle cx="' + x + '" cy="' + (y + 1) + '" r="' + r + '" fill="' + sc + '"/><circle cx="' + x + '" cy="' + (y + r * .45) + '" r="' + (r * .55) + '" fill="' + pc + '"/><circle cx="' + (x + r * .3) + '" cy="' + (y + r * .1) + '" r="' + (r * .2) + '" fill="#fff"/>'; }
    var bl = '<path d="M' + (xl - r) + ' ' + (y - r - 3) + ' L' + (xl + r) + ' ' + (y - r - 10) + '" stroke="' + lc + '" stroke-width="3.5" stroke-linecap="round"/><path d="M' + (xr - r) + ' ' + (y - r - 10) + ' L' + (xr + r) + ' ' + (y - r - 3) + '" stroke="' + lc + '" stroke-width="3.5" stroke-linecap="round"/>';
    return '<g class="eye-open blink">' + open(xl) + open(xr) + '</g><g class="eye-happy">' + happy(xl) + happy(xr) + '</g><g class="eye-sad">' + sadEye(xl) + sadEye(xr) + bl + '</g>';
  }
  var EXTRA = '<g class="sparkles" fill="#ffd54a"><path d="M26 66 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z"/><path d="M170 52 l3 9 9 3 -9 3 -3 9 -3 -9 -9 -3 9 -3z"/><path d="M162 126 l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5z"/></g>' +
    '<g class="thought"><circle cx="152" cy="40" r="3" fill="var(--surface)" stroke="var(--line)"/><circle cx="158" cy="30" r="4.5" fill="var(--surface)" stroke="var(--line)"/><ellipse cx="174" cy="16" rx="24" ry="13" fill="var(--surface)" stroke="var(--line)"/><circle class="d" cx="164" cy="16" r="3" fill="var(--muted)"/><circle class="d" cx="174" cy="16" r="3" fill="var(--muted)"/><circle class="d" cx="184" cy="16" r="3" fill="var(--muted)"/></g>' +
    '<path class="sweat" d="M160 60 q9 15 0 22 q-9 -7 0 -22z" fill="#7fd1ff"/>';

  var CH = {
    ted: { name: 'Ted', kind: 'Bear', style: 'cute', admin: true, blurb: 'A loyal study buddy. Waves hello and never gets tired. Kept for admins.', price: 0, colors: ['#a0642f', '#7a4a22', '#d9a066', '#5b4a8a', '#4f8f6f'], cfg: { hat: [100, 40], glass: [100, 84, 1], phones: [100, 76, 1], bow: [100, 142] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="46" ry="7" fill="#000" opacity=".22"/><g class="rig">' +
        '<ellipse cx="74" cy="200" rx="16" ry="8" fill="var(--body)"/><ellipse cx="126" cy="200" rx="16" ry="8" fill="var(--body)"/>' +
        '<ellipse cx="100" cy="168" rx="44" ry="36" fill="var(--body)"/><ellipse cx="100" cy="172" rx="28" ry="24" fill="var(--belly)"/>' +
        '<ellipse cx="58" cy="162" rx="11" ry="22" transform="rotate(18 58 162)" fill="var(--body)"/>' +
        '<g class="wave"><ellipse cx="146" cy="160" rx="11" ry="22" transform="rotate(-20 146 160)" fill="var(--body)"/></g>' +
        '<circle cx="56" cy="50" r="20" fill="var(--body)"/><circle cx="56" cy="50" r="10" fill="var(--belly)"/><circle cx="144" cy="50" r="20" fill="var(--body)"/><circle cx="144" cy="50" r="10" fill="var(--belly)"/>' +
        '<circle cx="100" cy="92" r="54" fill="var(--body)"/><ellipse cx="100" cy="108" rx="27" ry="21" fill="var(--belly)"/>' +
        '<ellipse cx="100" cy="99" rx="9" ry="6.5" fill="#3a2318"/><path d="M100 105 v6 M100 111 q-8 8 -15 2 M100 111 q8 8 15 2" stroke="#3a2318" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<circle cx="70" cy="106" r="7" fill="#ff8fa3" opacity=".55"/><circle cx="130" cy="106" r="7" fill="#ff8fa3" opacity=".55"/>' + eyes(78, 122, 84, 9) + '@ACC@</g>'; } },
    bolt: { name: 'Bolt', kind: 'Robot', style: 'tough', blurb: 'Rugged and exact. Glows when it is thinking.', price: 500, accFixed: '#3de0ff', colors: ['#5b8def', '#9aa6bd', '#e0644f', '#38b97a', '#b06be0'], cfg: { hat: [100, 38], glass: [100, 80, .9], phones: [100, 84, 1], bow: [100, 130] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="40" ry="6" fill="#000" opacity=".22"/><g class="rig">' +
        '<g class="antenna"><line x1="100" y1="42" x2="100" y2="22" stroke="#8a97ad" stroke-width="4" stroke-linecap="round"/><circle class="pulse" cx="100" cy="18" r="7" fill="var(--acc)"/></g>' +
        '<rect x="76" y="186" width="18" height="16" rx="6" fill="#8a97ad"/><rect x="106" y="186" width="18" height="16" rx="6" fill="#8a97ad"/>' +
        '<rect x="64" y="128" width="72" height="64" rx="20" fill="var(--body)"/><rect x="80" y="142" width="40" height="26" rx="8" fill="#10223b"/><circle cx="90" cy="155" r="4" fill="var(--acc)"/><circle cx="102" cy="155" r="4" fill="#ffd54a"/><circle cx="114" cy="155" r="4" fill="#ff6b8a"/>' +
        '<rect x="48" y="134" width="14" height="42" rx="7" fill="var(--body)"/><g class="wave"><rect x="138" y="134" width="14" height="42" rx="7" fill="var(--body)"/></g>' +
        '<rect x="48" y="40" width="104" height="82" rx="14" fill="var(--body)"/><circle cx="58" cy="50" r="3" fill="#10223b" opacity=".5"/><circle cx="142" cy="50" r="3" fill="#10223b" opacity=".5"/><circle cx="58" cy="112" r="3" fill="#10223b" opacity=".5"/><circle cx="142" cy="112" r="3" fill="#10223b" opacity=".5"/><circle cx="44" cy="82" r="8" fill="#8a97ad"/><circle cx="156" cy="82" r="8" fill="#8a97ad"/>' +
        '<rect x="60" y="54" width="80" height="56" rx="10" fill="#10223b"/><path d="M70 66 L90 71 M130 66 L110 71" stroke="var(--acc)" stroke-width="3.5" stroke-linecap="round"/><path d="M88 99 q12 9 24 0" stroke="var(--acc)" stroke-width="4" fill="none" stroke-linecap="round"/>' + eyes(80, 120, 78, 8, '#7ff3ff', '#0b1a2e', '#7ff3ff') + '@ACC@</g>'; } },
    ember: { name: 'Ember', kind: 'Fox', style: 'cute', blurb: 'Quick and cheeky. Loves a streak.', price: 800, colors: ['#f08a24', '#d9534f', '#8e6bd1', '#3a9ad9', '#e8c53a'], cfg: { hat: [100, 52], glass: [100, 88, .95], phones: [100, 80, 1.02], bow: [100, 138] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="46" ry="7" fill="#000" opacity=".22"/><g class="rig">' +
        '<g class="tail" style="transform-origin:140px 172px"><path d="M138 176 Q192 172 184 120 Q170 146 146 148 Z" fill="var(--body)"/><path d="M184 120 Q189 142 172 152 Q180 138 184 120 Z" fill="#fff"/></g>' +
        '<ellipse cx="76" cy="200" rx="15" ry="8" fill="var(--acc)"/><ellipse cx="124" cy="200" rx="15" ry="8" fill="var(--acc)"/>' +
        '<ellipse cx="100" cy="170" rx="40" ry="34" fill="var(--body)"/><ellipse cx="100" cy="176" rx="24" ry="22" fill="#fff"/>' +
        '<path d="M54 72 L48 20 L90 54 Z" fill="var(--body)"/><path d="M60 62 L56 36 L80 54 Z" fill="var(--acc)"/><path d="M146 72 L152 20 L110 54 Z" fill="var(--body)"/><path d="M140 62 L144 36 L120 54 Z" fill="var(--acc)"/>' +
        '<ellipse cx="100" cy="94" rx="56" ry="46" fill="var(--body)"/><path d="M52 100 Q100 150 148 100 Q124 94 100 112 Q76 94 52 100 Z" fill="#fff"/>' +
        '<ellipse cx="100" cy="110" rx="7.5" ry="5.5" fill="#2b1a14"/><path d="M100 115 q-6 8 -12 3 M100 115 q6 8 12 3" stroke="#2b1a14" stroke-width="3" fill="none" stroke-linecap="round"/>' + eyes(76, 124, 88, 8) + '@ACC@</g>'; } },
    sage: { name: 'Sage', kind: 'Owl', style: 'cute', blurb: 'Patient and wise. Flaps its wings when it is pleased.', price: 1200, colors: ['#7b5ea7', '#a0723a', '#3f8f9b', '#cf5c7e', '#6b7a8f'], cfg: { hat: [100, 60], glass: [100, 92, 1.25], phones: [100, 96, 1.04], bow: [100, 138] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="46" ry="7" fill="#000" opacity=".22"/><g class="rig">' +
        '<g class="wingL" style="transform-origin:62px 100px"><ellipse cx="48" cy="132" rx="16" ry="40" transform="rotate(10 48 132)" fill="var(--acc)"/></g><g class="wingR" style="transform-origin:138px 100px"><ellipse cx="152" cy="132" rx="16" ry="40" transform="rotate(-10 152 132)" fill="var(--acc)"/></g>' +
        '<ellipse cx="84" cy="200" rx="12" ry="6" fill="#f5a524"/><ellipse cx="116" cy="200" rx="12" ry="6" fill="#f5a524"/>' +
        '<ellipse cx="100" cy="128" rx="54" ry="68" fill="var(--body)"/><path d="M64 70 L54 30 L88 58 Z" fill="var(--acc)"/><path d="M136 70 L146 30 L112 58 Z" fill="var(--acc)"/>' +
        '<ellipse cx="100" cy="154" rx="34" ry="40" fill="var(--belly)"/><path d="M84 140 q8 9 16 0 M100 140 q8 9 16 0 M84 158 q8 9 16 0 M100 158 q8 9 16 0 M92 176 q8 9 16 0" stroke="var(--acc)" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>' +
        '<circle cx="78" cy="92" r="25" fill="var(--belly)"/><circle cx="122" cy="92" r="25" fill="var(--belly)"/>' + eyes(78, 122, 92, 15) +
        '<path d="M100 100 L91 114 L100 126 L109 114 Z" fill="#f5a524"/>@ACC@</g>'; } },
    spark: { name: 'Spark', kind: 'Dragon', style: 'tough', blurb: 'Tiny and fierce. Puffs a flame when it cheers.', price: 2000, colors: ['#3fae6a', '#e0524d', '#4d8be0', '#a65fd6', '#e0a62a'], cfg: { hat: [100, 42], glass: [100, 88, 1], phones: [100, 82, 1.02], bow: [100, 138] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="46" ry="7" fill="#000" opacity=".22"/><g class="rig">' +
        '<path d="M138 178 Q194 192 186 140 Q176 164 150 162 Z" fill="var(--body)"/>' +
        '<g class="wingL" style="transform-origin:68px 130px"><path d="M66 134 L18 82 L38 118 L22 122 L52 156 Z" fill="var(--acc)"/></g><g class="wingR" style="transform-origin:132px 130px"><path d="M134 134 L182 82 L162 118 L178 122 L148 156 Z" fill="var(--acc)"/></g>' +
        '<ellipse cx="76" cy="200" rx="15" ry="8" fill="var(--acc)"/><ellipse cx="124" cy="200" rx="15" ry="8" fill="var(--acc)"/>' +
        '<ellipse cx="100" cy="164" rx="42" ry="38" fill="var(--body)"/><ellipse cx="100" cy="172" rx="26" ry="28" fill="var(--belly)"/><path d="M82 160 h36 M80 172 h40 M84 184 h32" stroke="var(--acc)" stroke-width="2.5" opacity=".35" stroke-linecap="round"/>' +
        '<path d="M66 60 L58 24 L84 52 Z" fill="#f3e7c9"/><path d="M134 60 L142 24 L116 52 Z" fill="#f3e7c9"/><path class="spike" d="M91 48 L100 28 L109 48 Z" fill="var(--acc)"/>' +
        '<ellipse cx="100" cy="92" rx="52" ry="44" fill="var(--body)"/><ellipse cx="100" cy="112" rx="29" ry="20" fill="var(--belly)"/><circle cx="91" cy="108" r="2.6" fill="#3a2318"/><circle cx="109" cy="108" r="2.6" fill="#3a2318"/>' +
        '<path d="M88 120 q12 9 24 0" stroke="#3a2318" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M64 68 L90 78 M136 68 L110 78" stroke="#1d5a35" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path class="flame" d="M116 122 q16 -12 30 -4 q-8 4 -6 8 q-12 6 -24 -4z" fill="#ffb02e"/>' + eyes(78, 122, 86, 9) + '@ACC@</g>'; } },
    gloop: { name: 'Gloop', kind: 'Slime', style: 'cute', blurb: 'Squishy and happy about everything.', price: 3000, colors: ['#4fc3a1', '#ff8fb0', '#7aa8ff', '#ffc857', '#b69cff'], cfg: { hat: [100, 70], glass: [100, 128, 1.05], phones: [100, 104, 1.25], bow: [100, 176] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="58" ry="7" fill="#000" opacity=".22"/><g class="rig"><g class="slime">' +
        '<path d="M28 192 Q18 122 62 90 Q100 58 138 90 Q182 122 172 192 Q100 210 28 192 Z" fill="var(--body)"/><path d="M28 192 Q100 212 172 192 Q172 202 100 206 Q28 202 28 192 Z" fill="var(--acc)" opacity=".35"/>' +
        '<path d="M58 112 Q64 94 86 86" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/><circle cx="52" cy="128" r="4" fill="#fff" opacity=".5"/>' +
        '<circle cx="66" cy="148" r="8" fill="#ff8fa3" opacity=".5"/><circle cx="134" cy="148" r="8" fill="#ff8fa3" opacity=".5"/><path d="M90 150 q10 11 20 0" stroke="#1b1220" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        eyes(78, 122, 130, 11) + '</g>@ACC@</g>'; } },

    pip: { name: 'Pip', kind: 'Penguin', style: 'cute', blurb: 'Everyone’s first sidekick. Waddles, flaps and loves a quiz.', price: 0, colors: ['#2f3e5c', '#5a3a2e', '#3a6e5a', '#6a3fa0', '#b8344f'], cfg: { hat: [100, 62], glass: [100, 96, 1], phones: [100, 92, 1.05], bow: [100, 150] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="46" ry="7" fill="#000" opacity=".22"/><g class="rig">' +
        '<ellipse cx="78" cy="202" rx="16" ry="7" fill="#f5a524"/><ellipse cx="122" cy="202" rx="16" ry="7" fill="#f5a524"/>' +
        '<g class="wingL" style="transform-origin:54px 110px"><ellipse cx="46" cy="140" rx="12" ry="36" transform="rotate(12 46 140)" fill="var(--body)"/></g><g class="wingR" style="transform-origin:146px 110px"><ellipse cx="154" cy="140" rx="12" ry="36" transform="rotate(-12 154 140)" fill="var(--body)"/></g>' +
        '<ellipse cx="100" cy="128" rx="54" ry="72" fill="var(--body)"/><ellipse cx="100" cy="142" rx="40" ry="56" fill="var(--belly)"/>' +
        '<path d="M64 96 Q100 60 136 96 Q124 118 100 112 Q76 118 64 96 Z" fill="var(--belly)"/>' +
        '<path d="M90 106 L110 106 L100 122 Z" fill="#f5a524"/><circle cx="68" cy="108" r="6" fill="#ff8fa3" opacity=".5"/><circle cx="132" cy="108" r="6" fill="#ff8fa3" opacity=".5"/>' + eyes(80, 120, 92, 9) + '@ACC@</g>'; } },
    rex: { name: 'Rex', kind: 'Dinosaur', style: 'tough', blurb: 'Stomps in with a big grin. Tiny arms, huge energy.', price: 900, colors: ['#5fae3a', '#e0833a', '#4a86d6', '#9a54d1', '#c9453f'], cfg: { hat: [100, 44], glass: [100, 86, 1], phones: [100, 80, 1.02], bow: [100, 140] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="50" ry="7" fill="#000" opacity=".22"/><g class="rig">' +
        '<g class="tail" style="transform-origin:140px 172px"><path d="M138 176 Q196 186 188 134 Q176 160 148 158 Z" fill="var(--body)"/><path d="M168 162 L176 150 L178 166 Z M180 158 L188 146 L190 160 Z" fill="var(--acc)"/></g>' +
        '<ellipse cx="74" cy="200" rx="17" ry="8" fill="var(--acc)"/><ellipse cx="126" cy="200" rx="17" ry="8" fill="var(--acc)"/>' +
        '<ellipse cx="100" cy="166" rx="44" ry="38" fill="var(--body)"/><ellipse cx="100" cy="172" rx="28" ry="26" fill="var(--belly)"/>' +
        '<ellipse cx="62" cy="150" rx="8" ry="6" fill="var(--body)"/><path d="M55 152 l-4 4 M59 154 l-3 5" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="138" cy="150" rx="8" ry="6" fill="var(--body)"/><path d="M145 152 l4 4 M141 154 l3 5" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M88 52 L96 36 L104 52 Z M104 50 L114 34 L120 54 Z M72 56 L78 40 L88 56 Z" fill="var(--acc)" class="spike"/>' +
        '<ellipse cx="100" cy="94" rx="56" ry="46" fill="var(--body)"/><ellipse cx="100" cy="112" rx="36" ry="24" fill="var(--belly)"/>' +
        '<circle cx="92" cy="100" r="2.6" fill="#3a2318"/><circle cx="108" cy="100" r="2.6" fill="#3a2318"/>' +
        '<path d="M74 114 Q100 134 126 114 Z" fill="#7a1f2b"/><path d="M80 115 l4 7 4 -6 M92 118 l4 7 4 -7 M104 118 l4 7 4 -7 M116 116 l4 6 4 -7" stroke="none" fill="#fff"/><path d="M76 114 Q100 134 124 114" stroke="#3a2318" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M64 70 L90 80 M136 70 L110 80" stroke="#2c5a1c" stroke-width="4.5" stroke-linecap="round" opacity=".85"/>' + eyes(78, 122, 88, 9) + '@ACC@</g>'; } },
    fang: { name: 'Fang', kind: 'Wolf', style: 'tough', blurb: 'Cool and loyal, with a red scarf. Howls when you hit a streak.', price: 1000, colors: ['#6f7c93', '#3a3f52', '#b9a487', '#4f7ea6', '#8b5a3c'], cfg: { hat: [100, 46], glass: [100, 88, .95], phones: [100, 80, 1], bow: [100, 140] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="46" ry="7" fill="#000" opacity=".22"/><g class="rig">' +
        '<g class="tail" style="transform-origin:140px 172px"><path d="M138 178 Q196 180 186 120 Q172 150 146 150 Z" fill="var(--body)"/><path d="M186 120 Q190 142 174 154 Q182 138 186 120 Z" fill="var(--belly)"/></g>' +
        '<ellipse cx="76" cy="200" rx="15" ry="8" fill="var(--acc)"/><ellipse cx="124" cy="200" rx="15" ry="8" fill="var(--acc)"/>' +
        '<ellipse cx="100" cy="170" rx="40" ry="34" fill="var(--body)"/><ellipse cx="100" cy="178" rx="22" ry="22" fill="var(--belly)"/>' +
        '<path d="M56 76 L50 14 L92 54 Z" fill="var(--body)"/><path d="M62 66 L58 34 L82 54 Z" fill="var(--acc)"/><path d="M144 76 L150 14 L108 54 Z" fill="var(--body)"/><path d="M138 66 L142 34 L118 54 Z" fill="var(--acc)"/>' +
        '<ellipse cx="100" cy="94" rx="52" ry="46" fill="var(--body)"/><path d="M58 102 Q100 156 142 102 Q120 94 100 112 Q80 94 58 102 Z" fill="var(--belly)"/>' +
        '<path d="M92 108 L108 108 L100 118 Z" fill="#241a1a"/><path d="M100 118 q-6 8 -13 3 M100 118 q6 8 13 3" stroke="#241a1a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M66 72 L90 80 M134 72 L110 80" stroke="#2a3040" stroke-width="4.5" stroke-linecap="round" opacity=".8"/>' + eyes(78, 122, 90, 8) +
        '<path d="M62 134 Q100 154 138 134 L136 148 Q100 168 64 148 Z" fill="#d6343f"/><path d="M118 152 L134 184 L120 182 L110 158 Z" fill="#b82a35"/>@ACC@</g>'; } },
    chomp: { name: 'Chomp', kind: 'Shark', style: 'tough', blurb: 'All teeth and big ideas. Splashes when it cheers.', price: 1500, colors: ['#4f8fc7', '#5b6b7a', '#d9604f', '#3fa37a', '#8a5fd0'], cfg: { hat: [100, 40], glass: [100, 92, 1], phones: [100, 90, 1.05], bow: [100, 150] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="46" ry="7" fill="#000" opacity=".22"/><g class="rig">' +
        '<g class="tail" style="transform-origin:100px 190px"><path d="M78 188 L58 214 L100 202 L142 214 L122 188 Z" fill="var(--acc)"/></g>' +
        '<g class="wingL" style="transform-origin:56px 130px"><path d="M58 126 L22 150 L56 156 Z" fill="var(--acc)"/></g><g class="wingR" style="transform-origin:144px 130px"><path d="M142 126 L178 150 L144 156 Z" fill="var(--acc)"/></g>' +
        '<ellipse cx="100" cy="124" rx="56" ry="72" fill="var(--body)"/><ellipse cx="100" cy="156" rx="38" ry="42" fill="var(--belly)"/>' +
        '<path class="spike" d="M100 24 L124 66 L76 66 Z" fill="var(--acc)"/><path d="M62 122 q-6 8 0 16 M66 118 q-6 12 0 24" stroke="var(--acc)" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/><path d="M138 122 q6 8 0 16 M134 118 q6 12 0 24" stroke="var(--acc)" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>' +
        '<path d="M64 118 Q100 154 136 118 Z" fill="#7a1f2b"/><path d="M70 118 l5 9 5 -9 M82 124 l5 9 5 -10 M96 128 l4 9 4 -9 M108 124 l5 9 5 -10 M120 119 l5 8 4 -8" fill="#fff" stroke="none"/><path d="M66 118 Q100 154 134 118" stroke="#1f3040" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M66 82 L90 92 M134 82 L110 92" stroke="#1f3a52" stroke-width="4.5" stroke-linecap="round" opacity=".85"/>' + eyes(80, 120, 98, 8) + '@ACC@</g>'; } },
    shadow: { name: 'Shadow', kind: 'Ninja', style: 'tough', blurb: 'Silent, quick and a little bit serious.', price: 1800, colors: ['#2b2f3a', '#3a2a55', '#1f4a45', '#5a2a2a', '#3c4a63'], cfg: { hat: [100, 46], glass: [100, 96, 1], phones: [100, 92, 1.05], bow: [100, 142] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="46" ry="7" fill="#000" opacity=".22"/><g class="rig">' +
        '<ellipse cx="76" cy="200" rx="16" ry="8" fill="var(--acc)"/><ellipse cx="124" cy="200" rx="16" ry="8" fill="var(--acc)"/>' +
        '<ellipse cx="100" cy="168" rx="42" ry="36" fill="var(--body)"/><rect x="62" y="162" width="76" height="12" rx="5" fill="#d6343f"/><rect x="94" y="160" width="12" height="16" rx="3" fill="#b82a35"/>' +
        '<ellipse cx="58" cy="162" rx="11" ry="22" transform="rotate(18 58 162)" fill="var(--body)"/><g class="wave"><ellipse cx="146" cy="160" rx="11" ry="22" transform="rotate(-20 146 160)" fill="var(--body)"/></g>' +
        '<circle cx="100" cy="94" r="54" fill="var(--body)"/><rect x="56" y="80" width="88" height="34" rx="17" fill="#f2c9a0"/>' +
        '<g class="wingR" style="transform-origin:150px 76px"><path d="M148 70 L188 58 L180 76 L190 88 L148 84 Z" fill="#d6343f"/></g><path d="M46 70 Q100 56 154 70 L154 86 Q100 72 46 86 Z" fill="#d6343f"/><rect x="86" y="66" width="28" height="20" rx="4" fill="#9aa3b3"/><path d="M95 70 l10 6 -10 6" stroke="#2b2f3a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M64 88 L90 97 M136 88 L110 97" stroke="#1b1220" stroke-width="4.5" stroke-linecap="round"/>' + eyes(80, 120, 99, 8) + '@ACC@</g>'; } },
    astro: { name: 'Astro', kind: 'Astronaut', style: 'tough', blurb: 'Explores one question at a time. Floats a little.', price: 2200, colors: ['#eef1f6', '#f4d28a', '#c7d6f2', '#f2b8c6', '#b9e3c6'], cfg: { hat: [100, 40], glass: [100, 96, 1], phones: [100, 92, 1.06], bow: [100, 146] },
      body: function () { return '<ellipse class="shadow" cx="100" cy="208" rx="46" ry="7" fill="#000" opacity=".22"/><g class="rig">' +
        '<rect x="56" y="124" width="14" height="48" rx="6" fill="#9aa6bd"/><rect x="130" y="124" width="14" height="48" rx="6" fill="#9aa6bd"/>' +
        '<ellipse cx="78" cy="200" rx="17" ry="9" fill="#f08a24"/><ellipse cx="122" cy="200" rx="17" ry="9" fill="#f08a24"/>' +
        '<ellipse cx="100" cy="170" rx="42" ry="36" fill="var(--body)"/><rect x="82" y="154" width="36" height="26" rx="7" fill="#10223b"/><circle cx="92" cy="167" r="4" fill="#3de0ff"/><circle cx="104" cy="167" r="4" fill="#ffd54a"/><circle cx="114" cy="167" r="3" fill="#ff6b8a"/>' +
        '<ellipse cx="60" cy="162" rx="11" ry="22" transform="rotate(18 60 162)" fill="var(--body)"/><circle cx="52" cy="180" r="8" fill="#f08a24"/><g class="wave"><ellipse cx="146" cy="160" rx="11" ry="22" transform="rotate(-20 146 160)" fill="var(--body)"/><circle cx="154" cy="178" r="8" fill="#f08a24"/></g>' +
        '<circle cx="100" cy="94" r="56" fill="var(--body)"/><circle cx="100" cy="94" r="56" fill="none" stroke="#c9d2e3" stroke-width="5"/>' +
        '<ellipse cx="100" cy="96" rx="44" ry="38" fill="#1d2a4a"/><path d="M68 80 Q74 66 92 62" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".5"/>' +
        '<path d="M88 112 q12 8 24 0" stroke="#7ff3ff" stroke-width="3.5" fill="none" stroke-linecap="round"/>' + eyes(82, 118, 94, 8, '#7ff3ff', '#0b1a2e', '#7ff3ff') +
        '<g class="antenna"><line x1="138" y1="52" x2="150" y2="34" stroke="#9aa6bd" stroke-width="4" stroke-linecap="round"/><circle class="pulse" cx="151" cy="32" r="5" fill="#ff6b8a"/></g>@ACC@</g>'; } }
  };

  var ORDER = ['ted', 'pip', 'bolt', 'ember', 'rex', 'fang', 'sage', 'spark', 'chomp', 'shadow', 'astro', 'gloop'];
  var HATS = { none: ['None', 0], grad: ['Grad cap', 150], wizard: ['Wizard hat', 300], crown: ['Crown', 400] };
  var EXTRAS = { glass: ['Sunglasses', 200], phones: ['Headphones', 250], bow: ['Bow tie', 100] };
  var CPRICE = 100;

  function acc(id, o) {
    var c = CH[id].cfg, s = '';
    if (o.phones) s += '<g transform="translate(' + c.phones[0] + ' ' + c.phones[1] + ') scale(' + c.phones[2] + ')"><path d="M-50 12 Q-52 -50 0 -50 Q52 -50 50 12" stroke="#2b2b38" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="-62" y="-4" width="17" height="34" rx="8" fill="#e6405e"/><rect x="45" y="-4" width="17" height="34" rx="8" fill="#e6405e"/></g>';
    if (o.bow) s += '<g transform="translate(' + c.bow[0] + ' ' + c.bow[1] + ')"><path d="M0 0 L-20 -11 L-20 11 Z M0 0 L20 -11 L20 11 Z" fill="#e6405e"/><circle r="6" fill="#b82a45"/></g>';
    if (o.glass) s += '<g transform="translate(' + c.glass[0] + ' ' + c.glass[1] + ') scale(' + c.glass[2] + ')"><rect x="-40" y="-13" width="35" height="26" rx="10" fill="#111" opacity=".93"/><rect x="5" y="-13" width="35" height="26" rx="10" fill="#111" opacity=".93"/><path d="M-5 -4 H5" stroke="#111" stroke-width="4"/><path d="M-34 -7 l9 -3 M11 -7 l9 -3" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/></g>';
    var h = '<g transform="translate(' + c.hat[0] + ' ' + c.hat[1] + ')">';
    if (o.hat === 'grad') s += h + '<path d="M-20 6 v14 q20 10 40 0 v-14" fill="#2f2f3d"/><path d="M-38 2 L0 -14 L38 2 L0 18 Z" fill="#1f1f2b"/><path d="M30 5 L32 24" stroke="#f6b93b" stroke-width="3"/><circle cx="32" cy="26" r="4" fill="#f6b93b"/></g>';
    if (o.hat === 'wizard') s += h + '<ellipse cx="0" cy="6" rx="40" ry="9" fill="#4b2b95"/><path d="M-25 4 L-4 -58 Q2 -66 8 -58 L28 4 Z" fill="#6a43d1"/><path d="M-26 2 Q0 12 28 2 L25 -7 Q0 3 -23 -7 Z" fill="#f6b93b"/><path d="M5 -30 l3 8 8 1 -6 5 2 8 -7 -4 -7 4 2 -8 -6 -5 8 -1z" fill="#ffd54a"/></g>';
    if (o.hat === 'crown') s += h + '<path d="M-30 8 L-32 -16 L-15 -2 L0 -26 L15 -2 L32 -16 L30 8 Z" fill="#ffc93c" stroke="#d49a10" stroke-width="2" stroke-linejoin="round"/><circle cx="-18" cy="0" r="3.5" fill="#e6405e"/><circle cx="0" cy="-8" r="4" fill="#3ea6ff"/><circle cx="18" cy="0" r="3.5" fill="#3fcf7a"/></g>';
    return s;
  }
  function svg(id, st) {
    var ch = CH[id], col = st.color || ch.colors[0];
    var o = { hat: st.hat || 'none', glass: !!st.glass, phones: !!st.phones, bow: !!st.bow };
    var style = '--body:' + col + ';--belly:color-mix(in srgb,' + col + ' 42%,#fff);--acc:' + (ch.accFixed || 'color-mix(in srgb,' + col + ' 62%,#000)');
    return '<svg class="sk mood-' + (st.mood || 'idle') + (o.hat !== 'none' ? ' has-hat' : '') + '" viewBox="0 0 200 220" style="' + style + '" role="img" aria-label="' + ch.name + ' the ' + ch.kind.toLowerCase() + '">' + ch.body().replace('@ACC@', acc(id, o)) + EXTRA + '</svg>';
  }

  window.SK = { CH: CH, ORDER: ORDER, HATS: HATS, EXTRAS: EXTRAS, CPRICE: CPRICE, svg: svg };
})();
