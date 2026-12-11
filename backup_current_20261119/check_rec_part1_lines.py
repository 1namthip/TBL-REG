with open('recovered_part1.py', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if l.startswith('# '):
        print(f"Line {i+1}: {l.strip()}")
