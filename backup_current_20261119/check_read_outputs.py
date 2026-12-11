import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

lines = {}
# First pass: find read_file calls and their subsequent response
with open(log_path, 'r', encoding='utf-8') as f:
    records = [json.loads(l) for l in f]

for idx in range(len(records) - 1):
    rec = records[idx]
    if idx > 7000:
        tc = rec.get('tool_calls', [])
        if tc and tc[0].get('name') == 'read_file':
            args = tc[0].get('args', {})
            if 'AdminSchedule.jsx' in args.get('Path', ''):
                s = args.get('StartLine')
                e = args.get('EndLine')
                # Next record has the output!
                resp = records[idx+1]
                content = resp.get('content', '')
                # check if it contains the lines
                resp_lines = content.split('\n')
                # In read_file responses, lines are usually prefixed or raw
                # let's see what content looks like
                print(f"Step {idx}: Start={s}, End={e}, Content lines={len(resp_lines)}")
                if s is not None and e is not None:
                    lines[(s, e)] = (idx, content)

print(f"Total read chunks collected: {len(lines)}")
