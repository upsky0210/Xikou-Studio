# 重做整本五下自然：在 repo 根目錄跑 bash drafts/ns5b/make.sh
# check-basis.mjs 會對課本頁碼，要先有課本文字檔（python -I tools/pdf2text-pypdf.py . 南一五下自然）
set -e
node drafts/ns5b/new-book.mjs
node tools/make-figures-ns5b.mjs
F=""; for x in U1 U2 U3 U4; do node drafts/ns5b/build-$x.mjs; F="$F drafts/ns5b/ns5b-questions-$x.json"; node tools/review-sheet.mjs drafts/ns5b/抽驗清單-$x.md drafts/ns5b/ns5b-questions-$x.json; done
node drafts/ns5b/check-basis.mjs
node tools/assemble.mjs data/ns5b.js NS5B $F
node tools/check-data.mjs data/ns5b.js NS5B $F
node tools/guess-test.mjs ns5b
