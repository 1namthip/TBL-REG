with open('sched_candidate_436.txt', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i in range(580, 620):
    if i < len(lines):
        print(f"{i+1}: {lines[i].strip()}")
