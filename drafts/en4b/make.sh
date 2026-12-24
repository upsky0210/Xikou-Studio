# 重做整本四下英語：在 repo 根目錄跑 bash drafts/en4b/make.sh
set -e
F=""; for x in U1 U2 R1 U3 U4 R2 CF; do [ -f drafts/en4b/build-$x.mjs ] || continue; node drafts/en4b/build-$x.mjs; F="$F drafts/en4b/en4b-questions-$x.json"; node tools/review-sheet.mjs drafts/en4b/抽驗清單-$x.md drafts/en4b/en4b-questions-$x.json; done
node tools/assemble.mjs data/en4b.js EN4B $F
node tools/check-data.mjs data/en4b.js EN4B $F
node tools/guess-test.mjs en4b
