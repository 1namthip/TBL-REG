import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

read_covered = set()
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx > 7000 and 'read_file' in line and 'AdminSchedule.jsx' in line:
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                args = tc[0].get('args', {})
                if 'AdminSchedule.jsx' in args.get('Path', ''):
                    s = args.get('StartLine')
                    e = args.get('EndLine')
                    if s and e:
                        for i in range(s, e + 1):
                            read_covered.add(i)

missing = [i for i in range(1, 4165) if i not in read_covered]
print("Total lines covered after 7000:", len(read_covered))
print("Total missing lines after 7000:", len(missing))
if missing:
    # print contiguous gaps
    gaps = []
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
    print(f"Gaps in coverage ({len(gaps)} gaps):")
    for g in gaps:
        print(f"  {g[0]} to {g[1]} (length {g[1]-g[0]+1})")
