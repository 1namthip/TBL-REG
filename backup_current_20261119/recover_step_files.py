import json

log_path = r"C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl"

with open(log_path, 'r', encoding='utf-8') as f:
    for line in f:
        data = json.loads(line)
        idx = data.get('step_index')
        if idx in (5813, 5819, 5821):
            for tc in data.get('tool_calls', []):
                cmd = tc.get('args', {}).get('CommandLine', '')
                if 'scratch_step' in cmd:
                    print(f"Step {idx}: cmd length {len(cmd)}")
                    with open(f'step_{idx}_cmd.py', 'w', encoding='utf-8') as out:
                        out.write(cmd)
