import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

for l in lines[8140:8174]:
    d = json.loads(l)
    tc = d.get('tool_calls', [])
    tc_info = []
    if tc:
        for t in tc:
            args = t.get('arguments', {})
            cmd = args.get('CommandLine') or args.get('Path') or ''
            tc_info.append(f"{t.get('tool_name')}: {cmd[:50]}")
    print(d.get('step_index'), d.get('type'), d.get('source'), tc_info, str(d.get('content', ''))[:60].replace('\n', ' '))
