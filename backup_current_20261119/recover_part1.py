import json

log_path = r"C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl"

with open(log_path, 'r', encoding='utf-8') as f:
    for line in f:
        if 'apply_calendar_part1.py' in line and 'write_file' in line:
            data = json.loads(line)
            print(f"Step {data.get('step_index')}")
            for tc in data.get('tool_calls', []):
                content = tc.get('args', {}).get('Content', '')
                print(f"Content length of apply_calendar_part1.py: {len(content)}")
                with open('recovered_part1.py', 'w', encoding='utf-8') as out:
                    out.write(content)
            break
