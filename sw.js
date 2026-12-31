// Lưu sẵn cả game để chơi không cần mạng. Thêm file mới vào game thì thêm vào danh sách này.
importScripts('js/rieng.js');
const FILE = ['./', 'manifest.webmanifest', 'css/style.css', 'voice.js', 'voice-en.js',
  ...['rieng', 'chung', 'ngon-ngu', 'xe', 'tieng-xe', 'am-thanh', 'canh', 'hinh-so', 'hinh-chu-1', 'hinh-chu-2', 'hinh-abc', 'hinh-vat', 'hinh-qua', 'tro-do', 'game-xe', 'game-so', 'game-chu', 'game-abc', 'game-the', 'game-nghe', 'main'].map(f => `js/${f}.js`),
  ...Object.values(RIENG.anh),
  ...['latin', 'latin-ext', 'vietnamese'].map(f => `font/baloo2-${f}.woff2`),
  'icon/icon-180.png', 'icon/icon-512.png'];
const moKho = () => caches.open('be-vui-hoc');

// Chỉ tải file đã đổi, và chờ tải đủ mới thay, để không lẫn file cũ với file mới khi rớt mạng giữa chừng.
async function capNhat() {
  const kho = await moKho();
  const moi = await Promise.all(FILE.map(async f => {
    const cu = await kho.match(f);
    if (cu) {
      const dau = await fetch(f, { method: 'HEAD', cache: 'no-cache' });
      if (dau.ok && dau.headers.get('etag') && dau.headers.get('etag') === cu.headers.get('etag')) return;
    }
    const r = await fetch(f, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${f}: ${r.status}`);
    await r.clone().arrayBuffer();
    return [f, r];
  }));
  await Promise.all(moi.filter(Boolean).map(([f, r]) => kho.put(f, r)));
}

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(capNhat()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const moTrang = e.request.mode === 'navigate';
  if (moTrang) e.waitUntil(capNhat().catch(() => { /* mất mạng thì giữ bản đang có */ }));
  e.respondWith(moKho().then(kho => kho.match(moTrang ? './' : e.request)).then(r => r || fetch(e.request)));
});
