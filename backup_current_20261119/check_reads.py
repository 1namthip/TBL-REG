import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

reads = []
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx > 7000 and 'AdminSchedule.jsx' in line:
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                for t in tc:
                    if t.get('name') == 'read_file' and 'AdminSchedule.jsx' in t.get('args', {}).get('Path', ''):
                        args = t['args']
                        reads.append((line_idx, args.get('StartLine'), args.get('EndLine')))

print("Total read_file calls on AdminSchedule.jsx after 7000:", len(reads))
for r in reads:
    print(r)
