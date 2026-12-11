import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx in (7479, 7493):
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                args = tc[0].get('args', {})
                target = args.get('Target', '')
                repl = args.get('Replacement', '')
                print(f"Line {line_idx} Target len={len(target)}, Repl len={len(repl)}")
                print(f"  Target preview: {target[:100]} ... {target[-100:]}")
