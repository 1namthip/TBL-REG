with open('sched_candidate_436.txt', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print("Lines 800-880:")
for i in range(800, 880):
    if i < len(lines):
        print(f"{i+1}: {lines[i].rstrip()}")
