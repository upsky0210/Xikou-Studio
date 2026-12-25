# 重做整本四下社會：在 repo 根目錄跑 bash drafts/ss4b/make.sh
set -e
node tools/make-figures-ss4b.mjs
F=""; for x in U1 U2 U3 U4 U5 U6; do node drafts/ss4b/build-$x.mjs; F="$F drafts/ss4b/ss4b-questions-$x.json"; node tools/review-sheet.mjs drafts/ss4b/抽驗清單-$x.md drafts/ss4b/ss4b-questions-$x.json; done
node drafts/ss4b/check-basis.mjs
node tools/assemble.mjs data/ss4b.js SS4B $F
node tools/check-data.mjs data/ss4b.js SS4B $F
node tools/guess-test.mjs ss4b
