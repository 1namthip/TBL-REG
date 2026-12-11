import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if 8120 <= idx <= 8130:
            d = json.loads(l)
            tc = d.get('tool_calls', [])
            if tc:
                print(f"Step {idx}: keys={tc[0].keys()}")
                print(f"Step {idx}: {json.dumps(tc[0], ensure_ascii=False)[:300]}")
