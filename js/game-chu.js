const HINH_CHU = {
  ...HINH_CHU_1, ...HINH_CHU_2,
  t: '<svg width="200" height="200" viewBox="0 0 420 420"><image href="anh/be-vay.webp" width="420" height="652"/></svg>',
  x: `<svg y="31" width="200" height="138" viewBox="0 0 300 206">${XE.xedap.svg}</svg>`,
  oo: `<svg y="31" width="200" height="138" viewBox="0 0 300 206">${XE.oto.svg}</svg>`,
};
const CHU = {
  a: ['a', 'cái áo'], aw: ['ă', 'ăn cơm'], aa: ['â', 'ấm trà'], b: ['b', 'quả bóng'], c: ['c', 'con cá'], d: ['d', 'dưa hấu'],
  dd: ['đ', 'đèn bàn'], e: ['e', 'em bé'], ee: ['ê', 'con ếch'], g: ['g', 'con gà'], h: ['h', 'bông hoa'], i: ['i', 'viên bi'],
  k: ['k', 'que kem'], l: ['l', 'lá cây'], m: ['m', 'con mèo'], n: ['n', 'cây nấm'], o: ['o', 'con ong'], oo: ['ô', 'ô tô'],
  ow: ['ơ', 'quả ớt'], p: ['p', 'đèn pin'], q: ['q', 'cái quạt'], r: ['r', 'con rùa'], s: ['s', 'ngôi sao'], t: ['t', 'Tuấn Minh'],
  u: ['u', 'đôi ủng'], uw: ['ư', 'sư tử'], v: ['v', 'con voi'], x: ['x', 'xe đạp'], y: ['y', 'cái yếm'],
};

function theChu(chu, vat, hinh, thu) {
  const hoa = chu.toUpperCase(), mau = MAU_THE[thu % MAU_THE.length];
  return {
    ten: `${hoa} ${chu}`, phu: vat,
    svg: khungThe(mau, chuThe(`${hoa} ${chu}`, 150, 142, 128, mau)), // lúc đố chỉ có chữ, để bé nhận chữ chứ không đoán theo hình
    svgDay: khungThe(mau, chuThe(hoa + chu, 80, 130, 75, mau) + `<svg x="146" y="36" width="136" height="136" viewBox="0 0 200 200">${hinh}</svg>`),
  };
}

const TRO_CHU = {
  id: 'chu', tiengAnh: false,
  loi: { mo: 'mochu', tim: 'timchu', xong: 'xongchu' },
  anh: ['anh/be-mu.webp', 'anh/be-cuoi.webp', 'anh/be-bay.webp'],
  the(id) { const ma = id.slice(4), [chu, vat] = CHU[ma]; return theChu(chu, vat, HINH_CHU[ma], Object.keys(CHU).indexOf(ma)); },
  keu() { [79, 84, 88].forEach((m, i) => not(hz(m), ctx.currentTime + i * .08, .35, { loai: 'triangle', to: .4 })); },
  // Bộ đầu có T và M trong tên bé; chữ trông hoặc nghe giống nhau (o/ô/ơ/q, d/đ/r, i/y...) nằm khác bộ
  chiaBo: () => ['t a m o', 'b c i x', 'e h u g', 'dd n oo r', 'aa l uw k', 'ee p ow v', 'd aw q s y'].map(b => b.split(' ').map(c => 'chu_' + c)),
};
