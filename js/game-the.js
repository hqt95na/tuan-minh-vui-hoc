// Bốn trò có cùng dạng "một thẻ một hình": hình khối, màu sắc, con vật, trái cây. Không kèm tiếng Anh ở chế độ tiếng Việt.
// Hình nào cũng cùng một màu, để bé nhận hình chứ không đoán theo màu.
const hinhKhoi = (ve, mau = '#1f7ae0') => `<g fill="${mau}" stroke="${mau}" stroke-width="12" stroke-linejoin="round">${ve}</g>`;
const HINH_KHOI = {
  tron: ['Hình tròn', 'Circle', hinhKhoi('<circle cx="150" cy="103" r="66"/>')],
  vuong: ['Hình vuông', 'Square', hinhKhoi('<path d="M88 41H212V165H88Z"/>')],
  tamgiac: ['Hình tam giác', 'Triangle', hinhKhoi('<path d="M150 38 226 164H74Z"/>')],
  traitim: ['Hình trái tim', 'Heart', hinhKhoi('<path d="M150 168C60 112 72 42 114 42 136 42 148 58 150 72 152 58 164 42 186 42 228 42 240 112 150 168Z"/>')],
  chunhat: ['Hình chữ nhật', 'Rectangle', hinhKhoi('<path d="M56 58H244V148H56Z"/>')],
  baudu: ['Hình bầu dục', 'Oval', hinhKhoi('<ellipse cx="150" cy="103" rx="98" ry="56"/>')],
  ngoisao: ['Hình ngôi sao', 'Star', hinhKhoi('<path d="M150 34 170 80 220 85 182 118 193 167 150 141 107 167 118 118 80 85 130 80Z"/>')],
  thoi: ['Hình thoi', 'Diamond', hinhKhoi('<path d="M150 34 214 103 150 172 86 103Z"/>')],
};

// Màu nào cũng cùng một vệt sơn, để bé nhận màu chứ không đoán theo hình.
const vetSon = (mau, vien = mau) => `<g fill="${mau}" stroke="${vien}" stroke-width="6" stroke-linejoin="round">
  <path d="M96 50C118 26 146 46 164 36 190 22 222 40 222 66 222 80 244 88 242 112 240 136 212 134 202 148 190 168 162 170 146 160 128 150 108 172 86 158 66 146 74 128 62 116 46 98 58 76 76 74 90 72 84 62 96 50Z"/>
  <circle cx="50" cy="52" r="12"/><circle cx="252" cy="46" r="9"/><circle cx="246" cy="158" r="13"/><circle cx="44" cy="150" r="9"/></g>
  <path d="M96 84Q104 62 126 62" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="10" stroke-linecap="round"/>`;
const MAU_SAC = {
  do: ['Màu đỏ', 'Red', vetSon('#e3262b')], vang: ['Màu vàng', 'Yellow', vetSon('#ffd400')], xanhduong: ['Màu xanh dương', 'Blue', vetSon('#1c6fe0')],
  xanhla: ['Màu xanh lá', 'Green', vetSon('#1fa34a')], cam: ['Màu cam', 'Orange', vetSon('#ff8a00')], tim: ['Màu tím', 'Purple', vetSon('#7e3fc4')],
  hong: ['Màu hồng', 'Pink', vetSon('#ff7fb0')], nau: ['Màu nâu', 'Brown', vetSon('#80502a')], den: ['Màu đen', 'Black', vetSon('#1b1b1b')], trang: ['Màu trắng', 'White', vetSon('#fff', '#b9c6ce')],
};

const trongThe = (ruot, khung = 200) => `<svg x="66" y="19" width="168" height="168" viewBox="0 0 ${khung} ${khung}">${ruot}</svg>`;
const CON_VAT = {
  cho: ['Con chó', 'Dog', trongThe(HINH_VAT.cho)], meo: ['Con mèo', 'Cat', trongThe(HINH_CHU.m)], ga: ['Con gà', 'Chicken', trongThe(HINH_CHU.g)], vit: ['Con vịt', 'Duck', trongThe(HINH_SO[2], 100)],
  bo: ['Con bò', 'Cow', trongThe(HINH_VAT.bo)], lon: ['Con lợn', 'Pig', trongThe(HINH_VAT.lon)], voi: ['Con voi', 'Elephant', trongThe(HINH_CHU.v)], khi: ['Con khỉ', 'Monkey', trongThe(HINH_VAT.khi)],
  tho: ['Con thỏ', 'Rabbit', trongThe(HINH_VAT.tho)], ech: ['Con ếch', 'Frog', trongThe(HINH_CHU.ee)], ca: ['Con cá', 'Fish', trongThe(HINH_CHU.c)], sutu: ['Con sư tử', 'Lion', trongThe(HINH_CHU.uw)],
};
const TRAI_CAY = {
  tao: ['Quả táo', 'Apple', trongThe(HINH_SO[5], 100)], chuoi: ['Quả chuối', 'Banana', trongThe(HINH_QUA.chuoi)], nho: ['Quả nho', 'Grapes', trongThe(HINH_ABC.g)], xoai: ['Quả xoài', 'Mango', trongThe(HINH_QUA.xoai)],
  cam: ['Quả cam', 'Orange', trongThe(HINH_QUA.cam)], dautay: ['Quả dâu tây', 'Strawberry', trongThe(HINH_QUA.dautay)], dua: ['Quả dứa', 'Pineapple', trongThe(HINH_QUA.dua)], bo: ['Quả bơ', 'Avocado', trongThe(HINH_QUA.bo)],
  duahau: ['Quả dưa hấu', 'Watermelon', trongThe(HINH_CHU.d)], thanhlong: ['Quả thanh long', 'Dragon fruit', trongThe(HINH_QUA.thanhlong)], dudu: ['Quả đu đủ', 'Papaya', trongThe(HINH_QUA.dudu)], mangcut: ['Quả măng cụt', 'Mangosteen', trongThe(HINH_QUA.mangcut)],
};

// vien: màu viền thẻ, giống nhau cho cả trò để không gợi ý đáp án. Các thẻ dễ nhầm nhau nằm khác bộ.
const troThe = (id, bang, vien, anh, bo, nen = '') => ({
  id, tiengAnh: false,
  loi: { mo: 'mo' + id, tim: 'timnao', xong: 'xonghet' },
  anh,
  the(ma) { const [viet, tenAnh, hinh] = bang[ma.slice(id.length + 1)]; return { ten: ngonNgu === 'en' ? tenAnh : viet, svg: khungThe(vien, nen + hinh) }; },
  keu: TRO_CHU.keu,
  chiaBo: () => bo.map(b => tron(b.split(' ')).map(m => `${id}_${m}`)),
});
const TRO_HINH = troThe('hinh', HINH_KHOI, '#ffd23f', [RIENG.anh.bay, RIENG.anh.vay, RIENG.anh.cuoi], ['tron vuong tamgiac traitim', 'chunhat baudu ngoisao thoi']);
const TRO_MAU = troThe('mau', MAU_SAC, '#9fb0bb', [RIENG.anh.mu, RIENG.anh.vay, RIENG.anh.cuoi], ['do vang xanhduong', 'xanhla cam tim', 'hong nau den trang'],
  '<rect x="11" y="11" width="278" height="184" rx="21" fill="#d5e0e7"/>'); // nền xám để thấy rõ màu trắng
const TRO_VAT = troThe('vat', CON_VAT, '#23a455', [RIENG.anh.xedap, RIENG.anh.bay, RIENG.anh.cuoi], ['cho meo ga vit', 'bo lon voi khi', 'tho ech ca sutu']);
const TRO_QUA = troThe('qua', TRAI_CAY, '#ff9f1c', [RIENG.anh.vay, RIENG.anh.mu, RIENG.anh.cuoi], ['tao chuoi nho xoai', 'cam dautay dua bo', 'duahau thanhlong dudu mangcut']);
