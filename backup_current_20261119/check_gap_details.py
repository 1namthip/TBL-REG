import json
import re

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    records = [json.loads(l) for l in f]

# Let's map out what each step read or sliced
slices = [] # list of (start_1based, end_1based, lines_list, step_idx)

for i, rec in enumerate(records):
    if 7500 <= i <= 8035:
        tc = rec.get('tool_calls', [])
        if tc:
            cmd = tc[0].get('args', {}).get('CommandLine', '')
            if 'AdminSchedule.jsx' in cmd:
                m = re.search(r'lines\.slice\((\d+),\s*(\d+)\)', cmd)
                if m and i + 1 < len(records):
                    s = int(m.group(1)) + 1
                    e = int(m.group(2))
                    c = records[i+1].get('content', '')
                    p = c.find('Command output:')
                    if p != -1:
                        txt = c[p + len('Command output:'):].strip()
                        out_lines = txt.split('\n')
                        slices.append((s, s + len(out_lines) - 1, out_lines, i))

print(f"Total slices collected: {len(slices)}")
# Let's see coverage up to 4165
covered = set()
for s, e, l, step in slices:
    for num in range(s, e + 1):
        covered.add(num)

missing = [n for n in range(1, 4165) if n not in covered]
print("Missing count:", len(missing))
# Print gaps
gaps = []
if missing:
    start = missing[0]
    prev = missing[0]
    for m in missing[1:]:
        if m == prev + 1:
            prev = m
        else:
            gaps.append((start, prev))
            start = m
            prev = m
    gaps.append((start, prev))
for g in gaps:
    print(f"Gap: {g[0]} to {g[1]} (len {g[1]-g[0]+1})")
