# Bé vui học

Trang web học mà chơi cho bé 2–3 tuổi. Bé tự chơi được, không cần biết đọc: cô giáo hỏi bằng giọng nói, bé chạm vào hình để trả lời.

**Chơi ngay: https://hqt95na.github.io/tuan-minh-vui-hoc/**

## Các trò chơi

| Trò | Tiếng Việt 🇻🇳 | Tiếng Anh 🇬🇧 |
|---|---|---|
| Các loại xe | 12 xe quen thuộc ở Việt Nam, kèm tên tiếng Anh | Cùng 12 xe, hoàn toàn bằng tiếng Anh |
| Con số | 1–10, đếm từng vật thành tiếng, kèm tiếng Anh | 1–10, hoàn toàn bằng tiếng Anh |
| Chữ cái | 29 chữ, đọc theo âm mầm non (bờ, cờ…) | A–Z |
| Hình khối | 8 hình: tròn, vuông, tam giác… | Cùng 8 hình |
| Màu sắc | 10 màu | Cùng 10 màu |
| Con vật | 12 con vật, kèm tiếng kêu | Cùng 12 con vật |
| Trái cây | 12 loại quả | Cùng 12 loại quả |
| Nghe đoán xe | Nghe còi, chuông, tiếng máy rồi tìm đúng xe | Cùng 12 xe |

Mỗi lượt gồm 3–5 thẻ: làm quen, đọc theo cô, rồi trả lời câu đố. Chạm nhầm thì không bị chê, cô gọi tên hình đó và mời bé thử lại. Hết giờ học, cô nhắc bé đi học, đi chơi, ăn cơm, đi tắm hoặc đi ngủ tùy theo giờ trên máy.

### Chỉnh thời gian học

Mỗi lần học mặc định 10 phút, gồm nhiều lượt nối tiếp nhau. Muốn đổi, ở màn chọn trò **giữ nút bánh răng 2 giây** rồi chọn 5, 10, 15 hoặc 20 phút. Hết giờ, bé chơi nốt lượt đang dở rồi cô mới nhắc nghỉ.

## Cài lên iPad, chơi không cần mạng

1. Mở link trên bằng Safari, bấm **Chia sẻ → Thêm vào Màn hình chính**.
2. Khi còn mạng, mở game từ icon vừa thêm và chờ góc dưới bên trái hiện **"Đã sẵn sàng chơi không cần mạng"** (tải khoảng 35 MB).

Từ đó mất mạng vẫn chơi được. Khi có bản mới, game tự tải ngầm lúc mở có mạng và dùng từ lần mở sau.

## Chạy trên máy

Tải repo về rồi mở `index.html` bằng trình duyệt. Không cần cài đặt hay build.

## Cấu trúc

| File | Nội dung |
|---|---|
| `js/main.js` | Danh sách trò, menu, màn nhắc theo giờ, các nút |
| `js/tro-do.js` | Luồng chung: giới thiệu → đố → ăn mừng |
| `js/game-*.js` | Nội dung từng trò |
| `js/ngon-ngu.js` | Chuyển tiếng Việt / tiếng Anh |
| `js/am-thanh.js` | Phát giọng, nhạc nền, tiếng xe và còi hụ |
| `js/tieng-xe.js` | Tiếng xe ghi âm thật |
| `js/chung.js` | Phố, chim, pháo giấy, bảng tên |
| `js/xe.js`, `js/hinh-*.js`, `js/canh.js` | Hình vẽ SVG |
| `sw.js`, `manifest.webmanifest`, `icon/` | Cài như app và chơi không cần mạng |
| `font/` | Font Baloo 2 (giấy phép OFL) |
| `voice.js`, `voice-en.js` | Giọng nói đã đóng gói, sinh ra từ `giong/` |

### Bản chung và bản riêng

Đây là bản riêng của gia đình. Trò chơi được viết ở bản chung ([be-vui-hoc](https://github.com/hqt95na/be-vui-hoc), thư mục nằm cạnh), sau đó chạy `./dong-bo.sh` để chép sang đây. Phần riêng gồm `js/rieng.js`, `giong-rieng.mjs`, `anh/`, `icon/` và `manifest.webmanifest`.

### Thêm trò mới

1. Ở bản chung: trò dạng "một thẻ một hình" thì thêm vào `js/game-the.js`. Trò khác thì viết `js/game-<tên>.js` theo mẫu `js/game-xe.js`.
2. Thêm thẻ `<script>` vào `index.html` và một dòng vào danh sách `TRO` trong `js/main.js`.
3. Thêm các file mới vào danh sách `FILE` trong `sw.js`, nếu không thì trò mới không chơi được khi mất mạng.
4. Thêm câu thoại vào `tao-giong.mjs` rồi thu giọng.

### Thu giọng

```bash
OPENAI_API_KEY=... node tao-giong.mjs
```

Script chỉ thu những câu chưa có trong `giong/`, rồi đóng gói lại hai file `voice*.js`. Muốn thu lại câu nào thì xóa file mp3 của câu đó. Cần Node.js 18 trở lên.

> Model `gpt-4o-mini-tts` ngừng hoạt động ngày 6/1/2027. Giọng đã thu vẫn dùng bình thường, nhưng muốn thu thêm sau ngày đó phải đổi script sang model khác.

### Nguồn tiếng xe

Tiếng xe là bản ghi âm thật, giấy phép CC0, đã cắt ghép và chỉnh độ to. Số là mã trên [Freesound](https://freesound.org).

| Tiếng | Nguồn |
|---|---|
| Xe máy | còi 378351, máy 574325 |
| Ô tô | 871628 |
| Taxi | 569613 |
| Xe buýt | còi 635681, cửa hơi 110135 |
| Xe tải | còi hơi 131930, máy 574325 (làm trầm) |
| Xe đạp | 188032 |
| Xích lô | [Bell-ring.flac](https://commons.wikimedia.org/wiki/File:Bell-ring.flac) |
| Xe rác | 501690 |
| Xe múc | 595857 (thu tại Việt Nam), máy 574325 (làm trầm) |

Còi xe cứu hỏa, cảnh sát, cứu thương được tạo bằng Web Audio theo dải tần trong Nghị định 109/2009/NĐ-CP (đã hết hiệu lực từ 1/1/2025, chưa đối chiếu với nghị định mới).

## Ghi chú

- Giọng nói trong trò chơi do AI tạo.
- Trò chơi không thu âm và không gửi câu trả lời của bé đi đâu. Trình duyệt chỉ lưu ngôn ngữ đã chọn và các bộ thẻ chưa học.
- Ảnh em bé trong `anh/` là ảnh gia đình, xin đừng sử dụng lại.
