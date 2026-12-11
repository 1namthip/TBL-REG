import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

lines_printed = []
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if 'AdminSchedule.jsx' in line and any(k in line for k in ['lines.slice', 'Get-Content', 'readFileSync', 'read_file']):
            d = json.loads(line)
            tc = d.get('tool_calls', [])
            if tc:
                for t in tc:
                    name = t.get('name')
                    args = t.get('args', {})
                    cmd = args.get('CommandLine') or args.get('Path') or ''
                    lines_printed.append((line_idx, name, cmd[:80]))

print(f"Total commands inspecting AdminSchedule.jsx: {len(lines_printed)}")
for lp in lines_printed:
    print(lp)
