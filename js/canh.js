const CANH = (() => {
  const dat = (x, y, s, ruot) => `<g transform="translate(${x} ${y}) scale(${s})">${ruot}</g>`;
  const may = (x, y, s) => dat(x, y, s, `<path class="troi" d="M-70 30Q-98 28-92 2-84-22-56-16-44-52-6-46 26-42 32-16 70-26 80 4 84 30 58 30Z" fill="#fff"/>`);
  const sao = (x, y, r, mau = '#ffd23f') => {
    const d = Array.from({ length: 10 }, (_, i) => {
      const a = i * Math.PI / 5, k = i % 2 ? r * .48 : r;
      return `${(x + Math.sin(a) * k).toFixed(1)} ${(y - Math.cos(a) * k).toFixed(1)}`;
    }).join(' ');
    return `<polygon points="${d}" fill="${mau}" stroke="${mau}" stroke-width="${r * .25}" stroke-linejoin="round"/>`;
  };
  const cay = (x, y, s) => dat(x, y, s, `<path d="M-13 0V-110H13V0Z" fill="#a8743a"/><circle cx="-42" cy="-130" r="50" fill="#23a455"/><circle cx="42" cy="-134" r="52" fill="#23a455"/><circle cy="-182" r="60" fill="#35b868"/>`);
  const matTroi = (x, y, s) => dat(x, y, s, `<path class="nhapnhay" d="${Array.from({ length: 12 }, (_, i) => {
    const a = i * Math.PI / 6, c = Math.cos(a), n = Math.sin(a);
    return `M${(c * 62).toFixed(1)} ${(n * 62).toFixed(1)}L${(c * 78).toFixed(1)} ${(n * 78).toFixed(1)}`;
  }).join('')}" stroke="#ffb52e" stroke-width="11" stroke-linecap="round"/><circle r="50" fill="#ffd23f"/><circle cx="-16" cy="-6" r="5" fill="#23303b"/><circle cx="16" cy="-6" r="5" fill="#23303b"/><path d="M-16 12Q0 28 16 12" fill="none" stroke="#23303b" stroke-width="5" stroke-linecap="round"/>`);
  const dauGau = nham => `<circle cx="-36" cy="-34" r="19" fill="#b97a45"/><circle cx="36" cy="-34" r="19" fill="#b97a45"/><circle cx="-36" cy="-34" r="10" fill="#f0c593"/><circle cx="36" cy="-34" r="10" fill="#f0c593"/><ellipse rx="52" ry="46" fill="#c98a52"/><ellipse cy="15" rx="25" ry="20" fill="#f0c593"/><ellipse cy="5" rx="9" ry="6" fill="#23303b"/>${nham
    ? '<path d="M-31-7Q-22 3-13-7M13-7Q22 3 31-7" fill="none" stroke="#23303b" stroke-width="5" stroke-linecap="round"/>'
    : '<circle cx="-21" cy="-8" r="6" fill="#23303b"/><circle cx="21" cy="-8" r="6" fill="#23303b"/>'}<path d="M0 10V18M-9 19Q0 27 9 19" fill="none" stroke="#23303b" stroke-width="4" stroke-linecap="round"/>`;
  const gauNgoi = `<ellipse cx="-46" cy="66" rx="17" ry="30" fill="#b97a45" transform="rotate(24 -46 66)"/><ellipse cx="46" cy="66" rx="17" ry="30" fill="#b97a45" transform="rotate(-24 46 66)"/><ellipse cy="82" rx="45" ry="48" fill="#c98a52"/><ellipse cy="86" rx="27" ry="31" fill="#f0c593"/><ellipse cx="-38" cy="120" rx="25" ry="20" fill="#b97a45"/><ellipse cx="38" cy="120" rx="25" ry="20" fill="#b97a45"/><circle cx="-41" cy="120" r="11" fill="#f0c593"/><circle cx="41" cy="120" r="11" fill="#f0c593"/>${dauGau(false)}<path d="M0 48-24 36V62ZM0 48 24 36V62Z" fill="#e8342f" stroke="#e8342f" stroke-width="5" stroke-linejoin="round"/>`;
  const giuong = (go, chan, dam, giua) => `<path d="M632 700h20v62h-20ZM932 700h20v62h-20Z" fill="${dam}"/><rect x="618" y="520" width="28" height="206" rx="14" fill="${go}"/><rect x="938" y="600" width="28" height="126" rx="14" fill="${go}"/><rect x="636" y="630" width="310" height="54" rx="16" fill="#fff"/>${giua}<path d="M766 616H926Q946 616 946 640V692H750V632Q750 616 766 616Z" fill="${chan}"/><path d="M750 640V632Q750 616 766 616H790V692H750Z" fill="#fff" opacity=".55"/><rect x="630" y="682" width="322" height="38" rx="12" fill="${go}"/>`;
  const goi = '<rect x="646" y="588" width="112" height="54" rx="25" fill="#ffe3ec" stroke="#ff9dbb" stroke-width="5"/>';

  const cuaSoLop = x => `<rect x="${x}" y="462" width="66" height="74" rx="10" fill="#d3f3fb" stroke="#fff" stroke-width="8"/><path d="M${x + 33} 464V534M${x + 4} 499h58" stroke="#fff" stroke-width="6"/>`;
  const rao = (x, n) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * 40} 690V604l14-16 14 16v86Z" fill="${['#ff5d8f', '#ffd23f', '#1f7ae0', '#ff9f1c'][i % 4]}"/>`).join('');

  return {
    hoc: { chu: 'Đi học thôi!', be: 'anh/be-dung.webp', nen: '#bfeaf5', svg: `
      ${matTroi(250, 340, 1)}${may(420, 330, .7)}${may(1010, 300, .9)}
      <path d="M0 610Q300 560 600 600T1200 590V800H0Z" fill="#8fd694"/>
      ${cay(170, 640, 1.1)}${cay(1080, 640, 1.1)}
      <rect x="390" y="430" width="620" height="200" fill="#ffe9b8"/><path d="M366 436 400 384H1000L1034 436Z" fill="#e8342f"/>
      ${[416, 508, 826, 918].map(cuaSoLop).join('')}
      <path d="M600 630V400L700 318 800 400V630Z" fill="#fff6dd"/><path d="M582 416 700 316 818 416" fill="none" stroke="#e8342f" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="700" cy="394" r="27" fill="#fff" stroke="#23303b" stroke-width="6"/><path d="M700 378V394L711 401" fill="none" stroke="#23303b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="616" y="436" width="168" height="44" rx="12" fill="#1f7ae0"/><text x="700" y="469" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="28" fill="#fff">MẦM NON</text>
      <path d="M644 630V534Q644 498 700 498T756 534V630Z" fill="#a8743a"/><path d="M654 630V538Q654 508 697 508V630ZM703 508Q746 508 746 538V630H703Z" fill="#d3f3fb"/>
      <path d="M640 628H760L880 800H440Z" fill="#f3dcae"/>
      ${rao(262, 7)}${rao(856, 7)}<path d="M250 640H548M848 640H1140" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="702" cy="760" rx="82" ry="11" fill="#d9bb84"/>
      <path d="M676 606Q676 574 702 574T728 606" fill="none" stroke="#a3221f" stroke-width="12"/>
      <rect x="622" y="676" width="30" height="66" rx="13" fill="#a3221f"/><rect x="752" y="676" width="30" height="66" rx="13" fill="#a3221f"/>
      <path d="M638 660Q638 598 702 598T766 660V742Q766 760 748 760H656Q638 760 638 742Z" fill="#e8342f"/>
      <path d="M638 660Q638 598 702 598T766 660Q734 674 702 674T638 660Z" fill="#ff6a5f"/>
      <rect x="656" y="692" width="92" height="54" rx="14" fill="#ffd23f"/><path d="M658 708H746" stroke="#b98500" stroke-width="5"/><rect x="694" y="702" width="16" height="16" rx="5" fill="#fff"/>
      ${sao(702, 640, 17, '#fff')}` },

    choi: { chu: 'Ra ngoài chơi nào!', be: 'anh/be-bien.webp', nen: '#9fe0ee', svg: `
      ${may(300, 320, 1)}${may(930, 300, .9)}${matTroi(630, 340, .85)}
      <path d="M0 590Q260 490 560 580T1200 540V800H0Z" fill="#a9dfa0"/>
      ${cay(180, 640, 1.2)}${cay(1070, 630, 1.25)}${cay(360, 610, .75)}
      <path d="M0 640Q400 600 700 630T1200 620V800H0Z" fill="#7ccb7f"/>
      <path d="M742 480V756M836 480V756" stroke="#1f7ae0" stroke-width="15" stroke-linecap="round"/>
      <path d="M836 500 892 756M800 500 856 756" stroke="#1f7ae0" stroke-width="12" stroke-linecap="round"/><path d="M812 556H848M823 606H859M834 656H870M845 706H881" stroke="#ffd23f" stroke-width="12" stroke-linecap="round"/>
      <path d="M742 412V500M836 412V500" stroke="#1f7ae0" stroke-width="12"/><path d="M718 420 789 362 860 420Z" fill="#e8342f" stroke="#e8342f" stroke-width="14" stroke-linejoin="round"/>
      <rect x="730" y="494" width="118" height="18" rx="9" fill="#ff9f1c"/>
      <path d="M748 492Q700 510 690 600T612 742" fill="none" stroke="#e0a800" stroke-width="42" stroke-linecap="round"/><path d="M748 486Q696 504 684 594T606 734" fill="none" stroke="#ffd23f" stroke-width="34" stroke-linecap="round"/>
      <ellipse cx="716" cy="764" rx="50" ry="9" fill="#5fae66"/><g><circle cx="716" cy="716" r="48" fill="#fff"/><path d="M716 668A48 48 0 0 1 757.6 692L716 716ZM757.6 740A48 48 0 0 1 716 764L716 716ZM674.4 740A48 48 0 0 1 674.4 692L716 716Z" fill="#ff5d8f"/><path d="M757.6 692A48 48 0 0 1 757.6 740L716 716Z" fill="#1f7ae0"/><circle cx="716" cy="716" r="11" fill="#ffd23f"/></g>
      ${[[250, 730], [330, 770], [930, 750], [1010, 700]].map(([x, y], i) => `<g fill="${i % 2 ? '#fff' : '#ff5d8f'}"><circle cx="${x - 11}" cy="${y}" r="10"/><circle cx="${x + 11}" cy="${y}" r="10"/><circle cx="${x}" cy="${y - 11}" r="10"/><circle cx="${x}" cy="${y + 11}" r="10"/></g><circle cx="${x}" cy="${y}" r="8" fill="#ffd23f"/>`).join('')}` },

    an: { chu: 'Ăn cơm thôi!', be: 'anh/be-vay.webp', nen: '#ffeccb', svg: `
      <path d="M0 640H1200V800H0Z" fill="#e6b980"/><path d="M0 632H1200V648H0Z" fill="#fff"/>
      <rect x="170" y="290" width="190" height="210" rx="16" fill="#bfeaf5" stroke="#fff" stroke-width="16"/><path d="M265 296V494M176 395H354" stroke="#fff" stroke-width="10"/>
      <path d="M620 440H800" stroke="#c98a52" stroke-width="14" stroke-linecap="round"/>
      <path d="M640 432V396Q640 386 650 386H676Q686 386 686 396V432Z" fill="#1f7ae0"/><path d="M686 398Q706 398 706 410T686 422" fill="none" stroke="#1f7ae0" stroke-width="7"/>
      <circle cx="738" cy="414" r="19" fill="#ff9f1c"/><circle cx="772" cy="414" r="19" fill="#e8342f"/><path d="M738 395l9-10M772 395l7-11" stroke="#23a455" stroke-width="6" stroke-linecap="round"/>
      <rect x="900" y="330" width="170" height="302" rx="18" fill="#a8dcc5"/><path d="M900 440H1070" stroke="#7fbfa3" stroke-width="8"/><path d="M922 380V416M922 466V520" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
      <path d="M636 590H964Q976 590 982 602L1010 672H590L618 602Q624 590 636 590Z" fill="#fff"/>
      <ellipse cx="800" cy="768" rx="230" ry="14" fill="#cf9f66"/>
      <path d="M590 668H1010V742Q975 768 940 742 905 768 870 742 835 768 800 742 765 768 730 742 695 768 660 742 625 768 590 742Z" fill="#ff5d8f"/><path d="M590 668H1010V686H590Z" fill="#ffb3c9"/>
      ${[625, 695, 765, 835, 905, 975].map(x => `<circle cx="${x}" cy="716" r="10" fill="#fff"/>`).join('')}
      <g class="troi" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M642 526Q630 510 642 494T642 462M676 520Q664 504 676 488T676 456M770 504Q758 490 770 476T770 450"/></g>
      <ellipse cx="792" cy="598" rx="54" ry="9" fill="#e3e8eb"/><path d="M722 542H862Q860 598 818 600H766Q724 598 722 542Z" fill="#23a455"/><ellipse cx="792" cy="542" rx="70" ry="17" fill="#1a7d40"/><ellipse cx="792" cy="543" rx="58" ry="12" fill="#ffb052"/>
      <circle cx="768" cy="542" r="7" fill="#e8342f"/><circle cx="808" cy="546" r="7" fill="#e8342f"/><path d="M782 538h14M820 539h12" stroke="#23a455" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="676" cy="652" rx="46" ry="8" fill="#e3e8eb"/><path d="M618 588Q622 548 650 550 664 530 686 546 716 536 724 566 736 574 734 588Z" fill="#fff" stroke="#e0ddd2" stroke-width="4"/>
      <path d="M650 568l9-5M676 562l9 4M702 572l9-4M664 580l9 3M690 582l8-3" stroke="#d5d0c0" stroke-width="4" stroke-linecap="round"/>
      <path d="M608 584H744Q742 646 702 652H650Q610 646 608 584Z" fill="#1f7ae0"/><path d="M613 606Q676 622 739 606" fill="none" stroke="#fff" stroke-width="7"/>
      <path d="M776 644H856" stroke="#8a96a0" stroke-width="9" stroke-linecap="round"/><ellipse cx="766" cy="643" rx="25" ry="14" fill="#aab5bd"/><ellipse cx="764" cy="641" rx="16" ry="8" fill="#dfe6ea"/>` },

    ngutrua: { chu: 'Ngủ trưa nào!', be: 'anh/be-vay.webp', nen: '#d9efe3', svg: `
      <path d="M0 660H1200V800H0Z" fill="#e2c39a"/><path d="M0 652H1200V666H0Z" fill="#fff"/>
      <rect x="610" y="300" width="180" height="190" rx="12" fill="#bfeaf5" stroke="#fff" stroke-width="14"/>
      <circle cx="736" cy="352" r="24" fill="#ffd23f"/>${may(696, 420, .5)}<path d="M700 304V486" stroke="#fff" stroke-width="9"/>
      <path d="M582 290H664Q664 400 616 508H582ZM818 290H736Q736 400 784 508H818Z" fill="#ffc36b"/><path d="M606 296Q612 400 598 504M634 296Q636 390 610 490M794 296Q788 400 802 504M766 296Q764 390 790 490" fill="none" stroke="#f0a640" stroke-width="5"/><path d="M566 288H834" stroke="#a8743a" stroke-width="14" stroke-linecap="round"/>
      <rect x="220" y="330" width="130" height="110" rx="12" fill="#fff"/><path d="M234 426V400L270 366 298 398 314 384 336 404V426Z" fill="#8fd694"/><circle cx="312" cy="360" r="11" fill="#ffd23f"/>
      <path d="M930 420H1080" stroke="#c98a52" stroke-width="14" stroke-linecap="round"/><path d="M950 413V366H968V413ZM972 413V354H994V413Z" fill="#1f7ae0"/><path d="M998 413V372H1014V413Z" fill="#ff5d8f"/>
      <ellipse cx="690" cy="772" rx="360" ry="22" fill="#f4dfc0"/>
      ${giuong('#c98a52', '#7cc7e8', '#a06a38', goi + dat(704, 532, .78, gauNgoi))}
      <path d="M822 652a10 10 0 1 1 0 .1M884 640a10 10 0 1 1 0 .1M856 672a10 10 0 1 1 0 .1" fill="#fff"/>` },

    tam: { chu: 'Đi tắm nào!', be: 'anh/be-vay.webp', nen: '#c8eef6', svg: `
      <path d="M0 330H1200M0 430H1200M0 530H1200M0 630H1200${Array.from({ length: 12 }, (_, i) => `M${i * 100 + 50} 230V660`).join('')}M0 230H1200" stroke="#fff" stroke-width="5" opacity=".7"/>
      <path d="M0 660H1200V800H0Z" fill="#8fcbd9"/><path d="M0 652H1200V666H0Z" fill="#fff"/>
      <rect x="200" y="310" width="150" height="180" rx="70" fill="#eafaff" stroke="#fff" stroke-width="14"/><path d="M240 420 300 350M268 440 312 388" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
      <path d="M622 366H778" stroke="#8a96a0" stroke-width="12" stroke-linecap="round"/><path d="M644 360H756V484Q756 492 748 492H652Q644 492 644 484Z" fill="#ff5d8f"/><path d="M644 446H756M644 464H756" stroke="#fff" stroke-width="8"/><path d="M644 360H756V376H644Z" fill="#e0457a"/>${sao(700, 410, 17, '#fff')}
      <path d="M920 640V380Q920 340 880 340T842 370" fill="none" stroke="#8a96a0" stroke-width="13"/><path d="M806 396Q808 364 842 364T878 396Z" fill="#aab5bd"/><path d="M822 412v16M842 412v22M862 412v16M830 444v14M854 444v14" stroke="#1f7ae0" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="780" cy="768" rx="210" ry="16" fill="#79b8c7"/>
      <path d="M672 736 660 764M888 736 900 764" stroke="#ffd23f" stroke-width="22" stroke-linecap="round"/>
      <g fill="#fff"><circle cx="652" cy="612" r="26"/><circle cx="770" cy="600" r="34"/><circle cx="814" cy="588" r="38"/><circle cx="862" cy="600" r="34"/><circle cx="906" cy="612" r="26"/></g>
      <g><path d="M668 594Q660 566 684 574 700 586 716 578 750 576 748 606 746 634 706 634 672 632 668 594Z" fill="#ffd23f"/><circle cx="722" cy="556" r="31" fill="#ffd23f"/><path d="M748 552Q772 548 774 560 770 572 746 568Z" fill="#ff9f1c"/><circle cx="731" cy="548" r="6" fill="#23303b"/><path d="M684 600Q700 618 720 602" fill="none" stroke="#e0a800" stroke-width="6" stroke-linecap="round"/></g>
      <g fill="#eefbff"><circle cx="676" cy="626" r="22"/><circle cx="712" cy="630" r="22"/><circle cx="748" cy="626" r="24"/><circle cx="792" cy="620" r="28"/><circle cx="840" cy="622" r="28"/><circle cx="882" cy="626" r="22"/></g>
      <path d="M632 636H928Q926 748 846 748H714Q634 748 632 636Z" fill="#fff"/><path d="M660 690Q672 726 714 728H800" fill="none" stroke="#dcecf1" stroke-width="10" stroke-linecap="round"/><rect x="614" y="622" width="332" height="26" rx="13" fill="#1f7ae0"/>
      <g class="troi" fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="5"><circle cx="640" cy="540" r="17"/><circle cx="768" cy="522" r="13"/><circle cx="800" cy="480" r="20"/><circle cx="970" cy="520" r="22"/><circle cx="380" cy="560" r="18"/></g>` },

    ngu: { chu: 'Đi ngủ nào!', be: 'anh/be-vay.webp', nen: '#1f2f5c', svg: `
      <path d="M0 660H1200V800H0Z" fill="#16234a"/>
      <circle cx="704" cy="378" r="66" fill="#2d4179"/><path class="troi" d="M716 326A52 52 0 1 0 756 398 44 44 0 0 1 716 326Z" fill="#ffe58a"/>
      ${[[610, 300, 11], [770, 320, 13], [628, 430, 9], [782, 460, 9], [470, 350, 12], [240, 300, 14], [330, 430, 10], [150, 470, 11], [900, 290, 12], [860, 420, 10], [1010, 370, 14], [1090, 500, 10]].map(([x, y, r], i) => i % 2 ? sao(x, y, r) : `<g class="nhapnhay">${sao(x, y, r)}</g>`).join('')}
      <path class="troi" d="M190 580Q162 576 170 552 178 532 204 538 218 506 252 514 278 520 282 542 316 536 322 560 322 580 300 580Z" fill="#3a5090"/>
      <path class="troi" d="M960 470Q936 466 944 446 952 430 972 436 984 410 1012 416 1034 420 1038 440 1066 434 1072 454 1072 470 1052 470Z" fill="#3a5090"/>
      <ellipse cx="690" cy="772" rx="360" ry="22" fill="#2b3d73"/>
      ${giuong('#8a6bbf', '#1f7ae0', '#6a4e9c', goi + dat(708, 588, .86, dauGau(true)))}
      ${sao(832, 652, 12)}${sao(886, 640, 10, '#fff')}${sao(908, 668, 9)}${sao(864, 672, 7, '#fff')}` },
  };
})();
