import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx in (6642, 6748, 6765, 6800, 6851, 6944):
            d = json.loads(line)
            args = d['tool_calls'][0]['args']
            print(f"=== Line {line_idx} ===")
            print("Target:", args.get('Target')[:80].replace('\n', ' '))
            print("Repl:", args.get('Replacement')[:80].replace('\n', ' '))
