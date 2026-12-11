import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if idx == 2040:
            d = json.loads(l)
            tc = d.get('tool_calls', [])
            repl = tc[0]['args']['Replacement']
            idx_aside = repl.find('</aside>')
            print("Total len after </aside>:", len(repl) - idx_aside)
            print(repl[idx_aside:])
