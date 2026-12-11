import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if idx == 2040:
            d = json.loads(l)
            tc = d.get('tool_calls', [])
            args = tc[0].get('args', {})
            print("Step 2040 Replacement len:", len(args.get('Replacement', '')))
            print(args.get('Replacement', '')[:500])
            print("...")
            print(args.get('Replacement', '')[-500:])
