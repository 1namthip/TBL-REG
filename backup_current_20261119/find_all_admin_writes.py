import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

writes = []
with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if 'AdminSchedule.jsx' in l:
            d = json.loads(l)
            tc = d.get('tool_calls', [])
            if tc:
                for t in tc:
                    name = t.get('name')
                    args = t.get('args', {})
                    cmd = args.get('CommandLine', '')
                    p = args.get('Path', '')
                    if name in ('write_file', 'edit_file') and 'AdminSchedule.jsx' in p:
                        writes.append((idx, name, p))
                    elif 'writeFileSync' in cmd or 'f.write' in cmd or 'open(\'frontend/src/components/AdminSchedule.jsx\', \'w\'' in cmd or 'open("frontend/src/components/AdminSchedule.jsx", "w"' in cmd:
                        writes.append((idx, 'script', cmd[:60]))

print(f"Total write events to AdminSchedule: {len(writes)}")
for w in writes:
    print(w)
