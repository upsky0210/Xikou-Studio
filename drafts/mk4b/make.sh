# 重做整本四下數學：在 repo 根目錄跑 bash drafts/mk4b/make.sh
set -e
node tools/make-figures-mk4b.mjs
F=""; for x in U1 U2 U3 U4 U5 U6 U7 U8 U9 U10 castle; do [ -f drafts/mk4b/build-$x.mjs ] || continue; node drafts/mk4b/build-$x.mjs; F="$F drafts/mk4b/mk4b-questions-$x.json"; node tools/review-sheet.mjs drafts/mk4b/抽驗清單-$x.md drafts/mk4b/mk4b-questions-$x.json; done
node tools/verify-answers.mjs $F
node tools/assemble.mjs data/mk4b.js MK4B $F
node tools/check-data.mjs data/mk4b.js MK4B $F
node tools/guess-test.mjs mk4b
