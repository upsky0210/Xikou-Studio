# 重做整本六下社會：在 repo 根目錄跑 bash drafts/sk6b/make.sh
set -e
node tools/make-figures-sk6b.mjs
F=""; for x in U1 U2; do node drafts/sk6b/build-$x.mjs; F="$F drafts/sk6b/sk6b-questions-$x.json"; node tools/review-sheet.mjs drafts/sk6b/抽驗清單-$x.md drafts/sk6b/sk6b-questions-$x.json; done
node tools/assemble.mjs data/sk6b.js SK6B $F
node tools/check-data.mjs data/sk6b.js SK6B $F
node tools/guess-test.mjs sk6b
