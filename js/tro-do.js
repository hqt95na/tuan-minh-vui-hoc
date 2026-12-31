// Luồng chung của các trò: giới thiệu → đố → ăn mừng.
// Một trò gồm: id, tiengAnh (có kèm tiếng Anh ở chế độ tiếng Việt), chiaBo(), the(id) → { ten, phu, svg, svgDay }, keu(id), anh[], loi { mo, tim, xong }, dem(cho, id, el)?
// Muốn khác luồng chung thì thêm: gioiThieu(cho, tro, ids)?, hoi(id)? thay câu hỏi, khenXong(cho, id, el)? thay phần đọc theo.
// Giọng cần có cho mỗi id: ten_, hoi_, và enc_ + en_ (trò có tiếng Anh) hoặc doc_ (trò tiếng Việt).
let khiCham = null;

function xepThe(tro, ids, day) {
  const d = $('duong');
  d.style.setProperty('--cot', ids.length); d.dataset.n = ids.length;
  d.innerHTML = ids.map(id => `<button class="xe" data-id="${id}" aria-label="${tro.the(id).ten}"><svg viewBox="0 0 300 206">${(day && tro.the(id).svgDay) || tro.the(id).svg}</svg></button>`).join('');
  return [...d.children];
}
$('duong').addEventListener('pointerdown', e => { const x = e.target.closest('.xe'); if (x) khiCham?.(x); });
$('duong').addEventListener('click', e => { if (e.detail === 0) { const x = e.target.closest('.xe'); if (x) khiCham?.(x); } }); // bàn phím

// Mỗi lượt chơi một bộ, hết các bộ mới quay lại từ đầu.
function boTiepTheo(tro) {
  const khoa = `bo-${tro.id}${ngonNgu === 'en' ? '-en' : ''}`, moi = tro.chiaBo(), coMat = new Set(moi.flat());
  let bo = [];
  try { bo = JSON.parse(localStorage.getItem(khoa)) || []; } catch { /* máy chặn lưu thì chia bộ mới */ }
  if (!bo.length || !bo.flat().every(id => coMat.has(id))) bo = moi;
  const luotNay = bo.shift();
  try { localStorage.setItem(khoa, JSON.stringify(bo)); } catch { /* như trên */ }
  return luotNay;
}

async function chayVao(els) {
  await Promise.all(els.map(async (el, i) => {
    el.classList.add('chay');
    await el.animate([{ transform: 'translateX(-110vw)' }, { transform: 'none' }], { duration: 1100, delay: (els.length - 1 - i) * 130, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'backwards' }).finished;
    el.classList.remove('chay');
  }));
}
async function chayDi(el, tu = '') {
  el.classList.add('chay');
  await el.animate([{ transform: tu || 'none' }, { transform: `${tu} translateX(-4%)`, offset: .2 }, { transform: `translateX(115vw) ${tu}` }], { duration: 1500, easing: 'ease-in', fill: 'forwards' }).finished;
}

// Tiếng Anh đi thẳng với hình ("Look! A bus!"), không dịch qua tiếng Việt.
async function nhacLai(cho, tro, id, el, vuaGioiThieu) {
  const [mot, hai] = kemTiengAnh(tro) ? ['enc_', 'en_'] : [vuaGioiThieu ? 'doc_' : 'ten_', 'doc_'];
  await cho(sleep(500));
  if (kemTiengAnh(tro)) { nhay(el); chip(); hienDongHai(); await cho(sleep(450)); }
  await cho(noi(mot + id));
  await cho(sleep(450));
  await cho(noi(hai + id));
  await cho(sleep(300));
}
async function moiDocTheo(cho, tro, id, lan) {
  await cho(noi(`doctheo${lan % 2 + 1}`));
  await cho(noi((kemTiengAnh(tro) ? 'en_' : 'doc_') + id));
  $('ten').classList.add('doc');
  await cho(sleep(2600));
  $('ten').classList.remove('doc');
}
function hienTenThe(tro, id) {
  hienTen(tro.the(id));
  if (!kemTiengAnh(tro)) hienDongHai();
}

async function gioiThieu(cho, tro, ids) {
  for (const [i, id] of ids.entries()) {
    const [el] = xepThe(tro, [id], true);
    tro.keu(id); await cho(chayVao([el]));
    khiCham = x => { nhay(x); tro.keu(id); };
    hienTenThe(tro, id); nhay(el);
    await cho(noi('ten_' + id));
    await tro.dem?.(cho, id, el);
    await nhacLai(cho, tro, id, el, true);
    await moiDocTheo(cho, tro, id, i);
    nhay(el); await cho(noi('docgioi'));
    khiCham = null; giauTen(); tro.keu(id); await cho(chayDi(el));
  }
}

async function motVong(cho, tro, ids, dich, soThe, thu) {
  const chon = tron([dich, ...tron(ids.filter(i => i !== dich)).slice(0, soThe - 1)]);
  const els = xepThe(tro, chon), dung = els[chon.indexOf(dich)];
  await cho(chayVao(els));
  for (let imLang = 0; ;) {
    const cham = new Promise(r => khiCham = r);
    const het = (tro.hoi ? tro.hoi(dich) : noi('hoi_' + dich)).then(() => sleep(6000)).then(() => null);
    let el = await cho(Promise.race([cham, het]));
    if (!el) {
      nhay(dung);
      if (++imLang < 4) continue;
      el = await cho(cham); imLang = 0; // bé rời đi: thôi hỏi, chờ bé quay lại chạm
    }
    if (el === dung) break;
    if (el.classList.contains('mo')) continue;
    khiCham = null;
    lac(el); im(); tro.keu(el.dataset.id); await cho(sleep(tro.hoi ? 2000 : 700));
    await cho(noi('ten_' + el.dataset.id));
    el.classList.add('mo');
  }
  khiCham = null; im();
  els.forEach(e => e !== dung && e.classList.add('an'));
  const a = dung.getBoundingClientRect(), b = $('duong').getBoundingClientRect();
  const giua = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(1.12)`;
  dung.style.zIndex = 1;
  dung.animate([{ transform: 'none' }, { transform: giua }], { duration: 450, easing: 'cubic-bezier(.3,1.6,.5,1)', fill: 'forwards' });
  vang(); phaoGiay(); hienTenThe(tro, dich); nhay(dung.firstChild); beMung(tro.anh[thu % tro.anh.length]);
  dung.firstChild.innerHTML = tro.the(dich).svgDay || tro.the(dich).svg;
  await cho(sleep(500)); chimDau(thu);
  await cho(noi('khen' + (thu % 4 + 1)));
  if (tro.khenXong) await tro.khenXong(cho, dich, dung.firstChild);
  else {
    await nhacLai(cho, tro, dich, dung.firstChild);
    if (thu < ids.length) await moiDocTheo(cho, tro, dich, thu);
    tro.keu(dich);
  }
  nhay(dung.firstChild); giauTen(); await cho(chayDi(dung, giua));
}

async function dieuHanh(cho, tro, ids) {
  const els = xepThe(tro, ids, true);
  khiCham = x => { nhay(x); tro.keu(x.dataset.id); };
  await cho(chayVao(els));
  vang(); phaoGiay(); els.forEach(nhay); beMung(tro.anh.at(-1));
  document.querySelectorAll('.chim>g').forEach((c, i) => c.animate([{ transform: 'none' }, { transform: 'translateY(-22px)' }, { transform: 'none' }], { duration: 500, delay: i * 80, iterations: 5 }));
  await cho(noi(tro.loi.xong)); phaoGiay();
  await cho(sleep(5000));
  khiCham = null;
}

async function choiTroDo(cho, tro) {
  const ids = boTiepTheo(tro);
  await cho(noi(tro.loi.mo));
  await (tro.gioiThieu ?? gioiThieu)(cho, tro, ids);
  await cho(noi(tro.loi.tim));
  const thuTu = [...tron(ids).map(id => [id, 2]), ...tron(ids).slice(0, 4).map(id => [id, 3])];
  veChim(thuTu.length);
  for (const [i, [id, n]] of thuTu.entries()) await motVong(cho, tro, ids, id, n, i);
  await dieuHanh(cho, tro, ids);
}
