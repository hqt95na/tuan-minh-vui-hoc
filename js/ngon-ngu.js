// 'vi': tiếng Việt, kèm tiếng Anh ở trò xe và số. 'en': nghe và chơi hoàn toàn bằng tiếng Anh.
let ngonNgu = 'vi';
try { if (localStorage.getItem('ngon-ngu') === 'en') ngonNgu = 'en'; } catch { /* máy chặn lưu thì mặc định tiếng Việt */ }

const kemTiengAnh = tro => tro.tiengAnh && ngonNgu === 'vi';

const LOI_NHAC_ANH = { hoc: 'Time for school!', choi: "Let's go outside!", an: 'Time to eat!', ngutrua: 'Nap time!', tam: 'Bath time!', ngu: 'Good night!' };

// Câu tiếng Anh có mã 'e_...'; tên xe, tên số và tiếng đếm dùng lại câu đã thu cho chế độ tiếng Việt.
function maGiong(id) {
  if (ngonNgu === 'vi') return id;
  return VOICE['e_' + id] ? 'e_' + id : id.replace(/^ten_/, 'enc_').replace(/^doc_/, 'en_').replace(/^dem_/, 'en_so');
}

// Giọng tiếng Anh nặng vài MB nên chỉ tải khi bé chọn tiếng Anh.
let giongAnh;
const taiGiongAnh = () => giongAnh ??= new Promise((ok, loi) => {
  const s = document.createElement('script');
  s.src = 'voice-en.js'; s.onload = ok; s.onerror = loi;
  document.head.append(s);
});

let choiOffline = false;
function veGhiChu() {
  $('ghichu').textContent = ngonNgu === 'en' ? 'AI-generated voice' + (choiOffline ? ' · Ready to play offline' : '')
    : 'Giọng nói do AI tạo' + (choiOffline ? ' · Đã sẵn sàng chơi không cần mạng' : '');
}

async function doiNgonNgu(ma) {
  ngonNgu = ma;
  try { localStorage.setItem('ngon-ngu', ma); } catch { /* như trên */ }
  document.documentElement.lang = ma;
  document.querySelectorAll('#co button').forEach(b => b.setAttribute('aria-pressed', b.dataset.ma === ma));
  document.querySelector('#mo h1').textContent = ma === 'en' ? 'Play with Tuấn Minh' : 'Tuấn Minh vui học';
  veGhiChu();
  veMenu();
  if (ma === 'en') await taiGiongAnh();
}
