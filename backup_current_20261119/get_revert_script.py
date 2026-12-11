import json

log_path = r"C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl"

with open(log_path, 'r', encoding='utf-8') as f:
    for line in f:
        data = json.loads(line)
        if data.get('step_index') == 5843:
            tool_calls = data.get('tool_calls', [])
            for tc in tool_calls:
                print("Args Content length:", len(tc.get('args', {}).get('Content', '')))
                with open('revert_script_found.py', 'w', encoding='utf-8') as out:
                    out.write(tc.get('args', {}).get('Content', ''))
                print("Saved to revert_script_found.py!")
            break
