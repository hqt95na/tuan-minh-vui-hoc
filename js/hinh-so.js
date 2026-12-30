const HINH_SO = (() => {
  const xoay = (n, ve) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n} 50 50)">${ve}</g>`).join('');
  const mat = (x1, x2, y, r = 4) => `<circle cx="${x1}" cy="${y}" r="${r}" fill="#23303b"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#23303b"/>`;
  const cuoi = (x, y, w) => `<path d="M${x - w} ${y}Q${x} ${y + w * 1.5} ${x + w} ${y}" fill="none" stroke="#23303b" stroke-width="4" stroke-linecap="round"/>`;

  return {
    1: `${xoay(8, '<path d="M39 20 50 3 61 20Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="4" stroke-linejoin="round"/>')}
      <circle cx="50" cy="50" r="32" fill="#ffd23f"/>
      <circle cx="31" cy="57" r="5" fill="#ff9f1c"/><circle cx="69" cy="57" r="5" fill="#ff9f1c"/>
      ${mat(39, 61, 46, 4.5)}${cuoi(50, 56, 10)}`,

    2: `<path d="M71 25 95 31Q92 42 72 40Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="4" stroke-linejoin="round"/>
      <path d="M4 46Q16 56 38 52Q48 50 46 40A22 22 0 1 1 78 46Q90 58 84 74Q76 94 48 94Q6 94 4 46Z" fill="#ffd23f"/>
      <path d="M24 64Q42 56 60 64Q58 82 42 82Q28 80 24 64Z" fill="#ff9f1c"/>
      <circle cx="64" cy="25" r="4.5" fill="#23303b"/>`,

    3: `<path d="M50 76Q40 84 50 90T50 99" fill="none" stroke="#23303b" stroke-width="4" stroke-linecap="round"/>
      <path d="M50 68 60 80H40Z" fill="#b3221e" stroke="#b3221e" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 2C73 2 85 18 85 36C85 56 66 74 50 74C34 74 15 56 15 36C15 18 27 2 50 2Z" fill="#e8342f"/>
      <path d="M28 36Q28 20 41 14" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,

    4: `<path d="M50 30Q46 12 34 8M50 30Q54 12 66 8" fill="none" stroke="#23303b" stroke-width="4" stroke-linecap="round"/>
      <path d="M50 54C36 56 16 62 18 78C20 94 44 92 50 62C56 92 80 94 82 78C84 62 64 56 50 54Z" fill="#ff9f1c"/>
      <path d="M50 56C44 30 24 12 10 18C-4 26 4 60 50 58C96 60 104 26 90 18C76 12 56 30 50 56Z" fill="#ff5d8f"/>
      <circle cx="21" cy="35" r="8" fill="#ffd23f"/><circle cx="79" cy="35" r="8" fill="#ffd23f"/>
      <circle cx="33" cy="76" r="5" fill="#ffd23f"/><circle cx="67" cy="76" r="5" fill="#ffd23f"/>
      <rect x="44" y="34" width="12" height="50" rx="6" fill="#23303b"/><circle cx="50" cy="32" r="9" fill="#23303b"/>`,

    5: `<path d="M50 28Q49 14 56 4" fill="none" stroke="#7a4a24" stroke-width="7" stroke-linecap="round"/>
      <path d="M56 20Q62 2 86 6Q82 26 56 20Z" fill="#23a455"/>
      <path d="M50 28C64 16 94 20 94 52C94 78 74 98 62 97Q56 94 50 94Q44 94 38 97C26 98 6 78 6 52C6 20 36 16 50 28Z" fill="#e8342f"/>
      <path d="M19 54Q18 40 29 34" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,

    6: `<path d="M34 28Q46 6 66 14L62 34ZM40 74Q48 92 62 88L60 68Z" fill="#ff9f1c"/>
      <path d="M68 50Q80 26 97 22Q90 50 97 78Q80 74 68 50Z" fill="#ff9f1c" stroke="#ff9f1c" stroke-width="3" stroke-linejoin="round"/>
      <path d="M2 52Q14 20 44 20Q68 22 82 50Q68 80 44 82Q14 82 2 52Z" fill="#1f7ae0"/>
      <path d="M42 21Q54 50 42 82Q50 82 57 79Q68 50 57 23Q50 20 42 21Z" fill="#ffd23f"/>
      <circle cx="25" cy="43" r="8.5" fill="#fff"/><circle cx="24" cy="43" r="4.5" fill="#23303b"/>
      <path d="M17 59Q25 67 32 59" fill="none" stroke="#23303b" stroke-width="4" stroke-linecap="round"/>`,

    7: `<path d="M50 8 63 36 93 40 71 61 77 91 50 76 23 91 29 61 7 40 37 36Z" fill="#ffd23f" stroke="#ff9f1c" stroke-width="7" stroke-linejoin="round"/>
      ${mat(40, 60, 48, 4.5)}${cuoi(50, 58, 8)}`,

    8: `${xoay(6, '<circle cx="50" cy="21" r="18" fill="#ff5d8f"/>')}
      <circle cx="50" cy="50" r="19" fill="#ffd23f"/>${mat(43, 57, 47, 3.5)}${cuoi(50, 54, 6)}`,

    9: `<path d="M50 60V95" stroke="#23303b" stroke-width="8" stroke-linecap="round"/>
      <circle cx="50" cy="36" r="34" fill="#23a455"/>
      <path d="M50 36Q48 28 56 27Q68 28 66 42Q61 57 45 55Q27 50 30 31Q37 12 57 13" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`,

    10: `<path d="M50 22C70 14 94 22 91 46C88 72 64 98 50 98C36 98 12 72 9 46C6 22 30 14 50 22Z" fill="#e8342f"/>
      <path d="M50 18V4" stroke="#23a455" stroke-width="7" stroke-linecap="round"/>
      <path d="M50 14Q66 4 84 14Q78 28 64 27Q58 40 50 40Q42 40 36 27Q22 28 16 14Q34 4 50 14Z" fill="#23a455"/>
      <path d="M26 42v5M74 42v5M38 56v5M62 56v5M50 72v5M30 66v4M70 66v4" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>`
  };
})();
