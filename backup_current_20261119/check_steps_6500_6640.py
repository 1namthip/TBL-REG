import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if 6500 <= line_idx <= 6640:
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                name = tc[0].get('name')
                args = tc[0].get('args', {})
                cmd = args.get('CommandLine', '')
                if 'build' in cmd or 'AdminSchedule' in cmd or 'AdminSchedule.jsx' in args.get('Path', ''):
                    print(f"Line {line_idx}: {name} {cmd[:80]}")
            if d.get('content') and 'built in' in d.get('content'):
                print(f"Line {line_idx} build success: {d.get('content')[:80]}")
