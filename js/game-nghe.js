// Nghe tiếng đoán xe: bé nghe còi, chuông hay tiếng máy rồi chạm vào đúng xe. Dùng lại hình, tên và tiếng của trò xe.
const LOA = `<button id="loa" aria-label="Nghe lại"><svg viewBox="0 0 120 100" fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M14 36H34L60 14V86L34 64H14Z" fill="#ffd23f" stroke="#23303b" stroke-width="7"/><path d="M76 36Q86 50 76 64M90 24Q108 50 90 76" stroke="#23303b" stroke-width="17"/><path d="M76 36Q86 50 76 64M90 24Q108 50 90 76" stroke="#fff" stroke-width="8"/></svg></button>`;
const NGHE_XONG = 2000; // tiếng dài nhất khoảng 2 giây

const TRO_NGHE = {
  id: 'nghe', tiengAnh: false,
  loi: { mo: 'monghe', tim: 'timnghe', xong: 'xonghet' },
  anh: TRO_XE.anh,
  the: id => ({ ten: ngonNgu === 'en' ? XE[id].en : XE[id].ten, svg: XE[id].svg }),
  keu: id => keu(id),
  // Bốn xe trong một bộ có tiếng khác hẳn nhau
  chiaBo: () => ['xedap xecuuhoa xetai xemay', 'xecuuthuong xichlo xemuc oto', 'xecanhsat xerac xebuyt taxi'].map(b => tron(b.split(' '))),

  async gioiThieu(cho, tro, ids) {
    nhacNho(true); // nhạc nhỏ lại để nghe rõ tiếng xe
    for (const id of ids) {
      const [el] = xepThe(tro, [id]);
      await cho(chayVao([el]));
      khiCham = x => { nhay(x); keu(id); };
      hienTen(tro.the(id));
      await cho(noi('ten_' + id));
      for (let i = 0; i < 2; i++) { nhay(el); keu(id); await cho(sleep(NGHE_XONG + 300)); }
      khiCham = null; giauTen(); await cho(chayDi(el));
    }
  },

  // Bé chạm vào xe hoặc về menu thì khiCham đổi, không phát tiếp nữa.
  async hoi(id) {
    const luot = khiCham, con = () => khiCham === luot;
    tiengDangDo = id;
    hienTen({ ten: LOA });
    await noi('hoinghe');
    for (let i = 0; i < 2 && con(); i++) {
      phatTieng(id);
      await sleep(NGHE_XONG + 500);
    }
  },
  async khenXong(cho, id, el) {
    nhay(el); keu(id); await cho(sleep(NGHE_XONG));
    await cho(noi('ten_' + id));
  },
};

let tiengDangDo;
function phatTieng(id) {
  keu(id);
  $('loa')?.animate([{ transform: 'none' }, { transform: 'scale(1.2)' }, { transform: 'none' }], { duration: 400, iterations: 4 });
}
$('ten').addEventListener('click', e => { if (khiCham && e.target.closest('#loa')) phatTieng(tiengDangDo); });
