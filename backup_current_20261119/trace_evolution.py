import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for line_idx, line in enumerate(f):
        if line_idx >= 436:
            if 'AdminSchedule.jsx' in line:
                d = json.loads(line)
                tc = d.get('tool_calls', [])
                if tc:
                    for t in tc:
                        name = t.get('name')
                        args = t.get('args', {})
                        p = args.get('Path') or ''
                        cmd = args.get('CommandLine') or ''
                        if name in ('write_file', 'edit_file') and 'AdminSchedule.jsx' in p:
                            print(f"Line {line_idx} (step {d.get('step_index')}): {name} on {p}")
                        elif name == 'run_command' and any(k in cmd for k in ['AdminSchedule.jsx', 'update_', 'remove_', 'apply_']):
                            if any(k in cmd for k in ['writeFileSync', 'replace', 'splice', 'python apply', 'node update', 'node remove', 'python restore']):
                                print(f"Line {line_idx} (step {d.get('step_index')}): run_command {cmd[:80]}")
