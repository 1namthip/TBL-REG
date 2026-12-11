import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if 8030 <= line_idx <= 8036:
            d = json.loads(line)
            print(f"Line {line_idx}:")
            if d.get('tool_calls'):
                print(d.get('tool_calls')[0].get('args', {}).get('CommandLine'))
            if d.get('content'):
                print(d.get('content'))
