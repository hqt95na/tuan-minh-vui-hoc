#!/bin/sh
# Chép phần dùng chung từ bản chung (thư mục nằm cạnh) sang bản này, rồi đóng gói lại giọng.
# Không đụng tới phần riêng: js/rieng.js, anh/, icon/, manifest.webmanifest, README.md, giong-rieng.mjs và các câu có tên bé.
set -e
cd "$(dirname "$0")"
chung=../be-vui-hoc
cp "$chung/index.html" "$chung/sw.js" "$chung/tao-giong.mjs" .
rsync -a "$chung/css" "$chung/font" .
rsync -a --exclude rieng.js "$chung/js/" js/
node -e 'import("./giong-rieng.mjs").then(m => console.log(Object.keys(m.CAU_RIENG).map(id => id + ".mp3").join("\n")))' |
  rsync -a --exclude-from=- "$chung/giong/" giong/
node tao-giong.mjs
