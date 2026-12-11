import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if idx > 7000 and '</header>' in l:
            d = json.loads(l)
            c = d.get('content', '')
            if '</header>' in c:
                lines = c.split('\n')
                for i, line in enumerate(lines):
                    if '</header>' in line:
                        print(f"Step {idx}: found </header> at line {i}")
                        print("\n".join(lines[max(0, i-40):i+5]))
