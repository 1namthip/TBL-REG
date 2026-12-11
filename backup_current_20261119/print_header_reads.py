import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    records = [json.loads(l) for l in f]

for step_idx in [7491, 7106, 7092, 7160, 7108, 7423]:
    rec = records[step_idx]
    args = rec['tool_calls'][0]['args']
    resp = records[step_idx+1]['content']
    print(f"=== Step {step_idx}: Lines {args.get('StartLine')} - {args.get('EndLine')} ===")
    print(resp[:300])
    print("...")
    print(resp[-200:])
