# 重做整本六下英語：在 repo 根目錄跑 bash drafts/en6b/make.sh
set -e
F=""; for x in U1 U2 R1 U3 U4 R2 CF; do node drafts/en6b/build-$x.mjs; F="$F drafts/en6b/en6b-questions-$x.json"; node tools/review-sheet.mjs drafts/en6b/抽驗清單-$x.md drafts/en6b/en6b-questions-$x.json; done
node tools/assemble.mjs data/en6b.js EN6B $F
node tools/check-data.mjs data/en6b.js EN6B $F
node tools/guess-test.mjs en6b
