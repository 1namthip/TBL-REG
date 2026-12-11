import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

ranges = []
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if 'read_file' in line and 'AdminSchedule.jsx' in line:
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                args = tc[0].get('args', {})
                if 'AdminSchedule.jsx' in args.get('Path', ''):
                    s = args.get('StartLine', 1)
                    e = args.get('EndLine', s + 50)
                    ranges.append((line_idx, s, e))

print(f"Total read ranges: {len(ranges)}")
ranges.sort(key=lambda x: x[1])
for r in ranges:
    print(r)
