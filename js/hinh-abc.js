const HINH_ABC = (() => {
  const mat = (x1, x2, y, r) => [x1, x2].map(x => `<circle cx="${x}" cy="${y}" r="${r}" fill="#23303b"/><circle cx="${x + r * .3}" cy="${y - r * .35}" r="${r * .35}" fill="#fff"/>`).join('');
  const net = (d, day = 5, mau = '#23303b') => `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${day}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ma = (x1, x2, y, r, mau = '#ff9dbb') => `<circle cx="${x1}" cy="${y}" r="${r}" fill="${mau}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${mau}"/>`;
  const nho = (x, y, mau) => `<circle cx="${x}" cy="${y}" r="24" fill="${mau}"/>${net(`M${x - 13} ${y - 7}Q${x - 9} ${y - 14} ${x - 2} ${y - 15}`, 5, '#d3b0f0')}`;
  const chim = (x, y) => `<circle cx="${x}" cy="${y}" r="29" fill="#ffd23f"/>${net(`M${x} ${y - 28}Q${x - 8} ${y - 36} ${x - 9} ${y - 42}M${x} ${y - 28}Q${x + 6} ${y - 36} ${x + 9} ${y - 38}`, 6, '#ff9f1c')}
    ${mat(x - 12, x + 12, y - 3, 5.5)}<path d="M${x - 8} ${y + 7}H${x + 8}L${x} ${y + 17}Z" fill="#e8342f" stroke="#e8342f" stroke-width="4" stroke-linejoin="round"/>`;
  const thanhDan = ['#e8342f', '#ff9f1c', '#ffd23f', '#23a455', '#1f7ae0', '#8e4fc9'].map((mau, i) => {
    const cao = 128 - i * 13, x = 14 + i * 29.4;
    return `<rect x="${x}" y="${118 - cao / 2}" width="25" height="${cao}" rx="8" fill="${mau}"/><circle cx="${x + 12.5}" cy="${132 - cao / 2}" r="4.500" fill="#fff"/><circle cx="${x + 12.5}" cy="${104 + cao / 2}" r="4.500" fill="#fff"/>`;
  }).join('');
  const nguaThan = '<ellipse cx="116" cy="116" rx="54" ry="34"/><path d="M70 122 52 66 82 46 112 100Z"/><path d="M75 130V180M98 136V180M136 136V180M158 126V180" stroke-width="18"/><ellipse cx="50" cy="62" rx="30" ry="23"/><ellipse cx="29" cy="75" rx="16" ry="15"/><path d="M58 44 58 20 74 38Z"/>';

  return {
    g: `${net('M100 58Q98 32 112 16', 11, '#a8743a')}
      <path d="M104 48Q112 14 146 24 168 16 184 32 176 58 150 56 128 68 104 48Z" fill="#23a455"/>${net('M116 46Q140 36 164 36', 5, '#1a7d40')}
      ${nho(37, 78, '#8e4fc9')}${nho(163, 78, '#8e4fc9')}${nho(79, 74, '#7a3db5')}${nho(121, 74, '#7a3db5')}${nho(58, 112, '#7a3db5')}${nho(142, 112, '#7a3db5')}${nho(79, 146, '#8e4fc9')}${nho(121, 146, '#8e4fc9')}${nho(100, 166, '#7a3db5')}
      <circle cx="100" cy="112" r="31" fill="#9d5fd8"/>${mat(88, 112, 108, 6)}${net('M89 121Q100 132 111 121')}`,

    h: `<ellipse cx="100" cy="142" rx="90" ry="40" fill="#ff9f1c"/><ellipse cx="100" cy="135" rx="90" ry="38" fill="#ffd23f"/>
      ${net('M26 138Q38 160 72 165M174 138Q162 160 128 165', 5, '#ff9f1c')}
      <path d="M44 126Q42 28 100 28T156 126Q130 148 100 148T44 126Z" fill="#ffe27a"/>
      <path d="M45 98Q100 124 155 98L156 127Q130 149 100 149T44 127Z" fill="#e8342f"/>
      ${net('M66 72Q74 48 94 44', 8, '#fff3b0')}
      <g transform="translate(-14 2)"><g fill="#fff"><circle cx="138" cy="99" r="11"/><circle cx="154" cy="111" r="11"/><circle cx="148" cy="130" r="11"/><circle cx="128" cy="130" r="11"/><circle cx="122" cy="111" r="11"/></g><circle cx="138" cy="116" r="10" fill="#ff9f1c"/></g>`,

    j: `<circle cx="148" cy="62" r="40" fill="#ff9f1c"/><circle cx="148" cy="62" r="32" fill="#fff3d6"/><circle cx="148" cy="62" r="28" fill="#ffb52e"/>${net('M148 34V90M124 48 172 76M124 76 172 48', 5, '#fff3d6')}
      ${net('M88 150 70 22 40 14', 13, '#e8342f')}
      <path d="M34 60H146L134 178Q133 187 124 187H56Q47 187 46 178Z" fill="#e3f5fb"/>
      ${net('M83 116 74 52', 13, '#e8342f')}
      <path d="M40 84H140L131 172Q130 180 122 180H58Q50 180 49 172Z" fill="#ff9f1c"/><ellipse cx="90" cy="84" rx="50" ry="8" fill="#ffc05c"/>
      <path d="M34 60H146L134 178Q133 187 124 187H56Q47 187 46 178Z" fill="none" stroke="#6cc3dc" stroke-width="7" stroke-linejoin="round"/>
      ${mat(72, 108, 122, 8)}${net('M76 140Q90 156 104 140')}${ma(61, 119, 138, 7, '#ff7a4d')}`,

    k: `${net('M83 156Q58 146 50 164T20 180', 5)}
      <path d="M62 152 44 134 40 160ZM62 152 84 164 66 182Z" fill="#ff5d8f" stroke="#ff5d8f" stroke-width="4" stroke-linejoin="round"/><path d="M32 176 12 160 10 184ZM32 176 52 172 46 192Z" fill="#23a455" stroke="#23a455" stroke-width="4" stroke-linejoin="round"/>
      <g transform="translate(116 82) rotate(24) scale(1.22)"><path d="M0-66V-8H-52Z" fill="#e8342f"/><path d="M0-66V-8H52Z" fill="#ffd23f"/><path d="M-52-8H0V68Z" fill="#1f7ae0"/><path d="M52-8H0V68Z" fill="#23a455"/>
      <path d="M0-66 52-8 0 68-52-8Z" fill="none" stroke="#fff" stroke-width="3"/>
      <circle r="27" cy="-6" fill="#fff"/>${mat(-10, 10, -10, 5.5)}${net('M-11 3Q0 14 11 3')}</g>`,

    n: `${chim(54, 78)}${chim(146, 78)}${chim(100, 66)}
      <path d="M14 104H186Q182 182 100 182T14 104Z" fill="#a8743a"/>
      ${net('M12 104 60 98 104 106 148 97 188 105M10 116 50 110 98 118 150 109 190 114', 11, '#7d5226')}
      ${net('M28 134 70 130 104 138M118 130 172 128M40 154 92 156M110 158 158 146M72 172 126 170', 7, '#d3a273')}${net('M22 126 6 134M178 128 194 138', 6, '#7d5226')}`,

    o: `${net('M52 116Q48 150 24 146 10 140 18 126M74 128Q76 176 50 182 34 182 36 168M148 116Q152 150 176 146 190 140 182 126M126 128Q124 176 150 182 166 182 164 168', 20, '#e0447a')}${net('M90 132Q92 164 82 184M110 132Q108 164 118 184', 20, '#ff5d8f')}
      <path d="M34 82Q34 14 100 14T166 82Q166 142 100 142T34 82Z" fill="#ff5d8f"/>
      ${net('M56 60Q64 38 84 32', 9, '#ffa3c0')}
      <circle cx="76" cy="80" r="17" fill="#fff"/><circle cx="124" cy="80" r="17" fill="#fff"/>${mat(78, 122, 82, 10)}${net('M82 108Q100 126 118 108', 6)}${ma(54, 146, 104, 9, '#ffa3c0')}`,

    q: `<path d="M38 90Q38 44 100 44T162 90Q164 134 176 152 150 168 130 152H70Q50 168 24 152 36 134 38 90Z" fill="#7d4a26"/>
      <path d="M26 190Q30 148 100 148T174 190Z" fill="#8e4fc9"/><path d="M62 154Q100 186 138 154L128 142H72Z" fill="#fff"/>
      <circle cx="100" cy="160" r="9" fill="#e8342f"/>
      <circle cx="100" cy="102" r="50" fill="#ffd3b0"/><path d="M50 98Q48 58 100 58T150 98Q118 92 100 72 82 92 50 98Z" fill="#7d4a26"/>
      <path d="M50 66 40 20 70 40 100 10 130 40 160 20 150 66Q100 52 50 66Z" fill="#ffd23f" stroke="#ffd23f" stroke-width="7" stroke-linejoin="round"/>${net('M52 64Q100 50 148 64', 8, '#ff9f1c')}
      <circle cx="40" cy="19" r="7" fill="#1f7ae0"/><circle cx="160" cy="19" r="7" fill="#1f7ae0"/><circle cx="100" cy="38" r="9" fill="#e8342f"/>
      ${mat(80, 120, 106, 7.5)}${ma(67, 133, 122, 8)}${net('M86 124Q100 138 114 124', 5, '#b82420')}`,

    r: `${net('M100 40V22', 7, '#6f7f8b')}<circle cx="100" cy="19" r="10" fill="#e8342f"/>
      ${net('M56 126Q22 124 22 152M144 126Q178 124 178 152', 13, '#6f7f8b')}<circle cx="22" cy="158" r="12" fill="#ff9f1c"/><circle cx="178" cy="158" r="12" fill="#ff9f1c"/>
      <path d="M78 166V180M122 166V180" stroke="#6f7f8b" stroke-width="15"/><rect x="56" y="174" width="38" height="16" rx="8" fill="#ff9f1c"/><rect x="106" y="174" width="38" height="16" rx="8" fill="#ff9f1c"/>
      <rect x="22" y="58" width="22" height="32" rx="8" fill="#ff9f1c"/><rect x="156" y="58" width="22" height="32" rx="8" fill="#ff9f1c"/>
      <rect x="52" y="112" width="96" height="58" rx="14" fill="#1762b8"/><rect x="34" y="36" width="132" height="78" rx="20" fill="#1f7ae0"/><rect x="46" y="47" width="108" height="56" rx="14" fill="#e6f6fb"/>
      ${mat(76, 124, 68, 10)}${net('M80 86Q100 100 120 86', 6)}
      <circle cx="76" cy="141" r="9" fill="#e8342f"/><circle cx="100" cy="141" r="9" fill="#ffd23f"/><circle cx="124" cy="141" r="9" fill="#23a455"/>`,

    u: `${net('M100 100V166Q100 186 82 186 66 186 66 170', 11, '#a8743a')}${net('M100 24V14', 9, '#a8743a')}
      <path d="M12 108Q16 22 100 22T188 108Q174 92 158 108 143 92 129 108 114 92 100 108 86 92 71 108 57 92 42 108 26 92 12 108Z" fill="#e8342f"/>
      <path d="M42 108Q46 40 100 22 68 50 71 108 57 92 42 108ZM158 108Q154 40 100 22 132 50 129 108 143 92 158 108Z" fill="#ffd23f"/>
      <path d="M71 108Q68 50 100 22 132 50 129 108 114 92 100 108 86 92 71 108Z" fill="#1f7ae0"/>`,

    v: `<g transform="translate(4 3) rotate(32 100 100) scale(.95)">
      <path d="M94 104H106V6H94Z" fill="#23303b"/>${net('M84 10H116M84 24H116', 8, '#7d3c12')}<path d="M92 2Q100-14 108 2V28H92Z" fill="#a8521c"/>
      <path d="M100 72Q142 70 142 98 142 112 130 120 130 132 144 140 156 154 146 178 134 200 100 200T54 178Q44 154 56 140 70 132 70 120 58 112 58 98 58 70 100 72Z" fill="#c4661a" stroke="#8a3f10" stroke-width="6"/>
      <path d="M93 64H107V132H93Z" fill="#23303b"/><rect x="82" y="150" width="36" height="8" rx="4" fill="#ffe3b8"/><path d="M90 170H110L106 194H94Z" fill="#23303b"/>
      ${net('M96 30V172M104 30V172', 2, '#fff')}${net('M76 136Q68 146 74 158M124 136Q132 146 126 158', 5)}</g>
      ${net('M22 38Q104 74 184 158', 8, '#7d3c12')}${net('M20 48Q96 88 174 164', 4, '#b9c6ce')}<path d="M168 156 186 164" stroke="#23303b" stroke-width="14" stroke-linecap="round"/>`,

    x: `<path d="M10 78 190 98V112L10 100ZM10 136 190 124V138L10 158Z" fill="#a8743a" stroke="#a8743a" stroke-width="4" stroke-linejoin="round"/>
      ${thanhDan}
      ${net('M92 92 178 26M126 106 188 58', 7, '#7d5226')}<circle cx="90" cy="94" r="14" fill="#ff5d8f"/><circle cx="124" cy="108" r="14" fill="#ff5d8f"/>`,

    y: `<circle cx="134" cy="122" r="54" fill="#1762b8"/>${net('M126 122V50Q126 38 138 34', 6)}<circle cx="154" cy="28" r="15" fill="none" stroke="#23303b" stroke-width="6"/>
      <circle cx="78" cy="122" r="74" fill="#fff"/><path d="M130 112H146V132H130Z" fill="#ff9f1c"/>
      <circle cx="78" cy="122" r="65" fill="#e8342f"/><circle cx="78" cy="122" r="48" fill="#ffd23f"/>
      ${mat(61, 95, 112, 9)}${ma(48, 108, 131, 7, '#ff9f1c')}${net('M61 133Q78 152 95 133', 6)}`,

    z: `${net('M166 104Q188 112 180 144', 7)}<path d="M174 138H188L180 162Z" fill="#23303b" stroke="#23303b" stroke-width="5" stroke-linejoin="round"/>
      ${net('M66 34Q92 36 98 60T122 86', 17)}
      <g fill="#23303b" stroke="#23303b" stroke-width="9" stroke-linejoin="round">${nguaThan.replace('stroke-width="18"', 'stroke-width="26"')}</g>
      <g fill="#fff" stroke="#fff">${nguaThan}</g>
      ${net('M108 86 112 112M128 85 128 116M147 92 142 116M162 112 148 128M84 66 70 78M92 82 76 94M100 98 84 110', 8)}${net('M69 150H81M69 164H81M92 150H104M92 164H104M130 150H142M130 164H142M152 150H164M152 164H164', 6)}
      <path d="M66 180H84M89 180H107M127 180H145M149 180H167" stroke="#23303b" stroke-width="14"/>
      <ellipse cx="27" cy="76" rx="17" ry="15" fill="#6f7f8b"/><circle cx="20" cy="71" r="3" fill="#23303b"/>${net('M20 83Q30 88 37 80', 4)}
      <circle cx="50" cy="57" r="7" fill="#23303b"/><circle cx="48" cy="54" r="2.500" fill="#fff"/>${net('M66 52 74 58M62 68 70 74', 6)}`
  };
})();
