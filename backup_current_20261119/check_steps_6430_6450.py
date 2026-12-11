import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if 6430 <= line_idx <= 6450:
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                name = tc[0].get('name')
                args = tc[0].get('args', {})
                print(f"Line {line_idx}: {name} {args.get('Path', '')} {args.get('CommandLine', '')[:80]}")
