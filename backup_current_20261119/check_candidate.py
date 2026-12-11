with open('sched_candidate_436.txt', 'r', encoding='utf-8') as f:
    text = f.read()

print("sched_candidate_436.txt len:", len(text))
print("lines:", len(text.split('\n')))
print("activeMenu mentions:")
lines = text.split('\n')
for i, l in enumerate(lines):
    if 'activeMenu' in l:
        print(f"Line {i+1}: {l.strip()[:80]}")
    if 'isDetailModalOpen' in l:
        print(f"Modal line {i+1}: {l.strip()[:80]}")
