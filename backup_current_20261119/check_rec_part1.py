with open('recovered_part1.py', 'r', encoding='utf-8') as f:
    text = f.read()

print("recovered_part1.py len:", len(text))
print("sections in recovered_part1.py:")
for l in text.split('\n'):
    if l.startswith('# ===') or l.startswith('# 1.') or l.startswith('# 2.'):
        print(l)
