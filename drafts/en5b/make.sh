# 重做整本五下英語：在 repo 根目錄跑 bash drafts/en5b/make.sh
set -e
F=""; for x in U1 U2 R1 U3 U4 R2 CF; do [ -f drafts/en5b/build-$x.mjs ] || continue; node drafts/en5b/build-$x.mjs; F="$F drafts/en5b/en5b-questions-$x.json"; node tools/review-sheet.mjs drafts/en5b/抽驗清單-$x.md drafts/en5b/en5b-questions-$x.json; done
node tools/assemble.mjs data/en5b.js EN5B $F
node tools/check-data.mjs data/en5b.js EN5B $F
node tools/guess-test.mjs en5b
