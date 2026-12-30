const HINH_CHU_2 = (() => {
  const mat = (x1, x2, y, r) => [x1, x2].map(x => `<circle cx="${x}" cy="${y}" r="${r}" fill="#23303b"/><circle cx="${x + r * .3}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`).join('');
  const net = (d, day = 5, mau = '#23303b') => `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${day}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const xoay = (n, x, y, ruot, lech = 0) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${lech + i * 360 / n} ${x} ${y})">${ruot}</g>`).join('');
  const ung = `<path d="M22 34H64V116Q100 118 100 156V172H22Z" fill="#ffd23f" stroke="#ffd23f" stroke-width="8" stroke-linejoin="round"/><rect x="13" y="22" width="60" height="26" rx="10" fill="#ff9f1c"/><rect x="14" y="164" width="92" height="20" rx="9" fill="#ff9f1c"/>${net('M32 62V104', 7, '#fff3b0')}<circle cx="58" cy="140" r="12" fill="#e8342f"/>`;

  return {
    l: `<path d="M44 160Q4 74 76 40Q122 18 184 16Q186 82 160 126Q124 184 44 160Z" fill="#23a455"/>
      <path d="M44 160 184 16Q186 82 160 126Q124 184 44 160Z" fill="#35b868"/>
      ${net('M18 186 44 160', 13, '#1a7d40')}${net('M44 160 158 43M72 131V84M100 102V56M72 131H124M100 102H154', 7, '#1a7d40')}`,

    m: `<path d="M26 92 28 20Q30 12 38 17L86 48ZM174 92 172 20Q170 12 162 17L114 48Z" fill="#ff9f1c"/>
      <path d="M38 66 40 34 66 52ZM162 66 160 34 134 52Z" fill="#ff5d8f"/>
      <ellipse cx="100" cy="112" rx="82" ry="74" fill="#ff9f1c"/>
      ${net('M100 44V68M78 48 82 66M122 48 118 66', 9, '#d97a00')}
      <ellipse cx="82" cy="138" rx="27" ry="23" fill="#fff"/><ellipse cx="118" cy="138" rx="27" ry="23" fill="#fff"/>
      ${mat(64, 136, 102, 12)}
      <path d="M89 120H111L100 132Z" fill="#ff5d8f" stroke="#ff5d8f" stroke-width="5" stroke-linejoin="round"/>
      ${net('M100 134V141M84 143Q93 153 100 142Q107 153 116 143')}
      ${net('M48 132 14 126M48 145 16 152M152 132 186 126M152 145 184 152', 4)}`,

    n: `<path d="M70 98H130Q126 134 142 164Q148 186 126 186H74Q52 186 58 164Q74 134 70 98Z" fill="#ffe3b8"/>
      <path d="M12 98Q16 14 100 14T188 98Q188 114 172 114H28Q12 114 12 98Z" fill="#a9703f"/>
      <path d="M40 66Q56 34 92 32" fill="none" stroke="#d3a273" stroke-width="10" stroke-linecap="round"/>
      ${mat(84, 116, 138, 7)}${net('M90 153Q100 164 110 153')}
      <circle cx="72" cy="152" r="6" fill="#ff9dbb"/><circle cx="128" cy="152" r="6" fill="#ff9dbb"/>`,

    o: `<path d="M184 122 166 112V132Z" fill="#23303b" stroke="#23303b" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="88" cy="50" rx="27" ry="40" fill="#bfe9f5" stroke="#6cc3dc" stroke-width="5" transform="rotate(-16 88 50)"/>
      <ellipse cx="130" cy="54" rx="24" ry="38" fill="#d9f4fb" stroke="#6cc3dc" stroke-width="5" transform="rotate(24 130 54)"/>
      <ellipse cx="102" cy="122" rx="72" ry="54" fill="#ffd23f"/>
      <path d="M88 69Q100 67 110 68Q122 122 110 176Q100 177 88 175Q100 122 88 69ZM130 72Q142 76 151 82Q162 122 151 162Q142 169 130 172Q142 122 130 72Z" fill="#23303b"/>
      ${net('M52 82Q48 56 30 50M72 74Q72 50 58 38', 6)}<circle cx="29" cy="49" r="8" fill="#23303b"/><circle cx="57" cy="37" r="8" fill="#23303b"/>
      ${mat(48, 76, 112, 8)}${net('M50 132Q61 145 73 132')}<circle cx="40" cy="129" r="7" fill="#ff9f1c"/>`,

    ow: `<path d="M118 52Q156 34 180 68Q194 112 148 152Q100 190 24 184Q12 182 20 174Q92 154 104 108Q108 74 118 52Z" fill="#e8342f"/>
      ${net('M164 78Q170 106 142 130', 10, '#ff8a80')}
      ${net('M150 50Q146 26 164 16', 13, '#1a7d40')}
      <path d="M108 66Q110 40 146 40Q184 42 188 80Q176 84 168 70Q158 84 146 68Q132 82 126 66Q116 76 108 66Z" fill="#23a455"/>`,

    p: `<path d="M108 74 186 14Q198 100 186 186L108 126Z" fill="#ffe98a"/><path d="M108 86 189 54Q194 100 189 146L108 114Z" fill="#ffd23f"/>
      <rect x="10" y="70" width="74" height="60" rx="14" fill="#1f7ae0"/>
      <path d="M74 70 98 48H104V152H98L74 130Z" fill="#1762b8" stroke="#1762b8" stroke-width="6" stroke-linejoin="round"/>
      <rect x="100" y="40" width="16" height="120" rx="8" fill="#23303b"/>
      <rect x="22" y="70" width="11" height="60" fill="#1762b8"/><rect x="42" y="60" width="26" height="18" rx="8" fill="#e8342f"/>`,

    q: `<path d="M90 130H110V172H90Z" fill="#1762b8"/><path d="M48 188Q48 164 74 164H126Q152 164 152 188Z" fill="#1f7ae0"/>
      <circle cx="82" cy="177" r="5" fill="#ffd23f"/><circle cx="100" cy="177" r="5" fill="#fff"/><circle cx="118" cy="177" r="5" fill="#e8342f"/>
      <circle cx="100" cy="82" r="66" fill="#e6f6fb" stroke="#1f7ae0" stroke-width="9"/>
      ${xoay(3, 100, 82, '<path d="M100 82Q66 62 80 34Q96 18 118 30Q130 44 100 82Z" fill="#ff5d8f"/>')}
      <g fill="none" stroke="#1f7ae0" stroke-width="2.5" opacity=".55"><circle cx="100" cy="82" r="44"/>${xoay(12, 100, 82, '<path d="M100 66V18"/>')}</g>
      <circle cx="100" cy="82" r="15" fill="#ffd23f"/>`,

    r: `<path d="M18 144 9 160 34 156Z" fill="#35b868" stroke="#35b868" stroke-width="6" stroke-linejoin="round"/>
      <rect x="28" y="136" width="36" height="46" rx="15" fill="#35b868"/><rect x="92" y="136" width="36" height="46" rx="15" fill="#35b868"/>
      <path d="M104 150Q132 150 134 90H170Q174 164 116 164Z" fill="#35b868"/><circle cx="155" cy="74" r="35" fill="#35b868"/>
      <path d="M14 144Q16 46 74 46T134 144Z" fill="#a8743a"/><path d="M74 66 97 81V107L74 122 51 107V81Z" fill="#e9c48f"/>
      ${net('M74 64V49M97 81 112 70M97 107 112 139M51 107 36 139M51 81 36 70', 6, '#e9c48f')}
      <rect x="9" y="135" width="130" height="18" rx="9" fill="#7d5226"/>
      ${mat(147, 173, 68, 7)}${net('M147 86Q160 98 173 86')}<circle cx="138" cy="82" r="5" fill="#ff9dbb"/><circle cx="181" cy="82" r="5" fill="#ff9dbb"/>`,

    s: `<path d="M100 22 123 73 179 79 137 117 149 172 100 144 51 172 63 117 21 79 77 73Z" fill="#ffd23f" stroke="#ffd23f" stroke-width="20" stroke-linejoin="round"/>
      ${mat(80, 120, 94, 9)}<circle cx="64" cy="112" r="8" fill="#ff9f1c"/><circle cx="136" cy="112" r="8" fill="#ff9f1c"/>${net('M82 112Q100 134 118 112', 6)}`,

    u: `<g transform="translate(84 -6)">${ung}</g><g transform="translate(-4 8)">${ung}</g>`,

    uw: `${xoay(12, 100, 100, '<circle cx="100" cy="32" r="22" fill="#c4661a"/>')}<circle cx="100" cy="100" r="72" fill="#c4661a"/>
      <circle cx="52" cy="58" r="17" fill="#ffb52e"/><circle cx="148" cy="58" r="17" fill="#ffb52e"/><circle cx="52" cy="58" r="8" fill="#c4661a"/><circle cx="148" cy="58" r="8" fill="#c4661a"/>
      <ellipse cx="100" cy="104" rx="60" ry="56" fill="#ffb52e"/>
      <ellipse cx="85" cy="128" rx="21" ry="18" fill="#fff3d6"/><ellipse cx="115" cy="128" rx="21" ry="18" fill="#fff3d6"/>
      ${mat(74, 126, 94, 9)}<path d="M88 108H112L100 121Z" fill="#23303b" stroke="#23303b" stroke-width="6" stroke-linejoin="round"/>
      ${net('M100 122V130M84 132Q93 143 100 131Q107 143 116 132')}`,

    v: `<path d="M30 92Q8 98 14 126" fill="none" stroke="#6f93ad" stroke-width="7" stroke-linecap="round"/>
      <path d="M22 116Q22 58 82 58H120V182H92V156H58V182H26Q22 150 22 116Z" fill="#8fb3cc" stroke="#8fb3cc" stroke-width="6" stroke-linejoin="round"/>
      <path d="M164 92Q162 132 166 148Q170 164 184 150" fill="none" stroke="#8fb3cc" stroke-width="21" stroke-linecap="round"/>
      <circle cx="134" cy="76" r="45" fill="#8fb3cc"/>
      <path d="M116 38Q62 18 58 70Q58 122 104 116Q124 104 116 38Z" fill="#6f93ad"/><path d="M106 52Q72 40 72 72Q74 104 100 102Q112 92 106 52Z" fill="#ff9dbb"/>
      <path d="M142 116Q148 138 168 134Q156 128 158 112Z" fill="#fff" stroke="#6f93ad" stroke-width="3" stroke-linejoin="round"/>
      ${mat(146, 146, 74, 8)}<circle cx="136" cy="96" r="7" fill="#ff9dbb"/>
      ${net('M32 180H48M98 180H114', 7, '#fff')}`,

    y: `<path d="M54 26C10 60 14 188 100 188S190 60 146 26C152 100 48 100 54 26Z" fill="#ff5d8f" stroke="#ff5d8f" stroke-width="10" stroke-linejoin="round"/>
      ${net('M54 26C48 100 152 100 146 26', 9, '#ffd23f')}
      ${net('M54 24Q28 8 24 28T54 24L36 46M146 24Q172 8 176 28T146 24L164 46', 7, '#ffd23f')}
      <circle cx="82" cy="110" r="11" fill="#fff"/><circle cx="118" cy="110" r="11" fill="#fff"/><circle cx="100" cy="132" r="29" fill="#fff"/>
      ${mat(89, 111, 128, 5)}<ellipse cx="100" cy="138" rx="6" ry="4.5" fill="#23303b"/>${net('M92 146Q100 154 108 146', 4)}`,
  };
})();
