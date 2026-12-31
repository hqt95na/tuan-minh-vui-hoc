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
  await Promise.all(Object.keys(TIENG_XE).map(async id => { tiengThu[id] = await giaiBase64(TIENG_XE[id]); }));
}
const giaiBase64 = b => new Promise((ok, loi) =>
  ctx.decodeAudioData(Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer, ok, loi));
const giaiMa = id => daGiai[id] ??= giaiBase64(VOICE[id]);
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
// Còi hụ theo dải tần và kiểu còi trong Nghị định 109/2009/NĐ-CP, điều 10. moc: [tần số, giây]
function hu(t, dai, moc, giatCuc) {
  const o = ctx.createOscillator(), l = ctx.createBiquadFilter(), g = ctx.createGain();
  o.type = 'sawtooth'; l.type = 'bandpass'; l.frequency.value = 1300; l.Q.value = .6;
  moc.forEach(([f, luc], i) => i && !giatCuc ? o.frequency.linearRampToValueAtTime(f, t + luc) : o.frequency.setValueAtTime(f, t + luc));
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.6, t + .03); g.gain.setValueAtTime(.6, t + dai - .08); g.gain.linearRampToValueAtTime(0, t + dai);
  o.connect(l).connect(g).connect(kKeu); o.start(t); o.stop(t + dai + .01);
}
const COI_HU = {
  // Quy định 120 lần/phút, ở đây hú chậm lại để bé phân biệt được với xe cảnh sát
  xecuuhoa: t => hu(t, 2, [[580, 0], [1400, .9], [580, 2]]),
  xecanhsat: t => hu(t, 2, Array.from({ length: 13 }, (_, i) => [i % 2 ? 850 : 500, i / 6])),
  xecuuthuong: t => hu(t, 2, [[800, 0], [600, .5], [800, 1], [600, 1.5]], true),
};
const tiengThu = {}; // các xe còn lại dùng bản ghi âm thật trong tieng-xe.js
function keu(id) {
  const t = ctx.currentTime + .01;
  if (COI_HU[id]) return COI_HU[id](t);
  const s = ctx.createBufferSource(); s.buffer = tiengThu[id]; s.connect(kKeu); s.start(t);
}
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
