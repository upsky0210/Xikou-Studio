# 重做整本六下國語：在 repo 根目錄跑 bash drafts/ck6b/make.sh
set -e
F=""; for x in U1 U2 U3; do node drafts/ck6b/build-$x.mjs; F="$F drafts/ck6b/ck6b-questions-$x.json"; node tools/review-sheet.mjs drafts/ck6b/抽驗清單-$x.md drafts/ck6b/ck6b-questions-$x.json; done
node tools/assemble.mjs data/ck6b.js CK6B $F
node tools/check-data.mjs data/ck6b.js CK6B $F
node tools/guess-test.mjs ck6b
