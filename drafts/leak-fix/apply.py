# 選項露餡修正（2026-12-15）：把修改檔套到題目原始檔（JSON），只改干擾項、詳解裡講錯誤選項的那段、少數提示。
# 用法：python -I drafts/leak-fix/apply.py <修改檔.json> <題目檔.json> ...
# 修改檔格式：{ "L01-Q4": { "d": { "0": ["新干擾項", "迷思說明"] 或 ["新干擾項", "trap", "迷思說明"] 或 "只改字" },
#                           "br": "破誤：……。"（換掉詳解裡「破誤：」到「證據提示：」那段）,
#                           "wr": ["開頭字串", "新的一段"]（從開頭字串換到「證據提示」前）,
#                           "ex": [["舊字串", "新字串"], ...]（詳解裡其他要換的字）,
#                           "h": { "2": "新提示" } } }
# 改前、改後的對照用 node drafts/leak-fix/checklist.mjs 產生（和 git 上一版比）。
import sys, json
sys.stdout.reconfigure(encoding='utf-8')
patch = json.load(open(sys.argv[1], encoding='utf-8'))
left = set(patch)
for f in sys.argv[2:]:
    raw = open(f, encoding='utf-8').read()
    indent = 2 if raw.startswith('[\n  {') else 1     # 照原檔的縮排寫回，git 才看得出只改了哪幾行
    items = json.loads(raw)
    changed = False
    for it in items:
        p = patch.get(it['id'])
        if not p: continue
        left.discard(it['id'])
        for k, v in p.get('d', {}).items():
            d = it['distractors'][int(k)]
            if isinstance(v, str): d['text'] = v          # 只改字（例如補長），迷思說明不變
            elif len(v) == 3: d['text'], d['misconception'] = v[0], v[2]; d['trap'] = v[1] or d.get('trap', '')   # trap 留空就沿用原本的
            else: d['text'], d['misconception'] = v
        e = it['explanation']
        if 'br' in p:
            i, j = e.find('破誤：'), e.find('證據提示：')
            assert i >= 0 and j > i, (it['id'], '詳解找不到「破誤：」或「證據提示：」')
            e = e[:i] + p['br'] + e[j:]
        if 'wr' in p:                      # 從「「某選項」錯在…」那句開始，換到「證據提示」前面為止
            start, new = p['wr']
            i, j = e.find(start), e.find('證據提示')
            assert i >= 0 and j > i, (it['id'], '詳解找不到', start)
            k = j - 1 if e[j - 1] == '\n' else j
            e = e[:i] + new + e[k:]
        for old, new in p.get('ex', []):
            assert e.count(old) == 1, (it['id'], '詳解裡找不到或不只一個', old)
            e = e.replace(old, new)
        it['explanation'] = e
        for k, v in p.get('h', {}).items(): it['hints'][int(k)] = v
        texts = [d['text'] for d in it['distractors']]
        assert len(set(texts)) == 3 and it['answer'] not in texts, (it['id'], '干擾項重複或和正解相同')
        changed = True
    if changed:
        with open(f, 'w', encoding='utf-8', newline='\n') as fh:
            fh.write(json.dumps(items, ensure_ascii=False, indent=indent) + '\n')
assert not left, ('修改檔裡有找不到的題號', sorted(left))
print(f'已套用 {len(patch)} 題')
