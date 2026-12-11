import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    records = [json.loads(l) for l in f]

# Let's check step 1175, 1206, 1550, 4396
for s_idx in [1175, 1206, 1550, 4396]:
    if s_idx < len(records) - 1:
        args = records[s_idx]['tool_calls'][0]['args']
        print(f"=== Step {s_idx}: {args.get('StartLine')} - {args.get('EndLine')} ===")
        print(records[s_idx+1]['content'][:500])
        print("...")
