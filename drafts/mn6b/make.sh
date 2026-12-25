# 重做整本六下數學：在 repo 根目錄跑 bash drafts/mn6b/make.sh
set -e
node tools/make-figures-mn6b.mjs
F=""; for x in U1 U2 U3 U4 U5 U6 castle; do [ -f drafts/mn6b/build-$x.mjs ] || continue; node drafts/mn6b/build-$x.mjs; F="$F drafts/mn6b/mn6b-questions-$x.json"; node tools/review-sheet.mjs drafts/mn6b/抽驗清單-$x.md drafts/mn6b/mn6b-questions-$x.json; done
node tools/verify-answers.mjs $F
node tools/assemble.mjs data/mn6b.js MN6B $F
node tools/check-data.mjs data/mn6b.js MN6B $F
node tools/guess-test.mjs mn6b
