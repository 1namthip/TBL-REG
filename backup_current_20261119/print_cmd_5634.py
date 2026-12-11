import json

log_path = r"C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl"

with open(log_path, 'r', encoding='utf-8') as f:
    for line in f:
        data = json.loads(line)
        if data.get('step_index') == 5634:
            for tc in data.get('tool_calls', []):
                print(tc.get('args', {}).get('CommandLine'))
            break
