# 重做整本六下自然：在 repo 根目錄跑 bash drafts/ns6b/make.sh
set -e
node drafts/ns6b/new-book.mjs
node tools/make-figures-ns6b.mjs
F=""; for x in Z1 Z2 Z3 Z4; do node drafts/ns6b/build-$x.mjs; F="$F drafts/ns6b/ns6b-questions-$x.json"; node tools/review-sheet.mjs drafts/ns6b/抽驗清單-$x.md drafts/ns6b/ns6b-questions-$x.json; done
node tools/assemble.mjs data/ns6b.js NS6B $F
node tools/check-data.mjs data/ns6b.js NS6B $F
node tools/guess-test.mjs ns6b
