import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx in (7706, 7707, 7753, 7754):
            d = json.loads(line)
            print(f"Line {line_idx}:")
            tc = d.get('tool_calls', [])
            if tc:
                print(tc[0].get('args', {}).get('CommandLine'))
            if d.get('content'):
                print(d.get('content'))
