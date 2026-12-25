# 重做整本四下自然：在 repo 根目錄跑 bash drafts/ns4b/make.sh
# check-basis.mjs 會對課本頁碼，要先有課本文字檔（python -I tools/pdf2text-pypdf.py . 南一四下自然）
set -e
node drafts/ns4b/new-book.mjs
node tools/make-figures-ns4b.mjs
F=""; for x in U1 U2 U3 U4; do node drafts/ns4b/build-$x.mjs; F="$F drafts/ns4b/ns4b-questions-$x.json"; node tools/review-sheet.mjs drafts/ns4b/抽驗清單-$x.md drafts/ns4b/ns4b-questions-$x.json; done
node drafts/ns4b/check-basis.mjs
node tools/assemble.mjs data/ns4b.js NS4B $F
node tools/check-data.mjs data/ns4b.js NS4B $F
node tools/guess-test.mjs ns4b
