import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

mods = []
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if 6460 <= line_idx <= 7046:
            if 'AdminSchedule.jsx' in line:
                d = json.loads(line)
                tc = d.get('tool_calls', [])
                if tc:
                    for t in tc:
                        name = t.get('name')
                        args = t.get('args', {})
                        p = args.get('Path', '')
                        cmd = args.get('CommandLine', '')
                        if name in ('edit_file', 'write_file') and 'AdminSchedule.jsx' in p:
                            mods.append((line_idx, name, p, args))
                        elif name == 'run_command' and any(k in cmd for k in ['AdminSchedule.jsx', 'python apply', 'python restore', 'python execute']):
                            mods.append((line_idx, name, cmd[:80], {}))

print(f"Total modifications between 6460 and 7046: {len(mods)}")
for m in mods:
    print(m[0], m[1], m[2])
