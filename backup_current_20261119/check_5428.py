import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx in (5428, 5689, 5697, 5901, 5925, 6046):
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                args = tc[0].get('args', {})
                print(f"Line {line_idx}: {tc[0].get('name')} path={args.get('Path')} len={len(args.get('Content', ''))}")
