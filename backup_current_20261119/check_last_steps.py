import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

print(f"Total steps: {len(lines)}")
for l in lines[-15:]:
    d = json.loads(l)
    tc = d.get('tool_calls', [])
    tc_names = [t.get('tool_name') or t.get('name') for t in tc] if tc else []
    print(d.get('step_index'), d.get('type'), d.get('source'), tc_names, str(d.get('content', ''))[:60].replace('\n', ' '))
