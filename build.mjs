import { readFileSync, writeFileSync } from 'node:fs';

const themes = {
  dark: {
    ink: '#f0f3f6', muted: '#9aa4b0', line: '#30363d', panel: '#161b22', raised: '#222932',
    soft: '#3a434e', orange: '#ff7a45', onOrange: '#1a0d06', green: '#4cc2a8',
  },
  light: {
    ink: '#1c2126', muted: '#5b6570', line: '#d0d7de', panel: '#ffffff', raised: '#eef1f4',
    soft: '#c9d1d9', orange: '#d9480f', onOrange: '#ffffff', green: '#0f8a70',
  },
};

const css = readFileSync(new URL('hero.css', import.meta.url), 'utf8');
const font = "-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif";

const rect = (x, y, w, h, fill, r = 4, attrs = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${attrs}/>`;
const circle = (x, y, r, fill, attrs = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${attrs}/>`;
const text = (x, y, value, size, fill, attrs = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${attrs}>${value}</text>`;
const tick = (x, y, color) =>
  `<path d="M${x} ${y}l3 3 6-6" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`;
const svg = (width, height, title, style, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="${font}" role="img"><title>${title}</title><style>${style}</style>${body}</svg>\n`;

const bold = 'font-weight="700"';
const semibold = 'font-weight="600"';
const centered = 'text-anchor="middle"';

const columns = [22, 146, 270];

function website(c, show) {
  const picture = rect(212, 50, 172, 112, c.raised, 8) + circle(346, 80, 13, c.orange)
    + `<path d="M212 154l48-46 34 30 26-20 64 42a8 8 0 0 1-8 2H220a8 8 0 0 1-8-8z" fill="${c.green}"/>`;
  return [
    show('up', 0.1, circle(28, 24, 7, c.orange) + rect(250, 20, 34, 7, c.soft) + rect(296, 20, 34, 7, c.soft) + rect(342, 20, 40, 7, c.soft)),
    show('up', 0.4, rect(22, 56, 160, 16, c.ink) + rect(22, 79, 118, 16, c.ink)),
    show('up', 0.6, rect(22, 108, 150, 6, c.soft) + rect(22, 120, 132, 6, c.soft) + picture),
    show('up', 0.8, rect(22, 138, 78, 22, c.orange, 11)),
    ...columns.map((x, i) => show('up', 1.1 + i * 0.15,
      rect(x, 180, 114, 44, c.raised, 6) + rect(x + 10, 192, 50, 6, c.ink) + rect(x + 10, 206, 84, 5, c.soft))),
  ];
}

const mug = 'M-15-16h24v30a5 5 0 0 1-5 5h-14a5 5 0 0 1-5-5zM9-9h5a7 7 0 0 1 0 17H9v-5h4a3 3 0 0 0 0-7H9z';
const shirt = 'M-10-20l-16 10 6 11 6-3v22h28V-2l6 3 6-11-16-10a10 8 0 0 1-20 0z';
const lamp = 'M-12-20h24l8 22h-40zM-2 2h4v13h9v5h-22v-5h9z';

function store(c, show) {
  const product = (shape, color, x, button) => rect(x, 48, 114, 150, c.raised, 8)
    + `<path transform="translate(${x + 57} 96) scale(1.25)" fill="${color}" d="${shape}"/>`
    + rect(x + 12, 140, 56, 6, c.ink) + rect(x + 12, 152, 34, 5, c.soft) + rect(x + 12, 168, 90, 18, button, 9);
  const cart = `<path d="M352 14h5l5 14h14l4-10h-20" fill="none" stroke="${c.ink}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`
    + circle(364, 33, 2, c.ink) + circle(374, 33, 2, c.ink);
  return [
    show('up', 0.1, rect(22, 18, 90, 10, c.ink) + cart),
    show('up', 0.25, product(mug, c.green, 22, c.soft)),
    show('up', 0.4, product(shirt, c.orange, 146, c.orange)),
    show('up', 0.55, product(lamp, c.ink, 270, c.soft)),
    show('fly', 1.7, circle(203, 177, 6, c.orange)),
    show('pop', 2.2, circle(382, 14, 8, c.orange) + text(382, 18, '1', 11, c.onOrange, `${centered} ${bold}`)),
    show('cursor', 0.8, `<path d="M0 0v17l4.5-4 3 7 3.5-1.5-3-7 6-.5z" fill="${c.ink}" stroke="${c.panel}" stroke-width="1.5"/>`),
    show('up', 2.7, rect(123, 206, 160, 28, c.green, 14) + tick(141, 220, c.panel) + text(161, 225, 'Order confirmed', 13, c.panel, semibold)),
  ];
}

function integrations(c, show) {
  const services = [['Payments', 70, 50], ['Shipping', 336, 50], ['CRM', 70, 190], ['Webhooks', 336, 190]];
  const link = (x, y) => {
    const incoming = x < 203;
    const path = incoming ? `M${x} ${y}L203 120` : `M203 120L${x} ${y}`;
    return `<path d="${path}" stroke="${c.line}" stroke-width="2"/><path class="flow" d="${path}" stroke="${incoming ? c.orange : c.green}"/>`;
  };
  return [
    ...services.map(([, x, y], i) => show('up', 0.3 + i * 0.12, link(x, y))),
    show('up', 0.1, circle(203, 120, 34, c.orange) + text(203, 127, 'API', 20, c.onOrange, `${centered} ${bold}`)),
    ...services.map(([name, x, y], i) => show('up', 0.4 + i * 0.12,
      rect(x - 48, y - 18, 96, 36, c.raised, 8, `stroke="${c.line}"`) + text(x, y + 5, name, 14, c.ink, `${centered} ${semibold}`))),
    ...services.map(([, x, y], i) => show('pop', 1.4 + i * 0.35, circle(x + 46, y - 17, 9, c.green) + tick(x + 42, y - 17, c.panel))),
  ];
}

function chat(c, show) {
  const received = (y, width, message) => rect(22, y, width, 32, c.raised, 16) + text(38, y + 21, message, 14, c.ink);
  const sent = (y, width, message) => rect(384 - width, y, width, 32, c.orange, 16) + text(400 - width, y + 21, message, 14, c.onOrange);
  return [
    show('up', 0.1, circle(30, 22, 5, c.green, 'class="pulse"') + text(44, 27, 'Connected', 13, c.muted)),
    show('up', 0.4, received(46, 150, 'is the fix online?')),
    show('up', 1.1, sent(88, 152, 'yep, just pushed it')),
    show('up', 1.8, received(130, 190, 'oh nice, no refresh at all')),
    show('up', 2.5, sent(172, 108, 'websocket :)')),
  ];
}

function dashboard(c, show) {
  const totals = [[c.orange, 66], [c.ink, 48], [c.green, 78]];
  const bars = [38, 56, 46, 72, 62, 88, 104];
  return [
    ...totals.map(([color, width], i) => show('up', 0.1 + i * 0.12,
      rect(columns[i], 18, 114, 46, c.raised, 6) + rect(columns[i] + 10, 28, 40, 5, c.soft) + rect(columns[i] + 10, 42, width, 10, color))),
    show('up', 0.4, rect(22, 76, 238, 148, c.raised, 6) + rect(270, 76, 114, 148, c.raised, 6)),
    ...bars.map((h, i) => show('grow', 0.6 + i * 0.09, rect(36 + i * 31, 212 - h, 20, h, i === bars.length - 1 ? c.orange : c.soft, 3))),
    show('draw', 0.9, circle(327, 140, 34, 'none', `stroke="${c.green}" stroke-width="13" pathLength="100" transform="rotate(-90 327 140)"`)),
    show('up', 1.3, rect(290, 192, 74, 6, c.ink) + rect(300, 206, 54, 5, c.soft)),
  ];
}

function virtualization(c, show) {
  const host = (name, color, x, delay, machines) => [
    show('up', 0.1 + delay, rect(x, 16, 176, 208, c.raised, 8) + rect(x + 14, 30, 16, 6, color, 2) + rect(x + 14, 39, 16, 6, color, 2) + text(x + 40, 43, name, 15, c.ink, bold)),
    ...machines.flatMap(([vm, load], i) => {
      const y = 58 + i * 53;
      const start = 0.6 + i * 0.35 + delay;
      return [
        show('up', start, rect(x + 12, y, 152, 44, c.panel, 6, `stroke="${c.line}"`) + text(x + 24, y + 19, vm, 13, c.ink, semibold)
          + rect(x + 24, y + 28, 104, 5, c.soft, 2) + rect(x + 24, y + 28, load, 5, color, 2)),
        show('pop', start + 0.4, circle(x + 148, y + 15, 5, c.green)),
      ];
    }),
  ];
  return [
    ...host('Proxmox', c.orange, 22, 0, [['web-01', 44], ['db-01', 62], ['cache-01', 26]]),
    ...host('VMware', c.green, 208, 0.15, [['app-01', 54], ['mail-01', 30], ['backup-01', 70]]),
  ];
}

const scenes = [
  ['Websites', website],
  ['Online stores', store],
  ['API integrations', integrations],
  ['Real-time apps', chat],
  ['Dashboards', dashboard],
  ['Virtual servers', virtualization],
];
const sceneSeconds = 4;

function hero(c) {
  const delay = seconds => `style="animation-delay:${+seconds.toFixed(2)}s"`;
  const share = 100 / scenes.length;

  const words = scenes.map(([name], i) =>
    `<g class="word s${i}" ${delay(i * sceneSeconds)}>${text(0, 208, name, 40, c.orange, `${bold} letter-spacing="-1" ${delay(i * sceneSeconds)}`)}</g>`);

  const progress = scenes.map((_, i) => {
    const reset = 100 - i * share;
    return `<style>@keyframes bar${i}{${share.toFixed(2)}%,${(reset - 0.1).toFixed(2)}%{transform:none}0%,${reset.toFixed(2)}%,100%{transform:scaleX(0)}}</style>`
      + rect(i * 68, 248, 60, 4, c.line, 2)
      + rect(i * 68, 248, 60, 4, c.orange, 2, `class="bar" style="animation-name:bar${i};animation-delay:${i * sceneSeconds}s"`);
  });

  const pages = scenes.map(([, draw], i) => {
    const show = (animation, seconds, body) => `<g class="${animation}" ${delay(i * sceneSeconds + seconds)}>${body}</g>`;
    return `<g class="scene s${i}" ${delay(i * sceneSeconds)}>${draw(c, show).join('')}</g>`;
  });

  const browser = rect(0.5, 0.5, 406, 268, c.panel, 10, `stroke="${c.line}"`) + `<path d="M0 28.5H406" stroke="${c.line}"/>`
    + [17, 32, 47].map(x => circle(x, 14.5, 4.5, c.soft)).join('') + rect(120, 7, 168, 15, c.raised, 7);

  return svg(846, 300, `Neutron, full-stack developer: ${scenes.map(([name]) => name).join(', ')}`, css, `
<clipPath id="slot"><rect y="172" width="420" height="52"/></clipPath>
<clipPath id="page"><path d="M0 0H406V230a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10z"/></clipPath>
${text(0, 46, 'Full-stack developer, Italy', 17, c.muted)}
${text(-3, 112, 'Neutron', 68, c.ink, 'font-weight="800" letter-spacing="-2"')}
${text(0, 162, 'I build', 24, c.muted)}
<g clip-path="url(#slot)">${words.join('')}</g>
${progress.join('')}
<g transform="translate(439 15)">${browser}<g transform="translate(0 28)" clip-path="url(#page)">
${pages.join('\n')}
</g></g>`);
}

function diagram(c) {
  const node = (x, y, width, title, detail, stroke = c.line) => rect(x, y, width, 64, c.panel, 10, `stroke="${stroke}" stroke-width="1.5"`)
    + text(x + width / 2, y + 28, title, 16, c.ink, `${centered} ${bold}`)
    + text(x + width / 2, y + 48, detail, 13, c.muted, centered);
  const edge = (path, color, delay) => `<path d="${path}" fill="none" stroke="${c.line}" stroke-width="2"/>`
    + `<path class="flow" d="${path}" stroke="${color}" style="animation-delay:${delay}s"/>`;

  return svg(846, 244, 'Browser, web platform, real-time server, database and external services', `
.flow { fill: none; stroke-width: 7; stroke-linecap: round; stroke-dasharray: 0 46; animation: flow 1.6s linear infinite }
@keyframes flow { to { stroke-dashoffset: -46 } }
@media (prefers-reduced-motion: reduce) { .flow { animation: none } }
`, [
    edge('M186 112C240 112 240 50 300 50', c.orange, 0),
    edge('M186 132C240 132 240 194 300 194', c.green, -0.4),
    edge('M540 50H650', c.orange, -0.7),
    edge('M540 66C600 66 590 178 650 178', c.orange, -0.2),
    edge('M540 202H650', c.green, -0.9),
    node(2, 90, 184, 'Browser', 'TypeScript, React', c.orange),
    node(300, 18, 240, 'Websites, stores, APIs', 'PHP, Laravel, Node.js'),
    node(300, 162, 240, 'Real-time server', 'C#, Java, Rust'),
    node(650, 18, 194, 'External services', 'Payments, shipping, CRM'),
    node(650, 162, 194, 'Database', 'MariaDB, SQL Server'),
    text(196, 62, 'HTTPS', 13, c.muted),
    text(196, 212, 'WebSocket', 13, c.muted),
  ].join('\n'));
}

for (const [name, colors] of Object.entries(themes)) {
  writeFileSync(new URL(`hero-${name}.svg`, import.meta.url), hero(colors));
  writeFileSync(new URL(`flow-${name}.svg`, import.meta.url), diagram(colors));
}
