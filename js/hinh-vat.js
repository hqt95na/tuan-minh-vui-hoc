const HINH_VAT = {
  cho: `
    <path d="M58 140H142V172H58Z" fill="#d99a4a"/>
    <path d="M48 160Q100 196 152 160L156 178Q100 204 44 178Z" fill="#e8342f" stroke="#e8342f" stroke-width="6" stroke-linejoin="round"/>
    <path d="M100 18C146 18 164 50 164 92 164 142 138 172 100 172 62 172 36 142 36 92 36 50 54 18 100 18Z" fill="#f0b868"/>
    <path d="M100 36Q108 38 110 62L118 112H82L90 62Q92 38 100 36Z" fill="#fff"/>
    <path d="M74 30Q60 16 38 26 14 42 12 84 10 126 26 134 46 138 50 110 54 70 74 30ZM126 30Q140 16 162 26 186 42 188 84 190 126 174 134 154 138 150 110 146 70 126 30Z" fill="#8a4b20" stroke="#8a4b20" stroke-width="5" stroke-linejoin="round"/>
    <path d="M84 138H116V158Q114 176 100 176 86 176 84 158Z" fill="#ff5d8f"/><path d="M100 146V162" stroke="#d93a6e" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="82" cy="126" rx="26" ry="21" fill="#fff"/><ellipse cx="118" cy="126" rx="26" ry="21" fill="#fff"/>
    <circle cx="72" cy="84" r="11" fill="#23303b"/><circle cx="75.5" cy="80" r="3.9" fill="#fff"/><circle cx="128" cy="84" r="11" fill="#23303b"/><circle cx="131.5" cy="80" r="3.9" fill="#fff"/>
    <ellipse cx="100" cy="110" rx="17" ry="12" fill="#23303b"/><ellipse cx="95" cy="106" rx="5" ry="3" fill="#fff"/>
    <path d="M100 120V130M76 132Q90 146 100 132 110 146 124 132" fill="none" stroke="#23303b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="100" cy="186" r="10" fill="#ffd23f"/>`,
  bo: `
    <path d="M62 46Q32 44 34 12 48 28 78 28ZM138 46Q168 44 166 12 152 28 122 28Z" fill="#ffd98a" stroke="#d9a441" stroke-width="4" stroke-linejoin="round"/>
    <path d="M50 58Q16 42 10 68 16 96 52 84ZM150 58Q184 42 190 68 184 96 148 84Z" fill="#3d4a57" stroke="#3d4a57" stroke-width="5" stroke-linejoin="round"/>
    <path d="M44 64Q26 58 22 70 28 82 46 78ZM156 64Q174 58 178 70 172 82 154 78Z" fill="#ff9dbb"/>
    <path d="M100 26C142 26 158 48 156 82L148 140H52L44 82C42 48 58 26 100 26Z" fill="#fff" stroke="#b7c5d1" stroke-width="4"/>
    <path d="M86 27Q46 30 44 72 44 92 50 112 84 112 90 80 92 50 86 27Z" fill="#3d4a57"/>
    <path d="M156 78Q138 84 140 104 142 116 151 118Z" fill="#3d4a57"/>
    <ellipse cx="100" cy="148" rx="62" ry="42" fill="#ff9dbb"/>
    <ellipse cx="76" cy="138" rx="8" ry="10" fill="#d95f87"/><ellipse cx="124" cy="138" rx="8" ry="10" fill="#d95f87"/>
    <path d="M74 164Q100 184 126 164" fill="none" stroke="#23303b" stroke-width="5" stroke-linecap="round"/>
    <circle cx="70" cy="82" r="16" fill="#fff"/><circle cx="71" cy="83" r="10.5" fill="#23303b"/><circle cx="74.5" cy="79" r="3.7" fill="#fff"/><circle cx="129" cy="83" r="10.5" fill="#23303b"/><circle cx="132.5" cy="79" r="3.7" fill="#fff"/>`,
  lon: `
    <path d="M170 104Q190 104 188 88 184 76 174 82 168 92 180 96 192 98 193 84" fill="none" stroke="#f2719a" stroke-width="7" stroke-linecap="round"/>
    <path d="M88 150V178M150 150V178" stroke="#f2719a" stroke-width="22" stroke-linecap="round"/>
    <ellipse cx="116" cy="118" rx="64" ry="52" fill="#ffa9c4"/>
    <path d="M68 154V178M130 154V178" stroke="#ffa9c4" stroke-width="22" stroke-linecap="round"/><path d="M60 185H76M122 185H138" stroke="#b8406a" stroke-width="9" stroke-linecap="round"/>
    <path d="M26 66 22 24Q46 22 60 44ZM118 66 122 24Q98 22 84 44Z" fill="#f2719a" stroke="#f2719a" stroke-width="8" stroke-linejoin="round"/>
    <ellipse cx="72" cy="90" rx="60" ry="54" fill="#ffbdd2"/>
    <circle cx="46" cy="76" r="10" fill="#23303b"/><circle cx="49" cy="72.5" r="3.5" fill="#fff"/><circle cx="98" cy="76" r="10" fill="#23303b"/><circle cx="101" cy="72.5" r="3.5" fill="#fff"/>
    <circle cx="28" cy="102" r="9" fill="#ff8fb0"/><circle cx="116" cy="102" r="9" fill="#ff8fb0"/>
    <ellipse cx="72" cy="102" rx="25" ry="18" fill="#f2719a"/><ellipse cx="63" cy="102" rx="5" ry="7.5" fill="#b8406a"/><ellipse cx="81" cy="102" rx="5" ry="7.5" fill="#b8406a"/>
    <path d="M56 126Q72 138 88 126" fill="none" stroke="#23303b" stroke-width="5" stroke-linecap="round"/>`,
  tho: `
    <path d="M64 80Q46 44 54 20 62 4 76 14 92 34 94 76ZM136 80Q154 44 146 20 138 4 124 14 108 34 106 76Z" fill="#c3d0db" stroke="#c3d0db" stroke-width="5" stroke-linejoin="round"/>
    <path d="M70 64Q58 40 63 26 68 18 74 27 83 42 84 64ZM130 64Q142 40 137 26 132 18 126 27 117 42 116 64Z" fill="#ff9dbb"/>
    <ellipse cx="100" cy="150" rx="58" ry="40" fill="#a9bac8"/><ellipse cx="100" cy="156" rx="36" ry="32" fill="#fff"/>
    <ellipse cx="50" cy="180" rx="32" ry="12" fill="#c3d0db"/><ellipse cx="150" cy="180" rx="32" ry="12" fill="#c3d0db"/>
    <ellipse cx="100" cy="98" rx="66" ry="42" fill="#c3d0db"/>
    <ellipse cx="86" cy="116" rx="21" ry="16" fill="#fff"/><ellipse cx="114" cy="116" rx="21" ry="16" fill="#fff"/>
    <circle cx="66" cy="90" r="11" fill="#23303b"/><circle cx="69.5" cy="86" r="3.9" fill="#fff"/><circle cx="134" cy="90" r="11" fill="#23303b"/><circle cx="137.5" cy="86" r="3.9" fill="#fff"/>
    <circle cx="50" cy="112" r="9" fill="#ff9dbb"/><circle cx="150" cy="112" r="9" fill="#ff9dbb"/>
    <path d="M92 102H108L100 111Z" fill="#ff5d8f" stroke="#ff5d8f" stroke-width="5" stroke-linejoin="round"/>
    <path d="M93 122H107V132H93Z" fill="#fff" stroke="#9fb1c0" stroke-width="3" stroke-linejoin="round"/><path d="M84 118Q93 127 100 116 107 127 116 118" fill="none" stroke="#23303b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M100 154 87 141M100 154V140M100 154 113 141" stroke="#35b868" stroke-width="8" stroke-linecap="round"/>
    <path d="M85 154Q100 146 115 154 113 175 100 189 87 175 85 154Z" fill="#ff8a1c" stroke="#ff8a1c" stroke-width="5" stroke-linejoin="round"/><path d="M92 172H100" stroke="#d96a00" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="74" cy="158" rx="17" ry="12" fill="#c3d0db"/><ellipse cx="126" cy="158" rx="17" ry="12" fill="#c3d0db"/>`,
  khi: `
    <path d="M128 172Q184 184 182 144 178 118 160 126 150 138 164 144" fill="none" stroke="#8a4b20" stroke-width="11" stroke-linecap="round"/>
    <path d="M68 136Q50 152 28 140" fill="none" stroke="#8a4b20" stroke-width="16" stroke-linecap="round"/>
    <ellipse cx="100" cy="148" rx="42" ry="40" fill="#a35c2a"/><ellipse cx="100" cy="154" rx="26" ry="28" fill="#ffd9a8"/>
    <ellipse cx="68" cy="182" rx="23" ry="11" fill="#8a4b20"/><ellipse cx="132" cy="182" rx="23" ry="11" fill="#8a4b20"/>
    <circle cx="38" cy="72" r="26" fill="#a35c2a"/><circle cx="162" cy="72" r="26" fill="#a35c2a"/><circle cx="38" cy="72" r="15" fill="#ffb38a"/><circle cx="162" cy="72" r="15" fill="#ffb38a"/>
    <path d="M88 20Q92 6 104 10 116 8 112 20Z" fill="#a35c2a" stroke="#a35c2a" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="100" cy="70" rx="60" ry="54" fill="#a35c2a"/>
    <path d="M100 50Q84 30 64 42 48 58 60 82 48 112 100 116 152 112 140 82 152 58 136 42 116 30 100 50Z" fill="#ffd9a8"/>
    <circle cx="78" cy="66" r="10" fill="#23303b"/><circle cx="81" cy="62.5" r="3.5" fill="#fff"/><circle cx="122" cy="66" r="10" fill="#23303b"/><circle cx="125" cy="62.5" r="3.5" fill="#fff"/>
    <path d="M95 82v1M105 82v1" stroke="#8a4b20" stroke-width="6" stroke-linecap="round"/><path d="M76 92Q100 114 124 92" fill="none" stroke="#23303b" stroke-width="5" stroke-linecap="round"/>
    <path d="M14 112Q4 154 42 174 50 172 47 164 28 148 30 112Z" fill="#ffd23f" stroke="#e0a800" stroke-width="4" stroke-linejoin="round"/><path d="M21 111V103" stroke="#8a4b20" stroke-width="7" stroke-linecap="round"/>
    <circle cx="27" cy="140" r="12" fill="#8a4b20"/>`,
};
