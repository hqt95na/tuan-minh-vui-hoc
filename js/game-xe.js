const TRO_XE = {
  id: 'xe', tiengAnh: true,
  loi: { mo: 'moxe', tim: 'dodi', xong: 'xong' },
  anh: ['anh/be-vay.webp', 'anh/be-xedap.webp', 'anh/be-bay.webp', 'anh/be-cuoi.webp'],
  the: id => ({ ...(ngonNgu === 'en' ? { ten: XE[id].en } : { ten: XE[id].ten, phu: XE[id].en }), svg: XE[id].svg }),
  keu: id => keu(id),
  // 3 bộ, mỗi bộ 4 xe; xe dễ nhầm nhau (cùng nhóm) luôn nằm ở các bộ khác nhau
  chiaBo() {
    const xep = tron(IDS).sort((a, b) => (XE[a].nhom ?? '~').localeCompare(XE[b].nhom ?? '~'));
    return tron([0, 1, 2].map(k => tron(xep.filter((_, i) => i % 3 === k))));
  },
};
