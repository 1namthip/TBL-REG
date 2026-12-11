import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if 7062 <= idx <= 7440:
            if 'edit_file' in l and 'AdminSchedule.jsx' in l:
                d = json.loads(l)
                tc = d.get('tool_calls', [])
                if tc:
                    args = tc[0].get('args', {})
                    t = args.get('Target', '').replace('\n', ' ')
                    r = args.get('Replacement', '').replace('\n', ' ')
                    print(f"Step {idx}: Target len={len(t)}, Repl len={len(r)}")
                    print(f"   Target: {t[:60]}")
                    print(f"   Repl  : {r[:60]}")
