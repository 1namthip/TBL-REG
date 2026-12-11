import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if len(line) > 50000:
            d = json.loads(line)
            source = d.get('source')
            mtype = d.get('type')
            tc = d.get('tool_calls', [])
            tool_name = tc[0].get('name') if tc else ''
            print(f"Line {line_idx} (step {d.get('step_index')}): len={len(line)} {source} {mtype} {tool_name}")
