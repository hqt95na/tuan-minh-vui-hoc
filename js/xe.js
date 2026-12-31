const nan = (r, n) => Array.from({ length: n }, (_, i) => {
  const a = i * Math.PI / n, x = Math.cos(a) * r, y = Math.sin(a) * r;
  return `M${-x} ${-y}L${x} ${y}`;
}).join('');
const lop = (x, y, r) => `<g transform="translate(${x} ${y})"><g class="banh"><circle r="${r}" fill="#23303b"/><circle r="${r * .55}" fill="#dfe6ea"/><path d="${nan(r * .5, 3)}" stroke="#7d8a95" stroke-width="4"/><circle r="${r * .18}" fill="#23303b"/></g></g>`;
const vanh = (x, y, r, day) => `<g transform="translate(${x} ${y})"><g class="banh"><circle r="${r}" fill="none" stroke="#23303b" stroke-width="${day}"/><path d="${nan(r - day / 2, 6)}" stroke="#cfd8de" stroke-width="2.4"/><circle r="6" fill="#dfe6ea"/></g></g>`;

const XE = {
  xemay: { ten: 'Xe máy', en: 'Motorbike', svg: `
    ${vanh(66, 165, 33, 14)}${vanh(238, 165, 33, 14)}
    <g class="than" stroke-linecap="round" stroke-linejoin="round">
      <path d="M66 165 128 150" stroke="#8a96a0" stroke-width="10"/>
      <path d="M150 162 122 168 48 158" fill="none" stroke="#c3ccd3" stroke-width="12"/>
      <rect x="122" y="128" width="54" height="36" rx="10" fill="#8a96a0"/><path d="M132 138h34M132 147h34M132 156h34" stroke="#5f6b76" stroke-width="3"/>
      <path d="M212 66 238 165" stroke="#aab5bd" stroke-width="10"/>
      <path d="M34 100Q62 84 160 94Q172 118 196 118L190 142Q150 146 128 134Q104 118 76 124Q48 122 34 100Z" fill="#1f7ae0"/>
      <path d="M66 112Q110 106 138 124" fill="none" stroke="#fff" stroke-width="6"/>
      <path d="M198 58 222 60Q232 104 212 150Q196 160 182 144Q206 112 198 58Z" fill="#1f7ae0"/>
      <path d="M214 74Q219 106 205 136" fill="none" stroke="#fff" stroke-width="6"/>
      <path d="M200 142Q222 112 252 122Q276 132 280 156Q258 134 236 136Q216 136 200 142Z" fill="#1762b8"/>
      <path d="M48 90Q50 74 92 80Q130 70 160 84Q168 98 154 98L58 98Q48 98 48 90Z" fill="#3a2a2a"/>
      <path d="M40 88 24 80 52 78" fill="none" stroke="#aab5bd" stroke-width="7"/>
      <path d="M26 98h14v12H30Z" fill="#e8342f"/>
      <path d="M212 56 184 44" stroke="#23303b" stroke-width="10"/>
      <path d="M206 46 200 20" stroke="#23303b" stroke-width="4"/><ellipse cx="198" cy="16" rx="14" ry="9" fill="#bfe9f5" stroke="#23303b" stroke-width="4"/>
      <path d="M196 42Q222 34 238 52Q236 70 214 70Q200 64 196 42Z" fill="#1f7ae0"/><ellipse cx="234" cy="56" rx="8" ry="11" fill="#fff3b0"/>
    </g>` },
  xedap: { ten: 'Xe đạp', en: 'Bicycle', svg: `
    ${vanh(66, 150, 45, 8)}${vanh(236, 150, 45, 8)}
    <g class="than" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 134Q34 98 72 98Q104 102 112 132" stroke="#e58a00" stroke-width="7"/>
      <path d="M66 150 116 78 142 150ZM120 86 206 74M142 150 210 86M206 60 236 150M66 150H142" stroke="#ff9f1c" stroke-width="10"/>
      <path d="M108 54 118 82" stroke="#aab5bd" stroke-width="8"/><path d="M80 50Q104 40 134 50Q128 60 108 59Q86 64 80 50Z" fill="#3a2a2a"/>
      <path d="M52 88H108M62 88 66 146" stroke="#aab5bd" stroke-width="6"/>
      <path d="M206 62 200 40Q188 32 174 40" stroke="#23303b" stroke-width="8"/>
      <circle cx="193" cy="32" r="8" fill="#dfe6ea" stroke="#23303b" stroke-width="3"/>
      <path d="M218 52H272L264 92H226Z" fill="#e9c48f" stroke="#a8743a" stroke-width="5"/><path d="M222 66H268M225 79H266M236 52 239 92M253 52 251 92" stroke="#a8743a" stroke-width="3"/>
      <circle cx="232" cy="42" r="11" fill="#ff5d8f"/><circle cx="256" cy="40" r="11" fill="#fff"/><circle cx="232" cy="42" r="4" fill="#ffd23f"/><circle cx="256" cy="40" r="4" fill="#ffd23f"/>
      <circle cx="142" cy="150" r="15" fill="#dfe6ea" stroke="#23303b" stroke-width="5"/>
      <path d="M142 150 158 176M146 178H172" stroke="#23303b" stroke-width="7"/>
    </g>` },
  xebuyt: { ten: 'Xe buýt', en: 'Bus', svg: `
    <g class="than">
      <rect x="8" y="28" width="284" height="142" rx="20" fill="#23a455"/>
      <path d="M8 128H292V150Q292 170 272 170H28Q8 170 8 150Z" fill="#ffd23f"/><rect x="8" y="122" width="284" height="8" fill="#fff"/>
      <rect x="70" y="16" width="120" height="14" rx="6" fill="#1a7d40"/>
      ${[24, 74, 124].map((x, i) => `<rect x="${x}" y="50" width="42" height="48" rx="8" fill="#d3f3fb"/>${i === 1 ? `<svg x="${x}" y="50" width="42" height="48" viewBox="${RIENG.cuaSoXe.khung}"><image href="${RIENG.anh.vay}" width="${RIENG.cuaSoXe.rong}" height="${RIENG.cuaSoXe.cao}"/></svg>` : `<circle cx="${x + 21}" cy="80" r="11" fill="#f3c09a"/><path d="M${x + 7} 98Q${x + 21} 82 ${x + 35} 98Z" fill="${i ? '#ff9f1c' : '#ff5d8f'}"/><path d="M${x + 10} 79Q${x + 21} 60 ${x + 32} 79Z" fill="#33261f"/>`}`).join('')}
      <rect x="178" y="48" width="50" height="116" rx="7" fill="#1a7d40"/><rect x="183" y="54" width="18" height="104" rx="4" fill="#d3f3fb"/><rect x="205" y="54" width="18" height="104" rx="4" fill="#d3f3fb"/>
      <path d="M238 50H278Q288 50 288 62V104H238Z" fill="#d3f3fb"/>
      <rect x="236" y="32" width="50" height="14" rx="4" fill="#23303b"/><path d="M243 39h34" stroke="#ff9f1c" stroke-width="5" stroke-dasharray="7 4"/>
      <circle cx="280" cy="140" r="9" fill="#fff"/><rect x="8" y="134" width="9" height="18" rx="4" fill="#e8342f"/>
    </g>${lop(72, 170, 27)}${lop(252, 170, 27)}` },
  xecuuhoa: { ten: 'Xe cứu hỏa', en: 'Fire truck', svg: `
    <g class="than">
      <path d="M8 74H190V168H8Z" fill="#e8342f"/><path d="M194 168V54Q194 44 204 44H258Q270 44 275 56L290 104Q294 112 294 122V168Z" fill="#e8342f"/>
      <path d="M208 58H254Q262 58 265 66L277 102H208Z" fill="#d3f3fb"/>
      <rect x="8" y="136" width="286" height="12" fill="#fff"/>
      <rect x="20" y="86" width="46" height="42" rx="5" fill="#dfe6ea"/><path d="M20 97h46M20 107h46M20 117h46" stroke="#9aa6af" stroke-width="3"/>
      <circle cx="96" cy="107" r="21" fill="#ffd23f"/><circle cx="96" cy="107" r="12" fill="none" stroke="#b98500" stroke-width="4"/><circle cx="96" cy="107" r="4" fill="#b98500"/>
      <text x="155" y="120" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="37" fill="#fff">114</text>
      <g transform="rotate(-7 20 60)" stroke="#aab5bd" stroke-width="7" stroke-linecap="round"><path d="M8 46H214M8 66H214"/><path d="M24 46v20M50 46v20M76 46v20M102 46v20M128 46v20M154 46v20M180 46v20M206 46v20" stroke-width="5"/></g>
      <rect x="222" y="28" width="38" height="17" rx="7" fill="#1f7ae0"/><path d="M230 34h12" stroke="#bfe9f5" stroke-width="5" stroke-linecap="round"/>
      <path d="M212 114h16" stroke="#23303b" stroke-width="5" stroke-linecap="round"/><circle cx="284" cy="126" r="7" fill="#fff3b0"/>
      <rect x="4" y="160" width="292" height="12" rx="5" fill="#8c1c19"/>
    </g>${lop(66, 172, 27)}${lop(236, 172, 27)}` },
  oto: { ten: 'Xe ô tô', en: 'Car', nhom: 'oto', svg: `
    <g class="than">
      <path d="M10 118Q10 104 18 94L42 56Q50 44 68 44H150Q170 44 183 57L222 96 266 104Q292 109 292 134V160Q292 172 280 172H22Q10 172 10 160Z" fill="#ff6f91"/>
      <path d="M10 142H292V160Q292 172 280 172H22Q10 172 10 160Z" fill="#d94a70"/>
      <path d="M58 64Q62 58 70 58H108V96H38Z" fill="#d3f3fb"/><path d="M120 58H148Q164 58 174 68L202 96H120Z" fill="#d3f3fb"/>
      <path d="M114 58V160M208 100Q214 130 200 160" fill="none" stroke="#d94a70" stroke-width="4"/>
      <path d="M90 112h16M126 112h16" stroke="#23303b" stroke-width="5" stroke-linecap="round"/>
      <path d="M194 84h12q8 0 8 8v8H194Z" fill="#d94a70"/>
      <ellipse cx="279" cy="126" rx="10" ry="12" fill="#fff3b0"/><rect x="10" y="108" width="11" height="24" rx="5" fill="#b3122f"/>
      <rect x="270" y="150" width="26" height="12" rx="6" fill="#dfe6ea"/><rect x="4" y="150" width="26" height="12" rx="6" fill="#dfe6ea"/>
    </g>${lop(70, 170, 27)}${lop(232, 170, 27)}` },
  taxi: { ten: 'Xe taxi', en: 'Taxi', nhom: 'oto', svg: `
    <g class="than">
      <rect x="100" y="16" width="86" height="36" rx="9" fill="#ffd23f" stroke="#23303b" stroke-width="4"/><rect x="118" y="50" width="50" height="10" fill="#23303b"/>
      <text x="143" y="43" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="27" fill="#23303b">TAXI</text>
      <path d="M8 122Q8 105 26 103L58 98 84 68Q92 58 108 58H170Q184 58 195 68L228 98 272 104Q292 107 292 122V160Q292 172 280 172H20Q8 172 8 160Z" fill="#12b5b0"/>
      <path d="M98 74Q102 70 110 70H136V100H76Z" fill="#d3f3fb"/><path d="M148 70H168Q178 70 186 77L210 100H148Z" fill="#d3f3fb"/>
      <rect x="8" y="122" width="284" height="20" fill="#fff"/><path d="M8 127H266M18 137H266" stroke="#23303b" stroke-width="10" stroke-dasharray="10"/>
      <path d="M142 70V162" stroke="#0c8a87" stroke-width="4"/>
      <path d="M116 112h16M154 112h16" stroke="#23303b" stroke-width="5" stroke-linecap="round"/>
      <path d="M200 88h12q8 0 8 8v8H200Z" fill="#0c8a87"/>
      <ellipse cx="280" cy="127" rx="10" ry="11" fill="#fff3b0"/><rect x="8" y="108" width="11" height="22" rx="5" fill="#e8342f"/>
      <rect x="270" y="152" width="26" height="12" rx="6" fill="#dfe6ea"/><rect x="4" y="152" width="26" height="12" rx="6" fill="#dfe6ea"/>
    </g>${lop(68, 170, 27)}${lop(234, 170, 27)}` },
  xetai: { ten: 'Xe tải', en: 'Truck', nhom: 'tai', svg: `
    <g class="than">
      <rect x="10" y="150" width="270" height="16" fill="#3d4b57"/>
      <rect x="6" y="14" width="188" height="138" rx="8" fill="#fff1d6"/><path d="M6 128H194V144Q194 152 186 152H14Q6 152 6 144Z" fill="#ff9f1c"/>
      <path d="M22 28V116M178 28V116" stroke="#e3cfa6" stroke-width="5" stroke-linecap="round"/>
      <rect x="62" y="36" width="76" height="72" rx="6" fill="#d99a55"/><path d="M90 36h20v28l-10-7-10 7Z" fill="#fff1d6"/><path d="M74 96h18" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>
      <path d="M202 168V62Q202 50 214 50H254Q266 50 271 61L289 106Q294 114 294 124V168Z" fill="#2f7fe0"/>
      <path d="M216 64H250Q258 64 261 71L275 106H216Z" fill="#d3f3fb"/>
      <path d="M218 120h16" stroke="#23303b" stroke-width="5" stroke-linecap="round"/><circle cx="284" cy="132" r="8" fill="#fff3b0"/>
      <rect x="272" y="154" width="26" height="14" rx="6" fill="#dfe6ea"/>
    </g>${lop(48, 170, 27)}${lop(110, 170, 27)}${lop(242, 170, 27)}` },
  xecuuthuong: { ten: 'Xe cứu thương', en: 'Ambulance', svg: `
    <g class="than">
      <rect x="140" y="12" width="56" height="20" rx="8" fill="#e8342f"/><path d="M150 19h18" stroke="#ffc2bf" stroke-width="5" stroke-linecap="round"/>
      <path d="M8 46Q8 30 24 30H194Q210 30 219 43L250 92 276 100Q292 105 292 122V160Q292 172 280 172H20Q8 172 8 160Z" fill="#fff"/>
      <path d="M8 132H292V148H8Z" fill="#e8342f"/><path d="M8 158H292V160Q292 172 280 172H20Q8 172 8 160Z" fill="#c3ccd3"/>
      <path d="M176 46H192Q202 46 208 55L232 94H176Z" fill="#bfe9f5"/>
      <path d="M164 42V158" stroke="#c3ccd3" stroke-width="4"/><path d="M178 110h16" stroke="#23303b" stroke-width="5" stroke-linecap="round"/>
      <path d="M38 46H60V66H80V88H60V108H38V88H18V66H38Z" fill="#e8342f"/>
      <text x="120" y="92" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="37" fill="#e8342f">115</text>
      <circle cx="281" cy="120" r="8" fill="#ffd23f"/><rect x="8" y="112" width="9" height="18" rx="4" fill="#ff9f1c"/>
    </g>${lop(66, 170, 27)}${lop(236, 170, 27)}` },
  xecanhsat: { ten: 'Xe cảnh sát', en: 'Police car', nhom: 'oto', svg: `
    <g class="than">
      <path d="M100 48V38Q100 28 110 28H142V48Z" fill="#e8342f"/><path d="M142 28H174Q184 28 184 38V48Z" fill="#1f5fe0"/><path d="M110 36h14M154 36h14" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="94" y="46" width="96" height="8" fill="#23303b"/>
      <path d="M8 110Q8 101 20 99L54 94 80 62Q88 52 104 52H174Q188 52 199 62L232 94 274 100Q292 103 292 114V160Q292 172 280 172H20Q8 172 8 160Z" fill="#fff"/>
      <path d="M94 68Q98 64 106 64H136V94H72Z" fill="#9fd8ea"/><path d="M148 64H172Q182 64 190 71L214 94H148Z" fill="#9fd8ea"/>
      <rect x="8" y="106" width="284" height="34" fill="#1f5fe0"/>
      <text x="142" y="133" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="27" fill="#fff">CẢNH SÁT</text>
      <path d="M8 158H292V160Q292 172 280 172H20Q8 172 8 160Z" fill="#c3ccd3"/>
      <ellipse cx="282" cy="124" rx="9" ry="11" fill="#fff3b0"/><rect x="8" y="112" width="10" height="22" rx="5" fill="#e8342f"/>
    </g>${lop(68, 170, 27)}${lop(234, 170, 27)}` },
  xichlo: { ten: 'Xích lô', en: 'Cyclo', svg: `
    ${vanh(58, 153, 40, 8)}<circle cx="242" cy="157" r="36" fill="none" stroke="#23303b" stroke-width="8"/>
    <g class="than" stroke-linecap="round" stroke-linejoin="round">
      <path d="M58 153 114 162 174 134M58 153 96 84 114 162M100 104 172 114" fill="none" stroke="#12a08c" stroke-width="9"/>
      <path d="M18 136Q30 104 62 104Q92 106 100 132" fill="none" stroke="#0c7768" stroke-width="7"/>
      <path d="M92 66 98 88" stroke="#aab5bd" stroke-width="8"/><path d="M66 62Q90 52 118 62Q112 72 92 71Q72 76 66 62Z" fill="#3a2a2a"/>
      <path d="M132 62H156" stroke="#23303b" stroke-width="9"/>
      <path d="M150 62H172L182 112H244L262 150H292" fill="none" stroke="#ffd23f" stroke-width="10"/>
      <path d="M150 60H172L182 106H246V142H168Z" fill="#12a08c"/>
      <path d="M170 62H184L194 98H244Q252 98 252 106T244 114H182Z" fill="#fff1d6"/>
      <path d="M264 54 240 104" stroke="#aab5bd" stroke-width="6"/>
      <path d="M150 66Q142 12 204 10Q262 12 276 52L182 78Z" fill="#e8342f"/>
      <path d="M182 78 168 24M182 78 208 11M182 78 248 24" stroke="#a81f1c" stroke-width="4"/><path d="M276 52 182 78 150 66" fill="none" stroke="#ffd23f" stroke-width="6"/>
      <circle cx="114" cy="162" r="13" fill="#dfe6ea" stroke="#23303b" stroke-width="5"/><path d="M114 162 128 182M118 184H140" stroke="#23303b" stroke-width="7"/>
    </g>
    ${vanh(212, 157, 36, 8)}` },
  xerac: { ten: 'Xe rác', en: 'Garbage truck', nhom: 'tai', svg: `
    <g class="than">
      <rect x="50" y="150" width="230" height="16" fill="#3d4b57"/>
      <path d="M112 30H196V152H112Z" fill="#37b24d"/><path d="M118 30V152H62Q46 130 48 96Q52 34 118 30Z" fill="#237a36"/>
      <path d="M134 44V138M154 44V138M174 44V138" stroke="#2b9440" stroke-width="6" stroke-linecap="round"/>
      <path d="M204 168V66Q204 54 216 54H254Q266 54 271 65L289 108Q294 116 294 126V168Z" fill="#ff8c1a"/>
      <path d="M218 68H250Q258 68 261 75L275 108H218Z" fill="#d3f3fb"/>
      <path d="M220 122h16" stroke="#23303b" stroke-width="5" stroke-linecap="round"/><circle cx="284" cy="134" r="8" fill="#fff3b0"/>
      <rect x="272" y="154" width="26" height="14" rx="6" fill="#dfe6ea"/><rect x="228" y="44" width="24" height="11" rx="5" fill="#ffd23f"/>
      <path d="M84 84 40 112" stroke="#aab5bd" stroke-width="9" stroke-linecap="round"/><circle cx="84" cy="84" r="9" fill="#dfe6ea"/>
      <path d="M8 92Q4 72 18 66L12 56H28L23 66Q36 72 32 92Z" fill="#eef2f4"/><path d="M15 67h11" stroke="#9aa6af" stroke-width="4" stroke-linecap="round"/><path d="M32 92Q32 74 42 66Q42 76 50 92Z" fill="#ffd23f"/>
      <path d="M4 94H52L46 152H10Z" fill="#ff8c1a"/><rect x="0" y="88" width="56" height="11" rx="5" fill="#d96c00"/><path d="M20 108 22 142M36 108 34 142" stroke="#d96c00" stroke-width="4" stroke-linecap="round"/>
    </g>${lop(92, 170, 27)}${lop(242, 170, 27)}` },
  xemuc: { ten: 'Xe múc', en: 'Excavator', svg: `
    <rect x="14" y="149" width="172" height="48" rx="24" fill="#23303b"/><rect x="22" y="157" width="156" height="32" rx="16" fill="#59636f"/>
    ${lop(40, 173, 17)}${lop(80, 173, 17)}${lop(120, 173, 17)}${lop(160, 173, 17)}
    <g class="than" stroke-linecap="round" stroke-linejoin="round">
      <rect x="70" y="134" width="60" height="16" fill="#3d4b57"/>
      <path d="M140 118 196 28" stroke="#f0a500" stroke-width="24"/><path d="M196 28 264 92" stroke="#ffc81f" stroke-width="18"/>
      <path d="M166 112 190 48" stroke="#dfe6ea" stroke-width="7"/>
      <path d="M212 140 206 158 224 152 226 166 240 156 246 168 256 154Z" fill="#dfe6ea"/>
      <path d="M246 88H280Q302 112 294 136Q284 164 244 160L208 146 212 136Q250 132 246 88Z" fill="#f0a500"/><path d="M276 106Q284 126 270 142" fill="none" stroke="#b98500" stroke-width="5"/>
      <circle cx="196" cy="28" r="7" fill="#23303b"/><circle cx="264" cy="94" r="7" fill="#23303b"/>
      <path d="M14 98Q14 86 26 86H92V42Q92 32 102 32H138Q146 32 149 40L166 92V126Q166 138 154 138H26Q14 138 14 126Z" fill="#ffc81f"/>
      <path d="M104 46H134L148 92H104Z" fill="#d3f3fb"/>
      <path d="M28 102H62M28 112H62M28 122H62" stroke="#b98500" stroke-width="5"/><path d="M92 90V136" stroke="#b98500" stroke-width="4"/>
      <path d="M40 86V66" stroke="#3d4b57" stroke-width="9"/>
    </g>` },
};
const IDS = Object.keys(XE);
