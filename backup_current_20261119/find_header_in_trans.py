import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if '<header' in l and 'AdminSchedule' in l:
            d = json.loads(l)
            tc = d.get('tool_calls', [])
            if tc:
                args = tc[0].get('args', {})
                print(f"Step {idx}: {tc[0].get('name')} {args.get('Path')} {str(args.get('CommandLine'))[:60]}")
