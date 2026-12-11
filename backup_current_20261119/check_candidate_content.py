with open('sched_candidate_436.txt', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if ': activeMenu ===' in l or 'activeMenu === \'manage-schedule\'' in l:
        print(f"Content Line {i+1}: {l.strip()[:80]}")
    if 'Modal' in l:
        print(f"Modal line {i+1}: {l.strip()[:80]}")
