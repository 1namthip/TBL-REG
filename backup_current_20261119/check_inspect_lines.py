import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx in (7970, 7971, 7972, 7973, 7974, 7975, 7976, 7977, 7978, 7979):
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                for t in tc:
                    print(f"Line {line_idx} tool: {t.get('args', {}).get('CommandLine')}")
            if d.get('content'):
                print(f"Line {line_idx} content: {d.get('content')}")
