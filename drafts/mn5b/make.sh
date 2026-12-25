# 重做整本五下數學：在 repo 根目錄跑 bash drafts/mn5b/make.sh
set -e
node tools/make-figures-mn5b.mjs
F=""; for x in U1 U2 U3 U4 U5 U6 U7 U8 U9 U10 castle; do [ -f drafts/mn5b/build-$x.mjs ] || continue; node drafts/mn5b/build-$x.mjs; F="$F drafts/mn5b/mn5b-questions-$x.json"; node tools/review-sheet.mjs drafts/mn5b/抽驗清單-$x.md drafts/mn5b/mn5b-questions-$x.json; done
node tools/verify-answers.mjs $F
node tools/assemble.mjs data/mn5b.js MN5B $F
node tools/check-data.mjs data/mn5b.js MN5B $F
node tools/guess-test.mjs mn5b
