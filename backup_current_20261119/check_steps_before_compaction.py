import json

log_path = r'C:\Users\narmthip yuangram\.gemini\antigravity\brain\52c00f7d-50f4-4c21-a359-d15836aea5b1\.system_generated\logs\transcript_full.jsonl'
with open(log_path, 'r', encoding='utf-8') as f:
    for idx, l in enumerate(f):
        if 8130 <= idx <= 8148:
            d = json.loads(l)
            tc = d.get('tool_calls', [])
            print(f"Step {idx}: type={d.get('type')}, source={d.get('source')}")
            if tc:
                for t in tc:
                    name = t.get('tool_name') or t.get('name')
                    args = t.get('arguments', {})
                    print(f"  Tool: {name}, Args: {str(args)[:150]}")
            if d.get('content'):
                print(f"  Content: {d.get('content')[:100]}")
