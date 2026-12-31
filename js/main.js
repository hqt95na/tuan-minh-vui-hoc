const chuTo = (chu, mau) => [...chu].map((c, i) => `<text x="${66 + i * 84}" y="${i === 1 ? 128 : 152}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="118" fill="${mau[i]}" stroke="#23303b" stroke-width="12" paint-order="stroke" stroke-linejoin="round">${c}</text>`).join('');
// Thêm trò mới: viết js/game-<tên>.js rồi khai báo vào đây. Trò hỏi–đáp dùng lại choiTroDo;
// trò kiểu khác tự viết hàm (cho) => {...}, bọc mọi await bằng cho(...) để bấm nút nhà là dừng ngay.
const TRO = [
  { ten: 'Các loại xe', en: 'Vehicles', mau: '#ffd23f', hinh: XE.xebuyt.svg, choi: cho => choiTroDo(cho, TRO_XE) },
  { ten: 'Con số', en: 'Numbers', mau: '#ff9db9', hinh: chuTo('123', ['#e8342f', '#ffd23f', '#1f7ae0']), choi: cho => choiTroDo(cho, TRO_SO) },
  { ten: 'Chữ cái', en: 'Letters', mau: '#8fc4f5', hinh: chuTo('ABC', ['#23a455', '#ff5d8f', '#ffd23f']), choi: cho => choiTroDo(cho, ngonNgu === 'en' ? TRO_ABC : TRO_CHU) },
];
[TRO_XE, TRO_SO, TRO_CHU].flatMap(t => t.anh).forEach(src => { new Image().src = src; });

function manNaoDangMo(man) {
  document.body.dataset.man = man; // CSS ẩn hiện từng màn theo giá trị này
}

function veMenu() {
  $('menu').innerHTML = TRO.map((t, i) => `<button class="tro" data-i="${i}" style="--mau:${t.mau}">
    <svg viewBox="0 0 300 206" aria-hidden="true">${t.hinh}</svg><b>${ngonNgu === 'en' ? t.en : t.ten}</b></button>`).join('');
}

function gioNao(d = new Date()) {
  const h = d.getHours() + d.getMinutes() / 60, cuoiTuan = [0, 6].includes(d.getDay());
  if (h < 5 || h >= 19.5) return 'ngu';
  if (h < 8 && !cuoiTuan) return 'hoc';
  if (h < 11) return 'choi';
  if (h < 12) return 'an';
  if (h < 14) return 'ngutrua';
  if (h < 17) return 'choi';
  if (h < 18.25) return 'tam';
  return 'an';
}

async function nhacNhoCuoi(cho, viec = gioNao()) {
  const c = CANH[viec], caNguoi = c.be === RIENG.anh.dung; // ảnh nửa người phải sát mép dưới để giấu vết cắt
  $('nho').style.background = c.nen;
  $('nho').innerHTML = `<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${c.svg}<image href="${c.be}" x="320" y="${caNguoi ? 420 : 450}" width="370" height="350" preserveAspectRatio="xMidYMax meet"/></svg><h2>${ngonNgu === 'en' ? LOI_NHAC_ANH[viec] : c.chu}</h2>`;
  manNaoDangMo('nho');
  khoaSang?.release(); khoaSang = null; // cho màn hình tự tắt khi hết giờ chơi
  nhacNho(true);
  await cho(sleep(700));
  await cho(noi('nho_' + viec));
  await cho(sleep(7000));
  await cho(noi('nho_' + viec));
}

let khoaSang = null;
async function giuSang() {
  try { khoaSang ??= await navigator.wakeLock.request('screen'); } catch { /* máy không hỗ trợ */ }
}

async function chayTro(tro) {
  const cho = moPhien();
  giuSang(); nhacNho(false);
  $('duong').innerHTML = ''; veChim(0);
  manNaoDangMo('choi');
  try {
    if (ngonNgu === 'en') await cho(taiGiongAnh());
    await tro.choi(cho);
    await nhacNhoCuoi(cho);
  } catch (e) { if (!(e instanceof NgungChoi)) throw e; }
}

function veNha() {
  moPhien(); im(); khiCham = null; giauTen(); nhacNho(false);
  $('ten').classList.remove('doc'); $('mung').getAnimations().forEach(a => a.cancel());
  $('duong').innerHTML = ''; veChim(0);
  manNaoDangMo('menu');
}

$('batdau').addEventListener('click', async () => {
  if (ctx) return;
  if (!laApp && !dangTo()) doiTo();
  await moAmThanh(); tatMoNhac(); choiNhac();
  veNha(); chonNgonNgu(ngonNgu);
});
$('menu').addEventListener('click', e => {
  const b = e.target.closest('.tro'); if (!b) return;
  im(); chip(); chayTro(TRO[b.dataset.i]);
});
$('nha').addEventListener('click', veNha);

async function chonNgonNgu(ma) {
  if (ctx) im();
  try { await doiNgonNgu(ma); } catch { await doiNgonNgu('vi'); } // không tải được giọng tiếng Anh
  if (ctx && ngonNgu === ma && document.body.dataset.man === 'menu') noi('chao');
}
$('co').addEventListener('click', e => { const b = e.target.closest('button'); if (b) chonNgonNgu(b.dataset.ma); });

const goc = document.documentElement;
const laApp = navigator.standalone || matchMedia('(display-mode: standalone)').matches; // mở từ icon thì đã kín màn hình
const dangTo = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
async function doiTo() { // webkit*: Safari trên iPad đời cũ
  try {
    await (dangTo() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document)
      : (goc.requestFullscreen || goc.webkitRequestFullscreen)?.call(goc));
  } catch { /* trình duyệt từ chối thì chơi trong cửa sổ thường */ }
}
$('to').hidden = laApp || !(goc.requestFullscreen || goc.webkitRequestFullscreen); // iPhone không hỗ trợ
$('to').addEventListener('click', doiTo);
for (const e of ['fullscreenchange', 'webkitfullscreenchange'])
  document.addEventListener(e, () => $('to').setAttribute('aria-pressed', dangTo()));

let coNhac = true;
$('nhac').addEventListener('click', () => {
  coNhac = !coNhac; $('nhac').setAttribute('aria-pressed', coNhac);
  if (kNhac) tatMoNhac();
});
function tatMoNhac() { coNhac ? kNhac.connect(nen) : kNhac.disconnect(); }

document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
document.addEventListener('pointerdown', () => { if (ctx && ctx.state !== 'running') ctx.resume(); });

// Chờ trang tải xong mới lưu offline, để không giành mạng với lúc mở game.
if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', async () => {
  navigator.storage?.persist?.().catch(() => {});
  await navigator.serviceWorker.register('sw.js').catch(e => console.error(e));
  await navigator.serviceWorker.ready;
  choiOffline = true; veGhiChu();
});

document.title = RIENG.ten; $('be').src = $('mung').src = RIENG.anh.vay;
vePho(); chonNgonNgu(ngonNgu);
xepThe(TRO_XE, ['xemay', 'xedap', 'xebuyt', 'xecuuhoa']);
