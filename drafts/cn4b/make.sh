# 重做整本四下國語：在 repo 根目錄跑 bash drafts/cn4b/make.sh（關卡外殼先跑 node drafts/cn4b/add-levels.mjs）
set -e
F=""; for x in U1 U2 U3 U4; do [ -f drafts/cn4b/build-$x.mjs ] || continue; node drafts/cn4b/build-$x.mjs; F="$F drafts/cn4b/cn4b-questions-$x.json"; node tools/review-sheet.mjs drafts/cn4b/抽驗清單-$x.md drafts/cn4b/cn4b-questions-$x.json; done
node drafts/cn4b/check-basis.mjs
node tools/assemble.mjs data/cn4b.js CN4B $F
node tools/check-data.mjs data/cn4b.js CN4B $F
node tools/guess-test.mjs cn4b
