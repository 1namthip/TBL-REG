import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx in (8131, 8133, 8135, 8137, 8139, 8141, 8143):
            d = json.loads(line)
            print(f"Line {line_idx}:")
            print(d.get('content'))
