import json
import re

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    records = [json.loads(l) for l in f]

# Find all commands that ran node -e with lines.slice or read_file
recovered_lines = {} # line_no -> text

for i, rec in enumerate(records):
    if i > 7500:
        tc = rec.get('tool_calls', [])
        if tc:
            cmd = tc[0].get('args', {}).get('CommandLine', '')
            m = re.search(r'lines\.slice\((\d+),\s*(\d+)\)', cmd)
            if m:
                s = int(m.group(1))
                e = int(m.group(2))
                # Next record has the output
                if i + 1 < len(records):
                    content = records[i+1].get('content', '')
                    # Find Command output:
                    p = content.find('Command output:')
                    if p != -1:
                        out_text = content[p + len('Command output:'):].strip()
                        out_lines = out_text.split('\n')
                        print(f"Step {i}: slice({s}, {e}) -> {len(out_lines)} lines")
                        for offset, line_val in enumerate(out_lines):
                            line_num = s + 1 + offset
                            recovered_lines[line_num] = line_val

print(f"Total lines directly recovered from lines.slice: {len(recovered_lines)}")
