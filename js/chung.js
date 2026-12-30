const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const tron = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const itDong = matchMedia('(prefers-reduced-motion:reduce)').matches;

function vePho() {
  const mau = ['#f7cf6b', '#f59e8b', '#8fd3b6', '#fbe9c6', '#86b6e6', '#f3b1c6', '#f7cf6b', '#8fd3b6', '#f59e8b', '#fbe9c6'];
  const cao = [210, 250, 180, 235, 200, 260, 190, 240, 205, 230];
  const nha = mau.map((m, i) => {
    const x = i * 120, y = 420 - cao[i], cua = ['#e8342f', '#1f7ae0', '#23a455'][i % 3];
    const tang = Array.from({ length: Math.floor((cao[i] - 110) / 62) + 1 }, (_, t) => {
      const ty = y + 24 + t * 62;
      return ty > 310 ? '' : `<rect x="${x + 22}" y="${ty}" width="32" height="38" rx="3" fill="#5c8fa8"/><rect x="${x + 66}" y="${ty}" width="32" height="38" rx="3" fill="#5c8fa8"/><path d="M${x + 14} ${ty + 44}h92" stroke="#fff" stroke-width="6"/>`;
    }).join('');
    const mai = i % 2 ? `<path d="M${x - 2} ${y}L${x + 60} ${y - 34}L${x + 122} ${y}Z" fill="#c4553b"/>` : `<rect x="${x + 70}" y="${y - 30}" width="34" height="22" rx="10" fill="#dfe6ea"/><path d="M${x + 76} ${y}v-8M${x + 98} ${y}v-8" stroke="#8a96a0" stroke-width="4"/><path d="M${x} ${y}h120" stroke="#fff" stroke-width="10"/>`;
    const soc = Array.from({ length: 6 }, (_, k) => `<rect x="${x + 8 + k * 17.4}" y="340" width="17.4" height="20" fill="${k % 2 ? '#fff' : cua}"/>`).join('');
    return `<rect x="${x}" y="${y}" width="120" height="${cao[i]}" fill="${m}"/>${mai}${tang}<rect x="${x + 18}" y="356" width="84" height="64" fill="#6d5a4c"/>${soc}`;
  }).join('');
  $('pho').innerHTML = `${[-1200, 0, 1200].map(x => `<g transform="translate(${x})">${nha}</g>`).join('')}<path d="M-1200 132Q-600 184 0 132Q600 184 1200 132Q1800 184 2400 132M-1200 146Q-600 204 0 146Q600 204 1200 146Q1800 204 2400 146" fill="none" stroke="#23303b" stroke-width="3"/><g id="chim"></g>`;
}
function veChim(so) {
  const cach = Math.min(50, 400 / so);
  $('chim').innerHTML = Array.from({ length: so }, (_, i) => {
    const x = 600 + (i - (so - 1) / 2) * cach, y = 132 + 26 * (1 - ((x - 600) / 600) ** 2);
    return `<g class="chim" transform="translate(${x} ${y}) scale(.75)"><g><path d="M-19-9-32-3-18-2Z" fill="#7a4a2b"/><ellipse cy="-13" rx="19" ry="14" fill="#9c6238"/><ellipse cx="5" cy="-8" rx="11" ry="8" fill="#fbe9c6"/><circle cx="13" cy="-26" r="11" fill="#9c6238"/><path d="M23-28 34-24 23-21Z" fill="#ff9f1c"/><circle cx="16" cy="-28" r="2.6" fill="#23303b"/></g></g>`;
  }).join('');
}
function chimDau(i) {
  const c = document.querySelectorAll('.chim')[i]; c.style.opacity = 1;
  c.firstChild.animate([{ transform: 'translate(-260px,-190px)' }, { transform: 'translate(-60px,-50px)', offset: .7 }, { transform: 'none' }], { duration: 900, easing: 'ease-out' });
  chip();
}

let giay = [];
function phaoGiay() {
  if (itDong) return;
  const c = $('phao'), g = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, u = Math.min(W, H) / 700;
  const dangChay = giay.length;
  for (let i = 0; i < 90; i++) {
    const trai = i % 2;
    giay.push({ x: trai ? 0 : W, y: H * .75, vx: (trai ? 1 : -1) * (3 + Math.random() * 13) * W / 1100, vy: -(9 + Math.random() * 13) * H / 700, r: Math.random() * 6, s: (9 + Math.random() * 11) * u, m: ['#e8342f', '#ffd23f', '#1f7ae0', '#23a455', '#ff5d8f', '#fff'][i % 6] });
  }
  if (dangChay) return;
  let truoc = performance.now();
  requestAnimationFrame(function ve(now) {
    const d = Math.min((now - truoc) / 16.7, 3); truoc = now;
    g.clearRect(0, 0, W, H);
    giay = giay.filter(p => p.y < H + 30);
    for (const p of giay) {
      p.vy += .42 * d * H / 700; p.vx *= .985 ** d; p.x += p.vx * d; p.y += p.vy * d; p.r += .14 * d;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.scale(1, Math.cos(p.r * 2)); g.fillStyle = p.m; g.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66); g.restore();
    }
    if (giay.length) requestAnimationFrame(ve);
  });
}

const nhay = el => el.animate([{ transform: 'none' }, { transform: 'translateY(-9%) rotate(-3deg)' }, { transform: 'none' }, { transform: 'translateY(-5%) rotate(3deg)' }, { transform: 'none' }], { duration: 650, easing: 'ease-out' });
const lac = el => el.animate([0, -3, 3, -2, 2, 0].map(x => ({ transform: `translateX(${x}%)` })), { duration: 500 });

function hienTen({ ten, phu }) {
  $('ten').innerHTML = `<span>${ten}</span>${phu ? `<span class="phu">${phu}</span>` : ''}`;
  $('ten').animate([{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.12)', offset: .6 }, { opacity: 1, transform: 'none' }], { duration: 450, fill: 'forwards' });
}
const hienDongHai = () => document.querySelector('#ten .phu')?.animate([{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.15)', offset: .6 }, { opacity: 1, transform: 'none' }], { duration: 450, fill: 'forwards' });
const giauTen = () => $('ten').animate([{ opacity: 0 }], { duration: 250, fill: 'forwards' });

function beMung(anh) {
  $('mung').src = anh;
  $('mung').animate([[105, 0], [0, -5], [0, 5], [-9, -4], [0, 4], [-9, -4], [0, 0], [0, 0], [105, 0]].map(([y, g]) => ({ transform: `translateY(${y}%) rotate(${g}deg)` })),
    { duration: 3000, easing: 'ease-in-out' });
}

// Mỗi lần mở trò là một phiên; bọc await bằng cho(...) thì trò cũ tự dừng khi có phiên mới.
class NgungChoi extends Error {}
let phien = 0;
function moPhien() {
  const p = ++phien;
  return async viec => { const v = await viec; if (p !== phien) throw new NgungChoi(); return v; };
}
