import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if 7690 <= line_idx <= 7755:
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                for t in tc:
                    name = t.get('name')
                    args = t.get('args', {})
                    cmd = args.get('CommandLine') or args.get('Path') or ''
                    print(f"Line {line_idx}: {name} -> {cmd[:100]}")
            content = d.get('content')
            if content and 'error' in content.lower():
                print(f"Line {line_idx} error: {content[:100]}")
