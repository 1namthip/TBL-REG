import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

hits = []
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if 'AdminModules' in line:
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                for t in tc:
                    name = t.get('name')
                    args = t.get('args', {})
                    p = args.get('Path') or ''
                    cmd = args.get('CommandLine') or ''
                    hits.append((line_idx, name, p, cmd[:80]))

print(f"Total hits for AdminModules: {len(hits)}")
for h in hits[-15:]:
    print(h)
