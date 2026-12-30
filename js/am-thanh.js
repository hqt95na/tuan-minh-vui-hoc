let ctx, nen, kNhac, kGiong, kKeu, dangNoi, mucNhac = .3;
const daGiai = {};
const hz = m => 440 * 2 ** ((m - 69) / 12);

async function moAmThanh() {
  if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iPhone đang gạt im lặng vẫn có tiếng
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  nen = ctx.createDynamicsCompressor(); nen.connect(ctx.destination);
  const kenh = v => { const g = ctx.createGain(); g.gain.value = v; g.connect(nen); return g; };
  kNhac = kenh(mucNhac); kGiong = kenh(1); kKeu = kenh(.45);
}
const giaiMa = id => daGiai[id] ??= new Promise((ok, loi) =>
  ctx.decodeAudioData(Uint8Array.from(atob(VOICE[id]), c => c.charCodeAt(0)).buffer, ok, loi));
const chinhNhac = (muc, cham) => kNhac.gain.setTargetAtTime(muc, ctx.currentTime, cham);
function nhacNho(bat) {
  mucNhac = bat ? .1 : .3;
  chinhNhac(dangNoi ? mucNhac * .3 : mucNhac, .6);
}
// File thu hay dư khoảng lặng ở hai đầu, làm nhịp hỏi đáp bị chậm.
function phanCoTieng(buf) {
  const d = buf.getChannelData(0);
  let dinh = 0; for (const v of d) dinh = Math.max(dinh, Math.abs(v));
  const co = v => Math.abs(v) > dinh * .02;
  const dau = d.findIndex(co), cuoi = d.length - 1 - d.slice().reverse().findIndex(co);
  const tu = Math.max(0, dau / buf.sampleRate - .06);
  return { dinh, tu, dai: cuoi / buf.sampleRate + .2 - tu };
}
function im() { dangNoi?.(); }
function noi(ma) {
  const id = maGiong(ma);
  im();
  return new Promise(xong => {
    let s;
    const het = () => {
      if (dangNoi !== het) return;
      dangNoi = null; s?.stop(); chinhNhac(mucNhac, .3); xong();
    };
    dangNoi = het; chinhNhac(mucNhac * .3, .08);
    giaiMa(id).then(buf => {
      if (dangNoi !== het) return;
      const { dinh, tu, dai } = phanCoTieng(buf);
      kGiong.gain.value = Math.min(.95 / dinh, 3);
      s = ctx.createBufferSource(); s.buffer = buf; s.connect(kGiong); s.onended = het; s.start(0, tu, dai);
    }).catch(e => { console.error(id, e); het(); });
  });
}
function not(f, t, dai, { to = .5, loai = 'sine', ra = kKeu, len = .008, truot, loc } = {}) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = loai; o.frequency.setValueAtTime(f, t); if (truot) o.frequency.linearRampToValueAtTime(truot, t + dai);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(to, t + len); g.gain.exponentialRampToValueAtTime(.001, t + dai);
  let cuoi = o;
  if (loc) { const l = ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = loc; o.connect(l); cuoi = l; }
  cuoi.connect(g).connect(ra); o.start(t); o.stop(t + dai + .02);
}
function on(t, dai, to, tan, ra = kKeu) {
  const n = ctx.sampleRate * dai | 0, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const s = ctx.createBufferSource(), l = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = b; l.type = 'bandpass'; l.frequency.value = tan; g.gain.value = to; s.connect(l).connect(g).connect(ra); s.start(t);
}
const coi = (fs, t, dai, loc) => fs.forEach(f => {
  const o = ctx.createOscillator(), l = ctx.createBiquadFilter(), g = ctx.createGain();
  o.type = 'sawtooth'; o.frequency.value = f; l.type = 'lowpass'; l.frequency.value = loc;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.4, t + .02); g.gain.setValueAtTime(.4, t + dai - .04); g.gain.linearRampToValueAtTime(0, t + dai);
  o.connect(l).connect(g).connect(kKeu); o.start(t); o.stop(t + dai + .01);
});
const KEU = {
  xemay(t) { coi([540, 675], t, .13, 2600); coi([540, 675], t + .2, .22, 2600); for (let i = 0; i < 16; i++) not(75 + i * 3, t + .5 + i * .05, .07, { to: .6, loai: 'square', loc: 500 }); },
  xebuyt(t) { coi([233, 294], t, .28, 1300); coi([233, 294], t + .4, .6, 1300); on(t + 1.05, .4, .6, 4500); },
  xedap(t) { for (const d of [0, .09, .18, .55, .64, .73]) { not(2093, t + d, .7, { to: .3 }); not(3322, t + d, .4, { to: .16 }); } },
  xecuuhoa(t) { for (let i = 0; i < 3; i++) { not(620, t + i * .5, .3, { truot: 1180, to: .4, loai: 'triangle', len: .03 }); not(1180, t + i * .5 + .22, .3, { truot: 620, to: .4, loai: 'triangle', len: .03 }); } },
  oto(t) { coi([440, 554], t, .16, 2000); coi([440, 554], t + .26, .3, 2000); },
  taxi(t) { for (const d of [0, .17, .6, .77]) coi([740, 932], t + d, .11, 3200); },
  xetai(t) { coi([139, 175, 208], t, .75, 900); for (let i = 0; i < 12; i++) not(58 + i * 2, t + .75 + i * .07, .1, { to: .7, loai: 'square', loc: 380 }); },
  xecuuthuong(t) { for (let i = 0; i < 4; i++) not(i % 2 ? 660 : 880, t + i * .4, .46, { to: .5, loai: 'triangle', len: .03 }); },
  xecanhsat(t) { for (let i = 0; i < 7; i++) not(700, t + i * .22, .24, { truot: 1500, to: .4, loai: 'triangle', len: .02 }); },
  xichlo(t) { for (const d of [0, .22, .75, .97]) { const f = d === 0 || d === .75 ? 1568 : 1245; not(f, t + d, .6, { to: .4 }); not(f * 2.76, t + d, .25, { to: .15 }); } },
  xerac(t) { for (const d of [0, .38, .76]) { [[523, .8, .35], [1130, .6, .25], [1790, .4, .18], [2710, .2, .12]].forEach(([f, dai, to]) => not(f, t + d, dai, { to, len: .003 })); on(t + d, .05, .8, 3000); } },
  xemuc(t) {
    for (let i = 0; i < 20; i++) not(i % 2 ? 62 : 78, t + i * .065, .09, { to: .6, loai: 'square', loc: 420 });
    not(260, t + .3, .9, { truot: 620, to: .3, loai: 'sawtooth', loc: 1400, len: .1 });
    not(130, t + 1.3, .3, { truot: 60, to: .8, loai: 'triangle' }); on(t + 1.3, .15, 1, 900);
  },
};
const keu = id => KEU[id](ctx.currentTime + .01);
const vang = () => { const t = ctx.currentTime; [72, 76, 79, 84].forEach((m, i) => not(hz(m), t + i * .09, .5, { loai: 'triangle' })); for (let i = 0; i < 14; i++) on(t + .3 + i * .08 + Math.random() * .04, .06, .7, 1500 + Math.random() * 900); };
const chip = () => { const t = ctx.currentTime; [0, .14, .28].forEach(d => not(2500, t + d, .1, { truot: 3400, to: .2 })); };

const GIAI = [
  67,0,64,0,67,0,69,0, 72,0,69,0,67,0,0,0, 64,0,67,0,69,67,64,0, 62,0,64,0,62,0,0,0,
  67,0,64,0,67,0,69,0, 72,0,74,0,76,0,0,0, 74,72,69,0,67,0,69,0, 72,0,67,0,72,0,0,0];
const TRAM = [48, 53, 48, 43, 48, 45, 43, 48], BA = [[60,64],[60,65],[60,64],[59,62],[60,64],[60,64],[59,62],[60,64]];
function choiNhac() {
  let i = 0, t = ctx.currentTime + .1; const b = 60 / 118 / 2;
  setInterval(() => {
    if (t < ctx.currentTime) t = ctx.currentTime + .05;
    for (; t < ctx.currentTime + .25; t += b, i++) {
      const k = i % 64, o = k >> 3, p = k % 8, ra = kNhac;
      if (GIAI[k]) { not(hz(GIAI[k] + 12), t, .35, { to: .5, loai: 'triangle', ra }); not(hz(GIAI[k] + 24), t, .12, { to: .12, ra }); }
      if (p % 4 === 0) not(hz(TRAM[o]), t, .3, { to: .7, loai: 'triangle', ra });
      if (p % 4 === 2) BA[o].forEach(m => not(hz(m), t, .14, { to: .25, loai: 'triangle', ra }));
      if (p % 2) on(t, .04, .3, 7000, ra);
    }
  }, 60);
}
