# 重做整本四上自然（南一重做版）：在 repo 根目錄跑 bash drafts/ns4a/make.sh
# check-basis.mjs 會對課本頁碼，要先有課本文字檔（python -I tools/pdf2text-pypdf.py . 南一四上自然/南一）
set -e
node drafts/ns4a/new-book.mjs
node tools/make-figures-ns4a.mjs
F=""; for x in U1 U2 U3 U4; do node drafts/ns4a/build-$x.mjs; F="$F drafts/ns4a/ns4a-questions-$x.json"; node tools/review-sheet.mjs drafts/ns4a/抽驗清單-$x.md drafts/ns4a/ns4a-questions-$x.json; done
node drafts/ns4a/check-basis.mjs
node tools/assemble.mjs data/ns4a.js NS4A $F
node tools/check-data.mjs data/ns4a.js NS4A $F
node tools/guess-test.mjs ns4a
