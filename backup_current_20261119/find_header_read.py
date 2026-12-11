import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if 'read_file' in l and 'AdminSchedule.jsx' in l:
            d = json.loads(l)
            tc = d.get('tool_calls', [])
            if tc:
                args = tc[0].get('args', {})
                s = args.get('StartLine', 0)
                e = args.get('EndLine', 0)
                if (2080 <= s <= 2260) or (2080 <= e <= 2260):
                    print(f"Step {idx}: {s} - {e}")
