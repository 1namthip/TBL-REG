import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if 7000 <= line_idx <= 7970:
            if 'AdminSchedule.jsx' in line:
                d = json.loads(line)
                tc = d.get('tool_calls', [])
                if tc:
                    for t in tc:
                        name = t.get('name')
                        args = t.get('args', {})
                        print(f"Line {line_idx}: {name} -> {str(args)[:120]}")
