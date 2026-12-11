import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx == 7740:
            d = json.loads(line)
            content = d['tool_calls'][0]['args']['Content']
            print("update_employee_ui.cjs len:", len(content))
            print("First 300:")
            print(content[:300])
            print("...")
            print("Last 300:")
            print(content[-300:])
