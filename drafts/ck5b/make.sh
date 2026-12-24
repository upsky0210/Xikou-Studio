# 重做整本五下國語：在 repo 根目錄跑 bash drafts/ck5b/make.sh（關卡外殼先跑 node drafts/ck5b/add-levels.mjs）
set -e
F=""; for x in U1 U2 U3 U4; do [ -f drafts/ck5b/build-$x.mjs ] || continue; node drafts/ck5b/build-$x.mjs; F="$F drafts/ck5b/ck5b-questions-$x.json"; node tools/review-sheet.mjs drafts/ck5b/抽驗清單-$x.md drafts/ck5b/ck5b-questions-$x.json; done
node tools/assemble.mjs data/ck5b.js CK5B $F
node tools/check-data.mjs data/ck5b.js CK5B $F
node tools/guess-test.mjs ck5b
