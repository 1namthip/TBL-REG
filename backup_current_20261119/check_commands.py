import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if 8120 <= idx <= 8144:
            d = json.loads(l)
            tc = d.get('tool_calls', [])
            if tc:
                for t in tc:
                    args = t.get('arguments', {})
                    cmd = args.get('CommandLine') or args.get('Path') or ''
                    print(f"Step {idx}: cmd={cmd}")
