const chuTo = (chu, mau) => [...chu].map((c, i) => `<text x="${66 + i * 84}" y="${i === 1 ? 128 : 152}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="118" fill="${mau[i]}" stroke="#23303b" stroke-width="12" paint-order="stroke" stroke-linejoin="round">${c}</text>`).join('');
// Ba hình nhỏ của một trò, xếp thành hình tam giác để làm hình trên menu.
const hinhMenu = hinh => hinh.map((h, i) => `<svg x="${[75, 5, 145][i]}" y="${[0, 100, 100][i]}" width="150" height="103" viewBox="0 0 300 206">${h}</svg>`).join('');
const hinhNghe = `<svg x="0" y="30" width="226" height="155" viewBox="0 0 300 206">${XE.xecuuhoa.svg}</svg><path d="M240 70Q256 100 240 130M262 50Q290 100 262 150" fill="none" stroke="#23303b" stroke-width="13" stroke-linecap="round"/>`;
// Thêm trò mới: viết js/game-<tên>.js rồi khai báo vào đây. Trò hỏi–đáp dùng lại choiTroDo;
// trò kiểu khác tự viết hàm (cho) => {...}, bọc mọi await bằng cho(...) để bấm nút nhà là dừng ngay.
const TRO = [
  { ten: 'Các loại xe', en: 'Vehicles', mau: '#ffd23f', hinh: XE.xebuyt.svg, choi: cho => choiTroDo(cho, TRO_XE) },
  { ten: 'Con số', en: 'Numbers', mau: '#ff9db9', hinh: chuTo('123', ['#e8342f', '#ffd23f', '#1f7ae0']), choi: cho => choiTroDo(cho, TRO_SO) },
  { ten: 'Chữ cái', en: 'Letters', mau: '#8fc4f5', hinh: chuTo('ABC', ['#23a455', '#ff5d8f', '#ffd23f']), choi: cho => choiTroDo(cho, ngonNgu === 'en' ? TRO_ABC : TRO_CHU) },
  { ten: 'Hình khối', en: 'Shapes', mau: '#ffb37a', hinh: hinhMenu([HINH_KHOI.tron[2], HINH_KHOI.vuong[2], HINH_KHOI.tamgiac[2]]), choi: cho => choiTroDo(cho, TRO_HINH) },
  { ten: 'Màu sắc', en: 'Colors', mau: '#d9c2f7', hinh: hinhMenu([MAU_SAC.do[2], MAU_SAC.vang[2], MAU_SAC.xanhduong[2]]), choi: cho => choiTroDo(cho, TRO_MAU) },
  { ten: 'Con vật', en: 'Animals', mau: '#a8e0b0', hinh: CON_VAT.cho[2], choi: cho => choiTroDo(cho, TRO_VAT) },
  { ten: 'Trái cây', en: 'Fruits', mau: '#ffe9a8', hinh: TRAI_CAY.chuoi[2], choi: cho => choiTroDo(cho, TRO_QUA) },
  { ten: 'Nghe đoán xe', en: 'Sounds', mau: '#8fe0dc', hinh: hinhNghe, choi: cho => choiTroDo(cho, TRO_NGHE) },
];
[TRO_XE, TRO_SO, TRO_CHU, TRO_VAT].flatMap(t => t.anh).forEach(src => { new Image().src = src; });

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

const PHUT = 60000;
let phutHoc = 10, hocTu = 0, nghiTu = 0;
try { phutHoc = +localStorage.getItem('phut-hoc') || phutHoc; } catch { /* máy chặn lưu thì dùng mặc định */ }

// Hết giờ thì chơi nốt lượt đang dở. Chỉ mở lượt mới khi còn đủ giờ cho ít nhất nửa lượt.
async function hocHetGio(cho, tro) {
  if (!hocTu || Date.now() - nghiTu > 10 * PHUT) hocTu = Date.now(); // về menu đổi trò thì đồng hồ chạy tiếp, nghỉ lâu thì tính lại
  for (let luotTu, nay = Date.now(); ;) {
    luotTu = nay;
    $('duong').innerHTML = ''; veChim(0);
    await tro.choi(cho);
    nay = Date.now();
    if (nay - hocTu + (nay - luotTu) / 2 > phutHoc * PHUT) break;
  }
  hocTu = 0;
}

async function chayTro(tro) {
  const cho = moPhien();
  giuSang(); nhacNho(false);
  $('duong').innerHTML = ''; veChim(0);
  manNaoDangMo('choi');
  try {
    if (ngonNgu === 'en') await cho(taiGiongAnh());
    await hocHetGio(cho, tro);
    await nhacNhoCuoi(cho);
  } catch (e) { if (!(e instanceof NgungChoi)) throw e; }
}

function veNha() {
  moPhien(); im(); khiCham = null; giauTen(); nhacNho(false);
  $('ten').classList.remove('doc'); $('mung').getAnimations().forEach(a => a.cancel());
  $('duong').innerHTML = ''; veChim(0);
  manNaoDangMo('menu'); nghiTu = Date.now();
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

function moCaiDat() {
  const anh = ngonNgu === 'en';
  $('bang').querySelector('h2').textContent = anh ? 'Learning time per session' : 'Thời gian học mỗi lần';
  $('bang').querySelector('p').textContent = anh ? 'When time is up, the game finishes the current round, then suggests a break.' : 'Hết giờ, bé chơi nốt lượt đang dở rồi cô nhắc nghỉ.';
  $('bang').querySelector('div').innerHTML = [5, 10, 15, 20].map(p => `<button data-phut="${p}" aria-pressed="${p === phutHoc}"><b>${p}</b>${anh ? 'min' : 'phút'}</button>`).join('');
  $('dong').textContent = anh ? 'Done' : 'Xong';
  $('bang').showModal();
}
$('bang').addEventListener('click', e => {
  const b = e.target.closest('[data-phut]');
  if (b) {
    phutHoc = +b.dataset.phut;
    try { localStorage.setItem('phut-hoc', phutHoc); } catch { /* máy chặn lưu thì chỉ nhớ tới khi đóng game */ }
    $('bang').querySelectorAll('[data-phut]').forEach(x => x.setAttribute('aria-pressed', x === b));
  } else if (e.target.id === 'dong') $('bang').close();
});
// Phải giữ 2 giây để bé không bấm nhầm.
let dangGiu;
$('caidat').addEventListener('pointerdown', () => {
  $('caidat').classList.add('giu');
  dangGiu = setTimeout(() => { thoiGiu(); moCaiDat(); }, 2000);
});
function thoiGiu() { clearTimeout(dangGiu); dangGiu = 0; $('caidat').classList.remove('giu'); }
for (const e of ['pointerup', 'pointerleave', 'pointercancel']) $('caidat').addEventListener(e, () => {
  if (!dangGiu) return;
  thoiGiu();
  const goiY = $('caidat').querySelector('span');
  goiY.textContent = ngonNgu === 'en' ? 'Parents: hold for 2 seconds' : 'Phụ huynh giữ 2 giây';
  goiY.animate([{ opacity: 1 }, { opacity: 1, offset: .8 }, { opacity: 0 }], 2000);
});
$('caidat').addEventListener('click', e => { if (e.detail === 0) moCaiDat(); }); // bàn phím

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
