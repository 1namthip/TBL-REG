import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    records = [json.loads(l) for l in f]

# Find read_file around 4390 that read lines 1900-1995
for i in range(4380, 4400):
    tc = records[i].get('tool_calls', [])
    if tc and tc[0].get('name') == 'read_file':
        args = tc[0].get('args', {})
        print(i, args.get('StartLine'), args.get('EndLine'))
        if args.get('StartLine') <= 1990 <= args.get('EndLine'):
            print(records[i+1]['content'])
