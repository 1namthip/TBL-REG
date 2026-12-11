python -c "
import json
with open(r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        obj = json.loads(line)
        if obj.get('step_index') == 5700:
            with open('scratch_step4_content.py', 'w', encoding='utf-8') as out:
                out.write(obj['tool_calls'][0]['args']['Content'])
            print('Saved scratch_step4_content.py!')
            break
"