/* Decorative line art, drawn once so every section shares one hand. */
const leaf = (x, y, a, s) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C14-15 40-15 58 0C40 15 14 15 0 0ZM4 0H44"/></g>`;
function branch() {
  let d = '<path d="M0 300C110 270 190 210 250 140S370 40 470 20"/>';
  const pts = [[40,288,-70,35],[85,268,-78,30],[130,240,-95,15],[175,205,-100,8],[215,172,-108,-2],[255,134,-118,-12],[300,100,-105,-5],[345,70,-92,0],[395,45,-85,5]];
  pts.forEach(([x, y, up, down], i) => {
    const s = 1.25 - i * 0.07;
    d += leaf(x, y, up, s) + leaf(x + 14, y - 8, down, s);
  });
  d += '<circle cx="160" cy="232" r="9"/><circle cx="318" cy="102" r="7"/>';
  return d + leaf(470, 20, -15, .7);
}
/* three receding hills with olive trees: depth without another photograph */
function ridge() {
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2 0C0-8-3-14-1-20L2-20C3-13 1-7 3 0Z"/><circle cy="-30" r="15"/><circle cx="-13" cy="-23" r="11"/><circle cx="13" cy="-24" r="12"/><circle cx="5" cy="-39" r="10"/></g>`;
  const hill = (cls, y, amp, n, s, phase) => {
    const at = x => y + Math.sin(x / 190 + phase) * amp + Math.sin(x / 71 + phase * 2) * amp * .3;
    let d = 'M0 260';
    for (let x = 0; x <= 1440; x += 24) d += `L${x} ${at(x).toFixed(1)}`;
    let trees = '';
    for (let i = 0; i < n; i++) {
      const x = (i + .5) * 1440 / n + Math.sin(i * 7.3 + phase) * 30;
      trees += tree(x.toFixed(1), (at(x) + 3).toFixed(1), (s * (.75 + Math.abs(Math.sin(i * 3.7)) * .6)).toFixed(2));
    }
    return `<g class="${cls}"><path d="${d}L1440 260Z"/>${trees}</g>`;
  };
  const lights = [[210, 232], [388, 218], [655, 240], [902, 222], [1130, 236], [1322, 226]]
    .map(([x, y]) => `<circle class="halo" cx="${x}" cy="${y}" r="13"/><circle class="lamp" cx="${x}" cy="${y}" r="2.4"/>`).join('');
  return `<svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice">${hill('far', 160, 20, 26, .7, 1) + hill('mid', 196, 16, 17, .95, 3) + hill('near', 232, 10, 9, 1.2, 5) + lights}</svg>`;
}
export const art = {
  ridge,
  // stepping stones laid across a corner, like the garden paths
  pavers: () => {
    const path = () => Array.from({ length: 9 }, (_, i) => {
      const x = i * 62, y = 330 - i * 34, k = 1 - i * .055;
      return `<g transform="translate(${x} ${y}) rotate(-29) scale(${k})"><path d="M0 0h54v38H0Z"/><path d="M6 6h42v26H6Z"/></g>`;
    }).join('');
    const svg = pos => `<svg viewBox="-20 0 580 400" style="${pos}">${path()}</svg>`;
    return svg('width:min(520px,70vw);left:-60px;bottom:-30px') + svg('width:min(440px,60vw);right:-50px;top:40px;transform:scaleY(-1)');
  },
  // a survey plan of the plots, echoing the view from above
  plot: () => {
    const plan = () => {
      let d = '<path d="M0 0h420v300H0ZM0 108h420M0 140h420M140 0v108M280 0v108M105 140v160M210 140v160M315 140v160"/>';
      for (let x = 12; x < 420; x += 22) d += `<path d="M${x - 5} 124l5-6 5 6-5 6Z"/>`;
      [[20, 165], [125, 165], [230, 165], [335, 165]].forEach(([x, y], i) => {
        d += `<path d="M${x} ${y + 26}l${32} -22 32 22v46h-64Z M${x + 32} ${y + 4}v68"/>`;
        for (let k = 0; k < 4; k++) d += `<path d="M${x + k * 18} ${y + 100}h8v8h-8Z"/>`;
        d += `<path d="M${x + i * 6} 24h64v60h-64Z" stroke-dasharray="3 6"/>`;
      });
      return d;
    };
    const svg = pos => `<svg viewBox="-4 -4 428 308" style="${pos}">${plan()}</svg>`;
    return svg('width:min(620px,80vw);right:-190px;top:-70px;transform:rotate(-12deg)') + svg('width:min(480px,70vw);left:-210px;bottom:-90px;transform:rotate(9deg)');
  },
  // orchard rows running to a vanishing point, drawn as planted dots
  orchard: () => {
    let d = '';
    for (let row = -9; row <= 9; row++) for (let k = 1; k <= 11; k++) {
      const t = (k / 11) ** 1.9, x = 600 + row * (14 + 150 * t), y = 20 + 380 * t, r = 1 + 6 * t;
      d += `<path d="M${x.toFixed(1)} ${(y - r).toFixed(1)}l${r.toFixed(1)} ${r.toFixed(1)} ${(-r).toFixed(1)} ${r.toFixed(1)} ${(-r).toFixed(1)} ${(-r).toFixed(1)}Z"/>`;
    }
    return `<svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" style="width:100%;height:55%;left:0;bottom:0">${d}</svg>`;
  },
  // the footer compass, in three parts so each can turn on its own
  compass: () => {
    const ticks = Array.from({ length: 72 }, (_, i) => `<path transform="rotate(${i * 5} 300 300)" d="M300 16v${i % 9 ? 10 : 24}"/>`).join('');
    return `<svg viewBox="0 0 600 600">
      <g class="c-dial">${ticks}</g>
      <g class="c-rose"><path d="M300 92l208 208-208 208L92 300ZM300 40v520M40 300h520"/></g>
      <g class="c-needle"><path d="M300 40L332 268 560 300 332 332 300 560 268 332 40 300 268 268Z"/>
        <path class="north" d="M300 40L332 268 300 300 268 268Z"/><path class="south" d="M300 560L268 332 300 300 332 332Z"/><circle cx="300" cy="300" r="9"/></g>
    </svg>`;
  },
  // the countryside from above: farm parcels, crop rows, tree lines and the road through them
  fields: () => {
    const xs = [0, 150, 330, 450, 640, 790, 980, 1110, 1280], ys = [0, 120, 250, 350, 500, 610, 760];
    let d = '';
    for (let r = 0; r < ys.length - 1; r++) for (let c = 0; c < xs.length - 1; c++) {
      const x = xs[c] + 5, y = ys[r] + 5, w = xs[c + 1] - xs[c] - 10, h = ys[r + 1] - ys[r] - 10, k = (r * 5 + c * 3) % 7;
      d += `<path class="plot p${k % 4}" d="M${x} ${y}h${w}v${h}h${-w}Z"/>`;
      if (k === 1 || k === 4) for (let i = 14; i < w; i += 16) d += `<path class="row" d="M${x + i} ${y + 8}v${h - 16}"/>`;
      if (k === 2) for (let i = 14; i < h; i += 16) d += `<path class="row" d="M${x + 8} ${y + i}h${w - 16}"/>`;
      if (k === 5) for (let i = 18; i < w; i += 26) for (let j = 18; j < h; j += 26) d += `<circle class="tree" cx="${x + i}" cy="${y + j}" r="6"/>`;
    }
    for (let x = 12; x < 1280; x += 22) d += `<circle class="tree" cx="${x}" cy="${350 + (x % 3)}" r="${5 + x % 4}"/>`;
    [[360, 150], [398, 176], [820, 520], [860, 520]].forEach(([x, y]) => { d += `<path class="roof" d="M${x} ${y}l15-13 15 13v18h-30Z"/>`; });
    d += '<path class="way" d="M-20 700L420 350 640 250 1300-30"/><path class="lane" d="M-20 700L420 350 640 250 1300-30"/>';
    return `<svg viewBox="0 0 1280 760" preserveAspectRatio="xMidYMid slice"><g transform="translate(640 380) rotate(-9) scale(1.16) translate(-640 -380)">${d}</g></svg>`;
  },
};
