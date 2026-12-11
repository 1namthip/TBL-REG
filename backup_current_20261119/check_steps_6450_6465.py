import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if 6450 <= line_idx <= 6465:
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                name = tc[0].get('name')
                args = tc[0].get('args', {})
                print(f"Line {line_idx}: {name} {args.get('Path', '')} {args.get('CommandLine', '')[:80]}")
            if d.get('content') and 'revert' in d.get('content').lower():
                print(f"Line {line_idx} content: {d.get('content')[:120]}")
