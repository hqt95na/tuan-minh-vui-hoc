const MAU_THE = ['#e8342f', '#1f7ae0', '#23a455', '#ff5d8f', '#ff9f1c'];
const khungThe = (mau, trong) => `<rect x="6" y="6" width="288" height="194" rx="26" fill="#fff" stroke="${mau}" stroke-width="10"/>${trong}`;
const chuThe = (chu, x, y, co, mau) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="${co}" fill="${mau}">${chu}</text>`;

const TEN_SO = ['một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
const ANH_SO = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

function theSo(n) {
  const cot = n === 1 ? 1 : n <= 4 ? 2 : 3, hang = Math.ceil(n / cot), o = Math.min(152 / cot, 164 / hang, 104);
  const hinh = Array.from({ length: n }, (_, i) => {
    const h = i / cot | 0, trongHang = Math.min(cot, n - h * cot);
    const x = 206 + (i % cot - trongHang / 2) * o, y = 103 + (h - hang / 2) * o;
    return `<g class="dem"><svg x="${x + 2}" y="${y + 2}" width="${o - 4}" height="${o - 4}" viewBox="0 0 100 100">${HINH_SO[n]}</svg></g>`;
  }).join('');
  const mau = MAU_THE[n % MAU_THE.length];
  return khungThe(mau, chuThe(n, 74, n === 10 ? 141 : 152, n === 10 ? 104 : 140, mau) + hinh);
}

const TRO_SO = {
  id: 'so', tiengAnh: true,
  loi: { mo: 'moso', tim: 'timso', xong: 'xongso' },
  anh: ['anh/be-bay.webp', 'anh/be-vay.webp', 'anh/be-cuoi.webp'],
  the(id) { const n = +id.slice(2); return { ...(ngonNgu === 'en' ? { ten: ANH_SO[n - 1] } : { ten: `Số ${TEN_SO[n - 1]}`, phu: ANH_SO[n - 1] }), svg: theSo(n) }; },
  keu(id) { for (let i = 0; i < +id.slice(2); i++) not(hz(67 + [0, 2, 4, 7, 9][i % 5] + 12 * (i / 5 | 0)), ctx.currentTime + i * .09, .3, { loai: 'triangle' }); },
  chiaBo: () => [[1, 2, 3], [4, 5, 6], [7, 8, 9, 10]].map(b => b.map(n => 'so' + n)),
  async dem(cho, id, el) {
    const hinh = [...el.querySelectorAll('.dem')];
    hinh.forEach(h => { h.style.opacity = .15; });
    await cho(sleep(300));
    for (const [i, h] of hinh.entries()) {
      h.style.opacity = 1;
      h.animate([{ transform: 'scale(.4)' }, { transform: 'scale(1.35)', offset: .5 }, { transform: 'none' }], { duration: 420 });
      await cho(noi('dem_' + (i + 1)));
    }
  },
};
