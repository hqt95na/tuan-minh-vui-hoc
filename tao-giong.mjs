// Thu giọng bằng OpenAI TTS rồi đóng gói vào voice.js (tiếng Việt) và voice-en.js (chế độ tiếng Anh, id e_...).
// Chạy: node tao-giong.mjs            (chỉ thu câu còn thiếu trong giong/)
// Muốn thu lại câu nào thì xóa file mp3 của câu đó.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const XE = {
  xemay: ['xe máy', 'Motorbike'], xedap: ['xe đạp', 'Bicycle'], xebuyt: ['xe buýt', 'Bus'], xecuuhoa: ['xe cứu hỏa', 'Fire truck'],
  oto: ['xe ô tô', 'Car'], taxi: ['xe taxi', 'Taxi'], xetai: ['xe tải', 'Truck'], xecuuthuong: ['xe cứu thương', 'Ambulance'],
  xecanhsat: ['xe cảnh sát', 'Police car'], xichlo: ['xích lô', 'Cyclo'], xerac: ['xe rác', 'Garbage truck'], xemuc: ['xe múc', 'Excavator'],
};

const SO = [
  ['một', 'One'], ['hai', 'Two'], ['ba', 'Three'], ['bốn', 'Four'], ['năm', 'Five'],
  ['sáu', 'Six'], ['bảy', 'Seven'], ['tám', 'Eight'], ['chín', 'Nine'], ['mười', 'Ten'],
];

const CHU = {
  a: ['a', 'cái áo'], aw: ['á', 'ăn cơm'], aa: ['ớ', 'ấm trà'], b: ['bờ', 'quả bóng'], c: ['cờ', 'con cá'], d: ['dờ', 'dưa hấu'],
  dd: ['đờ', 'đèn bàn'], e: ['e', 'em bé'], ee: ['ê', 'con ếch'], g: ['gờ', 'con gà'], h: ['hờ', 'bông hoa'], i: ['i', 'viên bi'],
  k: ['ca', 'que kem'], l: ['lờ', 'lá cây'], m: ['mờ', 'con mèo'], n: ['nờ', 'cây nấm'], o: ['o', 'con ong'], oo: ['ô', 'ô tô'],
  ow: ['ơ', 'quả ớt'], p: ['pờ', 'đèn pin'], q: ['quờ', 'cái quạt'], r: ['rờ', 'con rùa'], s: ['sờ', 'ngôi sao'], t: ['tờ', 'quả táo'],
  u: ['u', 'đôi ủng'], uw: ['ư', 'sư tử'], v: ['vờ', 'con voi'], x: ['xờ', 'xe đạp'], y: ['y dài', 'cái yếm'],
};

const hoa = s => s[0].toUpperCase() + s.slice(1);

const CAU = {
  chao: 'Chào bé yêu! Con muốn chơi trò gì nào?',
  moxe: 'Mình cùng gặp các bạn xe nhé!',
  moso: 'Mình cùng đếm số nhé!',
  mochu: 'Mình cùng làm quen với chữ cái nhé!',
  dodi: 'Bây giờ, bé tìm xe giúp cô nhé!',
  timso: 'Bây giờ, bé tìm số giúp cô nhé!',
  timchu: 'Bây giờ, bé tìm chữ giúp cô nhé!',
  khen1: 'Đúng rồi! Con giỏi quá!',
  khen2: 'Hoan hô! Con tìm đúng rồi!',
  khen3: 'A, đúng rồi! Tuyệt vời!',
  khen4: 'Giỏi quá, bé ơi!',
  xong: 'Hoan hô! Con tìm được hết các bạn xe rồi! Giỏi quá đi!',
  xongso: 'Hoan hô! Con tìm được hết các số rồi! Giỏi quá đi!',
  xongchu: 'Hoan hô! Con tìm được hết các chữ rồi! Giỏi quá đi!',
  doctheo1: 'Con đọc theo cô nào!',
  doctheo2: 'Con đọc lại cùng cô nhé!',
  docgioi: 'Giỏi lắm!',
  nho_hoc: 'Đến giờ đi học rồi! Con chuẩn bị đi học nào! Đi học thật vui nhé!',
  nho_choi: 'Mình nghỉ mắt một chút nhé! Con ra ngoài chơi với bố mẹ nào!',
  nho_an: 'Đến giờ ăn cơm rồi! Con đi rửa tay rồi ăn cơm thật ngoan nhé!',
  nho_ngutrua: 'Đến giờ ngủ trưa rồi! Con nghỉ chơi rồi đi ngủ trưa nhé!',
  nho_tam: 'Đến giờ tắm rồi! Con đi tắm cho thơm tho, sạch sẽ nhé!',
  nho_ngu: 'Tối rồi! Con đi đánh răng rồi đi ngủ nhé! Chúc con ngủ ngon!',
};
for (const [id, [ten, anh]] of Object.entries(XE)) {
  CAU[`ten_${id}`] = `Đây là ${ten}!`;
  CAU[`hoi_${id}`] = `${hoa(ten)} đâu nhỉ? Bé chạm vào ${ten} nào!`;
  CAU[`en_${id}`] = anh;
  CAU[`enc_${id}`] = `Look! ${/^[AEIOU]/.test(anh) ? 'An' : 'A'} ${anh.toLowerCase()}!`;
}
SO.forEach(([so, anh], i) => {
  const n = i + 1;
  CAU[`ten_so${n}`] = `Đây là số ${so}!`;
  CAU[`hoi_so${n}`] = `Số ${so} đâu nhỉ? Bé chạm vào số ${so} nào!`;
  CAU[`dem_${n}`] = `${hoa(so)}!`;
  CAU[`en_so${n}`] = `${anh}!`;
  CAU[`enc_so${n}`] = `Look! Number ${anh.toLowerCase()}!`;
});
for (const [id, [am, tu]] of Object.entries(CHU)) {
  CAU[`ten_chu_${id}`] = `Đây là chữ ${am}! ${hoa(am)}, ${tu}!`;
  CAU[`hoi_chu_${id}`] = `Chữ ${am} đâu nhỉ? Bé chạm vào chữ ${am} nào!`;
  CAU[`doc_chu_${id}`] = `${hoa(am)}!`;
}
CAU.doc_chu_i = 'Y!'; // 'I!' bị đọc thành "ai" kiểu tiếng Anh

const ABC = {
  a: ['ay', 'apple'], b: ['bee', 'ball'], c: ['see', 'cat'], d: ['dee', 'duck'], e: ['ee', 'elephant'], f: ['eff', 'fish'],
  g: ['jee', 'grapes'], h: ['aych', 'hat'], i: ['eye', 'ice pop'], j: ['jay', 'juice'], k: ['kay', 'kite'], l: ['ell', 'lion'],
  m: ['em', 'motorbike'], n: ['en', 'nest'], o: ['oh', 'octopus'], p: ['pee', 'police car'], q: ['kyoo', 'queen'], r: ['ar', 'robot'],
  s: ['ess', 'star'], t: ['tee', 'truck'], u: ['yoo', 'umbrella'], v: ['vee', 'violin'], w: ['double-yoo', 'watermelon'],
  x: ['ex', 'xylophone'], y: ['why', 'yo-yo'], z: ['zee', 'zebra'],
};

const CAU_ANH = {
  e_chao: 'Hello! What do you want to play?',
  e_moxe: "Let's meet some vehicles!",
  e_moso: "Let's count!",
  e_moabc: "Let's learn the letters!",
  e_dodi: 'Now, can you find them for me?',
  e_timso: 'Now, can you find the numbers?',
  e_timabc: 'Now, can you find the letters?',
  e_khen1: "Yes! That's right!",
  e_khen2: 'Great job! You did it!',
  e_khen3: 'Wow! You found it!',
  e_khen4: 'Awesome! Well done!',
  e_doctheo1: 'Say it with me!',
  e_doctheo2: 'Can you say it?',
  e_docgioi: 'Good job!',
  e_xong: 'Hooray! You found all the vehicles! Great job!',
  e_xongso: 'Hooray! You found all the numbers! Great job!',
  e_xongabc: 'Hooray! You found all the letters! Great job!',
  e_nho_hoc: "It's time for school! Let's get ready. Have fun at school!",
  e_nho_choi: "Let's rest our eyes. It's time to go outside and play!",
  e_nho_an: "It's time to eat! Let's wash our hands first. Yummy!",
  e_nho_ngutrua: "It's nap time! Let's put this away and have a little rest.",
  e_nho_tam: "It's bath time! Splash, splash! Let's get nice and clean!",
  e_nho_ngu: "It's bedtime! Let's brush our teeth and go to sleep. Good night. Sweet dreams!",
};
const hoiAnh = ten => `Where's ${ten}? Can you touch ${ten}?`;
for (const [id, [, anh]] of Object.entries(XE)) CAU_ANH[`e_hoi_${id}`] = hoiAnh(`the ${anh.toLowerCase()}`);
SO.forEach(([, anh], i) => { CAU_ANH[`e_hoi_so${i + 1}`] = hoiAnh(`number ${anh.toLowerCase()}`); });
for (const [id, [, tu]] of Object.entries(ABC)) {
  const chu = id.toUpperCase();
  CAU_ANH[`e_ten_abc_${id}`] = `This is ${chu}! ${chu}, ${tu}!`;
  CAU_ANH[`e_hoi_abc_${id}`] = hoiAnh(`the letter ${chu}`);
  CAU_ANH[`e_doc_abc_${id}`] = `${chu}!`;
}

// Bản riêng cho một bé: đặt giong-rieng.mjs cạnh file này, export CAU_RIENG (id -> câu thay thế)
// và KIEU_RIENG (dặn thêm cách phát âm cho các câu e_ được thay).
const fileRieng = new URL('giong-rieng.mjs', import.meta.url);
const { CAU_RIENG, KIEU_RIENG } = existsSync(fileRieng) ? await import(fileRieng) : { CAU_RIENG: {}, KIEU_RIENG: '' };
for (const [id, cau] of Object.entries(CAU_RIENG)) (id in CAU ? CAU : CAU_ANH)[id] = cau;

const KIEU = 'Bạn là cô giáo mầm non người Việt, nói tiếng Việt chuẩn tự nhiên với bé 2 tuổi. ' +
  'Giọng ấm áp, vui tươi, hào hứng, nói chậm rãi, phát âm tròn vành rõ chữ, đúng thanh điệu. Chỉ đọc đúng câu được đưa.';

const KIEU_NGU = 'Bạn là cô giáo mầm non người Việt, nói tiếng Việt chuẩn tự nhiên, dỗ bé 2 tuổi đi ngủ. ' +
  'Giọng thật dịu dàng, êm ái, nhỏ nhẹ, hơi buồn ngủ, nói chậm, phát âm tròn vành rõ chữ, đúng thanh điệu. Chỉ đọc đúng câu được đưa.';
const KIEU_ANH = 'You are a native American preschool teacher. Say only the given English word, once, clearly and slightly slowly, ' +
  'in a warm cheerful voice, for a toddler to repeat. Add nothing else.';
const KIEU_CAU_ANH = 'You are a native American preschool teacher. Say only the given short English line, once, clearly and slightly slowly, ' +
  'in a warm, cheerful, excited voice, for a toddler. Add nothing else.';
const kieuChu = id => {
  const am = CHU[id.split('_')[2]][0];
  return `${KIEU} Đây là bài học chữ cái tiếng Việt: đọc âm của chữ đúng như viết, là "${am}", không đọc tên chữ cái kiểu khác, không đọc kiểu tiếng Anh.` +
    (id.startsWith('doc_') ? ` Chỉ đọc "${am}" một lần, thật rõ, hơi kéo dài, để bé đọc theo.` : '');
};
const KIEU_E = 'You are a native American preschool teacher talking to a 2-year-old. Say only the given text, once, exactly as written, ' +
  'clearly and slightly slowly, in a warm, cheerful voice. Add nothing else.';
const KIEU_E_NGU = 'You are a native American preschool teacher putting a 2-year-old to bed. Say only the given text, once, exactly as written, ' +
  'slowly, in a very soft, gentle, sleepy voice. Add nothing else.';
const kieuAbc = id => {
  const chu = id.split('_')[3];
  return `${KIEU_E} This is an American alphabet lesson: "${chu.toUpperCase()}" is always the letter name, pronounced "${ABC[chu][0]}", never a word or a phonics sound.` +
    (id.startsWith('e_doc_') ? ' Say just that letter name, one time, very clearly, slowly and slightly drawn out, so the child can repeat it.' : '');
};
const kieuE = id => id === 'e_nho_ngu' ? KIEU_E_NGU
  : id.includes('_abc_') ? kieuAbc(id)
  : id === 'e_hoi_xichlo' ? `${KIEU_E} "Cyclo" is pronounced SIGH-kloh.`
  : id in CAU_RIENG ? `${KIEU_E} ${KIEU_RIENG}`
  : KIEU_E;
const kieu = id => id.startsWith('e_') ? kieuE(id)
  : id === 'nho_ngu' ? KIEU_NGU
  : id.includes('_chu_') ? kieuChu(id)
  : id.startsWith('dem_') ? `${KIEU} Cô đang đếm thành tiếng: chỉ đọc một từ này, một lần, gọn và rõ.`
  : id === 'enc_xichlo' ? `${KIEU_CAU_ANH} "Cyclo" is pronounced SIGH-kloh.`
  : id.startsWith('enc_') ? KIEU_CAU_ANH
  : id === 'en_xichlo' ? `${KIEU_ANH} The word is pronounced SIGH-kloh.`
  : id.startsWith('en_') ? KIEU_ANH : KIEU;

async function thu([id, input]) {
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'gpt-4o-mini-tts', voice: 'marin', input, instructions: kieu(id) }),
  });
  if (!res.ok) throw new Error(`${id}: ${res.status} ${await res.text()}`);
  writeFileSync(`giong/${id}.mp3`, Buffer.from(await res.arrayBuffer()));
}

mkdirSync('giong', { recursive: true });
const thieu = Object.entries({ ...CAU, ...CAU_ANH }).filter(([id]) => !existsSync(`giong/${id}.mp3`));
await Promise.all(Array.from({ length: 8 }, async () => { while (thieu.length) await thu(thieu.shift()); }));

const goi = cau => JSON.stringify(Object.fromEntries(Object.keys(cau).map(id => [id, readFileSync(`giong/${id}.mp3`, 'base64')])));
writeFileSync('voice.js', `const VOICE = ${goi(CAU)};\n`);
writeFileSync('voice-en.js', `Object.assign(VOICE, ${goi(CAU_ANH)});\n`);
console.log(`Xong ${Object.keys(CAU).length} câu tiếng Việt, ${Object.keys(CAU_ANH).length} câu tiếng Anh.`);
