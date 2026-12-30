const veXe = id => `<svg y="31" width="200" height="138" viewBox="0 0 300 206">${XE[id].svg}</svg>`;
const veSo = n => `<svg width="200" height="200" viewBox="0 0 100 100">${HINH_SO[n]}</svg>`;
const ABC = {
  a: ['apple', veSo(5)], b: ['ball', HINH_CHU.b], c: ['cat', HINH_CHU.m], d: ['duck', veSo(2)], e: ['elephant', HINH_CHU.v],
  f: ['fish', HINH_CHU.c], g: ['grapes', HINH_ABC.g], h: ['hat', HINH_ABC.h], i: ['ice pop', HINH_CHU.k], j: ['juice', HINH_ABC.j],
  k: ['kite', HINH_ABC.k], l: ['lion', HINH_CHU.uw], m: ['motorbike', veXe('xemay')], n: ['nest', HINH_ABC.n], o: ['octopus', HINH_ABC.o],
  p: ['police car', veXe('xecanhsat')], q: ['queen', HINH_ABC.q], r: ['robot', HINH_ABC.r], s: ['star', HINH_CHU.s], t: ['truck', veXe('xetai')],
  u: ['umbrella', HINH_ABC.u], v: ['violin', HINH_ABC.v], w: ['watermelon', HINH_CHU.d], x: ['xylophone', HINH_ABC.x], y: ['yo-yo', HINH_ABC.y], z: ['zebra', HINH_ABC.z],
};

const TRO_ABC = {
  ...TRO_CHU,
  id: 'abc',
  loi: { mo: 'moabc', tim: 'timabc', xong: 'xongabc' },
  the(id) { const c = id.slice(4); return theChu(c, ...ABC[c], Object.keys(ABC).indexOf(c)); },
  // Chữ trông giống (b/d/p/q, m/n/w, u/v) hoặc đọc gần giống (m/n, i/y, j/g) nằm khác bộ
  chiaBo: () => ['a b m s', 'c h t x', 'd f o w', 'e k r z', 'g i n p u', 'j l q v y'].map(b => b.split(' ').map(c => 'abc_' + c)),
};
