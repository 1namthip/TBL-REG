import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if idx in (8124, 8125):
            d = json.loads(l)
            print(f"Step {idx}:")
            print(json.dumps(d, ensure_ascii=False)[:1000])
