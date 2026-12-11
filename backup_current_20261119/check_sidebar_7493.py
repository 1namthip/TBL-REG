import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx == 7493:
            d = json.loads(line)
            args = d['tool_calls'][0]['args']
            repl = args['Replacement']
            target = args['Target']
            print("Line 7493 Repl len:", len(repl))
            print("Repl starts with:", repl[:150])
            print("Repl ends with:", repl[-150:])
            print("Target starts with:", target[:150])
            print("Target ends with:", target[-150:])
