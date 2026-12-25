# 重做整本五下社會：在 repo 根目錄跑 bash drafts/ss5b/make.sh
# check-basis.mjs 會對課本頁碼，要先有課本文字檔（python -I tools/pdf2text.py . 南一五下社會）
set -e
node drafts/ss5b/new-book.mjs
node tools/make-figures-ss5b.mjs
F=""; for x in U1 U2 U3 U4; do node drafts/ss5b/build-$x.mjs; F="$F drafts/ss5b/ss5b-questions-$x.json"; node tools/review-sheet.mjs drafts/ss5b/抽驗清單-$x.md drafts/ss5b/ss5b-questions-$x.json; done
node drafts/ss5b/check-basis.mjs
node tools/assemble.mjs data/ss5b.js SS5B $F
node tools/check-data.mjs data/ss5b.js SS5B $F
node tools/guess-test.mjs ss5b
